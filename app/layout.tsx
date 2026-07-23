import type { Metadata } from 'next'
import { Space_Grotesk, Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/layout/WhatsAppButton'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  weight: ['500', '600', '700'],
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['400', '500', '600'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'MegaWatts | Soluciones Profesionales de Iluminación LED',
  description: 'Iluminación LED profesional para hogares, negocios y proyectos arquitectónicos en Honduras. Calidad, diseño y eficiencia energética.',
  keywords: ['iluminación LED', 'Honduras', 'LED lighting', 'iluminación profesional', 'San Pedro Sula', 'Tegucigalpa'],
  openGraph: {
    title: 'MegaWatts | Iluminación LED Honduras',
    description: 'Soluciones profesionales de iluminación LED para Honduras',
    type: 'website',
    locale: 'es_HN',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  )
}
