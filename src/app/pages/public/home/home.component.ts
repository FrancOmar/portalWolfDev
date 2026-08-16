import { Component, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeroComponent } from '../../../shared/components/hero/hero.component';
import { SectionTitleComponent } from '../../../shared/components/section-title/section-title.component';
import { ServiceCardComponent } from '../../../shared/components/service-card/service-card.component';
import { SystemCardComponent } from '../../../shared/components/system-card/system-card.component';
import { TechnologyBadgeComponent } from '../../../shared/components/technology-badge/technology-badge.component';
import { ServiceService } from '../../../core/services/service.service';
import { SystemService } from '../../../core/services/system.service';
import { TechnologyService } from '../../../core/services/technology.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    RouterLink,
    HeroComponent,
    SectionTitleComponent,
    ServiceCardComponent,
    SystemCardComponent,
    TechnologyBadgeComponent
  ],
  template: `
    <div class="space-y-24 pb-24 bg-white">
      <!-- Hero -->
      <app-hero></app-hero>

      <!-- Services Section -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <app-section-title 
          title="Nuestros Servicios Tecnológicos" 
          subtitle="Qué Hacemos"
          description="Diseñamos y desarrollamos soluciones digitales integrales y modernas adaptadas a las necesidades específicas de tu negocio.">
        </app-section-title>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          @for (service of services(); track service.id) {
            <app-service-card [service]="service"></app-service-card>
          }
        </div>
      </section>

      <!-- Featured Systems Section -->
      <section class="bg-wolf-bg-light py-24 border-y border-gray-200/50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <app-section-title 
            title="Nuestras Soluciones de Software" 
            subtitle="Sistemas Destacados"
            description="Explora nuestros sistemas listos para implementar, diseñados para optimizar la gestión y acelerar tus operaciones.">
          </app-section-title>

          @if (featuredSystems().length === 0) {
            <div class="text-center py-12 text-gray-500">
              Pronto publicaremos nuestras soluciones destacadas.
            </div>
          } @else {
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              @for (system of featuredSystems(); track system.id) {
                <app-system-card [system]="system"></app-system-card>
              }
            </div>
            
            <div class="text-center mt-12">
              <a routerLink="/sistemas" class="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-wolf-blue-tech hover:bg-wolf-blue-electric transition-all duration-300 shadow-md shadow-wolf-blue-tech/15 hover:scale-105">
                Ver catálogo completo de sistemas
                <i class="pi pi-arrow-right"></i>
              </a>
            </div>
          }
        </div>
      </section>

      <!-- Technologies Section -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <app-section-title 
          title="Tecnologías que Utilizamos" 
          subtitle="Nuestro Stack"
          description="Trabajamos con tecnologías de vanguardia para asegurar el rendimiento, seguridad y escalabilidad de tu software.">
        </app-section-title>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <!-- Frontend -->
          <div class="bg-white p-6 rounded-2xl border border-gray-150 shadow-xs">
            <h3 class="font-bold text-wolf-navy border-b border-gray-100 pb-3 mb-4 flex items-center gap-2">
              <i class="pi pi-desktop text-wolf-blue-electric"></i>
              Frontend
            </h3>
            <div class="flex flex-wrap gap-2">
              @for (tech of frontendTechs(); track tech.id) {
                <app-technology-badge [tech]="tech"></app-technology-badge>
              }
            </div>
          </div>

          <!-- Backend -->
          <div class="bg-white p-6 rounded-2xl border border-gray-150 shadow-xs">
            <h3 class="font-bold text-wolf-navy border-b border-gray-100 pb-3 mb-4 flex items-center gap-2">
              <i class="pi pi-server text-wolf-blue-tech"></i>
              Backend
            </h3>
            <div class="flex flex-wrap gap-2">
              @for (tech of backendTechs(); track tech.id) {
                <app-technology-badge [tech]="tech"></app-technology-badge>
              }
            </div>
          </div>

          <!-- Bases de datos -->
          <div class="bg-white p-6 rounded-2xl border border-gray-150 shadow-xs">
            <h3 class="font-bold text-wolf-navy border-b border-gray-100 pb-3 mb-4 flex items-center gap-2">
              <i class="pi pi-database text-wolf-green"></i>
              Bases de datos
            </h3>
            <div class="flex flex-wrap gap-2">
              @for (tech of databaseTechs(); track tech.id) {
                <app-technology-badge [tech]="tech"></app-technology-badge>
              }
            </div>
          </div>

          <!-- Infraestructura -->
          <div class="bg-white p-6 rounded-2xl border border-gray-150 shadow-xs">
            <h3 class="font-bold text-wolf-navy border-b border-gray-100 pb-3 mb-4 flex items-center gap-2">
              <i class="pi pi-cloud text-gray-500"></i>
              Infraestructura
            </h3>
            <div class="flex flex-wrap gap-2">
              @for (tech of infraTechs(); track tech.id) {
                <app-technology-badge [tech]="tech"></app-technology-badge>
              }
            </div>
          </div>
        </div>
      </section>

      <!-- CTA Contact Section -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="relative bg-gradient-to-tr from-wolf-navy to-wolf-blue-tech rounded-3xl overflow-hidden shadow-2xl p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row items-center justify-between gap-8 border border-white/5">
          <!-- Background grids -->
          <div class="absolute inset-0 opacity-10" style="background-image: radial-gradient(var(--color-wolf-green-light) 1px, transparent 1px); background-size: 20px 20px;"></div>
          
          <div class="relative z-10 space-y-4 max-w-2xl text-left">
            <h2 class="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
              ¿Listo para llevar tu negocio al siguiente nivel digital?
            </h2>
            <p class="text-gray-300 font-light">
              Conversemos sobre tu proyecto. Ya sea un sistema listo para usar, un desarrollo web a medida o una aplicación móvil, te ayudamos a construirlo.
            </p>
          </div>
          
          <div class="relative z-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto flex-shrink-0">
            <a routerLink="/contacto" class="inline-flex items-center justify-center px-6 py-3.5 rounded-full text-base font-semibold text-white bg-wolf-green hover:bg-wolf-green-light shadow-lg shadow-wolf-green/20 hover:scale-105 transition-all duration-300">
              <i class="pi pi-envelope mr-2"></i>
              Solicitar Presupuesto
            </a>
          </div>
        </div>
      </section>
    </div>
  `
})
export class HomeComponent {
  private readonly serviceService = inject(ServiceService);
  private readonly systemService = inject(SystemService);
  private readonly techService = inject(TechnologyService);

  readonly services = computed(() => this.serviceService.services().filter(s => s.status === 'active'));
  readonly featuredSystems = computed(() => this.systemService.systems().filter(s => s.featured && s.status === 'published'));

  readonly frontendTechs = computed(() => this.techService.technologies().filter(t => t.category === 'frontend' && t.status === 'active'));
  readonly backendTechs = computed(() => this.techService.technologies().filter(t => t.category === 'backend' && t.status === 'active'));
  readonly databaseTechs = computed(() => this.techService.technologies().filter(t => t.category === 'database' && t.status === 'active'));
  readonly infraTechs = computed(() => this.techService.technologies().filter(t => t.category === 'infrastructure' && t.status === 'active'));
}
