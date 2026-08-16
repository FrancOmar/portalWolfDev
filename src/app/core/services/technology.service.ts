import { Injectable, signal } from '@angular/core';
import { Technology } from '../models/technology.model';
import { MOCK_TECHNOLOGIES } from '../../data/technologies.mock';

@Injectable({
  providedIn: 'root'
})
export class TechnologyService {
  private readonly storageKey = 'wolf_technologies';
  private readonly technologiesState = signal<Technology[]>([]);

  readonly technologies = this.technologiesState.asReadonly();

  constructor() {
    this.loadTechnologies();
  }

  private loadTechnologies() {
    const stored = localStorage.getItem(this.storageKey);
    if (stored) {
      try {
        this.technologiesState.set(JSON.parse(stored));
      } catch (e) {
        this.technologiesState.set(MOCK_TECHNOLOGIES);
      }
    } else {
      this.technologiesState.set(MOCK_TECHNOLOGIES);
      this.saveToStorage(MOCK_TECHNOLOGIES);
    }
  }

  private saveToStorage(technologies: Technology[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(technologies));
  }

  getTechnologies(): Technology[] {
    return this.technologiesState();
  }

  createTechnology(tech: Omit<Technology, 'id'>): Technology {
    const newTech: Technology = {
      ...tech,
      id: this.technologiesState().length > 0 ? Math.max(...this.technologiesState().map(t => t.id)) + 1 : 1
    };
    const updated = [...this.technologiesState(), newTech];
    this.technologiesState.set(updated);
    this.saveToStorage(updated);
    return newTech;
  }

  updateTechnology(id: number, techChanges: Partial<Technology>): Technology | undefined {
    const current = this.technologiesState();
    const idx = current.findIndex(t => t.id === id);
    if (idx === -1) return undefined;

    const updatedTech: Technology = {
      ...current[idx],
      ...techChanges
    };

    const updatedList = [...current];
    updatedList[idx] = updatedTech;

    this.technologiesState.set(updatedList);
    this.saveToStorage(updatedList);
    return updatedTech;
  }

  deleteTechnology(id: number): boolean {
    const current = this.technologiesState();
    const updated = current.filter(t => t.id !== id);
    if (updated.length === current.length) return false;

    this.technologiesState.set(updated);
    this.saveToStorage(updated);
    return true;
  }
}
