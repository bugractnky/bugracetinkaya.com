import { useEffect, useState } from 'react'
import { Tilt } from 'react-tilt'
import { motion } from 'framer-motion'

import { styles } from './styles'
import { projects } from './constants'
import SectionWrapper from './SectionWrapper'
import { fadeIn, textVariant } from './motion'

const ProjectCard = ({
  index,
  name,
  description,
  tags,
  image,
  source_code_link,
  iosLink,
  androidLink,
  disableTilt,
}: {
  index: number
  name: string
  description: string
  tags: ReadonlyArray<{ name: string; color: string }>
  image: string
  source_code_link?: string
  iosLink?: string
  androidLink?: string
  disableTilt: boolean
}) => {
  const cardContent = (
    <>
      <div className="relative w-full h-[230px]">
        <img src={image} alt={name} className="w-full h-full object-cover rounded-2xl" />

        <div className="absolute inset-0 flex items-start justify-end m-3 card-img_hover">
          {iosLink || androidLink ? (
            <div className="flex items-center gap-2">
              {iosLink && (
                <a
                  href={iosLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-black/60 p-1 shadow-lg transition-transform duration-200 hover:scale-105"
                >
                  <img
                    src="/projects/apple_store_logo.png"
                    alt="Download on the App Store"
                    className="h-8 w-auto"
                  />
                </a>
              )}
              {androidLink && (
                <a
                  href={androidLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-black/60 p-1 shadow-lg transition-transform duration-200 hover:scale-105"
                >
                  <img
                    src="/projects/play_store_logo.png"
                    alt="Get it on Google Play"
                    className="h-8 w-auto"
                  />
                </a>
              )}
            </div>
          ) : source_code_link ? (
            <div
              onClick={() => window.open(source_code_link, '_blank')}
              className="black-gradient w-10 h-10 rounded-full flex justify-center items-center cursor-pointer"
            >
              <img src="/three/github.png" alt="source code" className="w-1/2 h-1/2 object-contain" />
            </div>
          ) : null}
        </div>
      </div>

      <div className="mt-5">
        <h3 className="text-white font-bold text-[24px]">{name}</h3>
        <p className="mt-2 text-secondary text-[14px]">{description}</p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <p key={`${name}-${tag.name}`} className={`text-[14px] ${tag.color}`}>
            #{tag.name}
          </p>
        ))}
      </div>
    </>
  )

  return (
    <motion.div variants={fadeIn('up', 'spring', index * 0.5, 0.75)}>
      {disableTilt ? (
        <div className="bg-tertiary p-5 rounded-2xl sm:w-[360px] w-full">
          {cardContent}
        </div>
      ) : (
        <Tilt
          options={{
            max: 45,
            scale: 1,
            speed: 450,
          }}
          className="bg-tertiary p-5 rounded-2xl sm:w-[360px] w-full"
        >
          {cardContent}
        </Tilt>
      )}
    </motion.div>
  )
}

const Works = () => {
  const [disableTilt, setDisableTilt] = useState(true)

  useEffect(() => {
    const updateTiltMode = () => {
      const isSmallScreen = window.innerWidth < 640
      const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches
      setDisableTilt(isSmallScreen || isCoarsePointer)
    }

    updateTiltMode()
    window.addEventListener('resize', updateTiltMode)

    return () => {
      window.removeEventListener('resize', updateTiltMode)
    }
  }, [])

  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText}`}>My work</p>
        <h2 className={`${styles.sectionHeadText}`}>Projects.</h2>
      </motion.div>

      <div className="w-full flex">
        <motion.p
          variants={fadeIn('', '', 0.1, 1)}
          className="mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]"
        >
          These projects highlight my experience across mobile apps, backend systems, and developer tooling. Each
          project reflects a practical problem solved with clean architecture and modern tooling.
        </motion.p>
      </div>

      <div className="mt-20 flex flex-wrap gap-7">
        {projects.map((project, index) => (
          <ProjectCard key={`project-${index}`} index={index} disableTilt={disableTilt} {...project} />
        ))}
      </div>
    </>
  )
}

export default SectionWrapper(Works, 'projects')
