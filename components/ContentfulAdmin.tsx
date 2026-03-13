import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  getAllBlogPosts, 
  getAllProjects, 
  getAbout, 
  getHero,
  BlogPost,
  Project,
  About,
  Hero
} from '../utils/contentful';

interface ContentfulAdminProps {
  isVisible: boolean;
  onClose: () => void;
}

export default function ContentfulAdmin({ isVisible, onClose }: ContentfulAdminProps) {
  const [activeTab, setActiveTab] = useState<'blog' | 'projects' | 'about' | 'hero'>('blog');
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [about, setAbout] = useState<About | null>(null);
  const [hero, setHero] = useState<Hero | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isVisible) {
      loadContent();
    }
  }, [isVisible, activeTab]);

  const loadContent = async () => {
    setIsLoading(true);
    try {
      switch (activeTab) {
        case 'blog':
          const posts = await getAllBlogPosts();
          setBlogPosts(posts);
          break;
        case 'projects':
          const projs = await getAllProjects();
          setProjects(projs);
          break;
        case 'about':
          const aboutData = await getAbout();
          setAbout(aboutData);
          break;
        case 'hero':
          const heroData = await getHero();
          setHero(heroData);
          break;
      }
    } catch (error) {
      console.error('Error loading content:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-gray-900 border border-white/20 rounded-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <h2 className="text-2xl font-bold text-white">Contentful Admin</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-white/10">
          {(['blog', 'projects', 'about', 'hero'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 text-sm font-medium transition-colors ${
                activeTab === tab
                  ? 'text-white border-b-2 border-teal-400'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-400"></div>
            </div>
          ) : (
            <>
              {/* Blog Posts */}
              {activeTab === 'blog' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-semibold text-white">Blog Posts ({blogPosts.length})</h3>
                    <a
                      href="https://app.contentful.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                    >
                      Manage in Contentful
                    </a>
                  </div>
                  <div className="grid gap-4">
                    {blogPosts.map((post) => (
                      <div key={post.id} className="bg-gray-800/50 border border-white/10 rounded-lg p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="text-white font-medium mb-2">{post.title}</h4>
                            <p className="text-gray-300 text-sm mb-2">{post.excerpt}</p>
                            <div className="flex items-center space-x-4 text-xs text-gray-400">
                              <span>{formatDate(post.publishedAt)}</span>
                              <span>{post.readingTime} min read</span>
                              <span>By {post.author}</span>
                            </div>
                            <div className="flex flex-wrap gap-1 mt-2">
                              {post.tags.map((tag) => (
                                <span key={tag} className="bg-white/10 text-white px-2 py-1 rounded text-xs">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Projects */}
              {activeTab === 'projects' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-semibold text-white">Projects ({projects.length})</h3>
                    <a
                      href="https://app.contentful.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                    >
                      Manage in Contentful
                    </a>
                  </div>
                  <div className="grid gap-4">
                    {projects.map((project) => (
                      <div key={project.id} className="bg-gray-800/50 border border-white/10 rounded-lg p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="text-white font-medium mb-2">{project.title}</h4>
                            <p className="text-gray-300 text-sm mb-2">{project.description}</p>
                            <div className="flex items-center space-x-4 text-xs text-gray-400 mb-2">
                              <span>{project.category}</span>
                              {project.featured && (
                                <span className="bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded">Featured</span>
                              )}
                            </div>
                            <div className="flex flex-wrap gap-1">
                              {project.technologies.map((tech) => (
                                <span key={tech} className="bg-white/10 text-white px-2 py-1 rounded text-xs">
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* About */}
              {activeTab === 'about' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-semibold text-white">About Section</h3>
                    <a
                      href="https://app.contentful.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                    >
                      Manage in Contentful
                    </a>
                  </div>
                  {about ? (
                    <div className="bg-gray-800/50 border border-white/10 rounded-lg p-4">
                      <h4 className="text-white font-medium mb-2">{about.title}</h4>
                      <p className="text-gray-300 text-sm mb-4">{about.content}</p>
                      <div className="space-y-2">
                        <h5 className="text-white font-medium">Skills ({about.skills.length})</h5>
                        <div className="flex flex-wrap gap-1">
                          {about.skills.map((skill) => (
                            <span key={skill} className="bg-white/10 text-white px-2 py-1 rounded text-xs">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <p className="text-gray-400">No about content found.</p>
                  )}
                </div>
              )}

              {/* Hero */}
              {activeTab === 'hero' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-semibold text-white">Hero Section</h3>
                    <a
                      href="https://app.contentful.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                    >
                      Manage in Contentful
                    </a>
                  </div>
                  {hero ? (
                    <div className="bg-gray-800/50 border border-white/10 rounded-lg p-4">
                      <h4 className="text-white font-medium mb-2">{hero.title}</h4>
                      <p className="text-gray-300 text-sm mb-2">{hero.subtitle}</p>
                      <p className="text-gray-300 text-sm mb-4">{hero.description}</p>
                      <div className="flex items-center space-x-4 text-sm">
                        <span className="text-gray-400">CTA: {hero.ctaText}</span>
                        <span className="text-gray-400">Link: {hero.ctaLink}</span>
                      </div>
                    </div>
                  ) : (
                    <p className="text-gray-400">No hero content found.</p>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
} 