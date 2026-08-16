import { Project } from '../core/models/project.model';
import { MOCK_TECHNOLOGIES } from './technologies.mock';

export const MOCK_PROJECTS: Project[] = [
  {
    id: 1,
    name: 'Portal E-learning EducaWolf',
    description: 'Plataforma para impartir cursos virtuales con soporte de videoconferencias, evaluaciones interactivas y seguimiento de alumnos.',
    category: 'Gestión Empresarial',
    technologies: [MOCK_TECHNOLOGIES[0], MOCK_TECHNOLOGIES[1], MOCK_TECHNOLOGIES[4], MOCK_TECHNOLOGIES[6]], // Angular, TS, NestJS, Postgres
    year: 2025,
    status: 'published',
    coverImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&auto=format&fit=crop&q=60',
    link: 'https://educawolf.example.com',
    gallery: [
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=800&auto=format&fit=crop&q=80'
    ]
  },
  {
    id: 2,
    name: 'WolfApp Delivery',
    description: 'Aplicación móvil de reparto a domicilio con geolocalización en tiempo real, pasarela de pagos integrada y panel administrativo.',
    category: 'Aplicaciones Móviles',
    technologies: [MOCK_TECHNOLOGIES[0], MOCK_TECHNOLOGIES[1], MOCK_TECHNOLOGIES[8], MOCK_TECHNOLOGIES[9]], // Angular, TS, Firebase, Docker
    year: 2025,
    status: 'published',
    coverImage: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&auto=format&fit=crop&q=60',
    link: 'https://wolfdelivery.example.com',
    gallery: [
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&auto=format&fit=crop&q=80'
    ]
  },
  {
    id: 3,
    name: 'E-commerce WolfShop',
    description: 'Catálogo virtual premium con carrito de compras interactivo, cobro con tarjeta, control de envíos y panel de control CMS.',
    category: 'Comercio',
    technologies: [MOCK_TECHNOLOGIES[0], MOCK_TECHNOLOGIES[2], MOCK_TECHNOLOGIES[5], MOCK_TECHNOLOGIES[7]], // Angular, Tailwind, Spring Boot, MySQL
    year: 2024,
    status: 'published',
    coverImage: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&auto=format&fit=crop&q=60',
    link: 'https://wolfshop.example.com'
  }
];
