import { Category } from './category.model';
import { Technology } from './technology.model';
import { Feature } from './feature.model';

export interface System {
  id: number;
  name: string;
  slug: string;
  slogan?: string;
  shortDescription: string;
  description: string;
  categoryId: number;
  category?: Category;
  coverImage: string;
  bannerImage?: string;
  gallery: string[];
  technologies: Technology[];
  features: Feature[];
  benefits: string[];
  status: 'draft' | 'published' | 'inactive';
  featured: boolean;
  demoUrl?: string;
  whatsappEnabled: boolean;
  createdAt: Date;
  updatedAt?: Date;
}
