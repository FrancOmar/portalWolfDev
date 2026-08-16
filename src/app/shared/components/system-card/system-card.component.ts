import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { System } from '../../../core/models/system.model';
import { TechnologyBadgeComponent } from '../technology-badge/technology-badge.component';

@Component({
  selector: 'app-system-card',
  standalone: true,
  imports: [RouterLink, TechnologyBadgeComponent],
  template: `
    <div class="group bg-white rounded-2xl overflow-hidden border border-gray-150 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full hover:-translate-y-1.5">
      <!-- Image & Category badge -->
      <div class="relative aspect-video w-full overflow-hidden bg-gray-100">
        <img [src]="system().coverImage" [alt]="system().name" 
             class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        
        <!-- Category Badge -->
        <span class="absolute top-4 left-4 z-10 inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-wolf-navy/80 text-white backdrop-blur-sm border border-white/10">
          {{ system().category?.name || 'Sistema' }}
        </span>

        <!-- Status badge (only if featured or inactive/draft in CMS) -->
        @if (system().featured) {
          <span class="absolute top-4 right-4 z-10 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-wolf-green text-white shadow-md shadow-wolf-green/20">
            <i class="pi pi-star-fill text-[9px]"></i>
            Destacado
          </span>
        }
      </div>

      <!-- Card Body -->
      <div class="p-6 flex-grow flex flex-col justify-between">
        <div class="space-y-3">
          <!-- Title -->
          <h3 class="text-xl font-bold text-wolf-navy group-hover:text-wolf-blue-electric transition-colors duration-200 leading-tight">
            {{ system().name }}
          </h3>
          
          <!-- Slogan / Tagline -->
          @if (system().slogan) {
            <p class="text-xs font-semibold text-wolf-blue-tech uppercase tracking-wide">
              {{ system().slogan }}
            </p>
          }

          <!-- Description -->
          <p class="text-sm text-gray-500 leading-relaxed line-clamp-3">
            {{ system().shortDescription }}
          </p>

          <!-- Technologies list (max 3-4 to keep card clean) -->
          <div class="flex flex-wrap gap-1.5 pt-2">
            @for (tech of system().technologies.slice(0, 3); track tech.id) {
              <app-technology-badge [tech]="tech"></app-technology-badge>
            }
            @if (system().technologies.length > 3) {
              <span class="inline-flex items-center px-2 py-1 rounded-full text-[10px] font-bold bg-gray-100 text-gray-500 border border-gray-200">
                +{{ system().technologies.length - 3 }}
              </span>
            }
          </div>
        </div>

        <!-- Card Actions -->
        <div class="flex gap-3 pt-6 border-t border-gray-100 mt-6">
          <a [routerLink]="['/sistemas', system().slug]" 
             class="flex-1 inline-flex items-center justify-center px-4 py-2.5 rounded-full text-xs font-semibold border border-wolf-blue-electric text-wolf-blue-electric hover:bg-wolf-blue-electric hover:text-white transition-all duration-200 cursor-pointer">
            Ver solución
          </a>
          <a [routerLink]="['/contacto']" [queryParams]="{ sistema: system().name }"
             class="flex-1 inline-flex items-center justify-center px-4 py-2.5 rounded-full text-xs font-semibold text-white bg-wolf-green hover:bg-wolf-green-light shadow-md shadow-wolf-green/10 transition-all duration-200 cursor-pointer">
            Cotizar
          </a>
        </div>
      </div>
    </div>
  `
})
export class SystemCardComponent {
  readonly system = input.required<System>();
}
