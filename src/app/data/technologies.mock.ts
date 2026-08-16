import { Technology } from '../core/models/technology.model';

export const MOCK_TECHNOLOGIES: Technology[] = [
  { id: 1, name: 'Angular', category: 'frontend', icon: 'pi pi-code', status: 'active' },
  { id: 2, name: 'TypeScript', category: 'frontend', icon: 'pi pi-code', status: 'active' },
  { id: 3, name: 'Tailwind CSS', category: 'frontend', icon: 'pi pi-palette', status: 'active' },
  { id: 4, name: 'PrimeNG', category: 'frontend', icon: 'pi pi-box', status: 'active' },
  { id: 5, name: 'NestJS', category: 'backend', icon: 'pi pi-server', status: 'active' },
  { id: 6, name: 'Spring Boot', category: 'backend', icon: 'pi pi-server', status: 'active' },
  { id: 7, name: 'PostgreSQL', category: 'database', icon: 'pi pi-database', status: 'active' },
  { id: 8, name: 'MySQL', category: 'database', icon: 'pi pi-database', status: 'active' },
  { id: 9, name: 'Firebase', category: 'infrastructure', icon: 'pi pi-cloud', status: 'active' },
  { id: 10, name: 'Docker', category: 'infrastructure', icon: 'pi pi-cloud-download', status: 'active' },
  { id: 11, name: 'Git', category: 'infrastructure', icon: 'pi pi-github', status: 'active' },
];
