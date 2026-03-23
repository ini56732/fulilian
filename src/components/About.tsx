import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { intro } from '../data/content'
import { Icon } from '@iconify/react'

const About: React.FC = () => {
  const [stack, setStack] = useState(['/Materials/me2.3.png', '/Materials/me2.2.png', '/Materials/me2.1.png'])

  const handleNext = () => {
    setStack((prev) => {
      const newStack = [...prev]
      const first = newStack.shift()
      if (first) newStack.push(first)
      return newStack
    })
  }

  return (
    <section id="about" className="py-24 px-6 md:px-24 bg-frieren-light-bg dark:bg-frieren-dark-bg transition-colors">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20 items-center">
        
        {/* Photo Stack */}
        <div className="relative w-full max-w-[400px] h-[533px] flex items-center justify-center cursor-pointer group" onClick={handleNext}>
          <AnimatePresence mode="popLayout">
            {stack.map((img, index) => (
              <motion.div
                key={img}
                initial={{ opacity: 0, scale: 0.8, x: 50, rotate: 15 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1 - index * 0.05, 
                  x: index * 20, 
                  y: index * 20, 
                  rotate: index === 0 ? -5 : 5
                }}
                custom={{ zIndex: stack.length - index }}
                exit={{ 
                  opacity: 0, 
                  x: -200, 
                  rotate: -45, 
                  transition: { type: "spring", damping: 15, stiffness: 80 } 
                }}
                transition={{ type: "spring", damping: 15, stiffness: 80 }}
                className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl border-4 border-white dark:border-frieren-dark-border"
              >
                <img src={img} className="w-full h-full object-cover" alt="About Frieren" />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Text Content */}
        <div className="flex-1 space-y-12">
          <div className="space-y-4">
            <h3 className="text-4xl font-bold">关于我 / <span className="text-frieren-light-accent dark:text-frieren-dark-accent">魔法履历</span></h3>
            <p className="text-lg text-frieren-light-secondary dark:text-frieren-dark-secondary leading-relaxed">
              作为一名存活千年的精灵，我对时间的感知与人类迥异。目前正在通过各种有趣（或无用）的魔法，慢慢理解那些曾并肩作战的人类伙伴。
            </p>
          </div>

          {/* Education */}
          <div className="space-y-6">
            <h4 className="text-2xl font-semibold flex items-center gap-2">
              <Icon icon="lucide:graduation-cap" className="text-frieren-light-accent dark:text-frieren-dark-accent" />
              <span>教育背景</span>
            </h4>
            <div className="grid gap-6">
              {intro.education.map((edu, idx) => (
                <div key={idx} className="relative pl-6 border-l-2 border-frieren-light-border dark:border-frieren-dark-border">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-frieren-light-accent dark:bg-frieren-dark-accent" />
                  <div className="flex flex-col md:flex-row md:justify-between mb-1">
                    <span className="font-bold text-lg">{edu.school}</span>
                    <span className="text-sm text-frieren-light-secondary dark:text-frieren-dark-secondary">{edu.period}</span>
                  </div>
                  <div className="text-frieren-light-accent dark:text-frieren-dark-accent font-medium mb-1">{edu.degree} · {edu.major}</div>
                  {edu.highlight && <div className="text-sm text-frieren-light-gold dark:text-frieren-dark-gold font-medium italic">“ {edu.highlight} ”</div>}
                </div>
              ))}
            </div>
          </div>

          {/* Traits / Skills */}
          <div className="space-y-6">
            <h4 className="text-2xl font-semibold flex items-center gap-2">
              <Icon icon="lucide:sparkles" className="text-frieren-light-accent dark:text-frieren-dark-accent" />
              <span>核心特质</span>
            </h4>
            <div className="flex flex-wrap gap-3">
              {intro.skills.slice(0, 5).map((skill, idx) => (
                <span key={idx} className="px-4 py-2 bg-frieren-light-accent/10 dark:bg-frieren-dark-accent/20 text-frieren-light-accent dark:text-frieren-dark-accent rounded-full text-sm font-medium border border-frieren-light-accent/20">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
