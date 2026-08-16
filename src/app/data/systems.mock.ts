import { System } from '../core/models/system.model';
import { MOCK_CATEGORIES } from './categories.mock';
import { MOCK_TECHNOLOGIES } from './technologies.mock';

export const MOCK_SYSTEMS: System[] = [
  {
    id: 1,
    name: 'Sistema de Inventarios WolfStock',
    slug: 'sistema-de-inventarios-wolfstock',
    slogan: 'Control de existencias ágil e inteligente para tu almacén',
    shortDescription: 'Monitorea stock en tiempo real, genera reportes de entradas/salidas y recibe alertas de stock mínimo de forma automática.',
    description: 'WolfStock es la solución definitiva para la gestión de almacenes e inventarios de cualquier tamaño. Permite registrar productos con código de barras, categorizarlos, asociar proveedores, realizar auditorías físicas y visualizar análisis avanzados de rotación de mercadería.',
    categoryId: 2, // Inventarios
    category: MOCK_CATEGORIES[1],
    coverImage: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&auto=format&fit=crop&q=60',
    bannerImage: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80'
    ],
    technologies: [MOCK_TECHNOLOGIES[0], MOCK_TECHNOLOGIES[1], MOCK_TECHNOLOGIES[3], MOCK_TECHNOLOGIES[4], MOCK_TECHNOLOGIES[6]], // Angular, TS, PrimeNG, NestJS, Postgres
    features: [
      { id: 1, title: 'Lectura de Códigos', description: 'Compatible con lectores de código de barras USB y Bluetooth.' },
      { id: 2, title: 'Alertas Inteligentes', description: 'Recibe notificaciones automáticas por correo electrónico al bajar del stock mínimo.' },
      { id: 3, title: 'Reportes en PDF/Excel', description: 'Exporta reportes de valoración de inventario, kardex y movimientos con un clic.' },
      { id: 4, title: 'Múltiples Almacenes', description: 'Gestiona transferencias entre sucursales o depósitos independientes.' }
    ],
    benefits: [
      'Reduce pérdidas por caducidad o robo hormiga hasta en un 95%.',
      'Optimiza las compras basándote en estadísticas de rotación real.',
      'Ahorra horas de trabajo en auditorías de inventario manual.'
    ],
    status: 'published',
    featured: true,
    demoUrl: 'https://demo-stock.wolfdev.studio',
    whatsappEnabled: true,
    createdAt: new Date('2025-01-15')
  },
  {
    id: 2,
    name: 'Sistema de Reservas WolfBook',
    slug: 'sistema-de-reservas-wolfbook',
    slogan: 'Automatiza tu agenda y despídete de los turnos perdidos',
    shortDescription: 'Plataforma para agendamiento en línea de citas, reserva de salas, consultorios y administración de horarios.',
    description: 'WolfBook facilita a tus clientes reservar servicios directamente desde su celular, integrándose con recordatorios automáticos por WhatsApp y sincronizándose con calendarios de Google, Outlook y Apple.',
    categoryId: 3, // Reservas
    category: MOCK_CATEGORIES[2],
    coverImage: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=600&auto=format&fit=crop&q=60',
    bannerImage: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=1200&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800&auto=format&fit=crop&q=80'
    ],
    technologies: [MOCK_TECHNOLOGIES[0], MOCK_TECHNOLOGIES[1], MOCK_TECHNOLOGIES[2], MOCK_TECHNOLOGIES[8]], // Angular, TS, Tailwind, Firebase
    features: [
      { id: 1, title: 'Portal de Clientes', description: 'Enlace personalizado para que tus clientes elijan servicio, especialista y hora.' },
      { id: 2, title: 'Recordatorios Automatizados', description: 'Envía recordatorios automáticos por WhatsApp para reducir inasistencias.' },
      { id: 3, title: 'Panel de Especialistas', description: 'Cada profesional de tu equipo gestiona su propia agenda y disponibilidad.' },
      { id: 4, title: 'Historial de Citas', description: 'Registro completo de visitas anteriores y notas de servicio.' }
    ],
    benefits: [
      'Incrementa tus reservas en un 30% gracias a la facilidad de agendado 24/7.',
      'Reduce las inasistencias en más del 80% con recordatorios inteligentes.',
      'Controla la agenda de todo tu equipo desde un único panel administrativo.'
    ],
    status: 'published',
    featured: true,
    demoUrl: 'https://demo-book.wolfdev.studio',
    whatsappEnabled: true,
    createdAt: new Date('2025-02-10')
  },
  {
    id: 3,
    name: 'Sistema para Barberías WolfCut',
    slug: 'sistema-para-barberias-wolfcut',
    slogan: 'El aliado tecnológico para potenciar tu barbería o salón',
    shortDescription: 'Control total de barberos, comisiones, agendamiento interactivo y control de caja diaria en una sola plataforma.',
    description: 'WolfCut está diseñado a la medida de barberías, peluquerías y centros de estética. Incluye agenda visual con drag-and-drop, liquidación automatizada de comisiones para barberos, gestión de venta cruzada de productos y fidelización mediante puntos.',
    categoryId: 3, // Reservas / Servicios
    category: MOCK_CATEGORIES[2],
    coverImage: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600&auto=format&fit=crop&q=60',
    bannerImage: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1200&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=800&auto=format&fit=crop&q=80'
    ],
    technologies: [MOCK_TECHNOLOGIES[0], MOCK_TECHNOLOGIES[1], MOCK_TECHNOLOGIES[3], MOCK_TECHNOLOGIES[5], MOCK_TECHNOLOGIES[6]], // Angular, TS, PrimeNG, Spring Boot, Postgres
    features: [
      { id: 1, title: 'Agenda Interactiva', description: 'Vista semanal y diaria por barbero con colores personalizables según el estado de la cita.' },
      { id: 2, title: 'Cálculo de Comisiones', description: 'Liquidación de comisiones fija o variable por servicio prestado o producto vendido.' },
      { id: 3, title: 'Punto de Venta Integrado', description: 'Cobra citas y productos de venta directa en segundos con múltiples métodos de pago.' },
      { id: 4, title: 'Fidelización de Clientes', description: 'Sistema de puntos acumulables canjeables por servicios gratuitos.' }
    ],
    benefits: [
      'Ahorra tiempo en calcular la nómina y comisiones de tus barberos al instante.',
      'Organiza la sala de espera y optimiza la rotación de tus sillones de trabajo.',
      'Conoce los servicios más rentables y los barberos con mejor desempeño.'
    ],
    status: 'published',
    featured: true,
    demoUrl: 'https://demo-cut.wolfdev.studio',
    whatsappEnabled: true,
    createdAt: new Date('2025-03-05')
  },
  {
    id: 4,
    name: 'Sistema de Ventas WolfSales',
    slug: 'sistema-de-ventas-wolfsales',
    slogan: 'Facturación rápida, control de caja y estadísticas en vivo',
    shortDescription: 'Punto de venta (POS) optimizado para comercios, tiendas de ropa, minimarkets y negocios retail.',
    description: 'WolfSales transforma la gestión de ventas de tu local comercial. Permite abrir y cerrar turnos de caja, registrar transacciones en efectivo, tarjeta o transferencias, imprimir tickets, y conectarse con facturación electrónica de forma automatizada.',
    categoryId: 4, // Comercio
    category: MOCK_CATEGORIES[3],
    coverImage: 'https://images.unsplash.com/photo-1556742044-3c52d6e88c62?w=600&auto=format&fit=crop&q=60',
    bannerImage: 'https://images.unsplash.com/photo-1556742044-3c52d6e88c62?w=1200&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1556742044-3c52d6e88c62?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=800&auto=format&fit=crop&q=80'
    ],
    technologies: [MOCK_TECHNOLOGIES[0], MOCK_TECHNOLOGIES[1], MOCK_TECHNOLOGIES[2], MOCK_TECHNOLOGIES[4], MOCK_TECHNOLOGIES[7]], // Angular, TS, Tailwind, NestJS, MySQL
    features: [
      { id: 1, title: 'POS Multitarea', description: 'Atiende a varios clientes a la vez guardando cuentas en espera.' },
      { id: 2, title: 'Apertura y Cierre de Caja', description: 'Control estricto de dinero en efectivo con arqueos ciegos para cajeros.' },
      { id: 3, title: 'Facturación Electrónica', description: 'Envía comprobantes autorizados directamente al ente tributario correspondiente.' },
      { id: 4, title: 'Dashboard de Rendimiento', description: 'Gráficas en tiempo real de productos más vendidos y horas pico de ventas.' }
    ],
    benefits: [
      'Reduce las colas de espera agilizando el proceso de cobro en caja.',
      'Controla los egresos e ingresos de efectivo sin diferencias al final del día.',
      'Visualiza reportes de rentabilidad bruta y neta desde tu celular.'
    ],
    status: 'published',
    featured: false,
    demoUrl: 'https://demo-sales.wolfdev.studio',
    whatsappEnabled: true,
    createdAt: new Date('2025-04-12')
  },
  {
    id: 5,
    name: 'Sistema de Gestión de Clientes WolfCRM',
    slug: 'sistema-de-gestion-de-clientes-wolfcrm',
    slogan: 'Fideliza y convierte prospectos en clientes leales',
    shortDescription: 'Seguimiento de embudo de ventas, automatización de propuestas comerciales e historial unificado de clientes.',
    description: 'WolfCRM centraliza la comunicación con tus prospectos y clientes. Gestiona tus equipos de ventas, califica leads, crea cotizaciones profesionales en PDF automáticas y optimiza el servicio post-venta en una sola plataforma en la nube.',
    categoryId: 1, // Gestión empresarial
    category: MOCK_CATEGORIES[0],
    coverImage: 'https://images.unsplash.com/photo-1552581234-2612b75d8953?w=600&auto=format&fit=crop&q=60',
    bannerImage: 'https://images.unsplash.com/photo-1552581234-2612b75d8953?w=1200&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1552581234-2612b75d8953?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80'
    ],
    technologies: [MOCK_TECHNOLOGIES[0], MOCK_TECHNOLOGIES[1], MOCK_TECHNOLOGIES[3], MOCK_TECHNOLOGIES[4], MOCK_TECHNOLOGIES[6]], // Angular, TS, PrimeNG, NestJS, Postgres
    features: [
      { id: 1, title: 'Embudo Kanban', description: 'Arrastra y suelta tus tratos entre las diferentes etapas de venta.' },
      { id: 2, title: 'Historial Unificado', description: 'Registra correos, llamadas, reuniones y documentos asociados a cada contacto.' },
      { id: 3, title: 'Plantillas de Correo', description: 'Envía correos personalizados masivos o automatizados al cambiar de etapa.' },
      { id: 4, title: 'Metas e Indicadores', description: 'Configura objetivos de venta mensuales por vendedor y monitorea el avance.' }
    ],
    benefits: [
      'No dejes perder ningún cliente potencial haciendo seguimiento oportuno.',
      'Mejora la efectividad del equipo de ventas con workflows estandarizados.',
      'Ten visibilidad completa del pipeline de ingresos futuros proyectados.'
    ],
    status: 'published',
    featured: false,
    demoUrl: 'https://demo-crm.wolfdev.studio',
    whatsappEnabled: true,
    createdAt: new Date('2025-05-18')
  },
  {
    id: 6,
    name: 'Sistema de Control de Asistencia WolfTime',
    slug: 'sistema-de-control-de-asistencia-wolftime',
    slogan: 'Control de asistencia moderno, seguro y sin contacto',
    shortDescription: 'Control de entrada y salida de personal mediante código QR, geolocalización móvil o biometría.',
    description: 'WolfTime es la solución ideal para el área de recursos humanos. Permite registrar asistencias, calcular horas extra, gestionar solicitudes de vacaciones, permisos médicos e inasistencias de manera automatizada.',
    categoryId: 6, // Recursos Humanos
    category: MOCK_CATEGORIES[5],
    coverImage: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&auto=format&fit=crop&q=60',
    bannerImage: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=80'
    ],
    technologies: [MOCK_TECHNOLOGIES[0], MOCK_TECHNOLOGIES[1], MOCK_TECHNOLOGIES[2], MOCK_TECHNOLOGIES[3], MOCK_TECHNOLOGIES[8]], // Angular, TS, Tailwind, PrimeNG, MySQL
    features: [
      { id: 1, title: 'Marcación QR / Pin', description: 'Los empleados pueden marcar asistencia escaneando un código QR dinámico en una tablet.' },
      { id: 2, title: 'Geolocalización', description: 'Ideal para empleados externos, validando la marcación dentro del rango permitido.' },
      { id: 3, title: 'Gestión de Permisos', description: 'Flujo de aprobación digital para solicitudes de vacaciones, licencias y descansos.' },
      { id: 4, title: 'Integración de Nómina', description: 'Calcula horas trabajadas, retrasos y horas extras listas para exportar.' }
    ],
    benefits: [
      'Automatiza el procesamiento de asistencia y cálculo de horas extras.',
      'Elimina fraudes en la marcación gracias a validaciones por foto o geolocalización.',
      'Ofrece autogestión de solicitudes a tus empleados reduciendo carga de RRHH.'
    ],
    status: 'published',
    featured: false,
    demoUrl: 'https://demo-time.wolfdev.studio',
    whatsappEnabled: true,
    createdAt: new Date('2025-06-22')
  }
];
