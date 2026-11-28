import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

export async function getPosts() {
  const posts = await getCollection('blog');
  return posts
    .filter((post) => !post.data.draft)
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export const postHref = (post: Post) => `/blog/${post.id}/`;
export const tagSlug = (tag: string) => tag.toLowerCase().replace(/\s+/g, '-');
export const tagHref = (tag: string) => `/blog/tag/${tagSlug(tag)}/`;
