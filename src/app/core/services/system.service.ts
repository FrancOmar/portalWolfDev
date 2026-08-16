import { Injectable, signal } from '@angular/core';
import { System } from '../models/system.model';
import { MOCK_SYSTEMS } from '../../data/systems.mock';

@Injectable({
  providedIn: 'root'
})
export class SystemService {
  private readonly storageKey = 'wolf_systems';
  private readonly systemsState = signal<System[]>([]);

  readonly systems = this.systemsState.asReadonly();
  
  constructor() {
    this.loadSystems();
  }

  private loadSystems() {
    const stored = localStorage.getItem(this.storageKey);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        parsed.forEach((s: any) => {
          s.createdAt = new Date(s.createdAt);
          if (s.updatedAt) s.updatedAt = new Date(s.updatedAt);
        });
        this.systemsState.set(parsed);
      } catch (e) {
        this.systemsState.set(MOCK_SYSTEMS);
      }
    } else {
      this.systemsState.set(MOCK_SYSTEMS);
      this.saveToStorage(MOCK_SYSTEMS);
    }
  }

  private saveToStorage(systems: System[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(systems));
  }

  getSystems(): System[] {
    return this.systemsState();
  }

  getSystemBySlug(slug: string): System | undefined {
    return this.systemsState().find(s => s.slug === slug);
  }

  createSystem(system: Omit<System, 'id' | 'createdAt'>): System {
    const newSystem: System = {
      ...system,
      id: this.systemsState().length > 0 ? Math.max(...this.systemsState().map(s => s.id)) + 1 : 1,
      createdAt: new Date()
    };
    const updated = [...this.systemsState(), newSystem];
    this.systemsState.set(updated);
    this.saveToStorage(updated);
    return newSystem;
  }

  updateSystem(id: number, systemChanges: Partial<System>): System | undefined {
    const current = this.systemsState();
    const idx = current.findIndex(s => s.id === id);
    if (idx === -1) return undefined;
    
    const updatedSystem: System = {
      ...current[idx],
      ...systemChanges,
      updatedAt: new Date()
    };
    
    const updatedList = [...current];
    updatedList[idx] = updatedSystem;
    
    this.systemsState.set(updatedList);
    this.saveToStorage(updatedList);
    return updatedSystem;
  }

  deleteSystem(id: number): boolean {
    const current = this.systemsState();
    const updated = current.filter(s => s.id !== id);
    if (updated.length === current.length) return false;
    
    this.systemsState.set(updated);
    this.saveToStorage(updated);
    return true;
  }
}
