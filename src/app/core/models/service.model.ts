export interface Service {
  id: number;
  name: string;
  description: string;
  icon: string; // e.g. 'pi pi-desktop'
  image?: string;
  status: 'active' | 'inactive';
  order: number;
}
