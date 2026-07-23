import React from 'react'
import ScrollReveal from '@/components/ui/ScrollReveal'

export default function About() {
  const features = [
    {
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      ),
      title: 'Tecnología LED',
      description: 'Última generación de iluminación LED de alta eficiencia'
    },
    {
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      ),
      title: 'Calidad Premium',
      description: 'Productos certificados con garantía extendida'
    },
    {
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      ),
      title: 'Entrega Rápida',
      description: 'Stock permanente para entrega inmediata'
    },
    {
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      ),
      title: 'Ahorro 85%',
      description: 'Reduce tu consumo eléctrico significativamente'
    }
  ]

  const stats = [
    { number: '10+', label: 'Años de experiencia' },
    { number: '500+', label: 'Proyectos' },
    { number: '100%', label: 'Satisfacción' },
  ]
  
  return (
    <section id="about" className="bg-gradient-to-b from-mw-black via-mw-charcoal to-mw-black py-32 md:py-48 relative overflow-hidden">
      {/* Orange glow orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-mw-orange/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-mw-ember/20 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-20">
            <ScrollReveal>
              <p className="text-eyebrow text-mw-orange uppercase mb-4 tracking-[0.2em] flex items-center justify-center gap-3">
                <span className="w-8 h-[1px] bg-mw-orange"></span>
                Quiénes Somos
                <span className="w-8 h-[1px] bg-mw-orange"></span>
              </p>
            </ScrollReveal>
            
            <ScrollReveal delay={100}>
              <h2 className="text-section lg:text-section-lg text-mw-white mb-6 leading-tight">
                Líderes en iluminación profesional
              </h2>
            </ScrollReveal>
          </div>
          
          {/* Feature Cards Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {features.map((feature, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <div className="group relative h-full">
                  <div className="relative bg-gradient-to-br from-mw-orange/10 to-mw-ember/10 backdrop-blur-sm border border-mw-orange/20 rounded-3xl p-8 h-full transition-all duration-500 hover:border-mw-orange hover:shadow-glow-orange-lg hover:-translate-y-2">
                    {/* Icon */}
                    <div className="w-16 h-16 bg-mw-orange rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:shadow-glow-orange transition-all duration-300">
                      <svg className="w-8 h-8 text-mw-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {feature.icon}
                      </svg>
                    </div>
                    
                    <h3 className="font-display font-semibold text-xl text-mw-white mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-mw-stone/80 leading-relaxed">
                      {feature.description}
                    </p>
                    
                    {/* Orange gradient overlay */}
                    <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-mw-orange/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          
          {/* Stats Cards */}
          <ScrollReveal delay={400}>
            <div className="grid grid-cols-3 gap-6 max-w-4xl mx-auto">
              {stats.map((stat, index) => (
                <div key={index} className="group relative">
                  <div className="bg-mw-orange/10 border border-mw-orange/30 rounded-3xl p-8 text-center hover:bg-mw-orange hover:border-mw-orange transition-all duration-300 hover:shadow-glow-orange-lg">
                    <div className="text-4xl lg:text-5xl font-display font-bold text-mw-orange group-hover:text-mw-white mb-2 transition-colors">
                      {stat.number}
                    </div>
                    <div className="text-sm text-mw-stone group-hover:text-mw-white/90 leading-tight transition-colors">
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
