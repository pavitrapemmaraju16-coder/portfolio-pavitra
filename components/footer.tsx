"use client"

import { motion } from "framer-motion"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-black border-t border-blue-400/20 py-8 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center text-gray-400 hover:text-blue-400 transition-colors"
        >
          <p>© {currentYear} P.V.N. Sai Pavitra · UI/UX Designer & Frontend Developer</p>
        </motion.div>
      </div>
    </footer>
  )
}
