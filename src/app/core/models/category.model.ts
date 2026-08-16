export interface Category {
  id: number;
  name: string;
  slug: string;
  description?: string;
  icon?: string; // e.g. 'pi pi-folder'
  status: 'active' | 'inactive';
}
