import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from '../utils/i18n'
import TerminalGame from './TerminalGame'
import { Code, Bot, Video } from 'lucide-react'

interface NavigationProps {
  activeTab: string
  setActiveTab: (tab: string) => void
  onSecretTerminal?: () => void
}

export default function Navigation({ activeTab, setActiveTab, onSecretTerminal }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [showTerminal, setShowTerminal] = useState(false)
  const [showSecretAnim, setShowSecretAnim] = useState(false)
  const [matrixBuffer, setMatrixBuffer] = useState('')
  const { t, locale } = useTranslation()
  const router = typeof window !== 'undefined' ? require('next/router').useRouter() : null;
  const locales = ['en', 'tr', 'de', 'ru', 'es', 'fr']

  const flagMap: Record<string, string> = {
    en: '🇬🇧',
    tr: '🇹🇷',
    de: '🇩🇪',
    ru: '🇷🇺',
    es: '🇪🇸',
    fr: '🇫🇷',
  };

  const handleLocaleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newLocale = e.target.value
    if (router && newLocale !== locale) {
      router.replace(router.asPath, undefined, { locale: newLocale })
    }
  }

  // Klavyeden 'matrix' yazılırsa terminali aç
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (showTerminal) return;
      const next = (matrixBuffer + e.key).slice(-6)
      setMatrixBuffer(next)
      if (next.toLowerCase() === 'matrix') {
        if (onSecretTerminal) onSecretTerminal();
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [matrixBuffer, showTerminal, onSecretTerminal])

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-gradient-to-b from-black/90 via-black/80 to-black/60 backdrop-blur-xl border-b border-white/5 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20">
        <div className="flex-1 flex items-center justify-center md:justify-start">
          <a href="/" className="text-xl md:text-2xl font-bold tracking-tight text-white font-sans transition-all duration-300 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-teal-400 hover:via-blue-400 hover:to-purple-400 select-none relative group">
            <span className="relative z-10">BUĞRA ÇETİNKAYA</span>
            <span className="absolute inset-0 bg-gradient-to-r from-teal-400 via-blue-400 to-purple-400 opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300"></span>
          </a>
        </div>
        <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
          <button 
            onClick={() => setActiveTab('about')}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-300 relative group ${
              activeTab === 'about' 
                ? 'text-white bg-gradient-to-r from-teal-500/20 to-blue-500/20 border border-teal-400/30 shadow-lg shadow-teal-500/10' 
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            <span className="relative z-10">{t('about')}</span>
            {activeTab === 'about' && (
              <span className="absolute inset-0 bg-gradient-to-r from-teal-500/10 to-blue-500/10 rounded-lg blur"></span>
            )}
          </button>
          <button 
            onClick={() => setActiveTab('projects')}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-300 relative group ${
              activeTab === 'projects' 
                ? 'text-white bg-gradient-to-r from-teal-500/20 to-blue-500/20 border border-teal-400/30 shadow-lg shadow-teal-500/10' 
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            <span className="relative z-10">{t('projects')}</span>
            {activeTab === 'projects' && (
              <span className="absolute inset-0 bg-gradient-to-r from-teal-500/10 to-blue-500/10 rounded-lg blur"></span>
            )}
          </button>
          <button 
            onClick={() => setActiveTab('blog')}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-300 relative group ${
              activeTab === 'blog' 
                ? 'text-white bg-gradient-to-r from-teal-500/20 to-blue-500/20 border border-teal-400/30 shadow-lg shadow-teal-500/10' 
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            <span className="relative z-10">{t('blog')}</span>
            {activeTab === 'blog' && (
              <span className="absolute inset-0 bg-gradient-to-r from-teal-500/10 to-blue-500/10 rounded-lg blur"></span>
            )}
          </button>
          <a 
            href="/ai-chat"
            className="px-4 py-2 rounded-lg text-white/70 hover:text-white hover:bg-white/5 font-medium text-sm transition-all duration-300"
          >
            Hakkımda
          </a>
          <a 
            href="/live-coding"
            className="px-4 py-2 rounded-lg text-white/70 hover:text-white hover:bg-white/5 font-medium text-sm transition-all duration-300"
          >
            Live Coding
          </a>
          <a 
            href="#contact" 
            className="px-4 py-2 rounded-lg text-white/70 hover:text-white hover:bg-white/5 font-medium text-sm transition-all duration-300"
          >
            {t('contact')}
          </a>
          
          <select
            value={locale || 'en'}
            onChange={handleLocaleChange}
            className="ml-2 bg-black/40 backdrop-blur-sm text-white border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400/50 focus:border-teal-400/50 transition-all duration-300 hover:bg-white/5"
            aria-label="Select language"
          >
            {locales.map((loc) => (
              <option key={loc} value={loc} className="bg-gray-900">
                {flagMap[loc]} {loc.toUpperCase()}
              </option>
            ))}
          </select>

        </div>
        <button
          className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-all duration-300"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="menüyü aç"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="md:hidden bg-gradient-to-b from-black/98 via-black/95 to-black/98 backdrop-blur-xl border-t border-white/10 px-6 pb-6 pt-4 shadow-2xl"
          >
            <div className="flex flex-col space-y-2">
              <button 
                onClick={() => {
                  setActiveTab('about')
                  setIsMenuOpen(false)
                }}
                className={`text-left px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                  activeTab === 'about' 
                    ? 'text-white bg-gradient-to-r from-teal-500/20 to-blue-500/20 border border-teal-400/30' 
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                {t('about')}
              </button>
              <button 
                onClick={() => {
                  setActiveTab('projects')
                  setIsMenuOpen(false)
                }}
                className={`text-left px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                  activeTab === 'projects' 
                    ? 'text-white bg-gradient-to-r from-teal-500/20 to-blue-500/20 border border-teal-400/30' 
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                {t('projects')}
              </button>
              <button 
                onClick={() => {
                  setActiveTab('blog')
                  setIsMenuOpen(false)
                }}
                className={`text-left px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                  activeTab === 'blog' 
                    ? 'text-white bg-gradient-to-r from-teal-500/20 to-blue-500/20 border border-teal-400/30' 
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                {t('blog')}
              </button>
              <a 
                href="/ai-chat"
                onClick={() => setIsMenuOpen(false)}
                className="text-left px-4 py-3 rounded-lg text-white/80 hover:text-white hover:bg-white/10 font-medium transition-all duration-300"
              >
                Hakkımda
              </a>
              <a 
                href="/live-coding"
                onClick={() => setIsMenuOpen(false)}
                className="text-left px-4 py-3 rounded-lg text-white/80 hover:text-white hover:bg-white/10 font-medium transition-all duration-300"
              >
                Live Coding
              </a>
              <a 
                href="#contact" 
                className="text-left px-4 py-3 rounded-lg text-white/80 hover:text-white hover:bg-white/10 font-medium transition-all duration-300"
              >
                {t('contact')}
              </a>
              
              <select
                value={locale || 'en'}
                onChange={handleLocaleChange}
                className="mt-2 bg-black/40 backdrop-blur-sm text-white border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400/50 focus:border-teal-400/50 transition-all duration-300"
                aria-label="Select language"
              >
                {locales.map((loc) => (
                  <option key={loc} value={loc} className="bg-gray-900">
                    {flagMap[loc]} {loc.toUpperCase()}
                  </option>
                ))}
              </select>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      
    </nav>
  )
} 