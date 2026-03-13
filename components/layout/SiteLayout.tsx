import Link from 'next/link'
import { useRouter } from 'next/router'
import { Container } from '../ui/Container'
import { cn } from '../ui/cn'

export function SiteLayout({
  children,
  variant = 'default',
}: {
  children: React.ReactNode
  variant?: 'default' | 'minimal'
}) {
  const router = useRouter()
  const isAgentRoute = router.pathname.startsWith('/acente-')

  return (
    <div className="min-h-screen text-white">
      <header
        className={cn(
          'sticky top-0 z-50 border-b border-white/10 bg-black/30 backdrop-blur-xl',
          variant === 'minimal' && 'bg-black/15'
        )}
      >
        <Container className="h-16 flex items-center justify-between">
          <Link
            href="/"
            className="font-semibold tracking-tight text-white hover:text-white/90"
            aria-label="Home"
          >
            Buğra Çetinkaya
          </Link>

          {isAgentRoute ? (
            <div className="hidden sm:flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-white/55">
              Acente Alanı
            </div>
          ) : (
            <nav className="hidden sm:flex items-center gap-1 text-sm">
              <Link
                href="/?tab=projects"
                className={cn(
                  'px-3 py-2 rounded-lg text-white/70 hover:text-white hover:bg-white/5',
                  router.asPath.includes('tab=projects') && 'text-white bg-white/10'
                )}
              >
                Projects
              </Link>
              <Link
                href="/?tab=blog"
                className={cn(
                  'px-3 py-2 rounded-lg text-white/70 hover:text-white hover:bg-white/5',
                  router.asPath.includes('tab=blog') && 'text-white bg-white/10'
                )}
              >
                Blog
              </Link>
              <Link
                href="/ai-chat"
                className={cn(
                  'px-3 py-2 rounded-lg text-white/70 hover:text-white hover:bg-white/5',
                  router.pathname === '/ai-chat' && 'text-white bg-white/10'
                )}
              >
                AI Chat
              </Link>
              <Link
                href="/live-coding"
                className={cn(
                  'px-3 py-2 rounded-lg text-white/70 hover:text-white hover:bg-white/5',
                  router.pathname === '/live-coding' && 'text-white bg-white/10'
                )}
              >
                Live Coding
              </Link>
            </nav>
          )}
        </Container>
      </header>

      <main>{children}</main>

      <footer className="border-t border-white/10 mt-16">
        <Container className="py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="text-sm text-white/70">
            <div className="text-white font-semibold">Buğra Çetinkaya</div>
            <div className="mt-1">© 2024 All rights reserved</div>
          </div>
          <div className="text-xs text-white/50">
            Built with Next.js · Tailwind · Framer Motion
          </div>
        </Container>
      </footer>
    </div>
  )
}
