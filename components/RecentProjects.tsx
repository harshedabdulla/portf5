import { projects } from '@/data'
import React from 'react'
import DitherCard from './ui/dither-card'

const RecentProjects = () => {
  return (
    <div className='py-16 max-w-7xl mx-auto' id="projects">
        <h1 className='text-3xl md:text-5xl font-bold text-center text-white drop-shadow-lg mb-16'>
          A selection of {" "}
          <span className='text-neutral-300 italic font-serif'>
            recent protocols
          </span>
        </h1>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-8 px-4'>
            {projects.map(({ id, title, des, img, iconLists, link, featured, year, meta }) => (
                <DitherCard
                  key={id}
                  theme="night"
                  seed={id + 3}
                  title={title}
                  year={year}
                  meta={meta}
                  description={des}
                  image={img}
                  icons={iconLists}
                  featured={featured}
                  href={link}
                  external
                  cta={link.includes("github.com") ? "View repository" : "Live demo"}
                />
            ))}
        </div>
    </div>
  )
}

export default RecentProjects
