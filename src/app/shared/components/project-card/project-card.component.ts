import { Component, input } from '@angular/core';
import { Project } from '../../../core/models/project.model';
import { TechnologyBadgeComponent } from '../technology-badge/technology-badge.component';

@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [TechnologyBadgeComponent],
  template: `
    <div class="group bg-white rounded-2xl overflow-hidden border border-gray-150 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full hover:-translate-y-1.5">
      <!-- Cover Image -->
      <div class="relative aspect-video w-full overflow-hidden bg-gray-100">
        <img [src]="project().coverImage" [alt]="project().name" 
             class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        
        <!-- Year Badge -->
        <span class="absolute top-4 right-4 z-10 inline-flex items-center px-3 py-1 rounded-full text-xs font-mono font-bold bg-wolf-navy/80 text-white backdrop-blur-sm border border-white/10">
          {{ project().year }}
        </span>
      </div>

      <!-- Content -->
      <div class="p-6 flex-grow flex flex-col justify-between">
        <div class="space-y-3">
          <!-- Category -->
          <span class="text-xs font-semibold text-wolf-blue-electric tracking-widest uppercase block">
            {{ project().category }}
          </span>

          <!-- Title -->
          <h3 class="text-xl font-bold text-wolf-navy leading-tight">
            {{ project().name }}
          </h3>

          <!-- Description -->
          <p class="text-sm text-gray-500 leading-relaxed line-clamp-3">
            {{ project().description }}
          </p>

          <!-- Technologies -->
          <div class="flex flex-wrap gap-1.5 pt-2">
            @for (tech of project().technologies; track tech.id) {
              <app-technology-badge [tech]="tech"></app-technology-badge>
            }
          </div>
        </div>

        <!-- Optional Link -->
        @if (project().link) {
          <div class="pt-6 border-t border-gray-100 mt-6 flex justify-end">
            <a [href]="project().link" target="_blank" 
               class="inline-flex items-center gap-1.5 text-xs font-bold text-wolf-blue-tech hover:text-wolf-blue-electric transition-colors duration-200 uppercase tracking-wider cursor-pointer">
              Ver Proyecto en Vivo
              <i class="pi pi-external-link"></i>
            </a>
          </div>
        }
      </div>
    </div>
  `
})
export class ProjectCardComponent {
  readonly project = input.required<Project>();
}
