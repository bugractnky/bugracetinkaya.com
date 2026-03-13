import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

interface ScrollAnimationsProps {
  children: React.ReactNode
  className?: string
}

export default function ScrollAnimations({ children, className = '' }: ScrollAnimationsProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8])
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360])

  return (
    <motion.div
      ref={ref}
      style={{ y, opacity, scale }}
      className={className}
      whileInView={{ 
        opacity: 1, 
        y: 0,
        transition: { duration: 0.8, ease: "easeOut" }
      }}
      viewport={{ once: true, margin: "-100px" }}
    >
      {children}
    </motion.div>
  )
}

// Floating elements that respond to scroll
export function FloatingElements() {
  const { scrollYProgress } = useScroll()
  
  const floatingElements = [
    { delay: 0, duration: 2 },
    { delay: 0.5, duration: 2.5 },
    { delay: 1, duration: 3 },
  ]

  return (
    <div className="fixed inset-0 pointer-events-none z-10">
      {floatingElements.map((element, index) => (
        <motion.div
          key={index}
          className="absolute w-2 h-2 bg-teal-400 rounded-full opacity-30"
          style={{
            left: `${20 + index * 30}%`,
            top: `${30 + index * 20}%`,
          }}
          animate={{
            y: [0, -20, 0],
            x: [0, 10, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: element.duration,
            repeat: Infinity,
            delay: element.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  )
}

// Parallax background effect
export function ParallaxBackground() {
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])

  return (
    <motion.div
      className="fixed inset-0 z-0"
      style={{ y }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-teal-900/20 via-blue-900/20 to-purple-900/20" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(20,184,166,0.1),transparent_50%)]" />
    </motion.div>
  )
}

// Scroll progress indicator
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-400 to-blue-500 z-50 origin-left"
      style={{ scaleX: scrollYProgress }}
    />
  )
} 