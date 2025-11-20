"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import ProjectCard from "./project-card"

interface ProjectsProps {
  onNavigate: (section: "contact" | "about") => void
}

const projects = [
  {
    id: 1,
    title: "Leaf Disease Detection",
    subtitle: "Deep Learning Project",
    description: "Deep learning–based plant leaf disease classification using CNNs.",
    github: "https://github.com/pavitrapemmaraju16-coder/leaf-disease-detection-miniproject",
    color: "from-cyan-400 to-blue-600",
    thumbnail: "/leaf-disease.jpg",
  },
  {
    id: 2,
    title: "Text Summarization",
    subtitle: "NLP Project",
    description: "Sequence-to-sequence NLP model for generating concise summaries from long text.",
    github: "https://github.com/pavitrapemmaraju16-coder/text-summerization-deep-learning",
    color: "from-blue-500 to-purple-600",
    thumbnail: "/text-summarizer.jpg",
  },
  {
    id: 3,
    title: "Classi-Gram – Text Classifier & Grammar Check",
    subtitle: "NLP & Grammar AI Tool",
    description:
      "Dual-purpose NLP tool for text classification and AI-based grammar correction using transformer models.",
    github: "https://github.com/pavitrapemmaraju16-coder/classi-gram-AI-NLP-textclassification-grammar-check",
    color: "from-purple-500 to-cyan-400",
    thumbnail: "/classiagram.jpg",
  },
]

export default function Projects({ onNavigate }: ProjectsProps) {
  const [activeIndex, setActiveIndex] = useState(0)

  const handleNextProject = () => {
    setActiveIndex((prev) => (prev + 1) % projects.length)
  }

  const handlePreviousProject = () => {
    setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length)
  }

  const getCardPosition = (index: number) => {
    const distance = (index - activeIndex + projects.length) % projects.length
    return distance
  }

  return (
    <section id="projects" className="min-h-screen px-4 md:px-6 bg-black overflow-hidden relative">
      {/* Animated background blobs */}
      <motion.div
        animate={{
          y: [0, 40, 0],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 12, repeat: Number.POSITIVE_INFINITY }}
        className="absolute top-10 left-20 w-96 h-96 bg-purple-500/15 rounded-full blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{
          y: [0, -40, 0],
          opacity: [0.15, 0.35, 0.15],
        }}
        transition={{ duration: 14, repeat: Number.POSITIVE_INFINITY, delay: 2 }}
        className="absolute bottom-10 right-20 w-80 h-80 bg-blue-500/15 rounded-full blur-3xl pointer-events-none"
      />

      {/* Content wrapper with proper spacing */}
      <div className="max-w-6xl mx-auto relative z-10 pt-20 pb-40">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold text-center bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent mb-28"
        >
          PROJECTS
        </motion.h2>

        <div className="flex flex-col items-center gap-20 mb-32">
          <ProjectCard
            key={projects[activeIndex].id}
            project={projects[activeIndex]}
            isActive={true}
            onNext={handleNextProject}
            onPrevious={handlePreviousProject}
          />
        </div>

        {/* Navigation dots and previous/next buttons */}
        <div className="flex justify-center items-center gap-6 md:gap-8 flex-wrap mb-32">
          <motion.button
            onClick={handlePreviousProject}
            whileHover={{ scale: 1.1, x: -5 }}
            whileTap={{ scale: 0.95 }}
            className="text-cyan-300 hover:text-cyan-100 font-semibold transition-colors text-base md:text-lg"
          >
            ← Previous
          </motion.button>

          <div className="flex gap-3">
            {projects.map((_, index) => (
              <motion.div
                key={index}
                className={`h-3 rounded-full transition-all duration-300 cursor-pointer ${
                  index === activeIndex
                    ? "w-8 bg-gradient-to-r from-cyan-400 to-blue-500"
                    : "w-3 bg-cyan-400/30 hover:bg-cyan-400/60"
                }`}
                onClick={() => setActiveIndex(index)}
                whileHover={{ scale: 1.2 }}
              />
            ))}
          </div>

          <motion.button
            onClick={handleNextProject}
            whileHover={{ scale: 1.1, x: 5 }}
            whileTap={{ scale: 0.95 }}
            className="text-cyan-300 hover:text-cyan-100 font-semibold transition-colors text-base md:text-lg"
          >
            Next →
          </motion.button>
        </div>

        <div className="flex justify-center gap-6 md:gap-8 flex-wrap pt-8">
          <motion.button
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            onClick={() => onNavigate("about")}
            whileHover={{ scale: 1.08, boxShadow: "0 0 20px rgba(56, 189, 248, 0.5)" }}
            whileTap={{ scale: 0.95 }}
            className="px-8 md:px-10 py-3 md:py-4 border-2 border-blue-400 text-blue-400 font-semibold rounded-full hover:bg-blue-400/10 transition-all duration-300 text-sm md:text-base"
          >
            ← BACK
          </motion.button>

          <motion.button
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            onClick={() => onNavigate("contact")}
            whileHover={{ scale: 1.08, boxShadow: "0 0 30px rgba(56, 189, 248, 0.8)" }}
            whileTap={{ scale: 0.95 }}
            className="px-8 md:px-10 py-3 md:py-4 bg-gradient-to-r from-blue-500 to-cyan-400 text-black font-semibold rounded-full hover:shadow-lg transition-all duration-300 text-sm md:text-base"
          >
            LET&apos;S WORK TOGETHER
          </motion.button>
        </div>
      </div>
    </section>
  )
}
