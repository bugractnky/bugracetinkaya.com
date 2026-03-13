import { useEffect, useRef, useState } from 'react'

export default function GradientBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    if (!isClient) return
    
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    // Animation variables
    let time = 0
    const colors = [
      { r: 20, g: 184, b: 166 }, // teal
      { r: 59, g: 130, b: 246 }, // blue
      { r: 147, g: 51, b: 234 }, // purple
      { r: 236, g: 72, b: 153 }, // pink
    ]

    const animate = () => {
      time += 0.005

      // Create gradient
      const gradient = ctx.createRadialGradient(
        canvas.width / 2 + Math.sin(time) * 100,
        canvas.height / 2 + Math.cos(time) * 100,
        0,
        canvas.width / 2,
        canvas.height / 2,
        Math.max(canvas.width, canvas.height) / 2
      )

      // Add color stops with animation
      colors.forEach((color, index) => {
        const offset = (index / colors.length + time * 0.1) % 1
        const alpha = 0.3 + Math.sin(time + index) * 0.1
        gradient.addColorStop(offset, `rgba(${color.r}, ${color.g}, ${color.b}, ${alpha})`)
      })

      // Fill canvas
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Add floating orbs
      for (let i = 0; i < 3; i++) {
        const x = canvas.width / 2 + Math.sin(time * 0.5 + i) * 200
        const y = canvas.height / 2 + Math.cos(time * 0.3 + i) * 200
        const radius = 50 + Math.sin(time + i) * 20

        const orbGradient = ctx.createRadialGradient(x, y, 0, x, y, radius)
        orbGradient.addColorStop(0, `rgba(255, 255, 255, 0.1)`)
        orbGradient.addColorStop(1, 'rgba(255, 255, 255, 0)')

        ctx.fillStyle = orbGradient
        ctx.beginPath()
        ctx.arc(x, y, radius, 0, Math.PI * 2)
        ctx.fill()
      }

      requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
    }
  }, [isClient])

  if (!isClient) {
    return null
  }

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      style={{ opacity: 0.3 }}
    />
  )
} 