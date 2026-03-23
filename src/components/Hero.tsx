import React, { useState, useRef, useEffect } from 'react'
import { motion, useAnimation } from 'framer-motion'
import { intro } from '../data/content'
import { Icon } from '@iconify/react'

const Hero: React.FC = () => {
  const [imageIndex, setImageIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const tonearmControls = useAnimation()
  const imageControls = useAnimation()
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const images = ['/Materials/me1.1.png', '/Materials/me1.2.png']

  // Handle Play/Pause
  const togglePlay = async (e?: React.MouseEvent) => {
    e?.stopPropagation()
    const nextPlayingState = !isPlaying
    
    // Audio Control
    if (!audioRef.current) {
      audioRef.current = new Audio('/Materials/bgm.flac')
      audioRef.current.onended = () => {
        setIsPlaying(false)
      }
    }

    if (nextPlayingState) {
      audioRef.current.play().catch(console.error)
    } else {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }

    setIsPlaying(nextPlayingState)
  }

  // Handle Tonearm Animation when playing state changes
  useEffect(() => {
    // Force stop any ongoing animation to prevent "partial swings"
    tonearmControls.stop()

    if (isPlaying) {
      // Swing in: start from current, overshoot to 22, settle exactly at 15
      tonearmControls.start({
        rotate: [null, 22, 15],
        transition: { 
          duration: 0.6,
          times: [0, 0.5, 1],
          ease: ["easeOut", "easeInOut"]
        }
      })
    } else {
      // Swing out: start from current, bounce back to -12, settle exactly at 0
      tonearmControls.start({
        rotate: [null, -12, 0],
        transition: { 
          duration: 0.6,
          times: [0, 0.5, 1],
          ease: ["easeOut", "easeInOut"]
        }
      })
    }
  }, [isPlaying, tonearmControls])

  // Handle Image Switching with "Slight Scale Up"
  const switchImage = async (e: React.MouseEvent) => {
    e.stopPropagation()
    
    // Slight scale up effect
    await imageControls.start({
      scale: 1.05,
      transition: { duration: 0.1, ease: "easeOut" }
    })
    
    setImageIndex((prev) => (prev === 0 ? 1 : 0))
    
    await imageControls.start({
      scale: 1,
      transition: { duration: 0.2, ease: "easeIn" }
    })
  }

  return (
    <section className="min-h-[80vh] flex flex-col md:flex-row items-center justify-between px-6 py-20 md:px-24 gap-12 overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ type: "spring", damping: 20, stiffness: 100 }}
        className="flex-[1.5] min-w-0 space-y-6"
      >
        <div className="space-y-2">
          <motion.h2 
            className="text-frieren-light-secondary dark:text-frieren-dark-secondary tracking-widest text-sm font-medium uppercase"
          >
            {intro.roles[0]}
          </motion.h2>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight whitespace-nowrap overflow-visible">
            你好！我是&nbsp;<span className="text-frieren-light-accent dark:text-frieren-dark-accent">芙莉莲</span>。
          </h1>
        </div>
        
        <p className="text-lg md:text-xl text-frieren-light-secondary dark:text-frieren-dark-secondary max-w-lg leading-relaxed">
          人类的生命很短，但正因为如此，才如此耀眼。
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-4 pt-4 max-w-fit">
          <div className="flex items-center gap-2 text-sm text-frieren-light-secondary dark:text-frieren-dark-secondary hover:text-frieren-light-accent dark:hover:text-frieren-dark-accent transition-colors whitespace-nowrap">
            <Icon icon="lucide:phone" className="w-4 h-4" />
            <span>+magic - 001</span>
          </div>
          <a href={`mailto:${intro.contact.email}`} className="flex items-center gap-2 text-sm text-frieren-light-secondary dark:text-frieren-dark-secondary hover:text-frieren-light-accent dark:hover:text-frieren-dark-accent transition-colors whitespace-nowrap">
            <Icon icon="lucide:mail" className="w-4 h-4" />
            <span>{intro.contact.email}</span>
          </a>
          <div className="flex items-center gap-2 text-sm text-frieren-light-secondary dark:text-frieren-dark-secondary hover:text-frieren-light-accent dark:hover:text-frieren-dark-accent transition-colors whitespace-nowrap">
            <Icon icon="simple-icons:wechat" className="w-4 h-4" />
            <span>{intro.contact.wechat}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-frieren-light-secondary dark:text-frieren-dark-secondary hover:text-frieren-light-accent dark:hover:text-frieren-dark-accent transition-colors whitespace-nowrap">
            <Icon icon="lucide:map-pin" className="w-4 h-4" />
            <span>{intro.contact.location}</span>
          </div>
        </div>

        <div className="flex gap-4 pt-4">
          <a href="#projects" className="px-8 py-3 bg-frieren-light-accent dark:bg-frieren-dark-accent text-white rounded-full font-medium spring-transition hover:scale-105 active:scale-95 flex items-center gap-2">
            <span>查看魔法档案</span>
            <Icon icon="lucide:arrow-right" />
          </a>
        </div>
      </motion.div>

      {/* Vinyl Record Assembly */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", damping: 15, stiffness: 80, delay: 0.2 }}
        className="relative w-80 h-80 md:w-[480px] md:h-[480px] lg:w-[550px] lg:h-[550px] flex items-center justify-center cursor-pointer group select-none flex-shrink-0"
        onClick={togglePlay}
      >
        {/* Rotating Group: Disc + Photo */}
        <motion.div 
          className="relative w-[85%] h-[85%] flex items-center justify-center"
          animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
          transition={isPlaying ? { repeat: Infinity, duration: 15, ease: "linear" } : { duration: 0.8 }}
        >
          {/* Vinyl Disc Background */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <img 
              src="/asset/vinyl_disc_frame.svg" 
              className="w-full h-full object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.3)] dark:drop-shadow-[0_20px_50px_rgba(45,79,62,0.6)]" 
              alt="Vinyl Disc"
            />
          </div>

          {/* Inner Photo Container - 45% of Disc area */}
          <motion.div 
            className="relative w-[45%] h-[45%] rounded-full overflow-hidden z-10 border-2 border-white/10 shadow-inner cursor-pointer"
            onClick={switchImage}
            animate={imageControls}
          >
            <img
              src={images[imageIndex]}
              className="w-full h-full object-cover"
              alt="Frieren"
            />
          </motion.div>
        </motion.div>

        {/* Tonearm - 120% scale and moved slightly right/up to refine overlap */}
        <motion.div 
          className="absolute -right-[6%] bottom-[12%] md:-right-[4%] md:bottom-[18%] w-[45%] h-[75%] z-20 origin-[85%_10%] pointer-events-none"
          animate={tonearmControls}
          initial={{ rotate: 0 }}
        >
          <img 
            src="/asset/tonearm_side_label.svg" 
            className="w-full h-full object-contain scale-[1.2]" 
            alt="Tonearm"
          />
        </motion.div>
      </motion.div>
    </section>


  )
}

export default Hero
