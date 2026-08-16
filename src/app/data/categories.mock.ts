import { Category } from '../core/models/category.model';

export const MOCK_CATEGORIES: Category[] = [
  { id: 1, name: 'Gestión Empresarial', slug: 'gestion-empresarial', description: 'Sistemas para optimizar los procesos de administración y planeación en tu empresa.', icon: 'pi pi-briefcase', status: 'active' },
  { id: 2, name: 'Inventarios', slug: 'inventarios', description: 'Control inteligente de existencias, almacén y stock en tiempo real.', icon: 'pi pi-box', status: 'active' },
  { id: 3, name: 'Reservas', slug: 'reservas', description: 'Agendamiento automatizado y gestión de turnos para negocios de servicios.', icon: 'pi pi-calendar', status: 'active' },
  { id: 4, name: 'Comercio', slug: 'comercio', description: 'Plataformas de venta, facturación y comercio electrónico.', icon: 'pi pi-shopping-cart', status: 'active' },
  { id: 5, name: 'Servicios', slug: 'servicios', description: 'Gestión y automatización de procesos operativos específicos.', icon: 'pi pi-cog', status: 'active' },
  { id: 6, name: 'Recursos Humanos', slug: 'recursos-humanos', description: 'Control de asistencia, roles y administración de personal.', icon: 'pi pi-users', status: 'active' },
  { id: 7, name: 'Aplicaciones Móviles', slug: 'aplicaciones-moviles', description: 'Soluciones nativas e híbridas para dispositivos iOS y Android.', icon: 'pi pi-mobile', status: 'active' },
  { id: 8, name: 'Soluciones Personalizadas', slug: 'soluciones-personalizadas', description: 'Software a la medida adaptado a los flujos únicos de tu organización.', icon: 'pi pi-sliders-h', status: 'active' },
];
