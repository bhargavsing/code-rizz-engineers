import express from 'express';

const router = express.Router();

const LEETCODE_HOSTS = new Set(['leetcode.com', 'www.leetcode.com']);
const CODEFORCES_HOSTS = new Set(['codeforces.com', 'www.codeforces.com']);

const stripActiveContent = (html) => html
  .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
  .replace(/<iframe\b[^>]*>[\s\S]*?<\/iframe>/gi, '')
  .replace(/<object\b[^>]*>[\s\S]*?<\/object>/gi, '')
  .replace(/<embed\b[^>]*\/?>/gi, '')
  .replace(/\son\w+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
  .replace(/javascript:/gi, '');

const escapeHtml = (value = '') => String(value)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#039;');

const formatText = (value = '') => escapeHtml(value)
  .replace(/\n{2,}/g, '</p><p>')
  .replace(/\n/g, '<br />');

const wrapProblemHtml = (content, sourceUrl) => `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <base href="${sourceUrl}" />
    <style>
      :root { color-scheme: light; }
      body {
        margin: 0;
        padding: 20px;
        background: #ffffff;
        color: #334155;
        font: 14px/1.65 Inter, ui-sans-serif, system-ui, sans-serif;
      }
      h1, h2, h3, h4, strong { color: #0f172a; }
      h1, h2, h3, h4 { line-height: 1.3; margin-top: 1.6em; }
      code, pre {
        font-family: "JetBrains Mono", Consolas, monospace;
        background: #fff1f2;
        border: 1px solid #ffe4e6;
        border-radius: 8px;
      }
      code { padding: 2px 5px; }
      pre { padding: 12px; overflow: auto; white-space: pre-wrap; }
      img { max-width: 100%; height: auto; }
      a { color: #db2777; }
      .example, .input, .output { overflow-wrap: anywhere; }
      div, section, article { background-color: transparent !important; }
      p, li, span, div { color: #334155; }
      input, textarea { background: #ffffff; color: #334155; }
    </style>
  </head>
  <body>${stripActiveContent(content)}</body>
</html>`;

const getLeetCodeProblem = async (url) => {
  const slug = url.pathname.split('/problems/')[1]?.split('/')[0];
  if (!slug) throw new Error('Invalid LeetCode problem URL');

  const response = await fetch('https://leetcode.com/graphql', {
    method: 'POST',
    signal: AbortSignal.timeout(12000),
    headers: {
      'Content-Type': 'application/json',
      Referer: url.href,
      'User-Agent': 'CodeRizz/1.0',
    },
    body: JSON.stringify({
      query: `query questionContent($titleSlug: String!) {
        question(titleSlug: $titleSlug) {
          title
          content
        }
      }`,
      variables: { titleSlug: slug },
    }),
  });

  if (!response.ok) throw new Error(`LeetCode returned ${response.status}`);
  const data = await response.json();
  if (!data?.data?.question?.content) throw new Error('Problem statement is unavailable');

  return wrapProblemHtml(
    `<h1>${data.data.question.title}</h1>${data.data.question.content}`,
    url.href,
  );
};

const getCodeforcesProblem = async (url) => {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(12000),
    headers: {
      'User-Agent': 'Mozilla/5.0 (compatible; CodeRizz/1.0)',
      'Accept-Language': 'en-US,en;q=0.9',
    },
  });
  if (!response.ok) throw new Error(`Codeforces returned ${response.status}`);

  const page = await response.text();
  const statement = page.match(/<div class="problem-statement"[^>]*>([\s\S]*?)<div class="roundbox sidebox/i)?.[1]
    || page.match(/<div class="problem-statement"[^>]*>([\s\S]*?)<\/body>/i)?.[1]
    || page.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[1]
    || page;

  return wrapProblemHtml(`<div class="problem-statement">${statement}</div>`, url.href);
};

const getCodeforcesMirrorProblem = async (url) => {
  const [, contestId, problemIndex] = url.pathname.match(/problemset\/problem\/(\d+)\/([^/]+)/i) || [];
  if (!contestId || !problemIndex) throw new Error('Invalid Codeforces problem URL');

  const mirrorUrl = `https://www.luogu.com.cn/problem/CF${contestId}${problemIndex}`;
  const response = await fetch(mirrorUrl, {
    signal: AbortSignal.timeout(12000),
    headers: {
      'User-Agent': 'Mozilla/5.0 (compatible; CodeRizz/1.0)',
      'Accept-Language': 'en-US,en;q=0.9',
    },
  });
  if (!response.ok) throw new Error(`Codeforces mirror returned ${response.status}`);

  const page = await response.text();
  const context = page.match(/<script id="lentille-context" type="application\/json">([\s\S]*?)<\/script>/i)?.[1];
  if (!context) throw new Error('Codeforces mirror statement is unavailable');

  const problem = JSON.parse(context)?.data?.problem;
  const content = problem?.content;
  if (!content?.description) throw new Error('Codeforces mirror statement is unavailable');

  const samples = (problem.samples || []).map((sample, index) => `
    <section>
      <h3>Example ${index + 1}</h3>
      <strong>Input</strong>
      <pre>${escapeHtml(sample[0] || '')}</pre>
      <strong>Output</strong>
      <pre>${escapeHtml(sample[1] || '')}</pre>
    </section>
  `).join('');

  const limits = problem.limits
    ? `<p><strong>Limits:</strong> ${escapeHtml(JSON.stringify(problem.limits))}</p>`
    : '';

  return wrapProblemHtml(`
    <article class="problem-statement">
      <h1>${escapeHtml(content.name || problem.name)}</h1>
      ${limits}
      <h2>Problem Statement</h2>
      <p>${formatText(content.description)}</p>
      <h2>Input</h2>
      <p>${formatText(content.formatI)}</p>
      <h2>Output</h2>
      <p>${formatText(content.formatO)}</p>
      ${samples}
      ${content.hint ? `<h2>Notes</h2><p>${formatText(content.hint)}</p>` : ''}
    </article>
  `, url.href);
};

router.get('/details', async (req, res) => {
  try {
    const url = new URL(req.query.url);
    let html;

    if (url.protocol !== 'https:') {
      return res.status(400).json({ success: false, message: 'Only HTTPS problem sources are supported' });
    }

    if (LEETCODE_HOSTS.has(url.hostname)) {
      html = await getLeetCodeProblem(url);
    } else if (CODEFORCES_HOSTS.has(url.hostname)) {
      try {
        html = await getCodeforcesProblem(url);
      } catch (error) {
        console.warn('Direct Codeforces statement failed, using mirror:', error.message);
        html = await getCodeforcesMirrorProblem(url);
      }
    } else {
      return res.status(400).json({ success: false, message: 'Unsupported problem source' });
    }

    res.set('Cache-Control', 'public, max-age=3600');
    return res.json({ success: true, html });
  } catch (error) {
    console.error('Problem details error:', error.message);
    return res.status(502).json({ success: false, message: 'Could not load the full problem statement' });
  }
});

export default router;
