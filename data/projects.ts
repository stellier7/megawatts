// Project gallery data
// Showcases different lighting applications and installations

export interface Project {
  id: string
  slug: string
  title: string
  category: 'residential' | 'commercial' | 'hospitality' | 'office' | 'outdoor'
  description: string
  location: string
  image: string
}

export const categoryLabels = {
  residential: 'Residencial',
  commercial: 'Comercial',
  hospitality: 'Hotelería',
  office: 'Oficinas',
  outdoor: 'Exterior',
}

export const projects: Project[] = [
  {
    id: '1',
    slug: 'casa-moderna-tegucigalpa',
    title: 'Casa Moderna en Tegucigalpa',
    category: 'residential',
    description: 'Iluminación integral de residencia contemporánea con énfasis en eficiencia energética y diseño.',
    location: 'Tegucigalpa, Honduras',
    image: '/images/projects/casa-moderna-1.jpg',
  },
  {
    id: '2',
    slug: 'restaurante-mare',
    title: 'Restaurante Mare',
    category: 'hospitality',
    description: 'Iluminación ambiental y de acento para restaurante de alta cocina.',
    location: 'San Pedro Sula, Honduras',
    image: '/images/projects/restaurante-1.jpg',
  },
  {
    id: '3',
    slug: 'oficinas-corporativas-sps',
    title: 'Oficinas Corporativas',
    category: 'office',
    description: 'Iluminación LED inteligente para espacios de trabajo colaborativos.',
    location: 'San Pedro Sula, Honduras',
    image: '/images/projects/oficina-1.jpg',
  },
  {
    id: '4',
    slug: 'hotel-boutique-roatan',
    title: 'Hotel Boutique Roatán',
    category: 'hospitality',
    description: 'Iluminación decorativa y funcional para hotel frente al mar.',
    location: 'Roatán, Islas de la Bahía',
    image: '/images/projects/hotel-1.jpg',
  },
  {
    id: '5',
    slug: 'centro-comercial-multiplaza',
    title: 'Centro Comercial Multiplaza',
    category: 'commercial',
    description: 'Iluminación comercial de alto tráfico con sistema centralizado.',
    location: 'Tegucigalpa, Honduras',
    image: '/images/projects/comercial-1.jpg',
  },
  {
    id: '6',
    slug: 'jardin-residencial-noche',
    title: 'Jardín Residencial',
    category: 'outdoor',
    description: 'Iluminación paisajística y de senderos en jardín tropical.',
    location: 'Valle de Ángeles, Honduras',
    image: '/images/projects/jardin-1.jpg',
  },
]

export function getProjectsByCategory(category: Project['category']): Project[] {
  return projects.filter(p => p.category === category)
}
