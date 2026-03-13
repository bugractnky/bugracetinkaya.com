import { motion } from 'framer-motion'
import Link from 'next/link'

import { styles } from './styles'
import SectionWrapper from './SectionWrapper'
import { fadeIn, textVariant } from './motion'
import type { BlogPostMeta } from '../../utils/blog'

const tagGradients = ['blue-text-gradient', 'green-text-gradient', 'pink-text-gradient']

const Blog = ({ posts }: { posts: BlogPostMeta[] }) => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Latest writing</p>
        <h2 className={styles.sectionHeadText}>Blog.</h2>
      </motion.div>

      <div className="w-full flex">
        <motion.p
          variants={fadeIn('', '', 0.1, 1)}
          className="mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]"
        >
          Notes and deep dives on software engineering, systems, and the work that keeps me curious.
        </motion.p>
      </div>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7">
        {posts.map((post, index) => (
          <motion.div
            key={post.id}
            variants={fadeIn('up', 'spring', index * 0.2, 0.75)}
            className="bg-tertiary rounded-2xl p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-sm text-secondary">
                <span>{new Date(post.date).toLocaleDateString('en-US')}</span>
                <span>{post.readingTime} min read</span>
              </div>
              <h3 className="text-white text-[22px] font-bold mt-4">{post.title}</h3>
              <p className="mt-3 text-secondary text-[15px] leading-[26px]">{post.excerpt}</p>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {post.tags.map((tag, tagIndex) => (
                <span
                  key={`${post.id}-${tag}`}
                  className={`text-[14px] ${tagGradients[tagIndex % tagGradients.length]}`}
                >
                  #{tag}
                </span>
              ))}
            </div>

            <div className="mt-6">
              <Link
                href={`/blog/${post.id}`}
                className="text-white font-semibold hover:text-secondary transition-colors"
              >
                Read more →
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </>
  )
}

export default SectionWrapper(Blog, 'blog')
