import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';
import remarkGfm from 'remark-gfm';

const postsDirectory = path.join(process.cwd(), 'content/blog');

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  content: string;
  readingTime: number;
}

export interface BlogPostMeta {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  readingTime: number;
}

export interface ProjectMeta {
  slug: string;
  title: string;
  description: string;
  technologies: string[];
  github?: string;
  live?: string;
  image?: string;
}

export function getAllPostIds() {
  const fileNames = fs.readdirSync(postsDirectory).filter((fileName) => {
    const fullPath = path.join(postsDirectory, fileName);
    return fileName.endsWith('.md') && fs.statSync(fullPath).isFile();
  });
  return fileNames.map((fileName) => {
    return {
      params: {
        id: fileName.replace(/\.md$/, ''),
      },
    };
  });
}

export function getAllPosts(): BlogPostMeta[] {
  if (!fs.existsSync(postsDirectory)) return [];
  // Sadece .md dosyalarını al, klasörleri atla
  const fileNames = fs.readdirSync(postsDirectory).filter((fileName) => {
    const fullPath = path.join(postsDirectory, fileName);
    return fileName.endsWith('.md') && fs.statSync(fullPath).isFile();
  });
  const allPostsData = fileNames
    .map((fileName) => {
      const id = fileName.replace(/\.md$/, '');
      const fullPath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const matterResult = matter(fileContents);
      return {
        id,
        title: typeof matterResult.data.title === 'string' ? matterResult.data.title : 'Untitled',
        date: typeof matterResult.data.date === 'string' ? matterResult.data.date : '',
        excerpt: typeof matterResult.data.excerpt === 'string' ? matterResult.data.excerpt : '',
        tags: Array.isArray(matterResult.data.tags) ? matterResult.data.tags : [],
        readingTime: calculateReadingTime(matterResult.content),
      };
    })
    .filter((post) => post.title && post.title.trim() !== '');

  return allPostsData.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPostData(id: string): Promise<BlogPost> {
  const fullPath = path.join(postsDirectory, `${id}.md`);
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const matterResult = matter(fileContents);

  const processedContent = await remark()
    .use(remarkGfm)
    .use(html)
    .process(matterResult.content);
  const contentHtml = processedContent.toString();

  return {
    id,
    title: matterResult.data.title,
    date: matterResult.data.date,
    excerpt: matterResult.data.excerpt,
    tags: matterResult.data.tags || [],
    content: contentHtml,
    readingTime: calculateReadingTime(matterResult.content),
  };
}

export function getPostsByTag(tag: string): BlogPostMeta[] {
  const allPosts = getAllPosts();
  return allPosts.filter((post) => post.tags.includes(tag));
}

export function getAllTags(): string[] {
  const allPosts = getAllPosts();
  const tags = allPosts.flatMap((post) => post.tags);
  return Array.from(new Set(tags)).sort();
}

function calculateReadingTime(content: string): number {
  const wordsPerMinute = 200;
  const wordCount = content.split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
}

export function searchPosts(query: string): BlogPostMeta[] {
  const allPosts = getAllPosts();
  const lowercaseQuery = query.toLowerCase();
  
  return allPosts.filter((post) => {
    const searchableText = `${post.title} ${post.excerpt} ${post.tags.join(' ')}`.toLowerCase();
    return searchableText.includes(lowercaseQuery);
  });
}

export function getAllProjects(): ProjectMeta[] {
  const projectsDirectory = path.join(process.cwd(), 'content/projects');
  if (!fs.existsSync(projectsDirectory)) return [];
  const fileNames = fs.readdirSync(projectsDirectory);
  return fileNames.map((fileName) => {
    const slug = fileName.replace(/\.md$/, '');
    const fullPath = path.join(projectsDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const matterResult = matter(fileContents);
    return {
      slug,
      title: matterResult.data.title || '',
      description: matterResult.data.description || '',
      technologies: Array.isArray(matterResult.data.technologies) ? matterResult.data.technologies : [],
      github: matterResult.data.github || '',
      live: matterResult.data.live || '',
      image: matterResult.data.image || '',
    };
  });
} 