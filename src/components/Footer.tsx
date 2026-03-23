import React from 'react'
import { motion } from 'framer-motion'
import { Icon } from '@iconify/react'

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-12 px-6 md:px-24 bg-frieren-light-bg dark:bg-frieren-dark-bg border-t border-frieren-light-border dark:border-frieren-dark-border transition-colors">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 text-frieren-light-secondary dark:text-frieren-dark-secondary text-sm">
        
        {/* Left Side: Logo & Copyright */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="text-xl font-serif font-bold tracking-tighter text-frieren-light-text dark:text-frieren-dark-text">
            <span className="text-frieren-light-accent dark:text-frieren-dark-accent">&lt;</span>
            <span>Frieren</span>
            <span className="text-frieren-light-accent dark:text-frieren-dark-accent">.</span>
            <span>magic</span>
            <span className="text-frieren-light-accent dark:text-frieren-dark-accent">/&gt;</span>
          </div>
          <p>© {currentYear} 芙莉莲 (Frieren). All rights reserved.</p>
        </div>

        {/* Center: Quote or Message */}
        <div className="text-center italic opacity-70 max-w-xs">
          "既然都要去，那就选一条有趣的路线吧。"
        </div>

        {/* Right Side: Social/Quick Links */}
        <div className="flex items-center gap-6">
          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hover:text-frieren-light-accent dark:hover:text-frieren-dark-accent transition-colors"
          >
            <Icon icon="lucide:github" className="w-5 h-5" />
          </a>
          <a 
            href="mailto:frieren@aura-magic.forest" 
            className="hover:text-frieren-light-accent dark:hover:text-frieren-dark-accent transition-colors"
          >
            <Icon icon="lucide:mail" className="w-5 h-5" />
          </a>
          <motion.div 
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.5 }}
            className="text-frieren-light-accent dark:text-frieren-dark-accent"
          >
            <Icon icon="lucide:sparkles" className="w-5 h-5" />
          </motion.div>
        </div>
      </div>

      <div className="mt-8 text-center text-[10px] uppercase tracking-[0.2em] opacity-30">
        探索魔法的本质 · 跨越千年的旅途
      </div>
    </footer>
  )
}

export default Footer
