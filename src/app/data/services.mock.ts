import { Service } from '../core/models/service.model';

export const MOCK_SERVICES: Service[] = [
  {
    id: 1,
    name: 'Desarrollo Web',
    description: 'Aplicaciones empresariales a la medida, portales web corporativos y plataformas administrativas robustas y responsivas.',
    icon: 'pi pi-desktop',
    status: 'active',
    order: 1
  },
  {
    id: 2,
    name: 'Aplicaciones Móviles',
    description: 'Diseño y desarrollo de aplicaciones móviles fluidas y modernas para plataformas iOS y Android.',
    icon: 'pi pi-mobile',
    status: 'active',
    order: 2
  },
  {
    id: 3,
    name: 'Sistemas Empresariales',
    description: 'Soluciones integrales de inventarios, puntos de venta (POS), agendamiento de reservas y automatización de flujos de trabajo.',
    icon: 'pi pi-server',
    status: 'active',
    order: 3
  },
  {
    id: 4,
    name: 'Cloud & DevOps',
    description: 'Arquitecturas de nube eficientes, pipelines de despliegue continuo (CI/CD) y configuraciones optimizadas en Firebase, AWS y Docker.',
    icon: 'pi pi-cloud',
    status: 'active',
    order: 4
  },
  {
    id: 5,
    name: 'Seguridad y Calidad',
    description: 'Desarrollo de software aplicando estándares rigurosos de protección de datos, auditorías de código y control de calidad integral.',
    icon: 'pi pi-shield',
    status: 'active',
    order: 5
  },
  {
    id: 6,
    name: 'Soluciones Escalables',
    description: 'Modelos de base de datos eficientes y microservicios diseñados específicamente para escalar al mismo ritmo que crece tu negocio.',
    icon: 'pi pi-chart-line',
    status: 'active',
    order: 6
  }
];
