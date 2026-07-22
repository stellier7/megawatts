'use client'

import React, { useEffect, useRef, useState } from 'react'

interface GlowEffectProps {
  children: React.ReactNode
  className?: string
  intensity?: 'low' | 'medium' | 'high'
  enableCursorTracking?: boolean
}

export default function GlowEffect({
  children,
  className = '',
  intensity = 'medium',
  enableCursorTracking = false,
}: GlowEffectProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [glowPosition, setGlowPosition] = useState({ x: 50, y: 50 })
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  
  useEffect(() => {
    // Check for reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mediaQuery.matches)
    
    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches)
    }
    
    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])
  
  useEffect(() => {
    if (!enableCursorTracking || prefersReducedMotion) return
    
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return
      
      const rect = containerRef.current.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width) * 100
      const y = ((e.clientY - rect.top) / rect.height) * 100
      
      setGlowPosition({ x, y })
    }
    
    const container = containerRef.current
    if (container) {
      container.addEventListener('mousemove', handleMouseMove)
      return () => container.removeEventListener('mousemove', handleMouseMove)
    }
  }, [enableCursorTracking, prefersReducedMotion])
  
  const intensityOpacity = {
    low: '0.15',
    medium: '0.2',
    high: '0.3',
  }
  
  const glowStyle = prefersReducedMotion
    ? {
        background: `radial-gradient(circle at 50% 50%, rgba(255, 90, 31, ${intensityOpacity[intensity]}) 0%, transparent 60%)`,
      }
    : {
        background: `radial-gradient(circle at ${glowPosition.x}% ${glowPosition.y}%, rgba(255, 90, 31, ${intensityOpacity[intensity]}) 0%, transparent 60%)`,
        transition: 'background 150ms ease-out',
      }
  
  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <div
        className="absolute inset-0 pointer-events-none"
        style={glowStyle}
        aria-hidden="true"
      />
      <div className="relative z-10">{children}</div>
    </div>
  )
}
