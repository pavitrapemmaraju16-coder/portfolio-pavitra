"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

interface SkillsProps {
  onNavigate: (section: "projects" | "contact" | "about") => void
}

const skills = [
  "UI/UX Design",
  "Wireframing & Prototyping",
  "Figma",
  "HTML",
  "CSS",
  "JavaScript",
  "Python",
  "SQL",
  "MongoDB",
  "DBMS",
  "NLP / Deep Learning",
  "Digital Marketing Basics",
]

export default function Skills({ onNavigate }: SkillsProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section ref={ref} id="skills" className="py-24 px-6 bg-black">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          className="text-5xl md:text-6xl font-bold mb-16 text-center"
        >
          SKILLS
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-16"
        >
          {skills.map((skill, index) => (
            <motion.div key={index} variants={itemVariants}>
              <motion.div
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 30px rgba(59, 130, 246, 0.5)",
                }}
                className="px-6 py-4 bg-gradient-to-br from-blue-900/30 to-cyan-900/30 border border-blue-400/30 rounded-full text-center font-semibold text-blue-300 hover:text-cyan-300 transition-colors cursor-default"
              >
                {skill}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        <div className="flex justify-center gap-4">
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            onClick={() => onNavigate("about")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 border-2 border-blue-400 text-blue-400 font-semibold rounded-full hover:bg-blue-400/10 transition-all duration-300"
          >
            ← BACK
          </motion.button>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            onClick={() => onNavigate("projects")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 bg-gradient-to-r from-blue-500 to-cyan-400 text-black font-semibold rounded-full hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300"
          >
            PROJECTS
          </motion.button>
        </div>
      </div>
    </section>
  )
}
