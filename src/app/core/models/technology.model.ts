export interface Technology {
  id: number;
  name: string;
  category: 'frontend' | 'backend' | 'database' | 'infrastructure' | 'other';
  icon?: string; // e.g., fontawesome, primeicons, or local svg path
  status: 'active' | 'inactive';
}
