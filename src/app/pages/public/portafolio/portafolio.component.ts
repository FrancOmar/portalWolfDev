import { Component, inject, signal, computed } from '@angular/core';
import { PageHeaderComponent, BreadcrumbItem } from '../../../shared/components/page-header/page-header.component';
import { ProjectCardComponent } from '../../../shared/components/project-card/project-card.component';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';
import { ProjectService } from '../../../core/services/project.service';

@Component({
  selector: 'app-portafolio',
  standalone: true,
  imports: [PageHeaderComponent, ProjectCardComponent, EmptyStateComponent],
  template: `
    <div>
      <!-- Header -->
      <app-page-header 
        title="Portafolio de Proyectos" 
        description="Explora los sistemas de software y aplicaciones que hemos diseñado y desarrollado para transformar los procesos de nuestros clientes."
        [breadcrumbs]="breadcrumbs">
      </app-page-header>

      <!-- Category Filter Pills & Portfolio Grid -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        <!-- Category Filter Pills -->
        <div class="flex flex-wrap justify-center gap-2.5 mb-12">
          @for (cat of categories; track cat) {
            <button (click)="selectCategory(cat)"
                    [class]="selectedCategory() === cat ? 'bg-wolf-navy text-white shadow-md' : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'"
                    class="px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-200 cursor-pointer">
              {{ cat === 'all' ? 'Todos' : cat }}
            </button>
          }
        </div>

        <!-- Grid of Projects -->
        @if (filteredProjects().length === 0) {
          <app-empty-state 
            title="Sin proyectos en esta categoría" 
            description="Actualmente no tenemos proyectos registrados bajo esta categoría en el portafolio público."
            (actionClicked)="selectCategory('all')"
            actionText="Ver todos los proyectos">
          </app-empty-state>
        } @else {
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            @for (project of filteredProjects(); track project.id) {
              <app-project-card [project]="project"></app-project-card>
            }
          </div>
        }
      </div>
    </div>
  `
})
export class PortafolioComponent {
  private readonly projectService = inject(ProjectService);

  readonly breadcrumbs: BreadcrumbItem[] = [
    { label: 'Portafolio' }
  ];

  // Category filter state
  readonly selectedCategory = signal<string>('all');

  // Hardcoded categories derived from projects categories + 'all'
  readonly categories = ['all', 'Gestión Empresarial', 'Aplicaciones Móviles', 'Comercio'];

  // Filtered list computed reactively
  readonly filteredProjects = computed(() => {
    const list = this.projectService.projects().filter(p => p.status === 'published');
    const cat = this.selectedCategory();
    if (cat === 'all') return list;
    return list.filter(p => p.category === cat);
  });

  selectCategory(category: string) {
    this.selectedCategory.set(category);
  }
}
