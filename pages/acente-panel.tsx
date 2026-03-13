import Head from 'next/head'
import type { GetServerSideProps, InferGetServerSidePropsType } from 'next'
import { AgentDashboard } from '@/components/agent/AgentDashboard'
import { Container } from '@/components/ui/Container'
import { AGENT_SESSION_COOKIE, isAgentSessionValid } from '@/lib/agent/auth'
import { getPolicyStorageDriver, readPolicyDataset, toPolicyDatasetSummary } from '@/lib/agent/storage'

export default function AcentePanelPage({
  summary,
  storageDriver,
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
  return (
    <>
      <Head>
        <title>Acente Paneli</title>
        <meta name="robots" content="noindex,nofollow" />
      </Head>

      <section className="relative overflow-hidden py-12 sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.16),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(34,197,94,0.12),transparent_35%)]" />
        <Container className="relative">
          <AgentDashboard initialSummary={summary} storageDriver={storageDriver} />
        </Container>
      </section>
    </>
  )
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  context.res.setHeader('Cache-Control', 'private, no-store, max-age=0')

  if (!isAgentSessionValid(context.req.cookies[AGENT_SESSION_COOKIE])) {
    return {
      redirect: {
        destination: '/acente-giris',
        permanent: false,
      },
    }
  }

  const dataset = await readPolicyDataset()

  return {
    props: {
      summary: toPolicyDatasetSummary(dataset),
      storageDriver: getPolicyStorageDriver(),
    },
  }
}
