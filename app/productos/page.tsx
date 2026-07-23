'use client'

import React, { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { products, ProductCategory } from '@/data/products'
import ProductFilter from '@/components/products/ProductFilter'
import ProductGrid from '@/components/products/ProductGrid'

function ProductosContent() {
  const searchParams = useSearchParams()
  const [activeCategory, setActiveCategory] = useState<ProductCategory | 'all'>('all')
  
  useEffect(() => {
    const categoryParam = searchParams.get('category')
    if (categoryParam && categoryParam !== 'all') {
      setActiveCategory(categoryParam as ProductCategory)
    }
  }, [searchParams])
  
  const filteredProducts = activeCategory === 'all'
    ? products
    : products.filter(p => p.category === activeCategory)
  
  return (
    <>
      {/* Filters */}
      <div className="bg-white py-8 sticky top-16 z-40 shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ProductFilter
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
        </div>
      </div>
      
      {/* Products Grid */}
      <div className="bg-gray-50 py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {filteredProducts.length > 0 ? (
            <>
              <div className="text-sm text-mw-charcoal/60 mb-6">
                Mostrando {filteredProducts.length} {filteredProducts.length === 1 ? 'producto' : 'productos'}
              </div>
              <ProductGrid products={filteredProducts} columns={4} />
            </>
          ) : (
            <div className="text-center py-20">
              <svg
                className="w-20 h-20 text-mw-charcoal/20 mx-auto mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <p className="text-mw-charcoal/60 font-display">
                No se encontraron productos en esta categoría
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default function ProductosPage() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Header */}
      <div className="bg-mw-charcoal text-white py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-eyebrow text-mw-orange uppercase mb-4 tracking-wider font-display">
            Catálogo
          </p>
          <h1 className="text-section md:text-section-lg mb-6">
            Nuestros Productos
          </h1>
          <p className="text-body-lg text-mw-stone max-w-2xl mx-auto">
            Explora nuestra amplia selección de productos de iluminación LED profesional
          </p>
        </div>
      </div>
      
      <Suspense fallback={
        <div className="bg-gray-50 py-20">
          <div className="container mx-auto px-4 text-center">
            <div className="animate-pulse">
              <div className="h-8 bg-mw-charcoal/10 rounded w-32 mx-auto mb-4"></div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[1,2,3,4].map(i => (
                  <div key={i} className="h-80 bg-mw-charcoal/5 rounded-lg"></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      }>
        <ProductosContent />
      </Suspense>
    </div>
  )
}
