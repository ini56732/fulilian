import React, { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { intro } from '../data/content'
import { Icon } from '@iconify/react'

const VideoPlayer: React.FC<{ src: string }> = ({ src }) => {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(false)
  const [progress, setProgress] = useState(0)

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const current = videoRef.current.currentTime
      const duration = videoRef.current.duration
      setProgress((current / duration) * 100)
    }
  }

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.stopPropagation()
    if (videoRef.current) {
      const newTime = (parseFloat(e.target.value) / 100) * videoRef.current.duration
      videoRef.current.currentTime = newTime
      setProgress(parseFloat(e.target.value))
    }
  }

  return (
    <div className="relative w-full h-full group/video">
      <video 
        ref={videoRef}
        src={src} 
        autoPlay 
        loop 
        playsInline
        onTimeUpdate={handleTimeUpdate}
        className="w-full h-full object-cover"
      />
      
      {/* Video Controls Overlay */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover/video:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 gap-2">
        <div className="flex items-center gap-4">
          <button 
            onClick={togglePlay}
            className="text-white hover:scale-110 transition-transform"
          >
            <Icon icon={isPlaying ? "lucide:pause" : "lucide:play"} className="w-6 h-6" />
          </button>
          
          <button 
            onClick={toggleMute}
            className="text-white hover:scale-110 transition-transform"
          >
            <Icon icon={isMuted ? "lucide:volume-x" : "lucide:volume-2"} className="w-6 h-6" />
          </button>
          
          <input 
            type="range" 
            min="0" 
            max="100" 
            step="0.1"
            value={progress}
            onChange={handleProgressChange}
            onClick={(e) => e.stopPropagation()}
            className="flex-1 h-1 bg-white/30 rounded-lg appearance-none cursor-pointer accent-frieren-light-accent dark:accent-frieren-dark-accent"
          />
        </div>
      </div>
    </div>
  )
}

const ProjectCard: React.FC<{ project: typeof intro.projects[0] }> = ({ project }) => {
  const [index, setIndex] = useState(0)
  const [isSwitching, setIsSwitching] = useState(false)

  const handleNext = () => {
    if (isSwitching) return
    setIsSwitching(true)
    setIndex((prev) => (prev + 1) % project.materials.length)
  }

  const isVideo = (path: string) => path.endsWith('.mp4')

  return (
    <div className="group relative bg-white dark:bg-frieren-dark-border rounded-3xl overflow-hidden shadow-xl border border-frieren-light-border dark:border-frieren-dark-border flex flex-col h-full">
      {/* Media Carousel */}
      <div className="relative aspect-video overflow-hidden cursor-pointer" onClick={handleNext}>
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            onAnimationComplete={() => setIsSwitching(false)}
            transition={{ type: "spring", damping: 20, stiffness: 100 }}
            className="w-full h-full"
          >
            {isVideo(project.materials[index]) ? (
              <VideoPlayer src={project.materials[index]} />
            ) : (
              <img 
                src={project.materials[index]} 
                alt={project.title} 
                className="w-full h-full object-cover"
              />
            )}
          </motion.div>
        </AnimatePresence>
        
        {/* Navigation Indicators - Only visible during switching */}
        <div className={`absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 transition-opacity duration-300 z-20 ${isSwitching ? 'opacity-100' : 'opacity-0'}`}>
          {project.materials.map((_, i) => (
            <div 
              key={i} 
              className={`w-2 h-2 rounded-full transition-all duration-300 ${i === index ? 'w-6 bg-frieren-light-accent dark:bg-frieren-dark-accent' : 'bg-white/50'}`} 
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-8 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-4">
          <div className="space-y-1">
            <h4 className="text-2xl font-bold">{project.title}</h4>
            <span className="text-sm text-frieren-light-accent dark:text-frieren-dark-accent font-medium">{project.role} · {project.period}</span>
          </div>
          <a 
            href={project.url} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="p-3 rounded-full bg-frieren-light-bg dark:bg-frieren-dark-bg text-frieren-light-accent dark:text-frieren-dark-accent hover:bg-frieren-light-accent hover:text-white dark:hover:bg-frieren-dark-accent dark:hover:text-white spring-transition shadow-sm hover:shadow-md"
            title="访问项目"
          >
            <Icon icon="lucide:external-link" className="w-5 h-5" />
          </a>
        </div>
        
        <div className="text-frieren-light-secondary dark:text-frieren-dark-secondary mb-8 space-y-2">
          {project.description.split('。').filter(s => s.trim()).map((sentence, idx) => (
            <p key={idx} className="leading-relaxed">
              • {sentence.trim()}。
            </p>
          ))}
        </div>

        <div className="mt-auto pt-6 flex items-center justify-between border-t border-frieren-light-border dark:border-frieren-dark-border">
          <span className="text-xs font-bold uppercase tracking-widest text-frieren-light-secondary dark:text-frieren-dark-secondary opacity-50">
            研究档案
          </span>
        </div>
      </div>
    </div>
  )
}

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 px-6 md:px-24 bg-frieren-light-bg/50 dark:bg-frieren-dark-bg/50 transition-colors">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4">
          <h3 className="text-4xl font-bold">魔法项目 / <span className="text-frieren-light-accent dark:text-frieren-dark-accent">研究档案</span></h3>
          <p className="text-frieren-light-secondary dark:text-frieren-dark-secondary max-w-2xl mx-auto">
            在漫长的时光中，我也曾参与过一些改变大陆命运的项目。虽然我更倾向于收集那些“无用但美好”的小魔法。
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {intro.projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
