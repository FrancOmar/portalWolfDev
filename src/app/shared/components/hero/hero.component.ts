import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SlicePipe } from '@angular/common';
import { ContentService } from '../../../core/services/content.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink, SlicePipe],
  template: `
    <section class="relative bg-wolf-navy text-white overflow-hidden py-24 lg:py-32 flex items-center min-h-[85vh]">
      <!-- Tech Grid Overlay Background -->
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(0,107,255,0.15),rgba(255,255,255,0))]"></div>
      <div class="absolute inset-0 opacity-15" style="background-image: radial-gradient(var(--color-wolf-blue-electric) 1px, transparent 1px); background-size: 24px 24px;"></div>

      <!-- Tech glowing orbits -->
      <div class="absolute top-1/4 right-1/10 w-96 h-96 bg-wolf-blue-tech/20 rounded-full blur-3xl animate-pulse"></div>
      <div class="absolute bottom-10 left-10 w-72 h-72 bg-wolf-green/10 rounded-full blur-3xl"></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <!-- Text Content -->
          <div class="lg:col-span-7 space-y-6 text-left">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-wolf-green-light tracking-wide uppercase">
              <span class="flex h-2 w-2 relative">
                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-wolf-green opacity-75"></span>
                <span class="relative inline-flex rounded-full h-2 w-2 bg-wolf-green"></span>
              </span>
              Estudio de Software Profesional
            </div>
            
            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              {{ config().heroTitle | slice:0:30 }}
              <span class="text-transparent bg-clip-text bg-gradient-to-r from-wolf-green-light to-wolf-blue-electric">
                {{ config().heroTitle | slice:30 }}
              </span>
            </h1>

            <p class="text-lg sm:text-xl text-gray-300 max-w-2xl font-light leading-relaxed">
              {{ config().heroDescription }}
            </p>

            <!-- Key metrics / tags -->
            <div class="grid grid-cols-3 gap-4 pt-4 border-t border-white/15 max-w-md">
              <div>
                <div class="text-2xl font-bold text-wolf-green">100%</div>
                <div class="text-xs text-gray-400">Código Propio</div>
              </div>
              <div>
                <div class="text-2xl font-bold text-wolf-blue-electric">Seguro</div>
                <div class="text-xs text-gray-400">Arquitectura Cloud</div>
              </div>
              <div>
                <div class="text-2xl font-bold text-white">Escalable</div>
                <div class="text-xs text-gray-400">Listo para Crecer</div>
              </div>
            </div>

            <!-- CTA Buttons -->
            <div class="flex flex-wrap gap-4 pt-4">
              <a routerLink="/sistemas" class="inline-flex items-center justify-center px-6 py-3.5 rounded-full text-base font-semibold text-white bg-wolf-green hover:bg-wolf-green-light hover:scale-105 shadow-lg shadow-wolf-green/20 transition-all duration-300">
                <i class="pi pi-th-large mr-2"></i>
                Ver nuestros sistemas
              </a>
              <a routerLink="/contacto" class="inline-flex items-center justify-center px-6 py-3.5 rounded-full text-base font-semibold text-white bg-transparent border border-white/20 hover:bg-white/5 hover:scale-105 transition-all duration-300">
                Solicitar información
                <i class="pi pi-arrow-right ml-2 text-wolf-green-light"></i>
              </a>
            </div>
          </div>

          <!-- Interactive Tech Mockup Showcase -->
          <div class="lg:col-span-5 relative mt-12 lg:mt-0 flex justify-center">
            <!-- Background glow behind laptop -->
            <div class="absolute w-72 h-72 rounded-full bg-wolf-blue-electric/25 blur-3xl -top-10"></div>
            
            <!-- Isometric/Floating Device mockups using CSS and pure HTML/SVG -->
            <div class="relative w-full max-w-sm sm:max-w-md p-4 animate-fade-in">
              <!-- Glassmorphic floating card 1: Analytics -->
              <div class="absolute -left-10 top-10 z-20 bg-wolf-navy/80 backdrop-blur-md border border-white/10 rounded-2xl p-4 shadow-2xl w-48 hover:-translate-y-2 transition-all duration-300">
                <div class="flex items-center justify-between mb-2">
                  <span class="text-[10px] uppercase tracking-wider text-gray-400">Proyectos Activos</span>
                  <span class="flex h-2.5 w-2.5 rounded-full bg-wolf-green"></span>
                </div>
                <div class="text-2xl font-bold text-white">48</div>
                <div class="w-full bg-white/10 h-1.5 rounded-full mt-3 overflow-hidden">
                  <div class="bg-wolf-green h-full w-[75%] rounded-full"></div>
                </div>
              </div>

              <!-- Glassmorphic floating card 2: Code badge -->
              <div class="absolute -right-4 bottom-20 z-20 bg-wolf-navy/85 backdrop-blur-md border border-white/10 rounded-2xl p-4 shadow-2xl w-44 hover:translate-y-2 transition-all duration-300 flex items-center gap-3">
                <div class="h-10 w-10 rounded-xl bg-wolf-blue-electric/20 flex items-center justify-center text-wolf-blue-electric">
                  <i class="pi pi-code text-xl"></i>
                </div>
                <div>
                  <div class="text-[10px] text-gray-400">Metodología</div>
                  <div class="text-sm font-bold text-white">Agile & CI/CD</div>
                </div>
              </div>

              <!-- Main Mockup Container -->
              <div class="relative bg-gradient-to-tr from-wolf-blue-tech/40 to-wolf-blue-electric/20 rounded-3xl p-6 border border-white/10 shadow-2xl backdrop-blur-sm overflow-hidden aspect-square flex flex-col justify-between">
                <!-- Top code decoration -->
                <div class="flex items-center gap-1.5 border-b border-white/10 pb-3">
                  <span class="h-3.5 w-3.5 rounded-full bg-red-500/80"></span>
                  <span class="h-3.5 w-3.5 rounded-full bg-yellow-500/80"></span>
                  <span class="h-3.5 w-3.5 rounded-full bg-green-500/80"></span>
                  <span class="text-xs text-gray-400 font-mono ml-2">wolf-dev-studio.config</span>
                </div>

                <!-- Center Graphic -->
                <div class="flex-grow flex items-center justify-center py-6">
                  <svg class="h-44 w-44 text-wolf-green" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <!-- Circle layout representing cloud nodes -->
                    <circle cx="50" cy="50" r="30" stroke="currentColor" stroke-width="2" stroke-dasharray="6 4" opacity="0.4"/>
                    <circle cx="50" cy="20" r="8" fill="#006BFF"/>
                    <circle cx="20" cy="65" r="8" fill="#009B58"/>
                    <circle cx="80" cy="65" r="8" fill="#0047C8"/>
                    <!-- Lines connecting them -->
                    <line x1="50" y1="28" x2="28" y2="60" stroke="currentColor" stroke-width="2"/>
                    <line x1="50" y1="28" x2="72" y2="60" stroke="currentColor" stroke-width="2"/>
                    <line x1="28" y1="65" x2="72" y2="65" stroke="currentColor" stroke-width="2"/>
                    <circle cx="50" cy="50" r="14" fill="#101D42" stroke="currentColor" stroke-width="2"/>
                    <!-- Inner logo icon -->
                    <path d="M47 45L53 50L47 55" stroke="#009B58" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </div>

                <!-- Footer details of mockup -->
                <div class="text-center font-mono text-[10px] text-gray-400">
                  <span class="text-wolf-green-light">SUCCESS</span>: Build complete in 0.4s
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class HeroComponent {
  private readonly contentService = inject(ContentService);
  readonly config = this.contentService.config;
}
