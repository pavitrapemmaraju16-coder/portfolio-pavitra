"use client"

import { motion } from "framer-motion"
import { useRef } from "react"

interface AboutProps {
  onNavigate: (section: "skills" | "projects" | "contact" | "hero") => void
}

export default function About({ onNavigate }: AboutProps) {
  const ref = useRef(null)

  return (
    <section
      id="about"
      className="relative min-h-screen px-6 bg-black overflow-hidden flex items-center justify-center"
    >
      <motion.div
        animate={{
          y: [0, 30, 0],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY }}
        className="absolute top-20 left-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{
          y: [0, -30, 0],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY, delay: 1 }}
        className="absolute bottom-20 right-10 w-80 h-80 bg-cyan-400/15 rounded-full blur-3xl pointer-events-none"
      />

      <div ref={ref} className="max-w-4xl mx-auto relative z-10 text-center space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <h2 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
            ABOUT ME
          </h2>

          <p className="text-lg md:text-xl text-gray-300 leading-relaxed mx-auto max-w-3xl mb-6">
            I’m a CSE (Artificial Intelligence) student with a strong love for designing clean, intuitive UI/UX and building frontend experiences where users can move effortlessly and actually enjoy the interface. The blend of performance, storytelling, and design shapes the way I think about every digital experience I create.
          </p>

          <p className="text-lg md:text-xl text-gray-300 leading-relaxed mx-auto max-w-3xl mb-6">
            Beyond that, I’m also a trained classical dancer, a CCRT (Central Government) scholarship holder, a Guinness Book of World Records holder, and an actor in the Tamil film industry.
          </p>

          <p className="text-lg md:text-xl text-gray-300 leading-relaxed mx-auto max-w-3xl">
            Overall, I’m building a career where technology, creativity, and performance come together to create experiences that are not just functional, but memorable.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex gap-6 justify-center flex-wrap pt-8"
        >
          <motion.button
            onClick={() => onNavigate("hero")}
            whileHover={{ scale: 1.08, boxShadow: "0 0 20px rgba(56, 189, 248, 0.5)" }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 border-2 border-blue-400 text-blue-400 font-semibold rounded-full hover:bg-blue-400/10 transition-all duration-300"
          >
            ← BACK
          </motion.button>

          <motion.button
            onClick={() => onNavigate("projects")}
            whileHover={{ scale: 1.08, boxShadow: "0 0 30px rgba(56, 189, 248, 0.8)" }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 bg-gradient-to-r from-blue-500 to-cyan-400 text-black font-semibold rounded-full hover:shadow-lg transition-all duration-300"
          >
            PROJECTS →
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
