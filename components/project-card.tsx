"use client"

import { motion } from "framer-motion"

interface ProjectCardProps {
  project: {
    id: number
    title: string
    subtitle: string
    description: string
    github: string
    color: string
    thumbnail: string
  }
  isActive: boolean
  onNext: () => void
  onPrevious: () => void
}

export default function ProjectCard({ project, isActive, onNext, onPrevious }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 100, rotateY: 90 }}
      animate={{ opacity: 1, x: 0, rotateY: 0 }}
      exit={{ opacity: 0, x: -100, rotateY: -90 }}
      transition={{ type: "spring", stiffness: 300, damping: 30, duration: 0.6 }}
      className="w-full"
    >
      <motion.div
        whileHover={isActive ? { y: -8, scale: 1.02 } : {}}
        onClick={isActive ? onNext : undefined}
        transition={{ duration: 0.3 }}
        className={`relative group mx-auto max-w-5xl ${isActive ? "cursor-pointer" : ""}`}
      >
        {/* Neon border with glow */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${project.color} rounded-3xl opacity-30 blur-xl group-hover:opacity-50 transition-opacity duration-300`}
        ></div>

        {/* Card container */}
        <div className="relative bg-slate-900/80 border border-cyan-400/30 rounded-3xl p-8 md:p-12 backdrop-blur-sm hover:border-cyan-400/60 transition-all duration-300">
          {/* Project content grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Left side - Number, label, and title */}
            <div className="md:col-span-4">
              <div className="text-7xl md:text-8xl font-bold bg-gradient-to-br from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">
                0{project.id}
              </div>
              <div className="text-xs text-cyan-400 font-semibold tracking-widest mb-3">PROJECT</div>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">{project.title}</h3>
              <p className="text-cyan-300 font-light text-lg">{project.subtitle}</p>
            </div>

            {/* Center - Project thumbnail */}
            <div className="md:col-span-3 flex justify-center">
              <div className="relative w-48 h-48 rounded-3xl overflow-hidden border border-cyan-400/40 shadow-2xl hover:shadow-cyan-500/50 transition-shadow duration-300">
                <img
                  src={project.thumbnail || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-20 mix-blend-overlay`} />
              </div>
            </div>

            {/* Right side - Description and button */}
            <div className="md:col-span-5 flex flex-col justify-between">
              <p className="text-gray-300 text-lg leading-relaxed mb-8">{project.description}</p>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-3 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400/50 text-cyan-300 font-semibold rounded-full hover:from-cyan-500/40 hover:to-blue-500/40 hover:border-cyan-300/80 hover:shadow-lg hover:shadow-cyan-500/30 transition-all duration-300 w-fit"
              >
                VIEW CODE →
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
