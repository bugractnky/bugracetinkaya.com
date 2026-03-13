import type { NextApiRequest, NextApiResponse } from 'next'
import { hasValidN8nApiKey } from '@/lib/agent/auth'
import { readPolicyDataset } from '@/lib/agent/storage'
import { ensureNormalizedPolicyRecord } from '@/lib/agent/types'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader('Cache-Control', 'no-store')

  if (req.method !== 'GET') {
    return res.status(405).json({ success: false, message: 'Method not allowed.' })
  }

  try {
    if (!hasValidN8nApiKey(req)) {
      return res.status(401).json({ success: false, message: 'Geçersiz API anahtarı.' })
    }

    const dataset = await readPolicyDataset()

    return res.status(200).json({
      success: true,
      updatedAt: dataset?.updatedAt || null,
      count: dataset?.count || 0,
      data: dataset?.data.map((record) => ensureNormalizedPolicyRecord(record)) || [],
    })
  } catch (error) {
    console.error('Policy data API error:', error)
    return res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : 'Poliçe verisi okunamadı.',
    })
  }
}
