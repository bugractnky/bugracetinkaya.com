/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  i18n: {
    locales: ['en', 'tr', 'de', 'ru', 'es', 'fr'],
    defaultLocale: 'en',
  },
  images: {
    formats: ['image/webp'],
    domains: [], // Eğer dış kaynak kullanılıyorsa buraya eklenmeli
  },
}

module.exports = nextConfig 