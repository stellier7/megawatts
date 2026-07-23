import React from 'react'
import ScrollReveal from '@/components/ui/ScrollReveal'

export default function About() {
  return (
    <section id="about" className="bg-mw-white py-32 md:py-48 relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(255, 90, 31, 0.1) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>
      
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            {/* Content */}
            <div>
              <ScrollReveal>
                <p className="text-eyebrow text-mw-orange uppercase mb-4 tracking-[0.2em] flex items-center gap-3">
                  <span className="w-8 h-[1px] bg-mw-orange"></span>
                  Quiénes Somos
                </p>
              </ScrollReveal>
              
              <ScrollReveal delay={100}>
                <h2 className="text-section lg:text-section-lg text-mw-charcoal mb-8 leading-tight">
                  Líderes en iluminación profesional
                </h2>
              </ScrollReveal>
              
              <div className="space-y-6">
                <ScrollReveal delay={200}>
                  <p className="text-body-lg text-mw-charcoal/70 leading-relaxed">
                    MegaWatts es su socio de confianza para soluciones de iluminación LED en Honduras. 
                    Combinamos tecnología de vanguardia con diseño excepcional para transformar espacios 
                    residenciales, comerciales e industriales.
                  </p>
                </ScrollReveal>
                
                <ScrollReveal delay={300}>
                  <p className="text-body-lg text-mw-charcoal/70 leading-relaxed">
                    Nos especializamos en productos de alta calidad que no solo embellecen ambientes, 
                    sino que también optimizan el consumo energético y reducen costos operativos.
                  </p>
                </ScrollReveal>
                
                <ScrollReveal delay={400}>
                  <p className="text-lg font-medium text-mw-charcoal border-l-4 border-mw-orange pl-6 py-2">
                    Calidad, innovación y servicio profesional en cada proyecto.
                  </p>
                </ScrollReveal>
              </div>
              
              {/* Stats */}
              <ScrollReveal delay={500}>
                <div className="grid grid-cols-3 gap-8 mt-12 pt-12 border-t border-mw-charcoal/10">
                  {[
                    { number: '10+', label: 'Años de experiencia' },
                    { number: '500+', label: 'Proyectos completados' },
                    { number: '100%', label: 'Satisfacción' },
                  ].map((stat, index) => (
                    <div key={index} className="group">
                      <div className="text-4xl lg:text-5xl font-display font-bold text-mw-orange mb-2 group-hover:scale-110 transition-transform duration-300">
                        {stat.number}
                      </div>
                      <div className="text-sm text-mw-charcoal/60 leading-tight">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
            
            {/* Image Placeholder with premium styling */}
            <ScrollReveal delay={200} className="lg:order-first">
              <div className="relative group">
                {/* Main card */}
                <div className="relative aspect-[4/5] rounded-3xl bg-gradient-to-br from-mw-charcoal/5 to-mw-orange/10 overflow-hidden shadow-premium group-hover:shadow-premium-lg transition-all duration-500">
                  {/* Glow effect on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-mw-orange/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Content placeholder */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg
                      className="w-32 h-32 text-mw-orange/30 group-hover:text-mw-orange/50 transition-colors duration-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth={1}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                      />
                    </svg>
                  </div>
                  
                  {/* Subtle grid overlay */}
                  <div 
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                      backgroundImage: `linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px),
                                       linear-gradient(90deg, rgba(0,0,0,0.05) 1px, transparent 1px)`,
                      backgroundSize: '30px 30px',
                    }}
                  />
                </div>
                
                {/* Decorative floating element */}
                <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-mw-orange/5 rounded-3xl -z-10 group-hover:scale-110 transition-transform duration-500" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
