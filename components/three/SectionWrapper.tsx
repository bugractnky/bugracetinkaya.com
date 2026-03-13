import { motion } from 'framer-motion'
import type { ComponentType } from 'react'

import { styles } from './styles'
import { staggerContainer } from './motion'

const SectionWrapper = (Component: ComponentType<any>, idName: string) =>
  function HOC(props: any) {
    return (
      <motion.section
        variants={staggerContainer()}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.08 }}
        className={`${styles.padding} max-w-7xl mx-auto relative z-0`}
      >
        {idName && (
          <span className="hash-span" id={idName}>
            &nbsp;
          </span>
        )}

        <Component {...props} />
      </motion.section>
    )
  }

export default SectionWrapper
