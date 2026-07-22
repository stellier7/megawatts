import React from 'react'
import Button from '@/components/ui/Button'
import { getWhatsAppUrl } from '@/config/site'

export default function DistributorCTA() {
  const distributorMessage = 'Hola, me interesa información sobre cómo convertirme en distribuidor de MegaWatts.'
  
  return (
    <section id="distribuidor" className="bg-mw-charcoal py-20 md:py-32 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgb(255, 90, 31) 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-eyebrow text-mw-orange uppercase mb-4 tracking-wider font-display">
              Para Profesionales
            </p>
            
            <h2 className="text-section md:text-section-lg text-mw-white mb-6">
              Conviértete en distribuidor MegaWatts
            </h2>
            
            <p className="text-body-lg text-mw-stone leading-relaxed max-w-2xl mx-auto">
              Únete a nuestra red de distribuidores autorizados y ofrece productos de iluminación 
              LED de primera calidad a tus clientes. Acceso a catálogo completo, soporte técnico 
              y precios especiales para mayoristas.
            </p>
          </div>
          
          {/* Benefits Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-mw-orange/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-mw-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-display font-semibold text-lg text-mw-white mb-2">
                Precios Competitivos
              </h3>
              <p className="text-sm text-mw-stone">
                Descuentos por volumen y condiciones especiales para distribuidores
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-mw-orange/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-mw-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="font-display font-semibold text-lg text-mw-white mb-2">
                Catálogo Completo
              </h3>
              <p className="text-sm text-mw-stone">
                Acceso a toda nuestra línea de productos y novedades
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-mw-orange/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-mw-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="font-display font-semibold text-lg text-mw-white mb-2">
                Soporte Técnico
              </h3>
              <p className="text-sm text-mw-stone">
                Asesoría profesional y capacitación para tu equipo
              </p>
            </div>
          </div>
          
          {/* CTA */}
          <div className="text-center">
            <Button
              variant="primary"
              size="lg"
              href={getWhatsAppUrl(distributorMessage)}
              asLink
              className="inline-flex"
            >
              Solicitar información
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
