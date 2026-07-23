'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Product, categoryLabels } from '@/data/products'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/productos/${product.slug}`}
      className="group block"
    >
      <motion.div
        whileHover={{ y: -8 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative h-full"
      >
        {/* Card container with premium shadow */}
        <div className="relative bg-mw-white rounded-3xl overflow-hidden shadow-premium group-hover:shadow-premium-lg transition-all duration-500 h-full flex flex-col">
          {/* Hover glow overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-mw-orange/0 via-mw-orange/5 to-mw-orange/10 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none" />
          
          {/* Image container */}
          <div className="relative aspect-square bg-gradient-to-br from-mw-charcoal/3 to-mw-orange/8 p-12">
            {/* Product glow effect - intensifies on hover */}
            <div className="absolute inset-0 bg-radial-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div 
                className="absolute inset-0"
                style={{
                  background: 'radial-gradient(circle at center, rgba(255, 90, 31, 0.15) 0%, transparent 70%)',
                }}
              />
            </div>
            
            {/* Placeholder icon */}
            <div className="relative h-full flex items-center justify-center">
              <svg
                className="w-24 h-24 lg:w-32 lg:h-32 text-mw-charcoal/15 group-hover:text-mw-orange/40 transition-all duration-500 group-hover:scale-110"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={1}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                />
              </svg>
            </div>
            
            {/* Badges */}
            <div className="absolute top-4 left-4 flex gap-2">
              {product.isNew && (
                <span className="bg-mw-orange text-mw-white text-xs font-display font-semibold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-lg">
                  Nuevo
                </span>
              )}
            </div>
          </div>
          
          {/* Content */}
          <div className="p-6 relative z-10 flex-1 flex flex-col">
            {/* Category */}
            <p className="text-[10px] text-mw-orange uppercase tracking-[0.15em] font-display font-semibold mb-3">
              {categoryLabels[product.category]}
            </p>
            
            {/* Product Name */}
            <h3 className="font-display font-semibold text-lg lg:text-xl text-mw-charcoal mb-3 leading-tight group-hover:text-mw-orange transition-colors duration-300">
              {product.name}
            </h3>
            
            {/* Description */}
            <p className="text-sm text-mw-charcoal/60 leading-relaxed line-clamp-2 mb-4 flex-1">
              {product.shortDescription}
            </p>
            
            {/* Specs Preview */}
            {product.specs.power && (
              <div className="pt-4 border-t border-mw-charcoal/5">
                <div className="flex items-center gap-4 text-xs text-mw-charcoal/50">
                  {product.specs.power && (
                    <span className="flex items-center gap-1.5">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      {product.specs.power}
                    </span>
                  )}
                  {product.specs.colorTemp && (
                    <span className="flex items-center gap-1.5">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                      </svg>
                      <span className="truncate">{product.specs.colorTemp}</span>
                    </span>
                  )}
                </div>
              </div>
            )}
            
            {/* Hover arrow indicator */}
            <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
              <svg className="w-5 h-5 text-mw-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  )
}
