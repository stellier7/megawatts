import React from 'react'
import ScrollReveal from '@/components/ui/ScrollReveal'

export default function WhyMegaWatts() {
  const reasons = [
    {
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />,
      title: 'Calidad Garantizada',
      description: 'Productos certificados con garantía extendida y respaldo de fabricantes líderes.',
    },
    {
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />,
      title: 'Amplio Inventario',
      description: 'Stock permanente de productos LED para entrega inmediata en todo Honduras.',
    },
    {
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />,
      title: 'Asesoría Técnica',
      description: 'Equipo especializado para ayudarte a elegir la mejor solución de iluminación.',
    },
    {
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />,
      title: 'Eficiencia Energética',
      description: 'Reduce tu consumo eléctrico hasta 85% con tecnología LED de última generación.',
    },
    {
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />,
      title: 'Soporte B2B',
      description: 'Programas especiales para arquitectos, constructores y distribuidores.',
    },
    {
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />,
      title: 'Entrega Confiable',
      description: 'Logística eficiente con cobertura en San Pedro Sula, Tegucigalpa y más.',
    },
  ]
  
  return (
    <section className="bg-white py-32 md:py-48 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-mw-orange/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-mw-orange/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative">
        {/* Section Header */}
        <div className="max-w-4xl mx-auto text-center mb-20">
          <ScrollReveal>
            <p className="text-eyebrow text-mw-orange uppercase mb-4 tracking-[0.2em] flex items-center justify-center gap-3">
              <span className="w-8 h-[1px] bg-mw-orange"></span>
              Ventajas
              <span className="w-8 h-[1px] bg-mw-orange"></span>
            </p>
          </ScrollReveal>
          
          <ScrollReveal delay={100}>
            <h2 className="text-section lg:text-section-lg text-mw-charcoal mb-6 leading-tight">
              ¿Por qué elegir MegaWatts?
            </h2>
          </ScrollReveal>
          
          <ScrollReveal delay={200}>
            <p className="text-body-lg text-mw-charcoal/60 leading-relaxed max-w-2xl mx-auto">
              Somos más que un proveedor de iluminación. Somos tu socio estratégico 
              para proyectos de iluminación profesional.
            </p>
          </ScrollReveal>
        </div>
        
        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {reasons.map((reason, index) => (
            <ScrollReveal key={index} delay={index * 50}>
              <div className="group relative">
                {/* Card */}
                <div className="h-full p-8 rounded-3xl bg-gradient-to-br from-mw-charcoal/[0.02] to-mw-orange/[0.03] border border-mw-charcoal/5 transition-all duration-500 hover:shadow-premium hover:border-mw-orange/20 hover:-translate-y-2">
                  {/* Icon */}
                  <div className="mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-mw-orange/10 flex items-center justify-center group-hover:bg-mw-orange/20 group-hover:scale-110 transition-all duration-300">
                      <svg
                        className="w-7 h-7 text-mw-orange"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        {reason.icon}
                      </svg>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <h3 className="font-display font-semibold text-xl text-mw-charcoal mb-3 group-hover:text-mw-orange transition-colors duration-300">
                    {reason.title}
                  </h3>
                  <p className="text-sm text-mw-charcoal/60 leading-relaxed">
                    {reason.description}
                  </p>
                  
                  {/* Hover gradient overlay */}
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-mw-orange/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
