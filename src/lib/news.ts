import fs from 'node:fs';
import path from 'node:path';

export interface NewsArticle {
  slug: string;
  title: string;
  date: string;
  category: string;
  description: string;
  bodyHtml: string;
}

export interface NewsListItem {
  slug: string;
  title: string;
  date: string;
  category: string;
  description: string;
}

/** Simple YAML-like frontmatter parser (no external deps needed). */
function parseFrontmatter(raw: string): { meta: Record<string, string>; body: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    return { meta: {}, body: raw };
  }
  const metaBlock = match[1];
  const body = match[2].trim();
  const meta: Record<string, string> = {};
  for (const line of metaBlock.split('\n')) {
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim();
    let value = line.slice(colonIdx + 1).trim();
    // Strip surrounding quotes
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    meta[key] = value;
  }
  return { meta, body };
}

/** Simple Markdown → HTML converter. Handles h1-h3, bold, italic, links, images, unordered/ordered lists, paragraphs, inline code, blockquotes, horizontal rules. */
function markdownToHtml(md: string): string {
  let html = md;

  // Escape HTML entities in non-code blocks
  // (We keep it simple — real content won't have raw HTML)

  // Code fences ``` ... ```
  html = html.replace(/```(\w*)\n([\s\S]*?)```/g, (_m, lang, code) => {
    const escaped = code.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return `<pre><code${lang ? ` class="language-${lang}"` : ''}>${escaped}</code></pre>`;
  });

  // Inline code `...`
  html = html.replace(/`([^`]+)`/g, '<code>$1</code>');

  // Headings (must be before bold/italic)
  html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>');
  html = html.replace(/^## (.+)$/gm, '<h2>$1</h2>');
  html = html.replace(/^# (.+)$/gm, '<h1>$1</h1>');

  // Horizontal rule
  html = html.replace(/^---$/gm, '<hr>');

  // Bold + Italic (***)
  html = html.replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>');

  // Bold
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

  // Italic
  html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');

  // Images ![alt](url)
  html = html.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" loading="lazy">');

  // Links [text](url)
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');

  // Unordered list items — group them into <ul> blocks
  html = html.replace(/((?:^- .+?\n?)+)/gm, (block) => {
    const items = block
      .split('\n')
      .filter((line) => line.startsWith('- '))
      .map((line) => `<li>${line.slice(2)}</li>`)
      .join('');
    return `<ul>${items}</ul>`;
  });

  // Ordered list items
  html = html.replace(/((?:^\d+\. .+?\n?)+)/gm, (block) => {
    const items = block
      .split('\n')
      .filter((line) => /^\d+\. /.test(line))
      .map((line) => `<li>${line.replace(/^\d+\. /, '')}</li>`)
      .join('');
    return `<ol>${items}</ol>`;
  });

  // Blockquote
  html = html.replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>');

  // Paragraphs: convert double-newline separated blocks
  const blocks = html.split(/\n\n+/);
  html = blocks
    .map((block) => {
      const trimmed = block.trim();
      if (!trimmed) return '';
      // Don't wrap elements that are already block-level
      if (/^<(h[1-3]|ul|ol|li|pre|blockquote|hr|div|table)/.test(trimmed)) {
        return trimmed;
      }
      // Convert single newlines within paragraph to <br> or space
      const withBreaks = trimmed.replace(/\n/g, '<br>');
      return `<p>${withBreaks}</p>`;
    })
    .join('\n');

  return html;
}

/** Slugify a string for URL use */
function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fff]+/g, '-')
    .replace(/^-|-$/g, '');
}

const NEWS_DIR = path.join(process.cwd(), 'content', 'news');

/** Read all articles (full content) from /content/news/ at build time. */
export function getAllArticles(): NewsArticle[] {
  if (!fs.existsSync(NEWS_DIR)) return [];
  const files = fs.readdirSync(NEWS_DIR).filter((f) => f.endsWith('.md'));
  const articles: NewsArticle[] = [];

  for (const file of files) {
    const raw = fs.readFileSync(path.join(NEWS_DIR, file), 'utf-8');
    const { meta, body } = parseFrontmatter(raw);
    const slug = meta.slug || slugify(meta.title || file.replace('.md', ''));
    articles.push({
      slug,
      title: meta.title || '',
      date: meta.date || '',
      category: meta.category || '',
      description: meta.description || '',
      bodyHtml: markdownToHtml(body),
    });
  }

  // Sort by date descending
  return articles.sort((a, b) => b.date.localeCompare(a.date));
}

/** Read article list items (no body) — lighter for list pages. */
export function getArticleList(): NewsListItem[] {
  return getAllArticles().map((a) => ({
    slug: a.slug,
    title: a.title,
    date: a.date,
    category: a.category,
    description: a.description,
  }));
}

/** Get a single article by slug. */
export function getArticleBySlug(slug: string): NewsArticle | undefined {
  return getAllArticles().find((a) => a.slug === slug);
}

/** Get all slugs for static path generation. */
export function getAllSlugs(): string[] {
  return getAllArticles().map((a) => a.slug);
}
