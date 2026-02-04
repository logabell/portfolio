import type { APIRoute } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';

export const GET: APIRoute = async () => {
  const posts = await getCollection('posts');
  
  const postsData = posts.map((post: CollectionEntry<'posts'>) => ({
    slug: post.slug,
    title: post.data.title,
    pubDatetime: post.data.pubDatetime.toISOString(),
    description: post.data.description,
    heroImage: post.data.heroImage,
    tags: post.data.tags,
    content: post.body,
  }));
  
  return new Response(JSON.stringify(postsData), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
    },
  });
};
