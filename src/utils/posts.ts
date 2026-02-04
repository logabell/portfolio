import { getCollection, type CollectionEntry } from 'astro:content';

export interface Post {
  slug: string;
  title: string;
  pubDatetime: Date;
  description: string;
  heroImage?: string;
  tags: string[];
  content: string;
}

export async function getAllPosts(): Promise<Post[]> {
  const posts = await getCollection('posts');
  
  return posts
    .map((post: CollectionEntry<'posts'>) => ({
      slug: post.slug,
      title: post.data.title,
      pubDatetime: post.data.pubDatetime,
      description: post.data.description,
      heroImage: post.data.heroImage,
      tags: post.data.tags,
      content: post.body,
    }))
    .sort((a: Post, b: Post) => b.pubDatetime.getTime() - a.pubDatetime.getTime());
}

export function getAllTags(posts: Post[]): string[] {
  const tags = new Set<string>();
  posts.forEach((post) => {
    post.tags.forEach((tag) => tags.add(tag));
  });
  return Array.from(tags).sort();
}

export function filterPosts(
  posts: Post[],
  searchQuery: string,
  selectedTags: string[]
): Post[] {
  return posts.filter((post) => {
    // Filter by tags
    if (selectedTags.length > 0) {
      const hasSelectedTag = selectedTags.some((tag) => post.tags.includes(tag));
      if (!hasSelectedTag) return false;
    }
    
    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesTitle = post.title.toLowerCase().includes(query);
      const matchesDescription = post.description.toLowerCase().includes(query);
      const matchesTags = post.tags.some((tag) => tag.toLowerCase().includes(query));
      const matchesContent = post.content.toLowerCase().includes(query);
      
      if (!matchesTitle && !matchesDescription && !matchesTags && !matchesContent) {
        return false;
      }
    }
    
    return true;
  });
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

export function formatShortDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function calculateReadingTime(content: string): string {
  const wordsPerMinute = 200;
  const words = content.trim().split(/\s+/).length;
  const minutes = Math.ceil(words / wordsPerMinute);
  return `${minutes} min read`;
}

export function groupPostsByMonth(posts: Post[]): Map<string, Post[]> {
  const grouped = new Map<string, Post[]>();
  
  posts.forEach((post) => {
    const date = new Date(post.pubDatetime);
    const monthYear = new Intl.DateTimeFormat('en-US', {
      month: 'long',
      year: 'numeric',
    }).format(date);
    
    if (!grouped.has(monthYear)) {
      grouped.set(monthYear, []);
    }
    grouped.get(monthYear)!.push(post);
  });
  
  return grouped;
}
