import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Footer from './components/Footer'
import { motion, useScroll, useSpring } from 'framer-motion'

const App: React.FC = () => {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  return (
    <div className="relative overflow-x-hidden font-sans text-frieren-light-text dark:text-frieren-dark-text bg-frieren-light-bg dark:bg-frieren-dark-bg transition-colors duration-500">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-frieren-light-accent dark:bg-frieren-dark-accent origin-left z-[60]"
        style={{ scaleX }}
      />

      {/* Decorative Background Elements */}
      <div className="fixed inset-0 pointer-events-none opacity-30 dark:opacity-10 z-0">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-frieren-light-accent/10 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-frieren-light-gold/10 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/2" />
      </div>

      <Navbar />
      
      <main className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Projects />
      </main>

      <Footer />

      {/* Background patterns */}
      <div className="fixed inset-0 pointer-events-none z-[-1] opacity-5">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
      </div>
    </div>
  )
}

export default App
