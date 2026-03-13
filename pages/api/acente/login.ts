import type { NextApiRequest, NextApiResponse } from 'next'
import { setAgentSessionCookie, validateAgentCredentials } from '@/lib/agent/auth'

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader('Cache-Control', 'no-store')

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed.' })
  }

  try {
    const username = typeof req.body?.username === 'string' ? req.body.username : ''
    const password = typeof req.body?.password === 'string' ? req.body.password : ''

    if (!username || !password) {
      return res.status(400).json({ success: false, message: 'Kullanıcı adı ve şifre zorunludur.' })
    }

    if (!validateAgentCredentials(username, password)) {
      return res.status(401).json({ success: false, message: 'Kullanıcı adı veya şifre hatalı.' })
    }

    setAgentSessionCookie(res, username.trim())
    return res.status(200).json({ success: true })
  } catch (error) {
    console.error('Agent login error:', error)
    return res.status(500).json({ success: false, message: 'Acente girişi yapılandırması eksik.' })
  }
}
