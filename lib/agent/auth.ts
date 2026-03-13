import type { NextApiRequest, NextApiResponse } from 'next'
import { createHash, createHmac, timingSafeEqual } from 'node:crypto'

export const AGENT_SESSION_COOKIE = 'acente_session'
const SESSION_DURATION_SECONDS = 60 * 60 * 12

type SessionPayload = {
  username: string
  exp: number
}

function getRequiredEnv(name: 'ACENTE_USERNAME' | 'ACENTE_PASSWORD') {
  const value = process.env[name]

  if (!value) {
    throw new Error(`${name} env değişkeni tanımlı değil.`)
  }

  return value
}

function getSessionSecret() {
  if (process.env.ACENTE_SESSION_SECRET) {
    return process.env.ACENTE_SESSION_SECRET
  }

  const username = process.env.ACENTE_USERNAME || ''
  const password = process.env.ACENTE_PASSWORD || ''
  const apiKey = process.env.N8N_API_KEY || ''

  if (!username || !password) {
    throw new Error('Session secret üretmek için acente bilgileri eksik.')
  }

  return createHash('sha256')
    .update(`${username}:${password}:${apiKey}:acente-session`)
    .digest('hex')
}

function signValue(value: string) {
  return createHmac('sha256', getSessionSecret()).update(value).digest('base64url')
}

function serializeCookie(name: string, value: string, maxAge: number) {
  const attributes = [
    `${name}=${value}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Strict',
    `Max-Age=${maxAge}`,
  ]

  if (process.env.NODE_ENV === 'production') {
    attributes.push('Secure')
  }

  return attributes.join('; ')
}

function safeEqual(left: string, right: string) {
  const leftBuffer = Buffer.from(left)
  const rightBuffer = Buffer.from(right)

  if (leftBuffer.length !== rightBuffer.length) {
    return false
  }

  return timingSafeEqual(leftBuffer, rightBuffer)
}

function decodeSessionPayload(payload: string): SessionPayload | null {
  try {
    return JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as SessionPayload
  } catch {
    return null
  }
}

export function createAgentSessionToken(username: string) {
  const payload = Buffer.from(
    JSON.stringify({
      username,
      exp: Date.now() + SESSION_DURATION_SECONDS * 1000,
    } satisfies SessionPayload)
  ).toString('base64url')

  return `${payload}.${signValue(payload)}`
}

export function validateAgentCredentials(username: string, password: string) {
  const expectedUsername = getRequiredEnv('ACENTE_USERNAME')
  const expectedPassword = getRequiredEnv('ACENTE_PASSWORD')

  return safeEqual(username.trim(), expectedUsername) && safeEqual(password, expectedPassword)
}

export function isAgentSessionValid(token?: string | null) {
  if (!token) {
    return false
  }

  const [payload, signature] = token.split('.')

  if (!payload || !signature) {
    return false
  }

  if (!safeEqual(signature, signValue(payload))) {
    return false
  }

  const decoded = decodeSessionPayload(payload)

  if (!decoded) {
    return false
  }

  const expectedUsername = process.env.ACENTE_USERNAME

  return Boolean(expectedUsername && decoded.username === expectedUsername && decoded.exp > Date.now())
}

export function setAgentSessionCookie(res: NextApiResponse, username: string) {
  res.setHeader('Set-Cookie', serializeCookie(AGENT_SESSION_COOKIE, createAgentSessionToken(username), SESSION_DURATION_SECONDS))
}

export function clearAgentSessionCookie(res: NextApiResponse) {
  res.setHeader('Set-Cookie', serializeCookie(AGENT_SESSION_COOKIE, '', 0))
}

export function ensureAgentAuth(req: NextApiRequest, res: NextApiResponse) {
  if (!isAgentSessionValid(req.cookies[AGENT_SESSION_COOKIE])) {
    res.status(401).json({ success: false, message: 'Yetkisiz erişim.' })
    return false
  }

  return true
}

export function getApiKeyFromRequest(req: NextApiRequest) {
  const bearer = req.headers.authorization?.startsWith('Bearer ')
    ? req.headers.authorization.slice(7)
    : null
  const headerKey = req.headers['x-api-key']
  const queryKey = typeof req.query.key === 'string' ? req.query.key : null

  return typeof headerKey === 'string' ? headerKey : bearer || queryKey
}

export function hasValidN8nApiKey(req: NextApiRequest) {
  const expectedApiKey = process.env.N8N_API_KEY

  if (!expectedApiKey) {
    throw new Error('N8N_API_KEY env değişkeni tanımlı değil.')
  }

  const providedApiKey = getApiKeyFromRequest(req)

  return Boolean(providedApiKey && safeEqual(providedApiKey, expectedApiKey))
}
