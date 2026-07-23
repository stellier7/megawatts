import React from 'react'
import { getFeaturedProducts } from '@/data/products'
import ProductCard from '@/components/products/ProductCard'
import Button from '@/components/ui/Button'
import ScrollReveal from '@/components/ui/ScrollReveal'

export default function FeaturedProducts() {
  const featuredProducts = getFeaturedProducts()
  
  return (
    <section id="featured-products" className="bg-gradient-to-b from-mw-black via-mw-charcoal to-mw-black py-32 md:py-48 relative overflow-hidden">
      {/* Strong orange decorative elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-mw-orange/25 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-mw-ember/25 rounded-full blur-3xl" />
      
      {/* Orange gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-mw-orange/10 via-transparent to-mw-ember/10" />
      
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative">
        {/* Section Header */}
        <div className="max-w-4xl mx-auto text-center mb-20">
          <ScrollReveal>
            <p className="text-eyebrow text-mw-orange uppercase mb-4 tracking-[0.2em] flex items-center justify-center gap-3">
              <span className="w-12 h-[2px] bg-mw-orange"></span>
              Productos Destacados
              <span className="w-12 h-[2px] bg-mw-orange"></span>
            </p>
          </ScrollReveal>
          
          <ScrollReveal delay={100}>
            <h2 className="text-section lg:text-section-lg text-mw-white mb-6 leading-tight px-4">
              Iluminación LED de alta calidad
            </h2>
          </ScrollReveal>
        </div>
        
        {/* Products Grid with staggered reveal */}
        <div className="max-w-7xl mx-auto mb-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product, index) => (
              <ScrollReveal key={product.id} delay={index * 100}>
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>
        </div>
        
        {/* CTA */}
        <ScrollReveal delay={400}>
          <div className="text-center">
            <Button
              variant="primary"
              size="lg"
              href="/productos"
              asLink
              className="group shadow-glow-orange-lg hover:scale-110"
            >
              <span>Ver todos los productos</span>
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
    </section>
  )
}
