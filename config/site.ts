// Site configuration - Contact info and settings
// IMPORTANT: All contact information below is PLACEHOLDER and must be replaced with real data

export const siteConfig = {
  name: 'MegaWatts',
  description: 'Soluciones profesionales de iluminación LED para Honduras',
  
  // PLACEHOLDER - Replace with real WhatsApp number
  whatsapp: {
    number: '50412345678', // Format: country code + number (no + or spaces)
    displayNumber: '+504 1234-5678',
    defaultMessage: 'Hola, me interesa conocer más sobre sus productos de iluminación.',
  },
  
  // PLACEHOLDER - Replace with real contact info
  contact: {
    email: 'info@megawatts.hn',
    phone: '+504 1234-5678',
    address: 'San Pedro Sula, Cortés, Honduras',
  },
  
  // PLACEHOLDER - Replace with real social media URLs
  social: {
    facebook: 'https://facebook.com/megawatts',
    instagram: 'https://instagram.com/megawatts',
    linkedin: 'https://linkedin.com/company/megawatts',
  },
  
  // Business hours
  hours: {
    weekdays: 'Lunes a Viernes: 8:00 AM - 6:00 PM',
    saturday: 'Sábado: 8:00 AM - 1:00 PM',
    sunday: 'Domingo: Cerrado',
  },
}

// WhatsApp utility functions
export function getWhatsAppUrl(customMessage?: string): string {
  const message = encodeURIComponent(customMessage || siteConfig.whatsapp.defaultMessage)
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${message}`
}

export function getWhatsAppProductUrl(productName: string): string {
  const message = `Hola, me interesa el producto: ${productName}. ¿Podrían darme más información y cotización?`
  return getWhatsAppUrl(message)
}
