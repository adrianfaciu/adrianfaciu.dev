import rss from '@astrojs/rss';
import { site } from '../config';
import { getPublishedPosts } from '../lib/posts';

export async function GET() {
  const posts = await getPublishedPosts();

  return rss({
    title: site.feedTitle,
    description: site.description,
    site: site.url,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: post.data.slug,
      content: post.rendered?.html,
    })),
  });
}
