import React from 'react'
import { FrameButton } from './ui/FrameButton'
import { FaLocationArrow } from 'react-icons/fa'

const Hero = () => {
  return (
    <div className='pb-8 pt-36 relative h-[80vh] flex items-center justify-center'>
        {/* Transparent spacer, background is provided globally in app/page.tsx */}
        <div className="absolute inset-0 z-0 h-full w-full bg-transparent"></div>
        
        <div className='flex justify-center relative my-12 z-10'>
            <div className='max-w-[80vw] w-full flex flex-col items-start justify-center relative px-4 md:px-10'>
                <h1 className='text-left text-6xl md:text-[100px] lg:text-[130px] font-bold tracking-tighter text-white mb-4 leading-[0.9] uppercase flex flex-col'>
                  <span>HARSHED</span>
                  <span className="font-serif italic font-light lowercase text-neutral-400 mt-2">abdulla.</span>
                </h1>
                
                <h2 className='tracking-[0.2em] md:tracking-[0.4em] uppercase text-[10px] md:text-xs text-neutral-500 mb-8 font-mono mt-6 flex items-center gap-4'>
                    <span className="w-8 md:w-12 h-px bg-neutral-700" />
                    / Blockchain & Smart Contract Engineer
                </h2>
                
                <p className='text-left mb-4 text-neutral-300 text-sm md:text-base max-w-xl font-light'>
                  About two years shipping blockchain systems: reserve-backed token issuance on Polygon, ERC-4337 smart accounts with passkeys and paymasters, and Rust/Wasm on the Internet Computer.
                </p>
                <p className='text-left mb-10 font-mono text-[11px] md:text-xs uppercase tracking-widest text-emerald-400/80 flex items-center gap-3'>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Open to remote roles · IST (UTC+5:30)
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 items-start justify-start">
                  <a href="#projects" className='flex justify-start text-left'>
                      <FrameButton 
                        title='Explore Work'
                        icon={<FaLocationArrow/>}
                        position='right' 
                        otherClasses='!bg-neutral-900 border-neutral-700 hover:bg-white hover:text-black font-semibold'
                      />
                  </a>
                  <a href="/resume.pdf" target="_blank" className='flex justify-start text-left'>
                      <FrameButton 
                        title='View Resume'
                        icon={<FaLocationArrow className="rotate-45" />}
                        position='right' 
                        otherClasses='!bg-transparent !border-neutral-500 text-neutral-300 hover:bg-neutral-900 hover:text-white'
                      />
                  </a>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Hero