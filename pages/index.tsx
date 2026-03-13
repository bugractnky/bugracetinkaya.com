import Head from 'next/head'
import type { GetStaticProps } from 'next'

import { About, Blog, Contact, Experience, Hero, Navbar, Tech, Works, StarsCanvas } from '../components/three'
import { getAllPosts, type BlogPostMeta } from '../utils/blog'

export default function Home({ posts }: { posts: BlogPostMeta[] }) {
  return (
    <>
      <Head>
        <title>Buğra Çetinkaya - Portfolio</title>
        <meta
          name="description"
          content="Buğra Çetinkaya - software developer portfolio with projects, experience, and contact information."
        />
      </Head>

      <div className="relative z-0 bg-primary">
        <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
          <Navbar />
          <Hero />
        </div>
        <About />
        <Experience />
        <Tech />
        <Works />
        <Blog posts={posts} />
        <div className="relative z-0">
          <Contact />
          <StarsCanvas />
        </div>
      </div>
    </>
  )
}

export const getStaticProps: GetStaticProps<{ posts: BlogPostMeta[] }> = async () => {
  const posts = getAllPosts()
  return {
    props: {
      posts,
    },
  }
}
