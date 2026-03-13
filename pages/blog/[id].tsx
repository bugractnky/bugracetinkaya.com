import { useState, useEffect } from 'react';
import { GetStaticPaths, GetStaticProps } from 'next';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Clock, Tag, Share2, Copy, Check } from 'lucide-react';
import { getAllPostIds, getPostData, BlogPost } from '../../utils/blog';
import Head from 'next/head';
import { Container } from '../../components/ui/Container'
import { Card, CardContent, CardHeader } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { cn } from '../../components/ui/cn'

interface BlogPostPageProps {
  post: BlogPost;
}

export default function BlogPostPage({ post }: BlogPostPageProps) {
  const router = useRouter();
  const [copySuccess, setCopySuccess] = useState(false);
  const [shareSuccess, setShareSuccess] = useState(false);
  const [shareUrls, setShareUrls] = useState({ twitter: '', linkedin: '', facebook: '' });
  const [currentUrl, setCurrentUrl] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const url = window.location.href;
      setCurrentUrl(url);
      setShareUrls({
        twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(url)}`,
        linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      });
    }
  }, [post.title]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = window.location.href;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: post.title,
          text: post.excerpt,
          url: window.location.href,
        });
        setShareSuccess(true);
        setTimeout(() => setShareSuccess(false), 2000);
      } catch (err) {
        console.log('Share cancelled or failed');
      }
    } else {
      // Fallback: copy to clipboard
      handleCopyLink();
    }
  };

  return (
    <>
      <Head>
        <title>{post.title}</title>
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://www.bugracetinkaya.com/blog/${post.id}`} />
        <meta property="og:image" content="https://www.bugracetinkaya.com/assets/mainframe_bilesenlerinin_ortalama_gecikme_suresi.png" />
        <meta property="og:site_name" content="Bugra Cetinkaya" />
        <meta property="article:author" content="Bugra Cetinkaya" />
        <meta property="article:published_time" content={post.date} />
        <meta property="article:section" content="Technology" />
        {post.tags.map((tag) => (
          <meta key={tag} property="article:tag" content={tag} />
        ))}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={post.title} />
        <meta name="twitter:description" content={post.excerpt} />
        <meta name="twitter:image" content="https://www.bugracetinkaya.com/assets/mainframe_bilesenlerinin_ortalama_gecikme_suresi.png" />
      </Head>
      <main>
        <Container className="py-10">
          <div className="flex items-center justify-between gap-4">
            <Button variant="secondary" onClick={() => router.back()}>
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
            <div className="text-xs text-white/40">/{post.id}</div>
          </div>

          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Card className="mt-6 overflow-hidden">
              <CardHeader className="space-y-4">
                <div className="flex flex-wrap items-center gap-3 text-sm text-white/60">
                  <div className="inline-flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(post.date)}</span>
                  </div>
                  <div className="inline-flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>{post.readingTime} min read</span>
                  </div>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white">
                  {post.title}
                </h1>
                <p className="text-lg text-white/70 leading-relaxed">{post.excerpt}</p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs text-white/70"
                    >
                      <Tag className="w-3.5 h-3.5" />
                      {tag}
                    </span>
                  ))}
                </div>
              </CardHeader>

              <CardContent>
                <div
                  className={cn(
                    'prose prose-invert prose-lg max-w-none',
                    'prose-headings:tracking-tight prose-headings:font-black',
                    'prose-a:text-white prose-a:decoration-white/30 hover:prose-a:decoration-white/60'
                  )}
                  dangerouslySetInnerHTML={{ __html: post.content }}
                  style={
                    {
                      '--tw-prose-body': '#d1d5db',
                      '--tw-prose-headings': '#ffffff',
                      '--tw-prose-links': '#ffffff',
                      '--tw-prose-bold': '#ffffff',
                      '--tw-prose-counters': '#9ca3af',
                      '--tw-prose-bullets': '#6b7280',
                      '--tw-prose-hr': '#374151',
                      '--tw-prose-quotes': '#f3f4f6',
                      '--tw-prose-quote-borders': '#374151',
                      '--tw-prose-captions': '#9ca3af',
                      '--tw-prose-code': '#ffffff',
                      '--tw-prose-pre-code': '#d1d5db',
                      '--tw-prose-pre-bg': 'rgba(0,0,0,0.35)',
                      '--tw-prose-th-borders': '#334155',
                      '--tw-prose-td-borders': '#334155',
                    } as React.CSSProperties
                  }
                />
              </CardContent>
            </Card>

            <Card className="mt-6">
              <CardContent className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-white font-semibold">Share</div>
                  <div className="text-sm text-white/60">Send it to a friend or save it for later.</div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button variant="primary" onClick={handleShare}>
                    <Share2 className="w-4 h-4" />
                    {shareSuccess ? 'Shared' : 'Share'}
                  </Button>
                  <Button variant="secondary" onClick={handleCopyLink}>
                    {copySuccess ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copySuccess ? 'Copied' : 'Copy link'}
                  </Button>
                  {shareUrls.twitter && (
                    <a
                      href={shareUrls.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center h-11 px-4 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.06] transition-colors text-sm font-semibold text-white"
                    >
                      X
                    </a>
                  )}
                  {shareUrls.linkedin && (
                    <a
                      href={shareUrls.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center h-11 px-4 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.06] transition-colors text-sm font-semibold text-white"
                    >
                      in
                    </a>
                  )}
                  {shareUrls.facebook && (
                    <a
                      href={shareUrls.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center h-11 px-4 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.06] transition-colors text-sm font-semibold text-white"
                    >
                      f
                    </a>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </Container>
      </main>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async (context) => {
  const paths = [];
  const ids = getAllPostIds();
  const locales = context.locales || ['en'];
  for (const locale of locales) {
    for (const idObj of ids) {
      paths.push({ params: idObj.params, locale });
    }
  }
  return {
    paths,
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<BlogPostPageProps> = async ({ params }) => {
  const post = await getPostData(params?.id as string);
  return {
    props: {
      post,
    },
  };
}; 