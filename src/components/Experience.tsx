import React from 'react'
import { motion } from 'framer-motion'
import { intro } from '../data/content'
import { Icon } from '@iconify/react'

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 px-6 md:px-24 bg-frieren-light-bg dark:bg-frieren-dark-bg transition-colors">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4">
          <h3 className="text-4xl font-bold">历练征途 / <span className="text-frieren-light-accent dark:text-frieren-dark-accent">时光印记</span></h3>
          <p className="text-frieren-light-secondary dark:text-frieren-dark-secondary max-w-2xl mx-auto">
            从勇者小队到大陆游历，每一段旅程都是关于“理解”与“收集”的修行。
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:max-w-[80%] mx-auto">
          {intro.experience.map((exp, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", damping: 20, stiffness: 100, delay: idx * 0.1 }}
              className="flex items-start gap-6 p-8 bg-white dark:bg-frieren-dark-border rounded-3xl shadow-xl border border-frieren-light-border dark:border-frieren-dark-border group"
            >
              <div className="flex flex-col gap-8 w-full">
                {/* Top: Logo + Header */}
                <div className="flex items-center gap-6">
                  {/* Logo Area - Full coverage */}
                  <div className="shrink-0 w-16 h-16 rounded-2xl border border-frieren-light-border dark:border-frieren-dark-border overflow-hidden">
                    <img 
                      src={idx === 0 ? "/Materials/Experience1.png" : "/Materials/Experience2.png"} 
                      alt={exp.company}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                    />
                  </div>

                  {/* Header Area */}
                  <div className="flex-1 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                    <div className="space-y-0.5">
                      <h4 className="text-xl font-bold text-frieren-light-accent dark:text-frieren-dark-accent">{exp.company}</h4>
                      <p className="font-semibold text-base">{exp.role}</p>
                    </div>
                    <span className="px-4 py-1.5 bg-frieren-light-bg dark:bg-frieren-dark-bg text-frieren-light-secondary dark:text-frieren-dark-secondary rounded-full text-xs font-bold uppercase tracking-widest whitespace-nowrap">
                      {exp.period}
                    </span>
                  </div>
                </div>

                {/* Bottom: Points - One per line */}
                <ul className="grid grid-cols-1 gap-y-4 pt-2 border-t border-frieren-light-border/50 dark:border-frieren-dark-border/50">
                  {exp.points.map((point, pIdx) => (
                    <li key={pIdx} className="flex gap-3 text-frieren-light-secondary dark:text-frieren-dark-secondary leading-relaxed text-sm">
                      <Icon icon="lucide:check-circle-2" className="w-4 h-4 text-frieren-light-accent dark:text-frieren-dark-accent shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
