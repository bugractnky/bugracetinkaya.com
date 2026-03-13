import type { NextApiRequest, NextApiResponse } from 'next'
import { clearAgentSessionCookie } from '@/lib/agent/auth'

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader('Cache-Control', 'no-store')

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed.' })
  }

  clearAgentSessionCookie(res)
  return res.status(200).json({ success: true })
}
