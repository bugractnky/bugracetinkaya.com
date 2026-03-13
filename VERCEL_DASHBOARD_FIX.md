# 🚨 VERCEL DASHBOARD AYARLARI GEREKLİ

## Sorun
Vercel'de "Bot Protection" aktif ve LinkedIn bot'u engelliyor.

## Çözüm Adımları

### 1. Vercel Dashboard'a Gidin
- https://vercel.com/dashboard adresine gidin
- `bugracetinkaya-com` projenizi seçin

### 2. Security Ayarlarını Değiştirin
- **Settings** → **Security** sekmesine gidin
- **Bot Protection** → **OFF** yapın
- **Rate Limiting** → Normal seviyede bırakın

### 3. Alternatif: Edge Functions ile Bot Whitelist
Eğer Bot Protection'ı kapatmak istemiyorsanız:

```javascript
// middleware.ts dosyasına ekleyin
export function middleware(request: NextRequest) {
  const userAgent = request.headers.get('user-agent') || '';
  
  // LinkedIn bot için bypass
  if (userAgent.includes('LinkedInBot')) {
    return NextResponse.next();
  }
  
  // Diğer bot koruması...
}
```

## Hızlı Test
Ayar yaptıktan sonra:
```bash
curl https://www.bugracetinkaya.com/robots.txt
```

Artık robots.txt içeriğini görmelisiniz!

## LinkedIn Test
1. https://www.linkedin.com/post-inspector/ adresine gidin
2. Blog URL'nizi test edin
3. Artık 403 hatası görmemelisiniz

## Beklenen Sonuç
- ✅ robots.txt → LinkedIn bot izinleri
- ✅ LinkedIn bot erişimi → 200 OK
- ✅ LinkedIn paylaşımı → Zengin önizleme
