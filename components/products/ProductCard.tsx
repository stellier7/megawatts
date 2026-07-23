'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Product, categoryLabels } from '@/data/products'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isGlowing, setIsGlowing] = useState(false)
  
  return (
    <Link
      href={`/productos/${product.slug}`}
      className="group block"
      onMouseEnter={() => setIsGlowing(true)}
      onMouseLeave={() => setIsGlowing(false)}
      onTouchStart={() => setIsGlowing(true)}
      onTouchEnd={() => setTimeout(() => setIsGlowing(false), 150)}
    >
      <div className="relative bg-mw-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
        {/* Glow effect on hover */}
        <div
          className={`absolute inset-0 transition-opacity duration-200 pointer-events-none ${
            isGlowing ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background: 'radial-gradient(circle at 50% 50%, rgba(255, 90, 31, 0.2) 0%, transparent 70%)',
          }}
        />
        
        {/* Image */}
        <div className="relative aspect-square bg-gradient-to-br from-mw-charcoal/5 to-mw-orange/10 flex items-center justify-center p-8">
          {/* Placeholder icon - will be replaced with actual product images */}
          <svg
            className="w-24 h-24 text-mw-charcoal/20 group-hover:text-mw-orange/40 transition-colors"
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
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex gap-2">
            {product.isNew && (
              <span className="bg-mw-orange text-mw-white text-xs font-display font-semibold px-2 py-1 rounded uppercase tracking-wide">
                Nuevo
              </span>
            )}
          </div>
        </div>
        
        {/* Content */}
        <div className="p-5 relative z-10">
          {/* Category */}
          <p className="text-xs text-mw-stone uppercase tracking-wider font-display font-medium mb-2">
            {categoryLabels[product.category]}
          </p>
          
          {/* Product Name */}
          <h3 className="font-display font-semibold text-lg text-mw-charcoal mb-2 group-hover:text-mw-orange transition-colors">
            {product.name}
          </h3>
          
          {/* Description */}
          <p className="text-sm text-mw-charcoal/70 leading-relaxed line-clamp-2">
            {product.shortDescription}
          </p>
          
          {/* Specs Preview */}
          {product.specs.power && (
            <div className="mt-4 pt-4 border-t border-mw-charcoal/5">
              <div className="flex items-center gap-4 text-xs text-mw-charcoal/60">
                {product.specs.power && (
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    {product.specs.power}
                  </span>
                )}
                {product.specs.colorTemp && (
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                    {product.specs.colorTemp}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </Link>
  )
}
