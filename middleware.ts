import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { setSecurityHeaders } from './utils/securityHeaders'

// Basit bot User-Agent listesi
const BOT_UA = [
  /bot/i,
  /spider/i,
  /crawl/i,
  /wget/i,
  /curl/i,
  /python-requests/i,
  /scrapy/i,
  /httpclient/i,
]

// İzin verilen botlar (sosyal medya botları)
const ALLOWED_BOTS = [
  /LinkedInBot/i,
  /LinkedInBot\/1\.0/i,
  /LinkedInBot\/2\.0/i,
  /LinkedInBot\/3\.0/i,
  /LinkedInBot\/4\.0/i,
  /LinkedInBot\/5\.0/i,
  /LinkedInBot\/6\.0/i,
  /LinkedInBot\/7\.0/i,
  /LinkedInBot\/8\.0/i,
  /LinkedInBot\/9\.0/i,
  /LinkedInBot\/10\.0/i,
  /LinkedInBot\/11\.0/i,
  /LinkedInBot\/12\.0/i,
  /LinkedInBot\/13\.0/i,
  /LinkedInBot\/14\.0/i,
  /LinkedInBot\/15\.0/i,
  /LinkedInBot\/16\.0/i,
  /LinkedInBot\/17\.0/i,
  /LinkedInBot\/18\.0/i,
  /LinkedInBot\/19\.0/i,
  /LinkedInBot\/20\.0/i,
  /Twitterbot/i,
  /facebookexternalhit/i,
  /WhatsApp/i,
  /Slackbot/i,
  /TelegramBot/i,
]

// Basit IP rate limit (memory tabanlı, prod için Redis önerilir)
const ipHits: Record<string, { count: number; last: number }> = {}
const RATE_LIMIT = 100 // 100 istek
const WINDOW = 60 * 1000 // 1 dakika

export function middleware(request: NextRequest) {
  const ua = request.headers.get('user-agent') || ''
  
  // İzin verilen botları kontrol et
  if (ALLOWED_BOTS.some((re) => re.test(ua))) {
    const response = NextResponse.next()
    return setSecurityHeaders(request, response)
  }
  
  // Diğer botları engelle
  if (BOT_UA.some((re) => re.test(ua))) {
    const res = new NextResponse('Bot erişimi engellendi', { status: 403 })
    return setSecurityHeaders(request, res)
  }

  // IP rate limit
  const ip = request.ip || request.headers.get('x-forwarded-for') || 'unknown'
  const now = Date.now()
  if (!ipHits[ip]) ipHits[ip] = { count: 1, last: now }
  else {
    if (now - ipHits[ip].last < WINDOW) {
      ipHits[ip].count++
      if (ipHits[ip].count > RATE_LIMIT) {
        const res = new NextResponse('Çok fazla istek, lütfen bekleyin.', { status: 429 })
        return setSecurityHeaders(request, res)
      }
    } else {
      ipHits[ip] = { count: 1, last: now }
    }
  }

  const response = NextResponse.next()
  return setSecurityHeaders(request, response)
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.png|.*\\.jpg|.*\\.jpeg|.*\\.gif|.*\\.svg|.*\\.ico|.*\\.webp).*)',
  ],
} 