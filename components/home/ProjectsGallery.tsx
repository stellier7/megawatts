import React from 'react'
import { projects, categoryLabels } from '@/data/projects'

export default function ProjectsGallery() {
  return (
    <section id="proyectos" className="bg-mw-black py-20 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <p className="text-eyebrow text-mw-orange uppercase mb-4 tracking-wider font-display">
            Proyectos
          </p>
          
          <h2 className="text-section md:text-section-lg text-mw-white mb-6">
            Inspiración en cada espacio
          </h2>
          
          <p className="text-body-lg text-mw-stone leading-relaxed">
            Descubre cómo nuestras soluciones de iluminación han transformado hogares, 
            negocios y espacios públicos en todo Honduras.
          </p>
        </div>
        
        {/* Projects Grid - Masonry-style */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-lg bg-mw-charcoal aspect-[4/5] hover:scale-[1.02] transition-transform duration-300"
            >
              {/* Placeholder background */}
              <div className="absolute inset-0 bg-gradient-to-br from-mw-charcoal via-mw-charcoal/80 to-mw-orange/20" />
              
              {/* Content Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-mw-black via-mw-black/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              
              {/* Project Info */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <span className="inline-block text-xs text-mw-orange uppercase tracking-wider font-display font-semibold mb-2">
                  {categoryLabels[project.category]}
                </span>
                
                <h3 className="font-display font-semibold text-xl mb-2 group-hover:text-mw-orange transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-sm text-mw-stone mb-2 line-clamp-2">
                  {project.description}
                </p>
                
                <p className="text-xs text-mw-stone/70 flex items-center gap-1">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {project.location}
                </p>
              </div>
              
              {/* Icon placeholder */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <svg
                  className="w-20 h-20 text-mw-orange/20"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
