export const textVariant = (delay?: number) => {
  return {
    hidden: {
      y: -50,
      opacity: 0,
    },
    show: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        duration: 1.25,
        delay: delay ?? 0,
      },
    },
  } as any
}

type TransitionType = 'spring' | 'tween' | 'keyframes' | 'inertia'

export const fadeIn = (
  direction: 'left' | 'right' | 'up' | 'down' | '',
  type: TransitionType | '',
  delay: number,
  duration: number
) => {
  const resolvedType = type || 'tween'
  return {
    hidden: {
      x: direction === 'left' ? 100 : direction === 'right' ? -100 : 0,
      y: direction === 'up' ? 100 : direction === 'down' ? -100 : 0,
      opacity: 0,
    },
    show: {
      x: 0,
      y: 0,
      opacity: 1,
      transition: {
        type: resolvedType,
        delay,
        duration,
      },
    },
  } as any
}

export const zoomIn = (delay: number, duration: number) => {
  return {
    hidden: {
      scale: 0,
      opacity: 0,
    },
    show: {
      scale: 1,
      opacity: 1,
      transition: {
        type: 'tween',
        delay,
        duration,
      },
    },
  } as any
}

export const slideIn = (
  direction: 'left' | 'right' | 'up' | 'down',
  type: TransitionType,
  delay: number,
  duration: number
) => {
  return {
    hidden: {
      x: direction === 'left' ? '-100%' : direction === 'right' ? '100%' : 0,
      y: direction === 'up' ? '100%' : direction === 'down' ? '100%' : 0,
    },
    show: {
      x: 0,
      y: 0,
      transition: {
        type,
        delay,
        duration,
      },
    },
  } as any
}

export const staggerContainer = (staggerChildren?: number, delayChildren?: number) => {
  return {
    hidden: {},
    show: {
      transition: {
        staggerChildren,
        delayChildren: delayChildren ?? 0,
      },
    },
  } as any
}
