"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"

interface CubeTransitionProps {
  children: ReactNode
  isActive: boolean
  rotation: "rotateX" | "rotateY"
}

export default function CubeTransition({ children, isActive, rotation }: CubeTransitionProps) {
  const isRotateX = rotation === "rotateX"

  return (
    <div style={{ perspective: "2000px" }} className="w-full">
      <motion.div
        initial={
          isActive
            ? isRotateX
              ? { rotateX: 90, opacity: 0 }
              : { rotateY: 90, opacity: 0 }
            : isRotateX
              ? { rotateX: -90, opacity: 0 }
              : { rotateY: -90, opacity: 0 }
        }
        animate={
          isActive
            ? { rotateX: 0, rotateY: 0, opacity: 1 }
            : isRotateX
              ? { rotateX: -90, opacity: 0 }
              : { rotateY: -90, opacity: 0 }
        }
        exit={isRotateX ? { rotateX: -90, opacity: 0 } : { rotateY: -90, opacity: 0 }}
        transition={{
          duration: 0.8,
          ease: "easeInOut",
          type: "spring",
          stiffness: 100,
          damping: 20,
        }}
        style={{
          transformStyle: "preserve-3d",
          transformOrigin: "center center",
        }}
        className="w-full"
      >
        {children}
      </motion.div>
    </div>
  )
}
