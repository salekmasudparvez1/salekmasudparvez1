import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { marked } from 'marked';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

app.use('/assets', express.static(path.join(__dirname, 'assets')));

const escapeXml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const renderDynamicProjectSvg = ({
  name = 'project-name',
  desc1 = 'Production full-stack & AI application',
  desc2 = 'built with TypeScript and Python.',
  lang = 'TypeScript',
  tag = 'Full-Stack',
  live = 'live-demo.vercel.app',
  accent = '#38bdf8',
  langColor = '#3178c6',
}) => `<svg xmlns="http://www.w3.org/2000/svg" width="410" height="164" viewBox="0 0 410 164" role="img" aria-label="${escapeXml(name)} project card">
  <style>
    @keyframes beam {
      0% { transform: translateX(-180px); }
      100% { transform: translateX(460px); }
    }
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.35; }
    }
    .sweep { animation: beam 3.6s linear infinite; }
    .dot { animation: pulse 2s ease-in-out infinite; }
  </style>
  <defs>
    <linearGradient id="cardBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#090d16" />
      <stop offset="100%" stop-color="#111827" />
    </linearGradient>
    <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${escapeXml(accent)}" stop-opacity="0" />
      <stop offset="50%" stop-color="${escapeXml(accent)}" stop-opacity="1" />
      <stop offset="100%" stop-color="#10b981" stop-opacity="0" />
    </linearGradient>
    <clipPath id="clip">
      <rect x="0.75" y="0.75" width="408.5" height="162.5" rx="10" />
    </clipPath>
  </defs>
  <rect x="0.75" y="0.75" width="408.5" height="162.5" rx="10" fill="url(#cardBg)" stroke="#1e293b" stroke-width="1.2" />
  <g clip-path="url(#clip)">
    <rect x="0" y="0" width="410" height="3" fill="#1e293b" />
    <rect class="sweep" x="0" y="0" width="160" height="3" fill="url(#accentGrad)" />
  </g>
  <rect x="20" y="20" width="10" height="10" rx="2" fill="${escapeXml(accent)}" opacity="0.2" stroke="${escapeXml(accent)}" stroke-width="1" />
  <text x="38" y="29" fill="#38bdf8" font-family="'JetBrains Mono', 'SFMono-Regular', Consolas, monospace" font-size="14.5" font-weight="700">${escapeXml(name)}</text>
  <rect x="330" y="16" width="60" height="20" rx="10" fill="#091f1a" stroke="#10b981" stroke-opacity="0.7" stroke-width="0.9" />
  <circle class="dot" cx="342" cy="26" r="3" fill="#10b981" />
  <text x="350" y="29.5" fill="#34d399" font-family="'JetBrains Mono', 'SFMono-Regular', Consolas, monospace" font-size="9.5" font-weight="600">LIVE</text>
  <text x="20" y="58" fill="#cbd5e1" font-family="'JetBrains Mono', 'SFMono-Regular', Consolas, monospace" font-size="11.5">${escapeXml(desc1)}</text>
  <text x="20" y="76" fill="#cbd5e1" font-family="'JetBrains Mono', 'SFMono-Regular', Consolas, monospace" font-size="11.5">${escapeXml(desc2)}</text>
  <rect x="20" y="96" width="96" height="20" rx="4" fill="#111827" stroke="#1e293b" />
  <text x="68" y="109.5" text-anchor="middle" fill="#94a3b8" font-family="'JetBrains Mono', 'SFMono-Regular', Consolas, monospace" font-size="10">${escapeXml(lang)}</text>
  <rect x="124" y="96" width="96" height="20" rx="4" fill="#111827" stroke="#1e293b" />
  <text x="172" y="109.5" text-anchor="middle" fill="#94a3b8" font-family="'JetBrains Mono', 'SFMono-Regular', Consolas, monospace" font-size="10">${escapeXml(tag)}</text>
  <line x1="20" y1="130" x2="390" y2="130" stroke="#1e293b" stroke-width="1" />
  <circle cx="25" cy="146" r="4.5" fill="${escapeXml(langColor)}" />
  <text x="36" y="149.5" fill="#94a3b8" font-family="'JetBrains Mono', 'SFMono-Regular', Consolas, monospace" font-size="10.5">${escapeXml(live)}</text>
</svg>`;

