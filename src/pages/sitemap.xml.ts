import { getCollection } from 'astro:content';
import { site } from '../config';
import { getPublishedPosts } from '../lib/posts';

// Tag and category pages are left out, as they only repeat the post list
export async function GET() {
  const pages = await getCollection('pages');
  // Posts first published on another site have their canonical URL there
  const posts = (await getPublishedPosts()).filter(
    ({ data }) => !data.canonical
  );
  const paths = [
    '/',
    ...pages.map(({ id }) => `/pages/${id}/`),
    ...posts.map(({ data }) => data.slug),
  ];

  const urls = paths.map((path) => `<url><loc>${site.url}${path}</loc></url>`);
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`,
    { headers: { 'Content-Type': 'application/xml' } }
  );
}
