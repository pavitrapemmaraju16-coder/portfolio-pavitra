"use client"

import { motion } from "framer-motion"
import { type FormEvent, useState } from "react"
import { useInView } from "framer-motion"
import { useRef } from "react"

interface ContactProps {
  onNavigate?: (section: "projects") => void
}

export default function Contact({ onNavigate }: ContactProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })
  const [submitted, setSubmitted] = useState(false)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")

  const [isSending, setIsSending] = useState(false)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSending(true)

    // Try server-side API first
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      })

      if (res.ok) {
        setSubmitted(true)
        setName('')
        setEmail('')
        setMessage('')
        setTimeout(() => setSubmitted(false), 3000)
        setIsSending(false)
        return
      }

      // If API indicates SMTP isn't configured, fall back to mailto
      const data = await res.json().catch(() => null)
      if (data?.error === 'SMTP not configured') {
        // fallback to mailto
        const subject = encodeURIComponent("Let's Work Together")
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)
        const mailto = `mailto:pavitrapemmaraju16@gmail.com?subject=${subject}&body=${body}`
        window.location.href = mailto
        setSubmitted(true)
        setTimeout(() => setSubmitted(false), 3000)
        setIsSending(false)
        return
      }

      // Other API error
      console.error('Contact API error', data)
      setIsSending(false)
      alert('Unable to send message. Please try again or use the Email link.')
    } catch (err) {
      // Network / fetch failure — fallback to mailto
      console.error('Contact submit failed, falling back to mailto', err)
      const subject = encodeURIComponent("Let's Work Together")
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)
      const mailto = `mailto:pavitrapemmaraju16@gmail.com?subject=${subject}&body=${body}`
      window.location.href = mailto
      setSubmitted(true)
      setTimeout(() => setSubmitted(false), 3000)
      setIsSending(false)
    }
  }

  return (
    <section
      id="contact"
      ref={ref}
      className="py-24 px-6 bg-black relative overflow-hidden min-h-screen flex items-center"
    >
      {/* Background blur */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">Let{"'"}s Work Together</h2>
          <p className="text-xl text-gray-300">Open to internships, freelance work, and exciting collaborations.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-6 py-4 bg-blue-900/20 border border-blue-400/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-400/60 transition-colors"
                  required
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Your Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-6 py-4 bg-blue-900/20 border border-blue-400/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-400/60 transition-colors"
                  required
                />
              </div>
              <div>
                <textarea
                  placeholder="Your Message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-6 py-4 bg-blue-900/20 border border-blue-400/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-400/60 transition-colors resize-none"
                  required
                ></textarea>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="w-full px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-400 text-black font-bold rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300"
              >
                Send Message
              </motion.button>

              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="p-4 bg-green-500/20 border border-green-400/50 text-green-300 rounded-lg text-center"
                >
                  ✓ Message sent successfully!
                </motion.div>
              )}
            </form>
          </motion.div>

          {/* Contact Links */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col justify-center space-y-8"
          >
            <div>
              <p className="text-blue-400 font-semibold mb-3">Follow & Connect</p>
              <div className="space-y-4">
                <a
                  href="https://github.com/pavitrapemmaraju16-coder"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-300 hover:text-cyan-300 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-full bg-blue-500/20 border border-blue-400/30 flex items-center justify-center group-hover:border-cyan-400/50 group-hover:bg-cyan-500/20 transition-all">
                    <span className="text-lg">→</span>
                  </div>
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/pavi-tra-074699310"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-300 hover:text-cyan-300 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-full bg-blue-500/20 border border-blue-400/30 flex items-center justify-center group-hover:border-cyan-400/50 group-hover:bg-cyan-500/20 transition-all">
                    <span className="text-lg">→</span>
                  </div>
                  LinkedIn
                </a>
                <a
                  href={`mailto:pavitrapemmaraju16@gmail.com?subject=${encodeURIComponent("Let's Work Together")}&body=${encodeURIComponent("Hi Pavitra,\n\nI'd like to connect with you.")}`}
                  className="flex items-center gap-3 text-gray-300 hover:text-cyan-300 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-full bg-blue-500/20 border border-blue-400/30 flex items-center justify-center group-hover:border-cyan-400/50 group-hover:bg-cyan-500/20 transition-all">
                    <span className="text-lg">→</span>
                  </div>
                  Email
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex justify-center mt-12"
        >
          <motion.button
            onClick={() => onNavigate?.("projects")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 border-2 border-blue-400 text-blue-400 font-semibold rounded-full hover:bg-blue-400/10 transition-all duration-300"
          >
            ← BACK
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
