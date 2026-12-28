// Copies Substack posts into src/content/writing, word for word, with images.
// Posts already on the site are skipped, so your edits are never overwritten.
import { mkdir, writeFile, access } from 'node:fs/promises';
import Parser from 'rss-parser';
import TurndownService from 'turndown';

const FEED = process.env.FEED ?? 'https://roundabout.substack.com/feed';
const OUT = 'src/content/writing';
const EXT = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif' };

const td = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-' });
td.addRule('figcaption', { filter: 'figcaption', replacement: (c) => `\n\n*${c.trim()}*\n\n` });
// Substack wraps each image in a link to the full size file. Keep just the image.
td.addRule('image-link', {
  filter: (n) => n.nodeName === 'A' && !!n.querySelector('img'),
  replacement: (c) => `\n\n${c.trim()}\n\n`,
});
// Substack preserves line breaks in poems with <pre>.
td.addRule('poem', {
  filter: (n) => n.nodeName === 'PRE' && !n.querySelector('code'),
  replacement: (_, n) => `\n\n${n.textContent.trim().split('\n').map((l) => l.trim()).join('  \n').replace(/\n\s*\n/g, '\n\n')}\n\n`,
});
td.remove(['button', 'form', 'svg', 'source']);

const exists = (p) => access(p).then(() => true, () => false);
const res = await fetch(FEED, { headers: { 'User-Agent': 'Mozilla/5.0 (frankoa.li importer)' } });
if (!res.ok) throw new Error(`Feed returned ${res.status}`);
const feed = await new Parser().parseString(await res.text());

for (const item of feed.items) {
  const slug = new URL(item.link).pathname.split('/').pop();
  const dir = `${OUT}/${slug}`;
  if (await exists(`${dir}/index.md`)) { console.log(`skip ${slug}`); continue; }
  await mkdir(dir, { recursive: true });

  let body = td.turndown(item['content:encoded']);
  let n = 0;
  for (const [, url] of [...body.matchAll(/!\[[^\]]*\]\((\S+?)(?:\s+"[^"]*")?\)/g)]) {
    const img = await fetch(url, { headers: { Accept: 'image/jpeg,image/png' } });
    const ext = EXT[img.headers.get('content-type')?.split(';')[0]];
    if (!img.ok || !ext) throw new Error(`Could not save image ${url}`);
    const file = `image-${++n}.${ext}`;
    await writeFile(`${dir}/${file}`, Buffer.from(await img.arrayBuffer()));
    body = body.replaceAll(url, `./${file}`);
  }

  const date = new Date(item.isoDate).toLocaleDateString('en-CA', { timeZone: 'Australia/Sydney' });
  const front = [
    '---',
    `title: ${JSON.stringify(item.title)}`,
    `date: ${date}`,
    item.contentSnippet && item.content !== item['content:encoded'] ? `description: ${JSON.stringify(item.contentSnippet)}` : null,
    `substackUrl: ${item.link}`,
    '---',
  ].filter(Boolean).join('\n');
  await writeFile(`${dir}/index.md`, `${front}\n\n${body}\n`);
  console.log(`imported ${slug} (${n} images)`);
}
