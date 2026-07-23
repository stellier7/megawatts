import React from 'react'

export default function About() {
  return (
    <section id="about" className="bg-mw-white py-20 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            {/* Content */}
            <div>
              <p className="text-eyebrow text-mw-orange uppercase mb-4 tracking-wider font-display">
                Quiénes Somos
              </p>
              
              <h2 className="text-section md:text-section-lg text-mw-charcoal mb-6">
                Líderes en iluminación profesional
              </h2>
              
              <div className="space-y-4 text-body-lg text-mw-charcoal/80 leading-relaxed">
                <p>
                  MegaWatts es su socio de confianza para soluciones de iluminación LED en Honduras. 
                  Combinamos tecnología de vanguardia con diseño excepcional para transformar espacios 
                  residenciales, comerciales e industriales.
                </p>
                
                <p>
                  Nos especializamos en productos de alta calidad que no solo embellecen ambientes, 
                  sino que también optimizan el consumo energético y reducen costos operativos. 
                  Desde proyectos residenciales hasta grandes instalaciones comerciales, ofrecemos 
                  asesoría especializada y soporte técnico completo.
                </p>
                
                <p className="font-medium text-mw-charcoal">
                  Calidad, innovación y servicio profesional en cada proyecto.
                </p>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mt-10 pt-10 border-t border-mw-charcoal/10">
                <div>
                  <div className="text-3xl md:text-4xl font-display font-bold text-mw-orange mb-1">
                    10+
                  </div>
                  <div className="text-sm text-mw-charcoal/60">
                    Años de experiencia
                  </div>
                </div>
                
                <div>
                  <div className="text-3xl md:text-4xl font-display font-bold text-mw-orange mb-1">
                    500+
                  </div>
                  <div className="text-sm text-mw-charcoal/60">
                    Proyectos completados
                  </div>
                </div>
                
                <div>
                  <div className="text-3xl md:text-4xl font-display font-bold text-mw-orange mb-1">
                    100%
                  </div>
                  <div className="text-sm text-mw-charcoal/60">
                    Satisfacción
                  </div>
                </div>
              </div>
            </div>
            
            {/* Image Placeholder */}
            <div className="relative">
              <div className="aspect-square rounded-lg bg-gradient-to-br from-mw-charcoal/10 to-mw-orange/20 flex items-center justify-center">
                {/* Placeholder - will be replaced with actual image */}
                <div className="text-center p-8">
                  <svg
                    className="w-24 h-24 mx-auto text-mw-orange/40 mb-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                    />
                  </svg>
                  <p className="text-sm text-mw-charcoal/40 font-display">
                    Imagen de productos / instalación
                  </p>
                </div>
              </div>
              
              {/* Decorative element */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-mw-orange/10 rounded-lg -z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
