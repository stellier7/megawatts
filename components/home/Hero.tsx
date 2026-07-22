'use client'

import React from 'react'
import Button from '@/components/ui/Button'
import GlowEffect from '@/components/ui/GlowEffect'

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image - Placeholder */}
      <div className="absolute inset-0 bg-mw-charcoal">
        <div className="absolute inset-0 bg-gradient-to-b from-mw-charcoal/60 via-mw-charcoal/40 to-mw-charcoal/80" />
        {/* Placeholder for hero image - will be replaced with actual photography */}
        <div className="absolute inset-0 bg-gradient-to-br from-mw-charcoal via-mw-charcoal/90 to-mw-black opacity-90" />
      </div>
      
      {/* Glow Effect Overlay */}
      <GlowEffect
        className="absolute inset-0"
        intensity="medium"
        enableCursorTracking={true}
      >
        <div className="h-full" />
      </GlowEffect>
      
      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Eyebrow */}
          <p className="text-eyebrow text-mw-stone uppercase mb-6 tracking-wider">
            Soluciones Profesionales
          </p>
          
          {/* Main Headline */}
          <h1 className="text-hero md:text-hero-lg text-mw-white mb-6 leading-tight">
            Iluminación que transforma espacios
          </h1>
          
          {/* Supporting Text */}
          <p className="text-body-lg md:text-body-lg-xl text-mw-stone max-w-2xl mx-auto mb-10 leading-relaxed">
            Soluciones profesionales de iluminación LED para hogares, negocios y proyectos arquitectónicos en Honduras.
          </p>
          
          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              variant="primary"
              size="lg"
              href="#featured-products"
              asLink
              className="w-full sm:w-auto"
            >
              Ver productos
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Button>
            
            <Button
              variant="secondary"
              size="lg"
              href="#contacto"
              asLink
              className="w-full sm:w-auto"
            >
              Solicitar cotización
            </Button>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex flex-col items-center animate-bounce">
          <svg
            className="w-6 h-6 text-mw-stone"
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
        </div>
      </div>
    </section>
  )
}
