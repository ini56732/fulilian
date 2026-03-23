import React from 'react'
import { motion } from 'framer-motion'
import { intro } from '../data/content'
import { Icon } from '@iconify/react'

const Skills: React.FC = () => {
  const icons = [
    "lucide:book-open",
    "lucide:zap",
    "lucide:eye",
    "lucide:heart",
    "lucide:flower"
  ]

  return (
    <section id="skills" className="py-24 px-6 md:px-24 bg-frieren-light-bg/50 dark:bg-frieren-dark-bg/50 transition-colors">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4">
          <h3 className="text-4xl font-bold">精通魔法 / <span className="text-frieren-light-accent dark:text-frieren-dark-accent">核心能力</span></h3>
          <p className="text-frieren-light-secondary dark:text-frieren-dark-secondary max-w-2xl mx-auto">
            历经千年沉淀的魔法造诣，涵盖攻击、防御以及那些极具“情绪价值”的有趣技能。
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          {intro.skills.map((skill, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", damping: 20, stiffness: 100, delay: idx * 0.1 }}
              className="aspect-square p-5 bg-white dark:bg-frieren-dark-border rounded-2xl border border-frieren-light-border dark:border-frieren-dark-border shadow-md hover:shadow-xl spring-transition group hover:-translate-y-1 flex flex-col items-center justify-center text-center gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-frieren-light-accent/5 dark:bg-frieren-dark-accent/10 flex items-center justify-center shrink-0 group-hover:bg-frieren-light-accent dark:group-hover:bg-frieren-dark-accent spring-transition">
                <Icon 
                  icon={icons[idx] || "lucide:sparkles"} 
                  className="w-6 h-6 text-frieren-light-accent dark:text-frieren-dark-accent group-hover:text-white spring-transition" 
                />
              </div>
              <h4 className="text-sm font-bold leading-tight">{skill.split('（')[0]}</h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