const renderHtml = (contentHtml, rawMarkdown) => {
  const lines = rawMarkdown.split('\n');
  const numberedLinesHtml = lines
    .map(
      (line, idx) =>
        `<div class="code-line"><span class="line-num">${idx + 1}</span><span class="line-text">${escapeHtml(line) || '&nbsp;'}</span></div>`
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="en" data-theme="light">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Salek Masud Parvez</title>
    <meta
      name="description"
      content="AI &amp; ML Engineer · Full-Stack TypeScript &amp; Python Developer profile page rendered from README.md."
    />
    <meta property="og:title" content="Salek Masud Parvez" />
    <meta
      property="og:description"
      content="AI &amp; ML Engineer · Full-Stack TypeScript &amp; Python Developer profile page rendered from README.md."
    />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&display=swap"
      rel="stylesheet"
    />
    <style>
      :root,
      html[data-theme="dark"] {
        color-scheme: dark;
        --bg-canvas: #090d16;
        --bg-shell: #0b111c;
        --bg-header: #111827;
        --bg-subtle: #111827;
        --bg-btn: #161f30;
        --bg-btn-hover: #1e293b;
        --border-default: #1e293b;
        --border-muted: #1e293b;
        --fg-default: #e2e8f0;
        --fg-muted: #94a3b8;
        --fg-accent: #38bdf8;
      }
      html[data-theme="light"] {
        color-scheme: light;
        --bg-canvas: #f6f8fa;
        --bg-shell: #ffffff;
        --bg-header: #f6f8fa;
        --bg-subtle: #f6f8fa;
        --bg-btn: #ffffff;
        --bg-btn-hover: #f3f4f6;
        --border-default: #d0d7de;
        --border-muted: #d8dee4;
        --fg-default: #1f2328;
        --fg-muted: #656d76;
        --fg-accent: #0969da;
        --icon-chip-bg: transparent;
      }
      * {
        box-sizing: border-box;
      }
      body {
        margin: 0;
        padding: 24px 16px 64px;
        background-color: var(--bg-canvas);
        color: var(--fg-default);
        font-family: "JetBrains Mono", "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace;
        line-height: 1.65;
        transition: background-color 0.2s ease, color 0.2s ease;
      }
      .gh-topbar {
        max-width: 980px;
        margin: 0 auto 14px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 12px;
        font-size: 13px;
        color: var(--fg-muted);
      }
      .gh-breadcrumb {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .gh-breadcrumb a {
        color: var(--fg-accent);
        text-decoration: none;
        font-weight: 600;
      }
      .gh-breadcrumb a:hover {
        text-decoration: underline;
      }
      .gh-branch {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 2px 9px;
        border: 1px solid var(--border-default);
        background-color: var(--bg-header);
        color: var(--fg-default);
        border-radius: 999px;
        font-size: 11.5px;
        font-weight: 500;
      }
      .readme-shell {
        max-width: 980px;
        margin: 0 auto;
        background-color: var(--bg-shell);
        border: 1px solid var(--border-default);
        border-radius: 8px;
        overflow: hidden;
      }
      .readme-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 12px;
        padding: 10px 16px;
        background-color: var(--bg-header);
        border-bottom: 1px solid var(--border-default);
        font-size: 12.5px;
        font-weight: 600;
        color: var(--fg-default);
      }
      .header-left {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .segmented {
        display: inline-flex;
        border: 1px solid var(--border-default);
        border-radius: 6px;
        overflow: hidden;
        background-color: var(--bg-canvas);
      }
      .seg-btn {
        appearance: none;
        font-family: inherit;
        border: 0;
        background: transparent;
        color: var(--fg-muted);
        padding: 4px 12px;
        font-size: 12px;
        font-weight: 500;
        cursor: pointer;
        transition: background-color 0.15s ease, color 0.15s ease;
      }
      .seg-btn.active {
        background-color: var(--bg-btn);
        color: var(--fg-default);
        font-weight: 600;
      }
      .header-actions {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .header-btn {
        appearance: none;
        font-family: inherit;
        border: 1px solid var(--border-default);
        background-color: var(--bg-btn);
        color: var(--fg-default);
        border-radius: 6px;
        padding: 5px 11px;
        font-size: 12px;
        font-weight: 500;
        cursor: pointer;
        text-decoration: none;
        transition: background-color 0.15s ease, border-color 0.15s ease;
      }
      .header-btn:hover {
        background-color: var(--bg-btn-hover);
      }
      .markdown-body {
        padding: 32px;
        font-size: 14.5px;
        word-wrap: break-word;
      }
      .markdown-body h1,
      .markdown-body h2,
      .markdown-body h3 {
        margin-top: 24px;
        margin-bottom: 16px;
        font-weight: 700;
        line-height: 1.3;
        color: var(--fg-default);
      }
      .markdown-body h1 {
        font-size: 1.85em;
        padding-bottom: 0.3em;
        border-bottom: 1px solid var(--border-muted);
      }
      .markdown-body h2 {
        font-size: 1.35em;
        padding-bottom: 0.3em;
        border-bottom: 1px solid var(--border-muted);
      }
      .markdown-body p {
        margin-top: 0;
        margin-bottom: 16px;
      }
      .markdown-body a {
        color: var(--fg-accent);
        text-decoration: none;
      }
      .markdown-body a:hover {
        text-decoration: underline;
      }
      .markdown-body code {
        background-color: var(--bg-subtle);
        border: 1px solid var(--border-default);
        border-radius: 5px;
        padding: 0.15em 0.4em;
        font-size: 0.9em;
      }
      .markdown-body img {
        max-width: 100%;
        height: auto;
        vertical-align: middle;
        border-radius: 6px;
      }
      .markdown-body img[width="52"] {
        width: 52px;
        height: 52px;
        object-fit: contain;
        border-radius: 12px;
        transition: transform 0.2s ease;
      }
      .markdown-body img[width="52"]:hover {
        transform: translateY(-4px) scale(1.06);
      }
      .markdown-body table {
        border-spacing: 0;
        border-collapse: collapse;
        width: 100%;
        margin-top: 16px;
        margin-bottom: 16px;
      }
      .markdown-body table th,
      .markdown-body table td {
        padding: 10px 14px;
        border: 1px solid var(--border-default);
        text-align: left;
        vertical-align: top;
      }
      .markdown-body table th {
        font-weight: 600;
        background-color: var(--bg-subtle);
      }
      .markdown-body table tr:nth-child(2n) {
        background-color: var(--bg-subtle);
      }
      .markdown-body table:has(img[src*="project-"]) {
        border-collapse: separate;
        border-spacing: 12px;
        margin-left: -12px;
        width: calc(100% + 24px);
      }
      .markdown-body table:has(img[src*="project-"]) tr,
      .markdown-body table:has(img[src*="project-"]) td {
        background-color: transparent !important;
        border: none;
        padding: 4px;
        text-align: center;
      }
      .markdown-body table:has(img[src*="project-"]) td > a img[src*="btn-"] {
        margin-top: 8px;
        transition: transform 0.15s ease;
      }
      .markdown-body table:has(img[src*="project-"]) td > a:hover img[src*="btn-"] {
        transform: translateY(-2px);
      }
      .markdown-body ul {
        padding-left: 1.8em;
        margin-top: 0;
        margin-bottom: 16px;
      }
      .markdown-body li + li {
        margin-top: 0.45em;
      }
      .raw-code-view {
        display: none;
        padding: 16px 0;
        overflow-x: auto;
        font-size: 12.5px;
        line-height: 1.6;
        background-color: var(--bg-shell);
      }
      .raw-code-view.visible {
        display: block;
      }
      .markdown-body.hidden {
        display: none;
      }
      .code-line {
        display: flex;
        padding: 0 16px;
        white-space: pre;
      }
      .code-line:hover {
        background-color: var(--bg-subtle);
      }
      .line-num {
        width: 44px;
        min-width: 44px;
        text-align: right;
        padding-right: 16px;
        color: var(--fg-muted);
        user-select: none;
      }
      .line-text {
        color: var(--fg-default);
      }
      @media (max-width: 720px) {
        body {
          padding: 12px 8px 32px;
        }
        .markdown-body {
          padding: 20px 14px;
          font-size: 13.5px;
        }
        .markdown-body table:has(img[src*="project-"]) td {
          display: block;
          width: 100%;
          margin-bottom: 12px;
        }
      }
    </style>
  </head>
  <body>
    <div class="gh-topbar">
      <div class="gh-breadcrumb">
        <a href="https://github.com/salekmasudparvez1" target="_blank" rel="noopener noreferrer">salekmasudparvez1</a>
        <span>/</span>
        <strong>README.md</strong>
        <span class="gh-branch">main</span>
      </div>
      <span>${lines.length} lines · GitHub Profile README</span>
    </div>
    <main class="readme-shell">
      <div class="readme-header">
        <div class="header-left">
          <div class="segmented" role="tablist" aria-label="README view mode">
            <button class="seg-btn active" id="tab-preview" type="button">Preview</button>
            <button class="seg-btn" id="tab-code" type="button">Code</button>
          </div>
          <span>README.md</span>
        </div>
        <div class="header-actions">
          <button class="header-btn" id="theme-toggle-btn" type="button">Dark mode</button>
          <a class="header-btn" href="/README.md" target="_blank" rel="noopener noreferrer">Raw</a>
          <button class="header-btn" id="copy-readme-btn" type="button">Copy README.md</button>
        </div>
      </div>
      <article class="markdown-body" id="readme-preview">
        ${contentHtml}
      </article>
      <section class="raw-code-view" id="readme-raw" aria-label="Raw Markdown source">
        ${numberedLinesHtml}
      </section>
    </main>
    <script>
      const copyBtn = document.getElementById('copy-readme-btn');
      const tabPreview = document.getElementById('tab-preview');
      const tabCode = document.getElementById('tab-code');
      const previewEl = document.getElementById('readme-preview');
      const rawEl = document.getElementById('readme-raw');
      const themeBtn = document.getElementById('theme-toggle-btn');

      if (tabPreview && tabCode && previewEl && rawEl) {
        tabPreview.addEventListener('click', () => {
          tabPreview.classList.add('active');
          tabCode.classList.remove('active');
          previewEl.classList.remove('hidden');
          rawEl.classList.remove('visible');
        });
        tabCode.addEventListener('click', () => {
          tabCode.classList.add('active');
          tabPreview.classList.remove('active');
          previewEl.classList.add('hidden');
          rawEl.classList.add('visible');
        });
      }

      const syncPictureThemes = (theme) => {
        document.querySelectorAll('#readme-preview picture').forEach((pic) => {
          const darkSrc = pic.querySelector('source[media*="dark"]');
          const lightSrc = pic.querySelector('source[media*="light"]');
          const img = pic.querySelector('img');
          if (!img) return;
          if (!img.dataset.lightSrc) {
            img.dataset.lightSrc = (lightSrc && lightSrc.getAttribute('srcset')) || img.getAttribute('src') || '';
          }
          if (!img.dataset.darkSrc && darkSrc) {
            img.dataset.darkSrc = darkSrc.getAttribute('srcset') || '';
          }
          if (darkSrc) darkSrc.media = 'not all';
          if (lightSrc) lightSrc.media = 'not all';
          img.setAttribute('src', theme === 'dark' ? (img.dataset.darkSrc || img.dataset.lightSrc) : img.dataset.lightSrc);
        });
      };

      syncPictureThemes('light');

      if (themeBtn) {
        themeBtn.addEventListener('click', () => {
          const root = document.documentElement;
          const isDark = root.getAttribute('data-theme') !== 'light';
          const nextTheme = isDark ? 'light' : 'dark';
          root.setAttribute('data-theme', nextTheme);
          themeBtn.textContent = nextTheme === 'dark' ? 'Light mode' : 'Dark mode';
          syncPictureThemes(nextTheme);
        });
      }

      if (copyBtn) {
        copyBtn.addEventListener('click', async () => {
          try {
            const response = await fetch('/README.md');
            const text = await response.text();
            await navigator.clipboard.writeText(text);
            copyBtn.textContent = 'Copied!';
            setTimeout(() => {
              copyBtn.textContent = 'Copy README.md';
            }, 2000);
          } catch {
            copyBtn.textContent = 'Copy failed';
            setTimeout(() => {
              copyBtn.textContent = 'Copy README.md';
            }, 2000);
          }
        });
      }
    </script>
  </body>
</html>`;
};

app.get('/api/project-card', async (req, res) => {
  const {
    repo,
    name = 'project-name',
    desc1,
    desc2,
    lang = 'TypeScript',
    tag = 'Full-Stack',
    live = 'vercel.app',
    accent = '#38bdf8',
    langColor = '#3178c6',
  } = req.query;

  let cardData = {
    name: String(name),
    desc1: String(desc1 || 'Production full-stack & AI application'),
    desc2: String(desc2 || 'built with modern engineering practices.'),
    lang: String(lang),
    tag: String(tag),
    live: String(live),
    accent: String(accent),
    langColor: String(langColor),
  };

  if (repo && typeof repo === 'string' && /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repo)) {
    try {
      const ghRes = await fetch(`https://api.github.com/repos/${repo}`, {
        headers: { 'User-Agent': 'readme-profile-card' },
      });
      if (ghRes.ok) {
        const data = await ghRes.json();
        const fullDesc = (data.description || 'Open-source repository on GitHub.').trim();
        const mid = fullDesc.length > 42 ? fullDesc.lastIndexOf(' ', 42) : fullDesc.length;
        const splitAt = mid > 0 ? mid : 42;
        cardData = {
          ...cardData,
          name: data.name || cardData.name,
          desc1: fullDesc.slice(0, splitAt).trim(),
          desc2: fullDesc.slice(splitAt).trim().slice(0, 46) || `Stars: ${data.stargazers_count ?? 0}`,
          lang: data.language || cardData.lang,
          live: (data.homepage || `github.com/${repo}`).replace(/^https?:\/\//, ''),
        };
      }
    } catch {
      // Fallback to query params if GitHub API is unreachable
    }
  }

  const svg = renderDynamicProjectSvg(cardData);
  res.status(200).type('image/svg+xml').set('Cache-Control', 'public, max-age=300').send(svg);
});

app.get('/README.md', async (_req, res) => {
  try {
    const readmePath = path.join(__dirname, 'README.md');
    const markdown = await fs.readFile(readmePath, 'utf-8');
    res.status(200).type('text/markdown; charset=utf-8').send(markdown);
  } catch (error) {
    console.error('Failed to read README.md:', error);
    res.status(500).send('Unable to read README.md');
  }
});

app.get('/', async (_req, res) => {
  try {
    const readmePath = path.join(__dirname, 'README.md');
    const markdown = await fs.readFile(readmePath, 'utf-8');
    const contentHtml = await marked.parse(markdown, { gfm: true, breaks: false });
    res.status(200).type('html').send(renderHtml(contentHtml, markdown));
  } catch (error) {
    console.error('Failed to render README.md:', error);
    res.status(500).send('Unable to render README.md');
  }
});

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, HOST, () => {
  console.log(`Server listening on http://${HOST}:${PORT}`);
});
