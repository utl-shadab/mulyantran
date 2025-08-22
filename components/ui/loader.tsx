"use client"

import { useEffect, useState, useRef } from "react"
import gsap from "gsap"
import Image from "next/image"

export function Loader() {
  const [progress, setProgress] = useState(0)
  const [isVisible, setIsVisible] = useState(true)
  
  // Refs for GSAP animations
  const loaderRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLImageElement>(null)
  const progressContainerRef = useRef<HTMLDivElement>(null)
  const progressBarRef = useRef<HTMLDivElement>(null)
  const progressTextRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Entrance animations
    const entranceTl = gsap.timeline()
    
    // Set initial states
    gsap.set([logoRef.current, progressContainerRef.current, progressTextRef.current], {
      opacity: 0,
      scale: 0
    })
    gsap.set(progressBarRef.current, { width: "0%" })

    // Entrance timeline
    entranceTl
      .to(logoRef.current, {
        opacity: 1,
        scale: 1,
        duration: 0.8,
        ease: "back.out(1.7)"
      })
      .to(progressContainerRef.current, {
        opacity: 1,
        scaleX: 1,
        duration: 0.6,
        ease: "power2.out"
      }, "-=0.3")
      .to(progressTextRef.current, {
        opacity: 1,
        scale: 1,
        duration: 0.4,
        ease: "power2.out"
      }, "-=0.2")

    // Progress animation
    const timer = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev >= 100 ? 100 : prev + 2
        
        // Animate progress bar with GSAP
        gsap.to(progressBarRef.current, {
          width: `${newProgress}%`,
          duration: 0.1,
          ease: "power2.out"
        })
        
        // Update text content directly
        if (progressTextRef.current) {
          progressTextRef.current.textContent = `${newProgress}%`
        }

        if (newProgress >= 100) {
          clearInterval(timer)
          
          // Exit animation
          setTimeout(() => {
            const exitTl = gsap.timeline({
              onComplete: () => setIsVisible(false)
            })
            
            exitTl.to(loaderRef.current, {
              y: "-100%",
              scale: 0.95,
              duration: 0.8,
              ease: "power3.inOut"
            })
          }, 500)
        }
        
        return newProgress
      })
    }, 50)

    return () => clearInterval(timer)
  }, [])

  if (!isVisible) return null

  return (
    <div 
      ref={loaderRef}
      className="fixed inset-0 z-[9999] bg-mulyantaran-black flex items-center justify-center"
    >
      <div className="relative">
        {/* Logo */}
        <div className="mb-8 flex justify-center">
          <Image 
            ref={logoRef}
            src="/images/mulyantaran-logo.png" 
            alt="Mulyantaran" 
            width={240}
            height={240}
            className="h-60 w-auto" 
          />
        </div>

        {/* Progress Bar Container */}
        <div 
          ref={progressContainerRef}
          className="w-80 h-1 bg-mulyantaran-dark-gray rounded-full overflow-hidden"
        >
          {/* Progress Bar */}
          <div
            ref={progressBarRef}
            className="h-full bg-gradient-to-r from-mulyantaran-gold to-mulyantaran-accent rounded-full"
            style={{
              transformOrigin: "left center",
            }}
          />
        </div>

        {/* Progress Text */}
        <div 
          ref={progressTextRef}
          className="text-center mt-4 text-mulyantaran-text-gray text-sm font-medium"
        >
          0%
        </div>
      </div>
    </div>
  )
}