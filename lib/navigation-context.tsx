"use client"

import type React from "react"

import { createContext, useContext, useState } from "react"

type NavigationContextType = {
  activeSection: string
  goToSection: (sectionId: string) => void
  isTransitioning: boolean
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined)

export function NavigationProvider({ children }: { children: React.ReactNode }) {
  const [activeSection, setActiveSection] = useState("hero")
  const [isTransitioning, setIsTransitioning] = useState(false)

  const goToSection = (sectionId: string) => {
    setIsTransitioning(true)
    setActiveSection(sectionId)
    setTimeout(() => setIsTransitioning(false), 800)
  }

  return (
    <NavigationContext.Provider value={{ activeSection, goToSection, isTransitioning }}>
      {children}
    </NavigationContext.Provider>
  )
}

export function useNavigation() {
  const context = useContext(NavigationContext)
  if (!context) {
    throw new Error("useNavigation must be used within NavigationProvider")
  }
  return context
}
