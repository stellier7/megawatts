'use client'

import React from 'react'
import { ProductCategory, categoryLabels } from '@/data/products'

interface ProductFilterProps {
  activeCategory: ProductCategory | 'all'
  onCategoryChange: (category: ProductCategory | 'all') => void
}

export default function ProductFilter({ activeCategory, onCategoryChange }: ProductFilterProps) {
  const categories: Array<{ value: ProductCategory | 'all'; label: string }> = [
    { value: 'all', label: 'Todos' },
    { value: 'led', label: categoryLabels.led },
    { value: 'decorative', label: categoryLabels.decorative },
    { value: 'outdoor', label: categoryLabels.outdoor },
    { value: 'commercial', label: categoryLabels.commercial },
    { value: 'industrial', label: categoryLabels.industrial },
    { value: 'smart', label: categoryLabels.smart },
    { value: 'accessories', label: categoryLabels.accessories },
  ]
  
  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {categories.map((category) => (
        <button
          key={category.value}
          onClick={() => onCategoryChange(category.value)}
          className={`px-5 py-2.5 rounded-full font-display font-medium text-sm transition-all duration-200 ${
            activeCategory === category.value
              ? 'bg-mw-orange text-mw-white shadow-md'
              : 'bg-mw-white text-mw-charcoal border border-mw-stone/30 hover:border-mw-orange hover:text-mw-orange'
          }`}
        >
          {category.label}
        </button>
      ))}
    </div>
  )
}
