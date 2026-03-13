import { motion } from 'framer-motion';
import ScrollAnimations from './ScrollAnimations';
import { useTranslation } from '../utils/i18n'

export default function Hero() {
  const { t } = useTranslation()

  return (
    <ScrollAnimations>
      <section className="pt-40 pb-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto flex flex-col items-start relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full relative z-10"
        >
          <div className="absolute -top-20 -left-20 w-96 h-96 bg-gradient-to-r from-teal-500/20 to-blue-500/20 rounded-full blur-3xl opacity-50 animate-pulse"></div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-8 tracking-tight leading-[0.95]">
              <span className="block bg-gradient-to-r from-white via-gray-100 to-gray-200 bg-clip-text text-transparent drop-shadow-2xl">
                Hi, I'm Buğra
              </span>
              <span className="block mt-2 bg-gradient-to-r from-teal-400 via-blue-400 to-purple-400 bg-clip-text text-transparent animate-gradient-x">
                Çetinkaya
              </span>
            </h1>
          </motion.div>
          
          <motion.p
            className="text-xl md:text-2xl lg:text-3xl text-gray-200 mb-10 max-w-4xl leading-relaxed font-light"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {t('heroDescription')}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-blue-300 font-semibold"> {t('sendMessage')}</span>
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-wrap items-center gap-6"
          >
            <div className="flex items-center space-x-3 px-4 py-2 rounded-full bg-gradient-to-r from-teal-500/10 to-blue-500/10 border border-teal-400/20 backdrop-blur-sm">
              <div className="relative">
                <div className="w-3 h-3 bg-teal-400 rounded-full animate-ping absolute"></div>
                <div className="w-3 h-3 bg-teal-400 rounded-full relative"></div>
              </div>
              <span className="text-sm font-medium text-gray-200">{t('availableForOpportunities')}</span>
            </div>
            <div className="hidden md:flex items-center space-x-3 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10">
              <div className="w-1.5 h-1.5 bg-gray-400 rounded-full"></div>
              <span className="text-gray-300 text-sm font-medium">{t('studentTitle')}</span>
              <div className="w-1.5 h-1.5 bg-gray-400 rounded-full"></div>
              <span className="text-gray-300 text-sm font-medium">{t('university')}</span>
            </div>
          </motion.div>
        </motion.div>
      </section>
    </ScrollAnimations>
  )
}
