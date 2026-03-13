import { createClient } from 'contentful';

// Contentful client configuration
const client = createClient({
  space: process.env.CONTENTFUL_SPACE_ID!,
  accessToken: process.env.CONTENTFUL_ACCESS_TOKEN!,
});

const previewClient = createClient({
  space: process.env.CONTENTFUL_SPACE_ID!,
  accessToken: process.env.CONTENTFUL_PREVIEW_TOKEN!,
  host: 'preview.contentful.com',
});

// Content Types
export const CONTENT_TYPES = {
  BLOG_POST: 'blogPost',
  PROJECT: 'project',
  ABOUT: 'about',
  HERO: 'hero',
} as const;

// Blog Post Interface
export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImage?: {
    url: string;
    alt: string;
  };
  tags: string[];
  publishedAt: string;
  readingTime: number;
  author: string;
}

// Project Interface
export interface Project {
  id: string;
  title: string;
  description: string;
  slug: string;
  featuredImage?: {
    url: string;
    alt: string;
  };
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  category: string;
  publishedAt: string;
}

// About Interface
export interface About {
  id: string;
  title: string;
  content: string;
  skills: string[];
  experience: {
    title: string;
    company: string;
    period: string;
    description: string;
  }[];
  education: {
    degree: string;
    institution: string;
    period: string;
    description: string;
  }[];
}

// Hero Interface
export interface Hero {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  ctaText: string;
  ctaLink: string;
  backgroundImage?: {
    url: string;
    alt: string;
  };
}

// Helper function to get the appropriate client
function getClient(preview = false) {
  return preview ? previewClient : client;
}

// Helper function to safely extract string fields
function getStringField(field: any): string {
  return typeof field === 'string' ? field : '';
}

// Helper function to safely extract array fields
function getArrayField(field: any): string[] {
  return Array.isArray(field) ? field.filter(item => typeof item === 'string') : [];
}

// Helper function to safely extract image fields
function getImageField(field: any, fallbackTitle: string = ''): { url: string; alt: string } | undefined {
  if (!field || typeof field !== 'object' || !field.fields) {
    return undefined;
  }
  
  const file = field.fields.file;
  if (!file || !file.url) {
    return undefined;
  }
  
  return {
    url: file.url,
    alt: getStringField(field.fields.description) || fallbackTitle,
  };
}

// Blog Posts
export async function getAllBlogPosts(preview = false): Promise<BlogPost[]> {
  const response = await getClient(preview).getEntries({
    content_type: CONTENT_TYPES.BLOG_POST,
    order: ['-sys.createdAt'],
    include: 2,
  });

  return response.items.map((item: any) => {
    const title = getStringField(item.fields.title);
    return {
      id: item.sys.id,
      title,
      slug: getStringField(item.fields.slug),
      excerpt: getStringField(item.fields.excerpt),
      content: getStringField(item.fields.content),
      featuredImage: getImageField(item.fields.featuredImage, title),
      tags: getArrayField(item.fields.tags),
      publishedAt: item.sys.createdAt,
      readingTime: calculateReadingTime(getStringField(item.fields.content)),
      author: getStringField(item.fields.author) || 'Buğra Çetinkaya',
    };
  });
}

export async function getBlogPostBySlug(slug: string, preview = false): Promise<BlogPost | null> {
  const response = await getClient(preview).getEntries({
    content_type: CONTENT_TYPES.BLOG_POST,
    'fields.slug': slug,
    include: 2,
    limit: 1,
  });

  if (response.items.length === 0) {
    return null;
  }

  const item = response.items[0];
  const title = getStringField(item.fields.title);
  
  return {
    id: item.sys.id,
    title,
    slug: getStringField(item.fields.slug),
    excerpt: getStringField(item.fields.excerpt),
    content: getStringField(item.fields.content),
    featuredImage: getImageField(item.fields.featuredImage, title),
    tags: getArrayField(item.fields.tags),
    publishedAt: item.sys.createdAt,
    readingTime: calculateReadingTime(getStringField(item.fields.content)),
    author: getStringField(item.fields.author) || 'Buğra Çetinkaya',
  };
}

// Projects
export async function getAllProjects(preview = false): Promise<Project[]> {
  const response = await getClient(preview).getEntries({
    content_type: CONTENT_TYPES.PROJECT,
    order: ['-sys.createdAt'],
    include: 2,
  });

  return response.items.map((item: any) => {
    const title = getStringField(item.fields.title);
    return {
      id: item.sys.id,
      title,
      description: getStringField(item.fields.description),
      slug: getStringField(item.fields.slug),
      featuredImage: getImageField(item.fields.featuredImage, title),
      technologies: getArrayField(item.fields.technologies),
      githubUrl: getStringField(item.fields.githubUrl) || undefined,
      liveUrl: getStringField(item.fields.liveUrl) || undefined,
      featured: Boolean(item.fields.featured),
      category: getStringField(item.fields.category) || 'Other',
      publishedAt: item.sys.createdAt,
    };
  });
}

