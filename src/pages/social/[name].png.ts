import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../../config';
import { defaultCard, renderSocialCard } from '../../lib/social-card';

export const getStaticPaths = (async () => {
  // Drafts too, as they can be reached by URL
  const posts = await getCollection('posts');

  return [
    { params: { name: defaultCard }, props: { title: site.tagline } },
    ...posts.map(({ data }) => ({
      params: { name: data.slug.split('/')[2] },
      props: { title: data.title },
    })),
  ];
}) satisfies GetStaticPaths;

export const GET: APIRoute<{ title: string }> = async ({ props }) =>
  new Response(new Uint8Array(await renderSocialCard(props.title)), {
    headers: { 'Content-Type': 'image/png' },
  });
