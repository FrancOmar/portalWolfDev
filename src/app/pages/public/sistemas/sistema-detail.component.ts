import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { System } from '../../../core/models/system.model';
import { SystemService } from '../../../core/services/system.service';
import { TechnologyBadgeComponent } from '../../../shared/components/technology-badge/technology-badge.component';
import { WhatsAppButtonComponent } from '../../../shared/components/whatsapp-button/whatsapp-button.component';

@Component({
  selector: 'app-sistema-detail',
  standalone: true,
  imports: [RouterLink, TechnologyBadgeComponent, WhatsAppButtonComponent],
  template: `
    @if (system(); as sys) {
      <div class="bg-gray-50 pb-24 font-sans">
        <!-- System Banner Hero -->
        <section class="relative bg-wolf-navy text-white overflow-hidden py-20 lg:py-28">
          <!-- Background Cover image with overlay -->
          @if (sys.bannerImage || sys.coverImage) {
            <div class="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-multiply" 
                 [style.background-image]="'url(' + (sys.bannerImage || sys.coverImage) + ')'">
            </div>
          }
          
          <div class="absolute inset-0 bg-gradient-to-t from-wolf-navy via-wolf-navy/80 to-transparent"></div>
          
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <!-- Breadcrumbs -->
            <nav class="flex items-center gap-2 text-xs text-gray-300 mb-6 font-mono">
              <a routerLink="/" class="hover:text-wolf-green transition-colors">Inicio</a>
              <i class="pi pi-angle-right text-[10px]"></i>
              <a routerLink="/sistemas" class="hover:text-wolf-green transition-colors">Sistemas</a>
              <i class="pi pi-angle-right text-[10px]"></i>
              <span class="text-white font-semibold">{{ sys.name }}</span>
            </nav>

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <!-- Banner Details -->
              <div class="lg:col-span-8 space-y-4">
                <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-wolf-green text-white shadow-md shadow-wolf-green/20">
                  {{ sys.category?.name || 'Solución Digital' }}
                </span>
                <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
                  {{ sys.name }}
                </h1>
                @if (sys.slogan) {
                  <p class="text-lg sm:text-xl font-light text-wolf-green-light tracking-wide italic">
                    "{{ sys.slogan }}"
                  </p>
                }
              </div>

              <!-- Top CTAs -->
              <div class="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 w-full lg:w-auto">
                <a routerLink="/contacto" [queryParams]="{ sistema: sys.name }"
                   class="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-white bg-wolf-green hover:bg-wolf-green-light shadow-md shadow-wolf-green/10 transition-all duration-200 cursor-pointer">
                  <i class="pi pi-envelope"></i>
                  Solicitar información
                </a>
                
                <app-whatsapp-button 
                  [text]="whatsappMessageText()"
                  label="Consultar por WhatsApp">
                </app-whatsapp-button>
              </div>
            </div>
          </div>
        </section>

        <!-- Content Details Grid -->
        <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <!-- Left Column: Details -->
            <div class="lg:col-span-8 space-y-12">
              
              <!-- Full Description -->
              <div class="bg-white rounded-3xl p-8 border border-gray-150 shadow-xs space-y-4">
                <h2 class="text-2xl font-bold text-wolf-navy flex items-center gap-2">
                  <i class="pi pi-info-circle text-wolf-blue-electric"></i>
                  Acerca de esta solución
                </h2>
                <p class="text-gray-600 leading-relaxed font-light whitespace-pre-line text-base">
                  {{ sys.description }}
                </p>
              </div>

              <!-- Features / Functionalities list -->
              <div class="bg-white rounded-3xl p-8 border border-gray-150 shadow-xs space-y-6">
                <h2 class="text-2xl font-bold text-wolf-navy flex items-center gap-2 border-b border-gray-100 pb-4">
                  <i class="pi pi-sliders-h text-wolf-green"></i>
                  Funcionalidades Clave
                </h2>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  @for (feat of sys.features; track feat.id) {
                    <div class="flex gap-4 items-start p-4 hover:bg-wolf-bg-light rounded-2xl transition-colors duration-200">
                      <div class="h-10 w-10 rounded-xl bg-wolf-blue-electric/10 text-wolf-blue-electric flex-shrink-0 flex items-center justify-center">
                        <i class="pi pi-check-circle text-lg"></i>
                      </div>
                      <div class="space-y-1">
                        <h4 class="font-bold text-wolf-navy">{{ feat.title }}</h4>
                        <p class="text-xs text-gray-500 leading-relaxed">{{ feat.description }}</p>
                      </div>
                    </div>
                  }
                </div>
              </div>

              <!-- Gallery Section -->
              @if (sys.gallery && sys.gallery.length > 0) {
                <div class="bg-white rounded-3xl p-8 border border-gray-150 shadow-xs space-y-6">
                  <h2 class="text-2xl font-bold text-wolf-navy flex items-center gap-2">
                    <i class="pi pi-images text-wolf-blue-tech"></i>
                    Galería de Capturas
                  </h2>
                  <p class="text-sm text-gray-500 font-light">Haz clic en cualquier imagen para ampliarla y ver los detalles de los módulos.</p>
                  
                  <div class="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    @for (img of sys.gallery; track $index) {
                      <div class="group relative aspect-video rounded-xl overflow-hidden bg-gray-100 border border-gray-200 cursor-pointer shadow-xs hover:shadow-md transition-shadow"
                           (click)="openImage(img)">
                        <img [src]="img" alt="Captura del sistema" class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                        <div class="absolute inset-0 bg-wolf-navy/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition-opacity duration-200">
                          <i class="pi pi-search-plus text-2xl"></i>
                        </div>
                      </div>
                    }
                  </div>
                </div>
              }
            </div>

            <!-- Right Column: Tech & Business details -->
            <div class="lg:col-span-4 space-y-8">
              <!-- Technical Specs Card -->
              <div class="bg-white rounded-3xl p-6 border border-gray-150 shadow-sm space-y-6">
                <div>
                  <h3 class="text-lg font-bold text-wolf-navy mb-4 border-b border-gray-100 pb-2">
                    Tecnologías utilizadas
                  </h3>
                  <div class="flex flex-wrap gap-2">
                    @for (tech of sys.technologies; track tech.id) {
                      <app-technology-badge [tech]="tech"></app-technology-badge>
                    }
                  </div>
                </div>

                <!-- Benefits -->
                @if (sys.benefits && sys.benefits.length > 0) {
                  <div>
                    <h3 class="text-lg font-bold text-wolf-navy mb-3">
                      Beneficios clave
                    </h3>
                    <ul class="space-y-2.5 text-sm text-gray-600">
                      @for (ben of sys.benefits; track $index) {
                        <li class="flex items-start gap-2">
                          <i class="pi pi-check text-wolf-green mt-1"></i>
                          <span>{{ ben }}</span>
                        </li>
                      }
                    </ul>
                  </div>
                }

                <!-- Demo & Availability details -->
                <div class="pt-4 border-t border-gray-100 space-y-4">
                  <div class="flex justify-between items-center text-sm">
                    <span class="text-gray-500 font-light">Disponibilidad:</span>
                    <span class="font-semibold text-wolf-green uppercase tracking-wider flex items-center gap-1.5">
                      <span class="h-2 w-2 rounded-full bg-wolf-green inline-block animate-ping"></span>
                      Lista para Demo
                    </span>
                  </div>

                  @if (sys.demoUrl) {
                    <a [href]="sys.demoUrl" target="_blank" 
                       class="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold border border-wolf-blue-electric text-wolf-blue-electric hover:bg-wolf-blue-electric/5 transition-all duration-200 cursor-pointer">
                      <i class="pi pi-desktop"></i>
                      Ver demostración en vivo
                    </a>
                  }
                </div>
              </div>

              <!-- Quick Quote Help -->
              <div class="bg-gradient-to-tr from-wolf-navy to-wolf-blue-tech rounded-3xl p-6 text-white border border-white/5 space-y-4 shadow-lg">
                <h3 class="font-bold text-lg">¿Interesado en esta solución?</h3>
                <p class="text-xs text-gray-300 leading-relaxed font-light">
                  Podemos realizar una demostración guiada sin costo, resolver dudas sobre los módulos o cotizar integraciones adicionales.
                </p>
                <div class="space-y-3 pt-2">
                  <a routerLink="/contacto" [queryParams]="{ sistema: sys.name }"
                     class="w-full flex items-center justify-center px-4 py-2.5 rounded-full text-xs font-bold text-white bg-wolf-green hover:bg-wolf-green-light transition-all duration-200">
                    Solicitar Demo Personalizada
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <!-- Custom Image Lightbox Modal -->
      @if (selectedImage()) {
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-wolf-navy/90 backdrop-blur-sm transition-opacity duration-300">
          <button (click)="closeImage()" class="absolute top-6 right-6 text-white hover:text-wolf-green text-3xl focus:outline-none cursor-pointer" aria-label="Cerrar modal">
            <i class="pi pi-times"></i>
          </button>
          
          <div class="relative max-w-4xl max-h-[85vh] w-full flex items-center justify-center">
            <img [src]="selectedImage()" alt="Ampliación de captura de pantalla" 
                 class="max-w-full max-h-[80vh] rounded-lg shadow-2xl border border-white/10 object-contain animate-scale-up" />
          </div>
        </div>
      }
    }
  `
})
export class SistemaDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly systemService = inject(SystemService);

  readonly system = signal<System | undefined>(undefined);
  readonly selectedImage = signal<string | null>(null);

  // Compute customized message text for WhatsApp
  readonly whatsappMessageText = computed(() => {
    const sys = this.system();
    return sys 
      ? `Hola WOLF DEV STUDIO, me interesa solicitar información sobre el "${sys.name}"`
      : 'Hola WOLF DEV STUDIO, me interesa solicitar información sobre sus sistemas.';
  });

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const slug = params.get('slug');
      if (slug) {
        const sys = this.systemService.getSystemBySlug(slug);
        if (sys) {
          this.system.set(sys);
        } else {
          this.router.navigate(['/sistemas']);
        }
      }
    });
  }

  openImage(img: string) {
    this.selectedImage.set(img);
  }

  closeImage() {
    this.selectedImage.set(null);
  }
}
