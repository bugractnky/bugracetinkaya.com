import { useRef, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

interface ParticleSystemProps {
  count?: number
  mouse?: { x: number; y: number }
}

export default function ParticleSystem({ count = 2000, mouse }: ParticleSystemProps) {
  const ref = useRef<THREE.Points>(null)
  const { viewport } = useThree()

  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const sizes = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      // Position
      positions[i * 3] = (Math.random() - 0.5) * 20
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20

      // Color - gradient from teal to blue
      const color = new THREE.Color()
      color.setHSL(0.5 + Math.random() * 0.1, 0.8, 0.6 + Math.random() * 0.4)
      colors[i * 3] = color.r
      colors[i * 3 + 1] = color.g
      colors[i * 3 + 2] = color.b

      // Size
      sizes[i] = Math.random() * 2 + 0.5
    }

    return { positions, colors, sizes }
  }, [count])

  useFrame((state) => {
    if (!ref.current) return

    const time = state.clock.getElapsedTime()
    const positions = ref.current.geometry.attributes.position.array as Float32Array

    // Animate particles
    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      
      // Add some wave motion
      positions[i3] += Math.sin(time * 0.5 + i * 0.01) * 0.001
      positions[i3 + 1] += Math.cos(time * 0.3 + i * 0.01) * 0.001
      positions[i3 + 2] += Math.sin(time * 0.7 + i * 0.01) * 0.001

      // Mouse interaction
      if (mouse) {
        const distance = Math.sqrt(
          Math.pow(positions[i3] - mouse.x * 10, 2) +
          Math.pow(positions[i3 + 1] - mouse.y * 10, 2)
        )
        
        if (distance < 3) {
          const force = (3 - distance) / 3
          positions[i3] += (positions[i3] - mouse.x * 10) * force * 0.01
          positions[i3 + 1] += (positions[i3 + 1] - mouse.y * 10) * force * 0.01
        }
      }
    }

    ref.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <Points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={particles.positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={particles.colors}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={count}
          array={particles.sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <PointMaterial
        transparent
        vertexColors
        size={0.1}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  )
} 