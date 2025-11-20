"use client"

import { motion } from "framer-motion"
import { useRef } from "react"

interface HeroProps {
  onNavigate: (section: "about" | "skills" | "projects" | "contact") => void
}

export default function Hero({ onNavigate }: HeroProps) {
  const heroRef = useRef(null)

  const handleTap = (e: any) => {
    // Ignore taps on interactive elements so their own handlers still run
    const target = e.target as HTMLElement
    if (target && target.closest && target.closest('button,a,input,textarea,select')) return
    onNavigate('about')
  }

  return (
    <section onClick={handleTap} ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Parallax background layers */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-500 rounded-full mix-blend-screen blur-3xl"></div>
      </div>

      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-cyan-400 rounded-full mix-blend-screen blur-3xl"></div>
      </div>

      <div className="absolute inset-0 opacity-25 pointer-events-none">
        <div className="absolute top-1/2 left-1/3 w-72 h-72 bg-blue-600 rounded-full mix-blend-screen blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left side */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <h1 className="text-6xl md:text-7xl font-bold leading-tight">
              P.V.N. SAI
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500">
                PAVITRA
              </span>
            </h1>
            <p className="text-xl text-blue-300 font-light">UI/UX Designer • Frontend Developer</p>
          </div>

          <p className="text-lg text-gray-300 leading-relaxed max-w-lg">
            I design modern, interactive digital experiences with clean UI and smooth frontend development.
          </p>

          <div className="flex gap-4 pt-4">
            <button
              onClick={() => onNavigate("projects")}
              className="px-8 py-3 bg-gradient-to-r from-blue-500 to-cyan-400 text-black font-semibold rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105"
            >
              View Projects
            </button>
            <button
              onClick={() => onNavigate("contact")}
              className="px-8 py-3 border-2 border-blue-400 text-blue-400 font-semibold rounded-lg hover:bg-blue-400/10 transition-all duration-300"
            >
              Contact Me
            </button>
          </div>
        </motion.div>

        {/* Right side - Floating image with parallax and tilt */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative h-96 md:h-full flex items-center justify-center"
        >
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
            whileHover={{ scale: 1.03, rotateX: 5, rotateY: -5 }}
            className="relative w-64 h-64 md:w-80 md:h-80 mx-auto"
            style={{ perspective: 1000 }}
          >
            <div className="absolute inset-0 rounded-full overflow-hidden border-2 border-cyan-400/80 shadow-[0_0_50px_rgba(56,189,248,0.9)] bg-slate-900/50">
              <img src="/pavitra-photo.jpg" alt="P.V.N. Sai Pavitra" className="w-full h-full object-cover" />
            </div>
            {/* Inner glow effect */}
            <motion.div
              animate={{
                boxShadow: [
                  "0_0_40px_rgba(56,189,248,0.5)",
                  "0_0_60px_rgba(56,189,248,0.8)",
                  "0_0_40px_rgba(56,189,248,0.5)",
                ],
              }}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
              className="absolute inset-0 rounded-full"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-blue-400 text-sm">Tap anywhere to explore</span>
          {/* <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg> */}
        </div>
      </motion.div>
    </section>
  )
}
