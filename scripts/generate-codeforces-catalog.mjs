import { writeFile } from 'node:fs/promises';

const response = await fetch('https://codeforces.com/api/problemset.problems');
const payload = await response.json();
if (payload.status !== 'OK') throw new Error('Codeforces API request failed');

const tracks = [
  ['implementation', ['implementation']],
  ['math-number-theory', ['math', 'number theory']],
  ['greedy', ['greedy']],
  ['arrays-sorting', ['sortings']],
  ['strings', ['strings']],
  ['binary-search-two-pointers', ['binary search', 'two pointers']],
  ['prefix-sums-range-queries', ['prefix sums', 'two pointers', 'data structures']],
  ['graphs-dsu', ['graphs', 'dfs and similar', 'dsu']],
  ['dynamic-programming', ['dp']],
  ['constructive-bitwise', ['constructive algorithms', 'bitmasks']],
];

const used = new Set();
const division = (rating) => {
  if (rating <= 900) return 'Div. 4';
  if (rating <= 1200) return 'Div. 3';
  return 'Div. 2';
};

const clean = payload.result.problems.filter((problem) => (
  problem.rating >= 800
  && problem.rating <= 1600
  && /^[A-D]\d?$/.test(problem.index)
  && !problem.name.includes('(Hard Version)')
  && !problem.name.includes('(Easy Version)')
));

const topics = tracks.map(([id, tags]) => {
  const candidates = clean.filter((problem) => tags.some((tag) => problem.tags.includes(tag)));
  const selected = [];

  for (const targetRating of [800, 800, 900, 900, 1000, 1000, 1100, 1100, 1200, 1200, 1300, 1300, 1400, 1500, 1600]) {
    const problem = candidates
      .filter((item) => !used.has(`${item.contestId}-${item.index}`))
      .sort((a, b) => Math.abs(a.rating - targetRating) - Math.abs(b.rating - targetRating) || a.contestId - b.contestId)[0];
    if (!problem) throw new Error(`Not enough problems for ${id}`);
    used.add(`${problem.contestId}-${problem.index}`);
    selected.push(problem);
  }

  return {
    id,
    title: id.split('-').map((word) => word[0].toUpperCase() + word.slice(1)).join(' '),
    pattern: tags.join(', '),
    questions: selected.map((problem) => ({
      id: `cf-${problem.contestId}-${problem.index.toLowerCase()}`,
      name: problem.name,
      difficulty: problem.rating <= 1000 ? 'Easy' : problem.rating <= 1300 ? 'Medium' : 'Hard',
      rating: problem.rating,
      division: division(problem.rating),
      tags: problem.tags,
      description: `Codeforces ${problem.rating}-rated ${division(problem.rating)} practice problem focused on ${tags.join(' and ')}.`,
      example: 'Use the examples and constraints from the problem statement.',
      url: `https://codeforces.com/problemset/problem/${problem.contestId}/${problem.index}`,
    })),
  };
});

const output = `// Generated from official Codeforces problem metadata.\n// Curriculum grouping is inspired by rating-ladder practice; problem statements remain on Codeforces.\nconst codeforcesData = ${JSON.stringify(topics, null, 2)};\n\nexport default codeforcesData;\n`;
await writeFile(new URL('../frontend/src/data/codeforces.js', import.meta.url), output);
