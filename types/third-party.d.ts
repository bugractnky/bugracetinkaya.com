declare module 'react-tilt' {
  import type { ComponentType } from 'react'
  const Tilt: ComponentType<any>
  export { Tilt }
}

declare module 'react-vertical-timeline-component' {
  import type { ComponentType } from 'react'
  const VerticalTimeline: ComponentType<any>
  const VerticalTimelineElement: ComponentType<any>
  export { VerticalTimeline, VerticalTimelineElement }
}

declare module 'maath/random/dist/maath-random.esm' {
  export function inSphere(array: Float32Array, options: { radius: number }): Float32Array
}
