import React from 'react'
import Link from 'next/link'
import { getFeaturedProducts } from '@/data/products'
import ProductGrid from '@/components/products/ProductGrid'
import Button from '@/components/ui/Button'

export default function FeaturedProducts() {
  const featuredProducts = getFeaturedProducts()
  
  return (
    <section id="featured-products" className="bg-gray-50 py-20 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <p className="text-eyebrow text-mw-orange uppercase mb-4 tracking-wider font-display">
            Productos Destacados
          </p>
          
          <h2 className="text-section md:text-section-lg text-mw-charcoal mb-6">
            Nuestras soluciones más populares
          </h2>
          
          <p className="text-body-lg text-mw-charcoal/70 leading-relaxed">
            Explora nuestra selección de productos LED de alta calidad, diseñados para 
            transformar cualquier espacio con eficiencia y estilo.
          </p>
        </div>
        
        {/* Products Grid */}
        <ProductGrid products={featuredProducts} columns={3} />
        
        {/* CTA */}
        <div className="text-center mt-12">
          <Button
            variant="primary"
            size="lg"
            href="/productos"
            asLink
          >
            Ver todos los productos
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Button>
        </div>
      </div>
    </section>
  )
}
