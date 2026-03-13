import { motion } from 'framer-motion'
import dynamic from 'next/dynamic'

import { styles } from './styles'

const ComputersCanvas = dynamic(() => import('./canvas/Computers'), { ssr: false })

const Hero = () => {
  return (
    <section className="relative w-full h-screen mx-auto">
      <div
        className={`absolute inset-0 top-[120px] max-w-7xl mx-auto ${styles.paddingX} flex flex-row items-start gap-5`}
      >
        <div className="flex flex-col justify-center items-center mt-5">
          <div className="w-5 h-5 rounded-full bg-[#915EFF]" />
          <div className="w-1 sm:h-80 h-40 violet-gradient" />
        </div>

        <div>
          <h1 className={`${styles.heroHeadText} text-white`}>
            Hi, I&apos;m <span className="text-[#915EFF]">Buğra</span>
          </h1>
          <p className={`${styles.heroSubText} mt-2 text-white-100`}>
            I build soulful digital products
            <br className="sm:block hidden" />
            that blend engineering, design, and leadership.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6, ease: 'easeOut' }}
            className="mt-6 inline-flex max-w-full flex-wrap items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2 shadow-lg backdrop-blur-md"
          >
            <span className="text-[10px] font-semibold tracking-[0.22em] text-secondary uppercase">
              Motto
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#915EFF]" />
            <span className="text-sm sm:text-base font-semibold tracking-[0.16em] uppercase text-transparent bg-clip-text bg-gradient-to-r from-[#915EFF] via-cyan-300 to-emerald-300">
              plan, hustle, prove
            </span>
          </motion.div>
        </div>
      </div>

      <ComputersCanvas />

      <div className="absolute xs:bottom-10 bottom-32 w-full flex justify-center items-center">
        <a href="#about">
          <div className="w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2">
            <motion.div
              animate={{
                y: [0, 24, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: 'loop',
              }}
              className="w-3 h-3 rounded-full bg-secondary mb-1"
            />
          </div>
        </a>
      </div>
    </section>
  )
}

export default Hero
