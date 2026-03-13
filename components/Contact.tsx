import { motion } from 'framer-motion';
import ContactForm from './ContactForm';
import { useTranslation } from '../utils/i18n'

const socials = [
  {
    name: 'GitHub',
    url: 'https://github.com/bugractnky',
    icon: (
      <svg width="24" height="24" fill="none" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2C6.477 2 2 6.484 2 12.021c0 4.428 2.865 8.184 6.839 9.504.5.092.682-.217.682-.483 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.004.07 1.532 1.032 1.532 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.339-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.987 1.029-2.686-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.025A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.295 2.748-1.025 2.748-1.025.546 1.378.202 2.397.1 2.65.64.699 1.028 1.593 1.028 2.686 0 3.847-2.338 4.695-4.566 4.944.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.749 0 .268.18.579.688.481C19.138 20.2 22 16.447 22 12.021 22 6.484 17.523 2 12 2Z"/></svg>
    ),
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/bu%C4%9Fra-%C3%A7etinkaya-47331b1b5',
    icon: (
      <svg width="24" height="24" fill="none" viewBox="0 0 24 24"><path fill="currentColor" d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-9h3v9zm-1.5-10.28c-.97 0-1.75-.79-1.75-1.75s.78-1.75 1.75-1.75 1.75.79 1.75 1.75-.78 1.75-1.75 1.75zm15.5 10.28h-3v-4.5c0-1.08-.02-2.47-1.5-2.47-1.5 0-1.73 1.17-1.73 2.39v4.58h-3v-9h2.89v1.23h.04c.4-.75 1.38-1.54 2.84-1.54 3.04 0 3.6 2 3.6 4.59v4.72z"/></svg>
    ),
  },
];

export default function Contact() {
  const { t } = useTranslation()

  return (
    <section className="pt-24 pb-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" id="contact">
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-blue-300 to-purple-300">
          {t('letsConnect')}
        </h2>
        <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto">
          {t('haveAProjectInMind')}
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Contact Information */}
        <motion.div
          className="relative group"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-teal-500/20 via-blue-500/20 to-purple-500/20 rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500"></div>
          <div className="relative bg-gradient-to-br from-gray-800/60 via-gray-800/40 to-gray-900/60 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl p-8 lg:p-10 hover:border-white/20 transition-all duration-500">
            <h3 className="text-3xl md:text-4xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-blue-300">
              {t('getInTouch')}
            </h3>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4 p-4 rounded-xl bg-gradient-to-br from-teal-500/10 to-blue-500/5 border border-teal-400/20 hover:border-teal-400/40 transition-all duration-300 group/item">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-teal-400 to-blue-500 flex items-center justify-center shadow-lg flex-shrink-0 group-hover/item:scale-110 transition-transform">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-400 text-sm font-medium mb-1">{t('email')}</p>
                  <a
                    href="mailto:bugracetinkaya@yahoo.com"
                    className="text-teal-300 font-semibold hover:text-teal-200 transition-colors text-base"
                  >
                    bugracetinkaya@yahoo.com
                  </a>
                </div>
              </div>
              
              <div className="flex items-start space-x-4 p-4 rounded-xl bg-gradient-to-br from-purple-500/10 to-pink-500/5 border border-purple-400/20 hover:border-purple-400/40 transition-all duration-300 group/item">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center shadow-lg flex-shrink-0 group-hover/item:scale-110 transition-transform">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-400 text-sm font-medium mb-1">{t('location')}</p>
                  <p className="text-white font-semibold text-base">North Cyprus, Turkey</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4 rounded-xl bg-gradient-to-br from-orange-500/10 to-red-500/5 border border-orange-400/20 hover:border-orange-400/40 transition-all duration-300 group/item">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center shadow-lg flex-shrink-0 group-hover/item:scale-110 transition-transform">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-400 text-sm font-medium mb-1">{t('responseTime')}</p>
                  <p className="text-white font-semibold text-base">{t('usuallyWithin')}</p>
                </div>
              </div>
            </div>
            
            <div className="mt-10 pt-8 border-t border-white/10">
              <p className="text-gray-300 mb-6 font-medium">{t('followMe')}</p>
              <div className="flex space-x-4">
                {socials.map((s) => (
                  <motion.a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-14 h-14 rounded-xl bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center text-gray-300 hover:text-white hover:from-white/20 hover:to-white/10 transition-all duration-300 border border-white/20 hover:border-white/40 backdrop-blur-sm shadow-lg"
                    aria-label={s.name}
                    whileHover={{ scale: 1.1, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {s.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <ContactForm />
        </motion.div>
      </div>
      
      <footer className="mt-20 pt-12 border-t border-white/10 text-gray-500 text-sm text-center flex flex-col items-center">
        <div className="text-2xl md:text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-blue-300 to-purple-300 mb-2">BUĞRA ÇETİNKAYA</div>
        <div className="mb-3 text-gray-400 font-medium">Handcrafted with <span className="text-pink-400 animate-pulse">❤️</span></div>
        <div className="text-xs text-gray-500">© 2024 All rights reserved</div>
      </footer>
    </section>
  );
}
