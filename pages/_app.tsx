import type { AppProps } from 'next/app'
import { useRouter } from 'next/router'
import { useEffect } from 'react'
import '../styles/globals.css'
import 'react-vertical-timeline-component/style.min.css'
import { pageview, initGA } from '../utils/analytics'
import { SiteLayout } from '../components/layout/SiteLayout'

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter()

  useEffect(() => {
    // Initialize Google Analytics once on mount
    initGA()

    const handleRouteChange = (url: string) => {
      pageview(url)
    }

    router.events.on('routeChangeComplete', handleRouteChange)
    return () => {
      router.events.off('routeChangeComplete', handleRouteChange)
    }
  }, [router.events])

  if (router.pathname === '/') {
    return <Component {...pageProps} />
  }

  return (
    <div className="font-sans">
      <SiteLayout variant={router.pathname === '/terminal' ? 'minimal' : 'default'}>
        <Component {...pageProps} />
      </SiteLayout>
    </div>
  )
}
