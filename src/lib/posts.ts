import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

const WORDS_PER_MINUTE = 265;

/** Every post that isn't a draft, newest first. */
export async function getPublishedPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** "TypeScript" -> "type-script", "Best practices" -> "best-practices" */
export function toSlug(name: string): string {
  return name
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .replace(/\s+/g, '-')
    .toLowerCase();
}

export const tagUrl = (tag: string) => `/tag/${toSlug(tag)}/`;
export const categoryUrl = (category: string) =>
  `/category/${toSlug(category)}/`;

/** Groups posts by the given names (tags or category), sorted alphabetically. */
export function groupPosts(
  posts: Post[],
  getNames: (post: Post) => string[]
): [name: string, posts: Post[]][] {
  const groups = new Map<string, Post[]>();
  for (const post of posts) {
    for (const name of getNames(post)) {
      groups.set(name, [...(groups.get(name) ?? []), post]);
    }
  }
  return [...groups].sort(([a], [b]) => (a < b ? -1 : 1));
}

export function readingTime(html = ''): number {
  const text = html.replace(/<[^>]*>|&#?\w+;/g, ' ');
  // Counts camelCase identifiers as several words
  const words = text.match(/\p{Lu}?\p{Ll}+|\p{Lu}+|\p{N}+/gu) ?? [];
  return Math.max(1, Math.round(words.length / WORDS_PER_MINUTE));
}

const format = (date: Date, options: Intl.DateTimeFormatOptions) =>
  date.toLocaleDateString('en-US', { ...options, timeZone: 'UTC' });

/** "January 2022" */
export const formatMonth = (date: Date) =>
  format(date, { month: 'long', year: 'numeric' });

/** "25 Jan 2022" */
export const formatDay = (date: Date) =>
  `${date.getUTCDate()} ${format(date, { month: 'short' })} ${date.getUTCFullYear()}`;
