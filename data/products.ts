// Product data type definitions and sample data
// This file is structured for easy replacement with CMS or real inventory data

export type ProductCategory = 
  | 'led' 
  | 'decorative' 
  | 'outdoor' 
  | 'commercial' 
  | 'industrial' 
  | 'smart' 
  | 'accessories'

export interface ProductSpecs {
  power?: string
  voltage?: string
  lumens?: string
  colorTemp?: string
  dimensions?: string
  ip_rating?: string
  [key: string]: string | undefined
}

export interface Product {
  id: string
  slug: string
  name: string
  category: ProductCategory
  shortDescription: string
  longDescription: string
  features: string[]
  specs: ProductSpecs
  applications: string[]
  images: string[]
  isFeatured: boolean
  isNew: boolean
}

// Category labels in Spanish
export const categoryLabels: Record<ProductCategory, string> = {
  led: 'LED',
  decorative: 'Decorativa',
  outdoor: 'Exterior',
  commercial: 'Comercial',
  industrial: 'Industrial',
  smart: 'Smart',
  accessories: 'Accesorios',
}

// Sample product data - realistic Spanish content for Honduras market
export const products: Product[] = [
  {
    id: '1',
    slug: 'panel-led-ultra-slim-60x60',
    name: 'Panel LED Ultra Slim 60x60cm',
    category: 'led',
    shortDescription: 'Panel LED empotrable ultra delgado, ideal para oficinas y espacios comerciales.',
    longDescription: 'Panel LED de alto rendimiento con tecnología ultra slim. Diseño moderno y elegante que se integra perfectamente en cielos rasos. Luz uniforme y sin deslumbramiento, ideal para ambientes de trabajo.',
    features: [
      'Tecnología LED de alta eficiencia',
      'Diseño ultra delgado (9mm de espesor)',
      'Distribución de luz uniforme',
      'Bajo consumo energético',
      'Larga vida útil (50,000 horas)',
    ],
    specs: {
      power: '40W',
      voltage: '100-240V AC',
      lumens: '3600 lm',
      colorTemp: '4000K (Blanco Neutro)',
      dimensions: '60x60x0.9 cm',
      ip_rating: 'IP20',
    },
    applications: [
      'Oficinas',
      'Salas de reuniones',
      'Hospitales',
      'Escuelas',
      'Centros comerciales',
    ],
    images: ['/images/products/panel-led-1.jpg'],
    isFeatured: true,
    isNew: false,
  },
  {
    id: '2',
    slug: 'lampara-colgante-esfera-cristal',
    name: 'Lámpara Colgante Esfera Cristal',
    category: 'decorative',
    shortDescription: 'Elegante lámpara colgante con esfera de cristal, perfecta para comedores y salas.',
    longDescription: 'Lámpara decorativa de diseño contemporáneo con esfera de cristal soplado. Acabado en bronce envejecido. Crea un ambiente sofisticado y acogedor con su luz cálida y difusa.',
    features: [
      'Cristal soplado a mano',
      'Acabado bronce envejecido',
      'Cable ajustable en altura',
      'Compatible con bombillos LED',
      'Diseño atemporal',
    ],
    specs: {
      power: 'Máx. 60W',
      voltage: '100-240V AC',
      dimensions: 'Ø25cm x 30cm altura',
      colorTemp: 'Depende del bombillo',
    },
    applications: [
      'Comedores',
      'Salas de estar',
      'Recibidores',
      'Restaurantes',
      'Hoteles',
    ],
    images: ['/images/products/lampara-cristal-1.jpg'],
    isFeatured: true,
    isNew: true,
  },
  {
    id: '3',
    slug: 'reflector-led-exterior-100w',
    name: 'Reflector LED Exterior 100W',
    category: 'outdoor',
    shortDescription: 'Reflector LED de alta potencia para exteriores, resistente al agua.',
    longDescription: 'Reflector LED profesional con protección IP66, ideal para iluminación de fachadas, jardines, canchas deportivas y áreas de seguridad. Carcasa en aluminio de alta calidad con sistema de disipación de calor.',
    features: [
      'Protección IP66 contra agua y polvo',
      'Carcasa en aluminio fundido',
      'Ángulo de apertura 120°',
      'Eficiencia energética clase A+',
      'Resistente a condiciones climáticas extremas',
    ],
    specs: {
      power: '100W',
      voltage: '100-240V AC',
      lumens: '10,000 lm',
      colorTemp: '6000K (Blanco Frío)',
      dimensions: '28 x 24 x 6 cm',
      ip_rating: 'IP66',
    },
    applications: [
      'Fachadas de edificios',
      'Jardines y áreas verdes',
      'Canchas deportivas',
      'Estacionamientos',
      'Seguridad perimetral',
    ],
    images: ['/images/products/reflector-1.jpg'],
    isFeatured: true,
    isNew: false,
  },
  {
    id: '4',
    slug: 'downlight-empotrable-12w',
    name: 'Downlight Empotrable 12W',
    category: 'led',
    shortDescription: 'Downlight LED empotrable redondo, perfecto para iluminación general.',
    longDescription: 'Luminaria empotrable LED de diseño minimalista. Fácil instalación en cualquier tipo de cielo. Luz brillante y uniforme con excelente reproducción de colores (CRI>80).',
    features: [
      'Instalación rápida y sencilla',
      'Diseño discreto y elegante',
      'Alto índice de reproducción cromática',
      'Driver incluido',
      'Sin parpadeo (flicker free)',
    ],
    specs: {
      power: '12W',
      voltage: '100-240V AC',
      lumens: '1080 lm',
      colorTemp: '3000K (Blanco Cálido)',
      dimensions: 'Ø17cm x 2.5cm',
      ip_rating: 'IP20',
    },
    applications: [
      'Viviendas residenciales',
      'Oficinas',
      'Tiendas retail',
      'Hoteles',
      'Clínicas',
    ],
    images: ['/images/products/downlight-1.jpg'],
    isFeatured: true,
    isNew: false,
  },
  {
    id: '5',
    slug: 'tira-led-rgb-smart-wifi-5m',
    name: 'Tira LED RGB Smart WiFi 5m',
    category: 'smart',
    shortDescription: 'Tira LED inteligente con control por app, 16 millones de colores.',
    longDescription: 'Tira LED RGB inteligente controlable desde tu smartphone. Compatible con Alexa y Google Home. Crea escenas personalizadas, programa horarios y sincroniza con música. Perfecta para iluminación de acento y ambientes.',
    features: [
      'Control por app iOS y Android',
      'Compatible con Alexa y Google Home',
      '16 millones de colores',
      'Modos predefinidos y personalizable',
      'Sincronización con música',
    ],
    specs: {
      power: '24W',
      voltage: '12V DC (adaptador incluido)',
      lumens: '1200 lm (blanco)',
      colorTemp: 'RGB + Blanco cálido',
      dimensions: '5 metros (300 LEDs)',
      ip_rating: 'IP20 (uso interior)',
    },
    applications: [
      'Iluminación de acento',
      'Dormitorios',
      'Salas de entretenimiento',
      'Bares y restaurantes',
      'Escaparates',
    ],
    images: ['/images/products/tira-rgb-1.jpg'],
    isFeatured: true,
    isNew: true,
  },
  {
    id: '6',
    slug: 'lampara-pie-moderna-arco',
    name: 'Lámpara de Pie Moderna Arco',
    category: 'decorative',
    shortDescription: 'Lámpara de pie tipo arco con base en mármol y acabado cromado.',
    longDescription: 'Elegante lámpara de pie con diseño arqueado contemporáneo. Base pesada en mármol natural para estabilidad. Brazo arqueado en metal cromado. Ideal para iluminar sofás, mesas de comedor o áreas de lectura.',
    features: [
      'Base en mármol natural',
      'Brazo arqueado ajustable',
      'Acabado cromado brillante',
      'Pantalla en tela blanca',
      'Interruptor de pie',
    ],
    specs: {
      power: 'Máx. 100W',
      voltage: '100-240V AC',
      dimensions: 'Altura: 195cm, Radio: 180cm',
      colorTemp: 'Depende del bombillo',
    },
    applications: [
      'Salas de estar',
      'Áreas de lectura',
      'Junto a sofás',
      'Oficinas ejecutivas',
      'Lobbies de hoteles',
    ],
    images: ['/images/products/lampara-arco-1.jpg'],
    isFeatured: false,
    isNew: false,
  },
  {
    id: '7',
    slug: 'campana-industrial-led-150w',
    name: 'Campana Industrial LED 150W',
    category: 'industrial',
    shortDescription: 'Campana LED industrial de alta potencia para bodegas y naves industriales.',
    longDescription: 'Luminaria industrial tipo campana con tecnología LED de última generación. Diseñada para techos altos en bodegas, fábricas y gimnasios. Carcasa en aluminio con disipador de calor eficiente. Alta resistencia a golpes y vibraciones.',
    features: [
      'Diseño robusto para uso industrial',
      'Alto flujo luminoso',
      'Protección contra impactos IK08',
      'Rango de operación -20°C a 50°C',
      'Reflector de aluminio anodizado',
    ],
    specs: {
      power: '150W',
      voltage: '100-277V AC',
      lumens: '19,500 lm',
      colorTemp: '5000K (Blanco Neutro)',
      dimensions: 'Ø35cm x 25cm',
      ip_rating: 'IP65',
    },
    applications: [
      'Bodegas y almacenes',
      'Plantas industriales',
      'Gimnasios',
      'Talleres',
      'Hangares',
    ],
    images: ['/images/products/campana-industrial-1.jpg'],
    isFeatured: false,
    isNew: false,
  },
  {
    id: '8',
    slug: 'aplique-pared-exterior-negro',
    name: 'Aplique de Pared Exterior Negro',
    category: 'outdoor',
    shortDescription: 'Aplique de pared moderno para exteriores con acabado negro mate.',
    longDescription: 'Aplique de pared con diseño minimalista y contemporáneo. Acabado en negro mate texturizado resistente a la corrosión. Proyecta luz hacia arriba y abajo creando un efecto arquitectónico elegante. Ideal para entradas, terrazas y fachadas.',
    features: [
      'Diseño bidireccional (arriba/abajo)',
      'Acabado negro mate anticorrosivo',
      'Vidrio templado difusor',
      'Protección IP54',
      'Fácil instalación',
    ],
    specs: {
      power: '2 x 5W LED',
      voltage: '100-240V AC',
      lumens: '800 lm',
      colorTemp: '3000K (Blanco Cálido)',
      dimensions: '20 x 8 x 10 cm',
      ip_rating: 'IP54',
    },
    applications: [
      'Entradas principales',
      'Terrazas y balcones',
      'Fachadas de casas',
      'Jardines',
      'Pasillos exteriores',
    ],
    images: ['/images/products/aplique-exterior-1.jpg'],
    isFeatured: false,
    isNew: true,
  },
  {
    id: '9',
    slug: 'bombillo-led-a60-9w-luz-calida',
    name: 'Bombillo LED A60 9W Luz Cálida',
    category: 'accessories',
    shortDescription: 'Bombillo LED estándar, reemplazo de incandescente de 60W.',
    longDescription: 'Bombillo LED de rosca estándar E27, ideal para reemplazar bombillos incandescentes tradicionales. Ahorra hasta 85% de energía. Luz cálida y acogedora. Sin parpadeo, encendido instantáneo.',
    features: [
      'Ahorro energético 85%',
      'Encendido instantáneo',
      'Sin mercurio ni elementos tóxicos',
      'Larga duración (25,000 horas)',
      'Ángulo de apertura 270°',
    ],
    specs: {
      power: '9W',
      voltage: '100-240V AC',
      lumens: '806 lm',
      colorTemp: '2700K (Blanco Cálido)',
      dimensions: 'Ø6cm x 11cm',
    },
    applications: [
      'Uso residencial general',
      'Lámparas de mesa',
      'Lámparas de techo',
      'Veladores',
      'Cualquier socket E27',
    ],
    images: ['/images/products/bombillo-led-1.jpg'],
    isFeatured: false,
    isNew: false,
  },
  {
    id: '10',
    slug: 'riel-focos-direccionables-3-luces',
    name: 'Riel con Focos Direccionables 3 Luces',
    category: 'commercial',
    shortDescription: 'Sistema de riel con 3 focos LED direccionables, ideal para comercios.',
    longDescription: 'Sistema de iluminación de riel modular con tres focos LED direccionables. Perfecto para resaltar productos en tiendas, obras de arte en galerías, o crear iluminación focal en espacios comerciales. Focos ajustables 350° horizontal y 90° vertical.',
    features: [
      'Focos totalmente direccionables',
      'Sistema de riel expandible',
      'Instalación sencilla',
      'LED integrados',
      'Acabado blanco o negro',
    ],
    specs: {
      power: '3 x 7W (21W total)',
      voltage: '100-240V AC',
      lumens: '1800 lm total',
      colorTemp: '4000K (Blanco Neutro)',
      dimensions: 'Riel 100cm, Foco Ø7cm',
      ip_rating: 'IP20',
    },
    applications: [
      'Tiendas retail',
      'Galerías de arte',
      'Showrooms',
      'Boutiques',
      'Museos',
    ],
    images: ['/images/products/riel-focos-1.jpg'],
    isFeatured: false,
    isNew: false,
  },
]

// Utility functions
export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug)
}

export function getProductsByCategory(category: ProductCategory): Product[] {
  return products.filter(p => p.category === category)
}

export function getFeaturedProducts(): Product[] {
  return products.filter(p => p.isFeatured)
}

export function getNewProducts(): Product[] {
  return products.filter(p => p.isNew)
}