export async function getProjectBySlug(slug: string, preview = false): Promise<Project | null> {
  const response = await getClient(preview).getEntries({
    content_type: CONTENT_TYPES.PROJECT,
    'fields.slug': slug,
    include: 2,
    limit: 1,
  });

  if (response.items.length === 0) {
    return null;
  }

  const item = response.items[0];
  const title = getStringField(item.fields.title);
  
  return {
    id: item.sys.id,
    title,
    description: getStringField(item.fields.description),
    slug: getStringField(item.fields.slug),
    featuredImage: getImageField(item.fields.featuredImage, title),
    technologies: getArrayField(item.fields.technologies),
    githubUrl: getStringField(item.fields.githubUrl) || undefined,
    liveUrl: getStringField(item.fields.liveUrl) || undefined,
    featured: Boolean(item.fields.featured),
    category: getStringField(item.fields.category) || 'Other',
    publishedAt: item.sys.createdAt,
  };
}

// About
export async function getAbout(preview = false): Promise<About | null> {
  const response = await getClient(preview).getEntries({
    content_type: CONTENT_TYPES.ABOUT,
    include: 2,
    limit: 1,
  });

  if (response.items.length === 0) {
    return null;
  }

  const item = response.items[0];
  
  // Helper function to safely parse experience/education arrays
  const parseExperienceArray = (field: any): { title: string; company: string; period: string; description: string }[] => {
    if (!Array.isArray(field)) return [];
    return field.filter(item => 
      item && 
      typeof item === 'object' && 
      typeof item.title === 'string' &&
      typeof item.company === 'string' &&
      typeof item.period === 'string' &&
      typeof item.description === 'string'
    ).map(item => ({
      title: item.title,
      company: item.company,
      period: item.period,
      description: item.description,
    }));
  };

  const parseEducationArray = (field: any): { degree: string; institution: string; period: string; description: string }[] => {
    if (!Array.isArray(field)) return [];
    return field.filter(item => 
      item && 
      typeof item === 'object' && 
      typeof item.degree === 'string' &&
      typeof item.institution === 'string' &&
      typeof item.period === 'string' &&
      typeof item.description === 'string'
    ).map(item => ({
      degree: item.degree,
      institution: item.institution,
      period: item.period,
      description: item.description,
    }));
  };

  return {
    id: item.sys.id,
    title: getStringField(item.fields.title),
    content: getStringField(item.fields.content),
    skills: getArrayField(item.fields.skills),
    experience: parseExperienceArray(item.fields.experience),
    education: parseEducationArray(item.fields.education),
  };
}

// Hero
export async function getHero(preview = false): Promise<Hero | null> {
  const response = await getClient(preview).getEntries({
    content_type: CONTENT_TYPES.HERO,
    include: 2,
    limit: 1,
  });

  if (response.items.length === 0) {
    return null;
  }

  const item = response.items[0];
  const title = getStringField(item.fields.title);
  
  return {
    id: item.sys.id,
    title,
    subtitle: getStringField(item.fields.subtitle),
    description: getStringField(item.fields.description),
    ctaText: getStringField(item.fields.ctaText),
    ctaLink: getStringField(item.fields.ctaLink),
    backgroundImage: getImageField(item.fields.backgroundImage, title),
  };
}

// Utility functions
function calculateReadingTime(content: string): number {
  const wordsPerMinute = 200;
  const wordCount = content.split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
}

export async function getBlogPostsByTag(tag: string, preview = false): Promise<BlogPost[]> {
  const allPosts = await getAllBlogPosts(preview);
  return allPosts.filter((post) => post.tags.includes(tag));
}

export async function searchBlogPosts(query: string, preview = false): Promise<BlogPost[]> {
  const allPosts = await getAllBlogPosts(preview);
  const lowercaseQuery = query.toLowerCase();
  
  return allPosts.filter((post) => {
    const searchableText = `${post.title} ${post.excerpt} ${post.tags.join(' ')}`.toLowerCase();
    return searchableText.includes(lowercaseQuery);
  });
}

export async function getFeaturedProjects(preview = false): Promise<Project[]> {
  const allProjects = await getAllProjects(preview);
  return allProjects.filter((project) => project.featured);
}

export async function getProjectsByCategory(category: string, preview = false): Promise<Project[]> {
  const allProjects = await getAllProjects(preview);
  return allProjects.filter((project) => project.category === category);
} 