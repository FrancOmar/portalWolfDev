import { Injectable, signal } from '@angular/core';
import { Service } from '../models/service.model';
import { MOCK_SERVICES } from '../../data/services.mock';

@Injectable({
  providedIn: 'root'
})
export class ServiceService {
  private readonly storageKey = 'wolf_services';
  private readonly servicesState = signal<Service[]>([]);

  readonly services = this.servicesState.asReadonly();

  constructor() {
    this.loadServices();
  }

  private loadServices() {
    const stored = localStorage.getItem(this.storageKey);
    if (stored) {
      try {
        this.servicesState.set(JSON.parse(stored));
      } catch (e) {
        this.servicesState.set(MOCK_SERVICES);
      }
    } else {
      this.servicesState.set(MOCK_SERVICES);
      this.saveToStorage(MOCK_SERVICES);
    }
  }

  private saveToStorage(services: Service[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(services));
  }

  getServices(): Service[] {
    return this.servicesState().sort((a, b) => a.order - b.order);
  }

  createService(service: Omit<Service, 'id'>): Service {
    const newService: Service = {
      ...service,
      id: this.servicesState().length > 0 ? Math.max(...this.servicesState().map(s => s.id)) + 1 : 1
    };
    const updated = [...this.servicesState(), newService];
    this.servicesState.set(updated);
    this.saveToStorage(updated);
    return newService;
  }

  updateService(id: number, serviceChanges: Partial<Service>): Service | undefined {
    const current = this.servicesState();
    const idx = current.findIndex(s => s.id === id);
    if (idx === -1) return undefined;

    const updatedService: Service = {
      ...current[idx],
      ...serviceChanges
    };

    const updatedList = [...current];
    updatedList[idx] = updatedService;

    this.servicesState.set(updatedList);
    this.saveToStorage(updatedList);
    return updatedService;
  }

  deleteService(id: number): boolean {
    const current = this.servicesState();
    const updated = current.filter(s => s.id !== id);
    if (updated.length === current.length) return false;

    this.servicesState.set(updated);
    this.saveToStorage(updated);
    return true;
  }
}
