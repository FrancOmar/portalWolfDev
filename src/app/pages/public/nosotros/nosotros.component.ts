import { Component, inject } from '@angular/core';
import { PageHeaderComponent, BreadcrumbItem } from '../../../shared/components/page-header/page-header.component';
import { SectionTitleComponent } from '../../../shared/components/section-title/section-title.component';
import { ContentService } from '../../../core/services/content.service';

@Component({
  selector: 'app-nosotros',
  standalone: true,
  imports: [PageHeaderComponent, SectionTitleComponent],
  template: `
    <div class="bg-gray-50 pb-24 font-sans text-left">
      <!-- Header -->
      <app-page-header 
        title="Sobre Nosotros" 
        description="Conoce más sobre nuestra filosofía de desarrollo, equipo de profesionales y el compromiso que asumimos con la transformación de tu negocio."
        [breadcrumbs]="breadcrumbs">
      </app-page-header>

      <!-- Who We Are Section -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div class="lg:col-span-6 space-y-6">
            <app-section-title 
              title="Transformamos ideas en productos digitales" 
              subtitle="Quiénes Somos" 
              [centered]="false">
            </app-section-title>
            
            <p class="text-gray-600 leading-relaxed font-light text-base">
              {{ config().aboutText }}
            </p>
            
            <p class="text-gray-600 leading-relaxed font-light text-base">
              En WOLF DEV STUDIO no nos limitamos a escribir líneas de código; construimos arquitecturas tecnológicas sólidas y escalables. Creemos en la innovación orientada a resultados, donde la experiencia de usuario (UX) y el rendimiento técnico convergen para crear valor comercial real.
            </p>

            <!-- Accented concepts -->
            <div class="flex flex-wrap gap-4 pt-4 text-xs font-mono font-bold tracking-wider uppercase text-wolf-navy">
              <span class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-gray-200 shadow-xs">
                <span class="h-2 w-2 rounded-full bg-wolf-green"></span>
                Código Limpio
              </span>
              <span class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-gray-200 shadow-xs">
                <span class="h-2 w-2 rounded-full bg-wolf-blue-electric"></span>
                Innovación Constante
              </span>
              <span class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-gray-200 shadow-xs">
                <span class="h-2 w-2 rounded-full bg-wolf-blue-tech"></span>
                Soluciones Reales
              </span>
            </div>
          </div>

          <!-- Highlight Core Concepts Image mockup -->
          <div class="lg:col-span-6 flex justify-center">
            <div class="relative bg-gradient-to-tr from-wolf-navy to-wolf-blue-tech rounded-3xl p-8 text-white w-full max-w-md border border-white/5 shadow-2xl relative overflow-hidden">
              <div class="absolute inset-0 opacity-5" style="background-image: radial-gradient(var(--color-wolf-green) 1px, transparent 1px); background-size: 16px 16px;"></div>

              <div class="space-y-6 relative z-10">
                <div class="h-12 w-12 rounded-2xl bg-white/10 flex items-center justify-center text-wolf-green-light">
                  <i class="pi pi-compass text-2xl"></i>
                </div>
                
                <h3 class="text-2xl font-extrabold tracking-tight">Nuestra Filosofía</h3>
                
                <div class="space-y-4 font-mono text-sm text-gray-300">
                  <div class="flex gap-3">
                    <span class="text-wolf-green-light font-bold">WOLF_01:</span>
                    <span>Código limpio, semántico e infinitamente mantenible.</span>
                  </div>
                  <div class="flex gap-3">
                    <span class="text-wolf-blue-electric font-bold">WOLF_02:</span>
                    <span>Enfoque centrado en la seguridad y encriptación de datos.</span>
                  </div>
                  <div class="flex gap-3">
                    <span class="text-white font-bold">WOLF_03:</span>
                    <span>Despliegues automatizados y alta disponibilidad cloud.</span>
                  </div>
                </div>

                <div class="pt-6 border-t border-white/10 text-center font-bold tracking-[0.3em] uppercase text-wolf-green-light text-xs">
                  {{ config().slogan }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Mission & Vision Section -->
      <section class="bg-white py-20 border-y border-gray-200/50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <!-- Mission -->
            <div class="bg-gray-50 rounded-3xl p-8 border border-gray-200/50 shadow-xs flex flex-col items-start gap-4">
              <div class="h-12 w-12 rounded-2xl bg-wolf-green/10 text-wolf-green flex items-center justify-center">
                <i class="pi pi-send text-xl"></i>
              </div>
              <h3 class="text-2xl font-bold text-wolf-navy">Nuestra Misión</h3>
              <p class="text-gray-600 leading-relaxed font-light text-sm">
                {{ config().missionText }}
              </p>
            </div>

            <!-- Vision -->
            <div class="bg-gray-50 rounded-3xl p-8 border border-gray-200/50 shadow-xs flex flex-col items-start gap-4">
              <div class="h-12 w-12 rounded-2xl bg-wolf-blue-electric/10 text-wolf-blue-electric flex items-center justify-center">
                <i class="pi pi-eye text-xl"></i>
              </div>
              <h3 class="text-2xl font-bold text-wolf-navy">Nuestra Visión</h3>
              <p class="text-gray-600 leading-relaxed font-light text-sm">
                {{ config().visionText }}
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Methodology of Work -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <app-section-title 
          title="Nuestra Metodología de Trabajo" 
          subtitle="Cómo Trabajamos"
          description="Diseñamos un flujo ágil e interactivo que permite garantizar plazos, mitigar riesgos y entregar software de calidad suprema.">
        </app-section-title>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <!-- Step 1 -->
          <div class="relative bg-white p-6 rounded-2xl border border-gray-150 shadow-xs space-y-3">
            <span class="absolute top-4 right-6 font-mono text-3xl font-extrabold text-gray-200">01</span>
            <div class="h-10 w-10 rounded-xl bg-wolf-blue-electric/10 text-wolf-blue-electric flex items-center justify-center">
              <i class="pi pi-comments text-lg"></i>
            </div>
            <h4 class="font-bold text-wolf-navy">Reunión & Análisis</h4>
            <p class="text-xs text-gray-500 leading-relaxed">
              Levantamos requerimientos, entendemos tus flujos operativos y definimos el alcance técnico preciso.
            </p>
          </div>

          <!-- Step 2 -->
          <div class="relative bg-white p-6 rounded-2xl border border-gray-150 shadow-xs space-y-3">
            <span class="absolute top-4 right-6 font-mono text-3xl font-extrabold text-gray-200">02</span>
            <div class="h-10 w-10 rounded-xl bg-wolf-green/10 text-wolf-green flex items-center justify-center">
              <i class="pi pi-pencil text-lg"></i>
            </div>
            <h4 class="font-bold text-wolf-navy">Diseño UI/UX</h4>
            <p class="text-xs text-gray-500 leading-relaxed">
              Modelamos mockups navegables y la interfaz visual antes de codificar para alinear expectativas.
            </p>
          </div>

          <!-- Step 3 -->
          <div class="relative bg-white p-6 rounded-2xl border border-gray-150 shadow-xs space-y-3">
            <span class="absolute top-4 right-6 font-mono text-3xl font-extrabold text-gray-200">03</span>
            <div class="h-10 w-10 rounded-xl bg-wolf-blue-tech/10 text-wolf-blue-tech flex items-center justify-center">
              <i class="pi pi-cog text-lg"></i>
            </div>
            <h4 class="font-bold text-wolf-navy">Desarrollo Ágil</h4>
            <p class="text-xs text-gray-500 leading-relaxed">
              Programamos incrementalmente utilizando metodologías ágiles con revisiones periódicas funcionales.
            </p>
          </div>

          <!-- Step 4 -->
          <div class="relative bg-white p-6 rounded-2xl border border-gray-150 shadow-xs space-y-3">
            <span class="absolute top-4 right-6 font-mono text-3xl font-extrabold text-gray-200">04</span>
            <div class="h-10 w-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
              <i class="pi pi-rocket text-lg"></i>
            </div>
            <h4 class="font-bold text-wolf-navy">QA & Despliegue</h4>
            <p class="text-xs text-gray-500 leading-relaxed">
              Sometemos el código a rigurosas pruebas de seguridad y cobertura de calidad antes de lanzar a producción.
            </p>
          </div>
        </div>
      </section>
    </div>
  `
})
export class NosotrosComponent {
  private readonly contentService = inject(ContentService);
  readonly config = this.contentService.config;

  readonly breadcrumbs: BreadcrumbItem[] = [
    { label: 'Nosotros' }
  ];
}
