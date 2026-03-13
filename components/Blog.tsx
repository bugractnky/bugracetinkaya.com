import { useState } from 'react';
import { motion } from 'framer-motion';
import { BlogPostMeta } from '../utils/blog';
import Link from 'next/link';

interface BlogProps {
  posts: BlogPostMeta[];
}

export default function Blog({ posts }: BlogProps) {
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Get all unique tags
  const allTags = Array.from(new Set(posts.flatMap(post => post.tags))).sort();

  // Filter posts based on selected tag and search query
  const filteredPosts = posts.filter(post => {
    const matchesTag = selectedTag === 'all' || post.tags.includes(selectedTag);
    const matchesSearch = searchQuery === '' || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesTag && matchesSearch;
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full"
    >
      <div className="space-y-10">
        {/* Header */}
        <div>
          <h3 className="text-4xl md:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-blue-300 to-purple-300">
            Blog Posts
          </h3>
          <p className="text-gray-300 text-base md:text-lg">
            Thoughts on technology, development, and everything in between.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="block w-full space-y-6">
          {/* Search */}
          <div className="relative w-full group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-teal-500/30 to-blue-500/30 rounded-2xl blur opacity-0 group-focus-within:opacity-100 transition-opacity duration-300"></div>
            <div className="relative">
              <input
                type="text"
                placeholder="Search posts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-6 py-4 bg-black/60 backdrop-blur-sm border-2 border-white/10 rounded-2xl text-white placeholder-gray-400 caret-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-400/50 focus:border-teal-400/50 text-base font-medium shadow-xl transition-all duration-300"
                style={{ minHeight: 56 }}
              />
              <svg className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          {/* Tag Filter */}
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setSelectedTag('all')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                selectedTag === 'all'
                  ? 'bg-gradient-to-r from-teal-500 to-blue-500 text-white shadow-lg shadow-teal-500/30 border border-teal-400/30'
                  : 'bg-white/10 text-gray-300 hover:text-white hover:bg-white/20 border border-white/10 backdrop-blur-sm'
              }`}
            >
              All
            </button>
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                  selectedTag === tag
                    ? 'bg-gradient-to-r from-teal-500 to-blue-500 text-white shadow-lg shadow-teal-500/30 border border-teal-400/30'
                    : 'bg-white/10 text-gray-300 hover:text-white hover:bg-white/20 border border-white/10 backdrop-blur-sm'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Posts Grid */}
        {filteredPosts.length === 0 ? (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-teal-500/20 to-blue-500/20 mb-4">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-gray-400 text-lg font-medium">No posts found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {filteredPosts.map((post, idx) => (
              <motion.article
                key={post.id}
                className="relative group"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-teal-500/20 via-blue-500/20 to-purple-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative bg-gradient-to-br from-gray-800/60 via-gray-800/40 to-gray-900/60 backdrop-blur-xl border border-white/10 rounded-3xl p-6 lg:p-8 hover:border-white/20 transition-all duration-500 group-hover:shadow-2xl">
                  {/* Content */}
                  <div className="space-y-4 relative z-10">
                    {/* Meta */}
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400 font-medium">{formatDate((post as any).date)}</span>
                      <span className="px-3 py-1 rounded-full bg-white/10 text-gray-300 text-xs font-medium border border-white/10">
                        {post.readingTime} min read
                      </span>
                    </div>

                    {/* Title */}
                    <h4 className="text-xl lg:text-2xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-teal-300 group-hover:to-blue-300 transition-all duration-300">
                      {post.title}
                    </h4>

                    {/* Excerpt */}
                    <p className="text-gray-300 text-sm lg:text-base leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {post.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="bg-gradient-to-r from-white/15 to-white/10 text-white px-3 py-1 rounded-lg text-xs font-medium border border-white/10 backdrop-blur-sm"
                        >
                          {tag}
                        </span>
                      ))}
                      {post.tags.length > 3 && (
                        <span className="bg-gradient-to-r from-white/15 to-white/10 text-white px-3 py-1 rounded-lg text-xs font-medium border border-white/10 backdrop-blur-sm">
                          +{post.tags.length - 3}
                        </span>
                      )}
                    </div>

                    {/* Read More Button */}
                    <Link href={`/blog/${post.id}`} legacyBehavior>
                      <a className="inline-flex items-center space-x-2 text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-400 hover:from-teal-300 hover:to-blue-300 font-semibold text-sm group/link transition-all duration-300">
                        <span>Read more</span>
                        <svg
                          className="w-4 h-4 text-teal-400 group-hover/link:translate-x-1 transition-transform"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </a>
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
} 