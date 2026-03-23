import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Icon } from '@iconify/react'

const Navbar: React.FC = () => {
  const [isDark, setIsDark] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [isDark])

  const toggleTheme = () => setIsDark(!isDark)

  const navLinks = [
    { name: '关于我', href: '#about' },
    { name: '历练', href: '#experience' },
    { name: '魔法档案', href: '#projects' },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 md:px-24 py-6 ${isScrolled ? 'bg-white/80 dark:bg-frieren-dark-bg/80 backdrop-blur-xl shadow-lg' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <motion.a 
          href="#"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-serif font-bold tracking-tighter"
        >
          <span className="text-frieren-light-accent dark:text-frieren-dark-accent">&lt;</span>
          <span>Frieren</span>
          <span className="text-frieren-light-accent dark:text-frieren-dark-accent">.</span>
          <span>magic</span>
          <span className="text-frieren-light-accent dark:text-frieren-dark-accent">/&gt;</span>
        </motion.a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          <div className="flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm font-medium hover:text-frieren-light-accent dark:hover:text-frieren-dark-accent spring-transition"
              >
                {link.name}
              </a>
            ))}
          </div>
          
          <button 
            onClick={toggleTheme}
            className="w-10 h-10 rounded-full flex items-center justify-center bg-frieren-light-accent/10 dark:bg-frieren-dark-accent/20 text-frieren-light-accent dark:text-frieren-dark-accent spring-transition hover:scale-110 active:scale-90"
          >
            <Icon icon={isDark ? "lucide:sun" : "lucide:moon"} className="w-5 h-5" />
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="flex md:hidden items-center gap-4">
          <button onClick={toggleTheme} className="w-10 h-10 rounded-full flex items-center justify-center text-frieren-light-accent dark:text-frieren-dark-accent">
            <Icon icon={isDark ? "lucide:sun" : "lucide:moon"} className="w-5 h-5" />
          </button>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="w-10 h-10 rounded-full flex items-center justify-center text-frieren-light-accent dark:text-frieren-dark-accent">
            <Icon icon={isMobileMenuOpen ? "lucide:x" : "lucide:menu"} className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white dark:bg-frieren-dark-bg border-t border-frieren-light-border dark:border-frieren-dark-border p-6 shadow-2xl flex flex-col gap-6 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium hover:text-frieren-light-accent dark:hover:text-frieren-dark-accent transition-colors"
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default Navbar
