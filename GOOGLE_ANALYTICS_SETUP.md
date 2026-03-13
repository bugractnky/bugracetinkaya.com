# Google Analytics Kurulum Rehberi

Bu proje Google Analytics 4 (GA4) ile entegre edilmiştir. Aşağıdaki adımları takip ederek analytics'i aktif hale getirebilirsiniz.

## 1. Google Analytics Hesabı Oluşturma

1. [Google Analytics](https://analytics.google.com/) adresine gidin
2. "Start measuring" butonuna tıklayın
3. Hesap adı olarak "Bugra Cetinkaya Portfolio" girin
4. Property adı olarak "Portfolio Website" girin
5. Reporting time zone olarak "Turkey" seçin
6. Currency olarak "Turkish Lira (TRY)" seçin
7. "Next" butonuna tıklayın

## 2. Property Ayarları

1. Business size: "Small" seçin
2. How do you plan to use Google Analytics: "Portfolio website" seçin
3. "Create" butonuna tıklayın

## 3. Data Stream Oluşturma

1. "Web" seçeneğini seçin
2. Website URL: `https://bugracetinkaya.com` (veya domain adresiniz)
3. Stream name: "Portfolio Website"
4. "Create stream" butonuna tıklayın

## 4. Measurement ID'yi Alma

1. Oluşturulan stream'e tıklayın
2. "Measurement ID" kısmından ID'yi kopyalayın (G-XXXXXXXXXX formatında)

## 5. Environment Variable Ekleme

Proje root dizininde `.env.local` dosyası oluşturun:

```bash
# Google Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

`G-XXXXXXXXXX` yerine kendi Measurement ID'nizi yazın.

## 6. Test Etme

1. Projeyi yeniden başlatın: `npm run dev`
2. Tarayıcıda Developer Tools'u açın
3. Network sekmesinde `google-analytics` isteklerini kontrol edin
4. Google Analytics dashboard'unda real-time verileri kontrol edin

## Takip Edilen Event'ler

- **Sayfa Görüntülemeleri**: Her sayfa değişikliğinde
- **Tab Değişiklikleri**: About/Projects tab'ları arasında geçiş
- **Buton Tıklamaları**: Önemli butonlara tıklamalar
- **Proje Görüntülemeleri**: Proje detaylarına giriş

## Özel Event'ler Ekleme

Yeni event'ler eklemek için `utils/analytics.ts` dosyasına fonksiyonlar ekleyebilirsiniz:

```typescript
export const trackCustomEvent = (eventName: string, parameters?: Record<string, any>) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, parameters)
  }
}
```

## Google Analytics Dashboard'da Görebileceğiniz Veriler

- **Real-time**: Şu anda sitede olan kullanıcılar
- **Audience**: Ziyaretçi demografisi, lokasyon, cihaz bilgileri
- **Acquisition**: Ziyaretçilerin hangi kaynaklardan geldiği
- **Behavior**: Hangi sayfaların en çok ziyaret edildiği
- **Conversions**: Hedeflenen aksiyonlar (contact form doldurma, proje görüntüleme)

## Önemli Notlar

- Google Analytics verilerinin görünmesi 24-48 saat sürebilir
- Real-time veriler anında görünür
- GDPR uyumluluğu için cookie consent banner'ı eklemeniz önerilir
- Production'da environment variable'ı doğru şekilde ayarladığınızdan emin olun 