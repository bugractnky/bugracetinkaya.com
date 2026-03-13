# Vercel Bot Koruması Konumları

## 🔍 Bot Koruması Nerede Olabilir?

### 1. **Security & Headers**
- Settings → Security
- "Rate Limiting" ayarları
- "DDoS Protection" ayarları

### 2. **Functions**
- Settings → Functions
- "Edge Functions" ayarları
- "Serverless Functions" ayarları

### 3. **Edge Config**
- Settings → Edge Config
- Bot detection ayarları

### 4. **Analytics**
- Settings → Analytics
- Bot filtering ayarları

## 🚨 Alternatif Çözüm: Middleware ile Bypass

Eğer Vercel Dashboard'da bot koruması bulamazsanız, middleware ile LinkedIn bot'u bypass edelim:

```typescript
// middleware.ts dosyasını güncelleyin
import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  const userAgent = request.headers.get('user-agent') || '';
  
  // LinkedIn bot için bypass
  if (userAgent.includes('LinkedInBot')) {
    return NextResponse.next();
  }
  
  // Diğer bot koruması...
  return NextResponse.next();
}
```

## 🧪 Test Komutları

```bash
# 1. Mevcut middleware'i kontrol et
cat middleware.ts

# 2. LinkedIn bot test
curl -H "User-Agent: LinkedInBot/1.0" https://www.bugracetinkaya.com/

# 3. robots.txt test
curl https://www.bugracetinkaya.com/robots.txt
```
