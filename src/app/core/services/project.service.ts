import { Injectable, signal } from '@angular/core';
import { Project } from '../models/project.model';
import { MOCK_PROJECTS } from '../../data/projects.mock';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {
  private readonly storageKey = 'wolf_projects';
  private readonly projectsState = signal<Project[]>([]);

  readonly projects = this.projectsState.asReadonly();

  constructor() {
    this.loadProjects();
  }

  private loadProjects() {
    const stored = localStorage.getItem(this.storageKey);
    if (stored) {
      try {
        this.projectsState.set(JSON.parse(stored));
      } catch (e) {
        this.projectsState.set(MOCK_PROJECTS);
      }
    } else {
      this.projectsState.set(MOCK_PROJECTS);
      this.saveToStorage(MOCK_PROJECTS);
    }
  }

  private saveToStorage(projects: Project[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(projects));
  }

  getProjects(): Project[] {
    return this.projectsState();
  }

  createProject(project: Omit<Project, 'id'>): Project {
    const newProject: Project = {
      ...project,
      id: this.projectsState().length > 0 ? Math.max(...this.projectsState().map(p => p.id)) + 1 : 1
    };
    const updated = [...this.projectsState(), newProject];
    this.projectsState.set(updated);
    this.saveToStorage(updated);
    return newProject;
  }

  updateProject(id: number, projectChanges: Partial<Project>): Project | undefined {
    const current = this.projectsState();
    const idx = current.findIndex(p => p.id === id);
    if (idx === -1) return undefined;

    const updatedProject: Project = {
      ...current[idx],
      ...projectChanges
    };

    const updatedList = [...current];
    updatedList[idx] = updatedProject;

    this.projectsState.set(updatedList);
    this.saveToStorage(updatedList);
    return updatedProject;
  }

  deleteProject(id: number): boolean {
    const current = this.projectsState();
    const updated = current.filter(p => p.id !== id);
    if (updated.length === current.length) return false;

    this.projectsState.set(updated);
    this.saveToStorage(updated);
    return true;
  }
}
