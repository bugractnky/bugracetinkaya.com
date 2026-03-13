import dynamic from 'next/dynamic'

import SectionWrapper from './SectionWrapper'
import { technologies } from './constants'

const BallCanvas = dynamic(() => import('./canvas/Ball'), { ssr: false })

const Tech = () => {
  return (
    <div className="flex flex-row flex-wrap justify-center gap-10">
      {technologies.map((technology) => (
        <div className="w-28 h-28" key={technology.name}>
          <BallCanvas icon={technology.icon} />
        </div>
      ))}
    </div>
  )
}

export default SectionWrapper(Tech, '')
