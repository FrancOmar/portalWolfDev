import { Injectable, signal } from '@angular/core';
import { Category } from '../models/category.model';
import { MOCK_CATEGORIES } from '../../data/categories.mock';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  private readonly storageKey = 'wolf_categories';
  private readonly categoriesState = signal<Category[]>([]);

  readonly categories = this.categoriesState.asReadonly();

  constructor() {
    this.loadCategories();
  }

  private loadCategories() {
    const stored = localStorage.getItem(this.storageKey);
    if (stored) {
      try {
        this.categoriesState.set(JSON.parse(stored));
      } catch (e) {
        this.categoriesState.set(MOCK_CATEGORIES);
      }
    } else {
      this.categoriesState.set(MOCK_CATEGORIES);
      this.saveToStorage(MOCK_CATEGORIES);
    }
  }

  private saveToStorage(categories: Category[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(categories));
  }

  getCategories(): Category[] {
    return this.categoriesState();
  }

  createCategory(category: Omit<Category, 'id'>): Category {
    const newCategory: Category = {
      ...category,
      id: this.categoriesState().length > 0 ? Math.max(...this.categoriesState().map(c => c.id)) + 1 : 1
    };
    const updated = [...this.categoriesState(), newCategory];
    this.categoriesState.set(updated);
    this.saveToStorage(updated);
    return newCategory;
  }

  updateCategory(id: number, categoryChanges: Partial<Category>): Category | undefined {
    const current = this.categoriesState();
    const idx = current.findIndex(c => c.id === id);
    if (idx === -1) return undefined;

    const updatedCategory: Category = {
      ...current[idx],
      ...categoryChanges
    };

    const updatedList = [...current];
    updatedList[idx] = updatedCategory;

    this.categoriesState.set(updatedList);
    this.saveToStorage(updatedList);
    return updatedCategory;
  }

  deleteCategory(id: number): boolean {
    const current = this.categoriesState();
    const updated = current.filter(c => c.id !== id);
    if (updated.length === current.length) return false;

    this.categoriesState.set(updated);
    this.saveToStorage(updated);
    return true;
  }
}
