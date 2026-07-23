'use client'

import React, { useEffect, useState } from 'react'
import Button from '@/components/ui/Button'
import { motion } from 'framer-motion'

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0.5, y: 0.5 })
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      })
    }
    
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-mw-black">
      {/* Strong orange gradient background */}
      <div 
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, rgba(255, 90, 31, 0.25) 0%, rgba(196, 57, 11, 0.15) 40%, transparent 70%)`,
          transition: 'background 0.3s ease-out',
        }}
      />
      
      {/* Orange overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-mw-orange/20 via-transparent to-mw-ember/20" />
      
      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255, 90, 31, 0.3) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255, 90, 31, 0.3) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
      />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 sm:px-8 lg:px-12 pt-20 pb-32">
        <div className="max-w-6xl mx-auto">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-eyebrow text-mw-orange uppercase mb-6 tracking-[0.2em] flex items-center gap-3">
              <span className="w-8 h-[1px] bg-mw-orange"></span>
              Soluciones Profesionales
            </p>
          </motion.div>
          
          {/* Main Headline - Staggered animation */}
          <div className="mb-8 overflow-hidden">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-hero md:text-hero-lg text-mw-white leading-[1.05] tracking-tighter"
            >
              Iluminación que
              <br />
              <span className="text-mw-orange bg-gradient-to-r from-mw-orange to-mw-ember bg-clip-text text-transparent">
                transforma espacios
              </span>
            </motion.h1>
          </div>
          
          {/* Supporting Text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="text-body-lg md:text-body-lg-xl text-mw-stone max-w-3xl mb-12 leading-relaxed"
          >
            Soluciones profesionales de iluminación LED para hogares, negocios y proyectos arquitectónicos en Honduras. Calidad, diseño y eficiencia energética.
          </motion.p>
          
          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button
              variant="primary"
              size="lg"
              href="#featured-products"
              asLink
              className="group"
            >
              <span>Ver productos</span>
              <svg 
                className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Button>
            
            <Button
              variant="secondary"
              size="lg"
              href="#contacto"
              asLink
            >
              Solicitar cotización
            </Button>
          </motion.div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-xs text-mw-stone/60 uppercase tracking-wider">Scroll</span>
          <svg
            className="w-5 h-5 text-mw-stone/60"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  )
}
