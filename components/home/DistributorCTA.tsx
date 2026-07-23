import React from 'react'
import Button from '@/components/ui/Button'
import ScrollReveal from '@/components/ui/ScrollReveal'
import { getWhatsAppUrl } from '@/config/site'

export default function DistributorCTA() {
  const distributorMessage = 'Hola, me interesa información sobre cómo convertirme en distribuidor de MegaWatts.'
  
  const benefits = [
    {
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      ),
      title: 'Precios Competitivos',
      description: 'Descuentos por volumen y condiciones especiales para distribuidores',
    },
    {
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      ),
      title: 'Catálogo Completo',
      description: 'Acceso a toda nuestra línea de productos y novedades',
    },
    {
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
      ),
      title: 'Soporte Técnico',
      description: 'Asesoría profesional y capacitación para tu equipo',
    },
  ]
  
  return (
    <section id="distribuidor" className="relative py-32 md:py-48 overflow-hidden">
      {/* Strong orange gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-mw-orange/30 via-mw-ember/20 to-mw-orange/30" />
      <div className="absolute inset-0 bg-mw-black/60" />
      
      {/* Large orange glow orbs */}
      <div className="absolute top-1/3 left-1/3 w-[700px] h-[700px] bg-mw-orange/30 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 right-1/3 w-[700px] h-[700px] bg-mw-ember/30 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <ScrollReveal>
              <p className="text-eyebrow text-mw-orange uppercase mb-4 tracking-[0.2em] flex items-center justify-center gap-3">
                <span className="w-8 h-[1px] bg-mw-orange"></span>
                Para Profesionales
                <span className="w-8 h-[1px] bg-mw-orange"></span>
              </p>
            </ScrollReveal>
            
            <ScrollReveal delay={100}>
              <h2 className="text-section lg:text-section-lg text-mw-white mb-6 leading-tight">
                Conviértete en distribuidor MegaWatts
              </h2>
            </ScrollReveal>
            
            <ScrollReveal delay={200}>
              <p className="text-body-lg text-mw-stone/80 leading-relaxed max-w-3xl mx-auto">
                Únete a nuestra red de distribuidores autorizados y ofrece productos de iluminación 
                LED de primera calidad a tus clientes.
              </p>
            </ScrollReveal>
          </div>
          
          {/* Benefits Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {benefits.map((benefit, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <div className="group relative">
                  {/* Orange gradient card */}
                  <div className="relative bg-gradient-to-br from-mw-orange to-mw-ember rounded-3xl p-8 transition-all duration-500 hover:scale-105 hover:shadow-glow-orange-lg">
                    {/* Icon */}
                    <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-white/30 transition-all duration-300">
                      <svg className="w-8 h-8 text-mw-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {benefit.icon}
                      </svg>
                    </div>
                    
                    {/* Content */}
                    <h3 className="font-display font-semibold text-xl text-mw-white mb-3">
                      {benefit.title}
                    </h3>
                    <p className="text-sm text-mw-white/80 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          
          {/* CTA */}
          <ScrollReveal delay={400}>
            <div className="text-center">
              <Button
                variant="primary"
                size="lg"
                href={getWhatsAppUrl(distributorMessage)}
                asLink
                className="group bg-mw-white text-mw-orange hover:bg-mw-white hover:text-mw-ember shadow-glow-orange-lg hover:scale-110"
              >
                <span>Solicitar información</span>
                <svg 
                  className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
