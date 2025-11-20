"use client"

import { useState, useRef, useEffect } from "react"
import { AnimatePresence, motion } from "framer-motion"
import Hero from "@/components/hero"
import About from "@/components/about"
import Skills from "@/components/skills"
import Projects from "@/components/projects"
import Contact from "@/components/contact"
import Footer from "@/components/footer"
import StarsBackground from "@/components/stars-background"

type Section = "hero" | "about" | "skills" | "projects" | "contact"

const sections: Section[] = ["hero", "about", "skills", "projects", "contact"]

export default function Home() {
  const [activeSection, setActiveSection] = useState<Section>("hero")
  const [direction, setDirection] = useState<1 | -1>(1)
  const [isScrolling, setIsScrolling] = useState(false)
  const scrollTimeoutRef = useRef<NodeJS.Timeout>()

  const navigateToSection = (targetSection: Section) => {
    const currentIndex = sections.indexOf(activeSection)
    const targetIndex = sections.indexOf(targetSection)
    setDirection(targetIndex > currentIndex ? 1 : -1)
    setActiveSection(targetSection)
  }

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (activeSection !== "hero" || isScrolling) return

      if (e.deltaY > 0) {
        e.preventDefault()
        setIsScrolling(true)
        setDirection(1)
        setActiveSection("about")

        if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current)
        scrollTimeoutRef.current = setTimeout(() => setIsScrolling(false), 800)
      }
    }

    window.addEventListener("wheel", handleWheel, { passive: false })
    return () => window.removeEventListener("wheel", handleWheel)
  }, [activeSection, isScrolling])

  const renderSection = () => {
    switch (activeSection) {
      case "hero":
        return <Hero onNavigate={navigateToSection} key="hero" />
      case "about":
        return <About onNavigate={navigateToSection} key="about" />
      case "skills":
        return <Skills onNavigate={navigateToSection} key="skills" />
      case "projects":
        return <Projects onNavigate={navigateToSection} key="projects" />
      case "contact":
        return <Contact onNavigate={navigateToSection} key="contact" />
      default:
        return null
    }
  }

  return (
    <main className="bg-black text-white overflow-hidden relative w-full h-screen" style={{ perspective: "1500px" }}>
      <StarsBackground />

      <div
        style={{
          transformStyle: "preserve-3d",
          width: "100%",
          height: "100%",
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ rotateY: direction > 0 ? 90 : -90, opacity: 0, scale: 0.9 }}
            animate={{ rotateY: 0, opacity: 1, scale: 1 }}
            exit={{ rotateY: direction > 0 ? -90 : 90, opacity: 0, scale: 0.9 }}
            transition={{
              duration: 1,
              ease: "easeInOut",
              scale: { duration: 0.6 },
            }}
            style={{
              transformStyle: "preserve-3d",
              transformOrigin: "center center",
              width: "100%",
              height: "100%",
            }}
            className="absolute inset-0"
          >
            <div className="w-full h-full overflow-y-auto">{renderSection()}</div>
          </motion.div>
        </AnimatePresence>
      </div>

      {activeSection === "contact" && <Footer />}
    </main>
  )
}
