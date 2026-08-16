import { Technology } from './technology.model';

export interface Project {
  id: number;
  name: string;
  description: string;
  category: string;
  technologies: Technology[];
  year: number;
  status: 'published' | 'draft' | 'inactive';
  coverImage: string;
  link?: string;
  gallery?: string[];
}
