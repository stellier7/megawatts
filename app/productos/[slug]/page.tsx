import React from 'react'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { products, getProductBySlug, categoryLabels } from '@/data/products'
import { getWhatsAppProductUrl } from '@/config/site'
import Button from '@/components/ui/Button'
import type { Metadata } from 'next'

interface ProductPageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }))
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params
  const product = getProductBySlug(slug)
  
  if (!product) {
    return {
      title: 'Producto no encontrado | MegaWatts',
    }
  }
  
  return {
    title: `${product.name} | MegaWatts`,
    description: product.shortDescription,
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      type: 'website',
    },
  }
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params
  const product = getProductBySlug(slug)
  
  if (!product) {
    notFound()
  }
  
  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Breadcrumbs */}
      <div className="bg-mw-white border-b border-mw-charcoal/10 py-4">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-sm text-mw-charcoal/60">
            <Link href="/" className="hover:text-mw-orange transition-colors">
              Inicio
            </Link>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <Link href="/productos" className="hover:text-mw-orange transition-colors">
              Productos
            </Link>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-mw-charcoal font-medium">{product.name}</span>
          </nav>
        </div>
      </div>
      
      {/* Product Detail */}
      <div className="bg-mw-white py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 md:gap-16">
              {/* Left Column - Image */}
              <div>
                <div className="sticky top-24">
                  {/* Product Image Placeholder */}
                  <div className="aspect-square bg-gradient-to-br from-mw-charcoal/5 to-mw-orange/10 rounded-lg flex items-center justify-center">
                    <svg
                      className="w-32 h-32 text-mw-charcoal/20"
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
                  </div>
                  
                  {/* Badges */}
                  <div className="flex gap-2 mt-4">
                    {product.isNew && (
                      <span className="bg-mw-orange text-mw-white text-xs font-display font-semibold px-3 py-1 rounded uppercase tracking-wide">
                        Nuevo
                      </span>
                    )}
                    {product.isFeatured && (
                      <span className="bg-mw-charcoal text-mw-white text-xs font-display font-semibold px-3 py-1 rounded uppercase tracking-wide">
                        Destacado
                      </span>
                    )}
                  </div>
                </div>
              </div>
              
              {/* Right Column - Info */}
              <div>
                {/* Category */}
                <p className="text-eyebrow text-mw-orange uppercase mb-3 tracking-wider font-display">
                  {categoryLabels[product.category]}
                </p>
                
                {/* Product Name */}
                <h1 className="text-section md:text-section-lg text-mw-charcoal mb-6">
                  {product.name}
                </h1>
                
                {/* Short Description */}
                <p className="text-body-lg text-mw-charcoal/80 mb-8 leading-relaxed">
                  {product.shortDescription}
                </p>
                
                {/* CTA */}
                <div className="mb-10 pb-10 border-b border-mw-charcoal/10">
                  <Button
                    variant="primary"
                    size="lg"
                    href={getWhatsAppProductUrl(product.name)}
                    asLink
                    className="w-full sm:w-auto"
                  >
                    Solicitar cotización por WhatsApp
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                    </svg>
                  </Button>
                </div>
                
                {/* Long Description */}
                <div className="mb-10">
                  <h2 className="font-display font-semibold text-xl text-mw-charcoal mb-4">
                    Descripción
                  </h2>
                  <p className="text-mw-charcoal/80 leading-relaxed">
                    {product.longDescription}
                  </p>
                </div>
                
                {/* Features */}
                <div className="mb-10">
                  <h2 className="font-display font-semibold text-xl text-mw-charcoal mb-4">
                    Características
                  </h2>
                  <ul className="space-y-3">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <svg
                          className="w-5 h-5 text-mw-orange flex-shrink-0 mt-0.5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        <span className="text-mw-charcoal/80">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Specifications */}
                <div className="mb-10">
                  <h2 className="font-display font-semibold text-xl text-mw-charcoal mb-4">
                    Especificaciones Técnicas
                  </h2>
                  <div className="bg-gray-50 rounded-lg p-6">
                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {Object.entries(product.specs).map(([key, value]) => {
                        if (!value) return null
                        
                        const labels: Record<string, string> = {
                          power: 'Potencia',
                          voltage: 'Voltaje',
                          lumens: 'Flujo luminoso',
                          colorTemp: 'Temperatura de color',
                          dimensions: 'Dimensiones',
                          ip_rating: 'Protección IP',
                        }
                        
                        return (
                          <div key={key}>
                            <dt className="text-sm font-display font-medium text-mw-charcoal/60 mb-1">
                              {labels[key] || key}
                            </dt>
                            <dd className="text-mw-charcoal font-medium">{value}</dd>
                          </div>
                        )
                      })}
                    </dl>
                  </div>
                </div>
                
                {/* Applications */}
                <div>
                  <h2 className="font-display font-semibold text-xl text-mw-charcoal mb-4">
                    Aplicaciones
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {product.applications.map((app, index) => (
                      <span
                        key={index}
                        className="inline-block bg-mw-orange/10 text-mw-orange px-4 py-2 rounded-full text-sm font-medium"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Related Products / CTA */}
      <div className="bg-mw-charcoal py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-display font-semibold text-mw-white mb-6">
            ¿Necesitas más información?
          </h2>
          <p className="text-mw-stone mb-8 max-w-2xl mx-auto">
            Nuestro equipo de expertos está listo para ayudarte a encontrar la solución 
            perfecta de iluminación para tu proyecto.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="primary"
              size="lg"
              href={getWhatsAppProductUrl(product.name)}
              asLink
            >
              Contactar por WhatsApp
            </Button>
            <Button
              variant="secondary"
              size="lg"
              href="/productos"
              asLink
            >
              Ver más productos
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
