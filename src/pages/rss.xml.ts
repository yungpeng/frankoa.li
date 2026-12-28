import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { SITE_NAME, link } from '../site';

export async function GET(context: APIContext) {
  const posts = await getCollection('writing');
  return rss({
    title: SITE_NAME,
    description: `Writing by ${SITE_NAME}`,
    site: context.site!,
    items: posts
      .sort((a, b) => +b.data.date - +a.data.date)
      .map((p) => ({
        title: p.data.title,
        pubDate: p.data.date,
        description: p.data.description,
        link: link(`writing/${p.id}/`),
      })),
  });
}
