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

const wrapProblemHtml = (content, sourceUrl) => `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <base href="${sourceUrl}" />
    <style>
      :root { color-scheme: dark; }
      body {
        margin: 0;
        padding: 20px;
        background: #0b1a14;
        color: rgba(248, 250, 249, 0.88);
        font: 14px/1.65 Inter, ui-sans-serif, system-ui, sans-serif;
      }
      h1, h2, h3, h4, strong { color: #f8faf9; }
      h1, h2, h3, h4 { line-height: 1.3; margin-top: 1.6em; }
      code, pre {
        font-family: "JetBrains Mono", Consolas, monospace;
        background: rgba(0, 0, 0, 0.35);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 8px;
      }
      code { padding: 2px 5px; }
      pre { padding: 12px; overflow: auto; white-space: pre-wrap; }
      img { max-width: 100%; height: auto; }
      a { color: #34d399; }
      .example, .input, .output { overflow-wrap: anywhere; }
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
    headers: { 'User-Agent': 'CodeRizz/1.0' },
  });
  if (!response.ok) throw new Error(`Codeforces returned ${response.status}`);

  const page = await response.text();
  const body = page.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[1] || page;
  return wrapProblemHtml(body, url.href);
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
      html = await getCodeforcesProblem(url);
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
