import { motion } from 'framer-motion';
import ScrollAnimations from './ScrollAnimations';
import { useTranslation } from '../utils/i18n'
import Image from 'next/image'

export default function About() {
  const { t } = useTranslation()

  return (
    <ScrollAnimations>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full"
      >
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-teal-500/20 via-blue-500/20 to-purple-500/20 rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500"></div>
          <div className="relative flex flex-col md:flex-row items-center md:items-start gap-10 bg-gradient-to-br from-gray-800/60 via-gray-800/40 to-gray-900/60 backdrop-blur-xl rounded-3xl p-8 md:p-10 shadow-2xl border border-white/10 hover:border-white/20 transition-all duration-500">
            <div className="flex-shrink-0 relative">
              <div className="absolute inset-0 bg-gradient-to-br from-teal-400 via-blue-500 to-purple-500 rounded-full blur-2xl opacity-50 animate-pulse"></div>
              <div className="relative w-36 h-36 md:w-40 md:h-40 rounded-full bg-gradient-to-br from-teal-400 to-blue-500 flex items-center justify-center shadow-2xl border-4 border-white/30 overflow-hidden ring-4 ring-teal-500/20">
                <Image src="/profile.jpeg" alt="Profile" width={160} height={160} className="w-full h-full object-cover rounded-full" loading="lazy" />
              </div>
            </div>
            <div className="flex-1 text-left space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-blue-300 to-purple-300">
                {t('about')}
              </h2>
              <p className="text-gray-200 text-lg md:text-xl leading-relaxed font-light">
                {t('aboutIntro')}
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                <div className="flex items-start space-x-4 p-4 rounded-xl bg-gradient-to-br from-blue-500/10 to-blue-600/5 border border-blue-400/20 hover:border-blue-400/40 transition-all duration-300 group/item">
                  <div className="relative flex-shrink-0 mt-1">
                    <div className="absolute w-3 h-3 bg-blue-400 rounded-full animate-ping opacity-75"></div>
                    <div className="relative w-3 h-3 bg-blue-400 rounded-full"></div>
                  </div>
                  <div>
                    <span className="text-blue-300 font-semibold block mb-1">{t('education')}</span> 
                    <span className="text-gray-200 text-sm">{t('educationValue')}</span>
                  </div>
                </div>
                <div className="flex items-start space-x-4 p-4 rounded-xl bg-gradient-to-br from-purple-500/10 to-purple-600/5 border border-purple-400/20 hover:border-purple-400/40 transition-all duration-300 group/item">
                  <div className="relative flex-shrink-0 mt-1">
                    <div className="absolute w-3 h-3 bg-purple-400 rounded-full animate-ping opacity-75"></div>
                    <div className="relative w-3 h-3 bg-purple-400 rounded-full"></div>
                  </div>
                  <div>
                    <span className="text-purple-300 font-semibold block mb-1">{t('approach')}</span> 
                    <span className="text-gray-200 text-sm">{t('approachValue')}</span>
                  </div>
                </div>
                <div className="flex items-start space-x-4 p-4 rounded-xl bg-gradient-to-br from-teal-500/10 to-teal-600/5 border border-teal-400/20 hover:border-teal-400/40 transition-all duration-300 group/item">
                  <div className="relative flex-shrink-0 mt-1">
                    <div className="absolute w-3 h-3 bg-teal-400 rounded-full animate-ping opacity-75"></div>
                    <div className="relative w-3 h-3 bg-teal-400 rounded-full"></div>
                  </div>
                  <div>
                    <span className="text-teal-300 font-semibold block mb-1">{t('tools')}</span> 
                    <span className="text-gray-200 text-sm">{t('toolsValue')}</span>
                  </div>
                </div>
                <div className="flex items-start space-x-4 p-4 rounded-xl bg-gradient-to-br from-teal-500/10 to-blue-500/5 border border-teal-400/20 hover:border-teal-400/40 transition-all duration-300 group/item">
                  <div className="relative flex-shrink-0 mt-1">
                    <div className="absolute w-3 h-3 bg-teal-400 rounded-full animate-ping opacity-75"></div>
                    <div className="relative w-3 h-3 bg-teal-400 rounded-full"></div>
                  </div>
                  <div>
                    <span className="text-teal-300 font-semibold block mb-1">{t('things')}</span> 
                    <span className="text-gray-200 text-sm">{t('thingsValue')}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </ScrollAnimations>
  );
}
