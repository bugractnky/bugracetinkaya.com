import Head from 'next/head'
import type { GetServerSideProps } from 'next'
import { Container } from '@/components/ui/Container'
import { AgentLoginForm } from '@/components/agent/AgentLoginForm'
import { AGENT_SESSION_COOKIE, isAgentSessionValid } from '@/lib/agent/auth'

export default function AcenteGirisPage() {
  return (
    <>
      <Head>
        <title>Acente Girişi</title>
        <meta name="robots" content="noindex,nofollow" />
      </Head>

      <section className="relative overflow-hidden py-16 sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(14,165,233,0.18),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(16,185,129,0.12),transparent_35%)]" />
        <Container className="relative max-w-2xl">
          <AgentLoginForm />
        </Container>
      </section>
    </>
  )
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  context.res.setHeader('Cache-Control', 'private, no-store, max-age=0')

  if (isAgentSessionValid(context.req.cookies[AGENT_SESSION_COOKIE])) {
    return {
      redirect: {
        destination: '/acente-panel',
        permanent: false,
      },
    }
  }

  return {
    props: {},
  }
}
