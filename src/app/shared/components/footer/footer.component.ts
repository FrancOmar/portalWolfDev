import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService } from '../../../core/services/content.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="bg-wolf-navy text-white/80 border-t border-white/5 pt-16 pb-8">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <!-- Column 1: Brand & Tagline -->
          <div class="md:col-span-1 space-y-4">
            <a routerLink="/" class="flex items-center gap-3">
              <svg class="h-8 w-8 text-wolf-green" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 10L80 35L70 50L85 65L50 90L15 65L30 50L20 35L50 10Z" stroke="currentColor" stroke-width="6" stroke-linejoin="round"/>
                <circle cx="50" cy="40" r="8" fill="#009B58"/>
              </svg>
              <div class="flex flex-col">
                <span class="font-extrabold text-lg tracking-wider text-white">WOLF</span>
                <span class="text-[9px] tracking-[0.25em] text-wolf-green-light font-semibold -mt-1">DEV STUDIO</span>
              </div>
            </a>
            <p class="text-sm text-gray-400 leading-relaxed">
              {{ config().heroDescription }}
            </p>
            <div class="text-xs text-wolf-green font-semibold tracking-wider uppercase">
              {{ config().slogan }}
            </div>
          </div>

          <!-- Column 2: Quick Links -->
          <div class="space-y-4">
            <h3 class="text-sm font-semibold text-white tracking-wider uppercase">Empresa</h3>
            <ul class="space-y-2.5 text-sm">
              <li><a routerLink="/" class="hover:text-wolf-green transition-colors duration-200">Inicio</a></li>
              <li><a routerLink="/nosotros" class="hover:text-wolf-green transition-colors duration-200">Nosotros</a></li>
              <li><a routerLink="/servicios" class="hover:text-wolf-green transition-colors duration-200">Servicios</a></li>
              <li><a routerLink="/portafolio" class="hover:text-wolf-green transition-colors duration-200">Portafolio</a></li>
              <li><a routerLink="/contacto" class="hover:text-wolf-green transition-colors duration-200">Contacto</a></li>
            </ul>
          </div>

          <!-- Column 3: Solutions -->
          <div class="space-y-4">
            <h3 class="text-sm font-semibold text-white tracking-wider uppercase">Soluciones</h3>
            <ul class="space-y-2.5 text-sm">
              <li><a routerLink="/sistemas" class="hover:text-wolf-green transition-colors duration-200">Catálogo de Sistemas</a></li>
              <li><a routerLink="/sistemas" class="hover:text-wolf-green transition-colors duration-200">Gestión de Inventarios</a></li>
              <li><a routerLink="/sistemas" class="hover:text-wolf-green transition-colors duration-200">Agendamiento de Reservas</a></li>
              <li><a routerLink="/sistemas" class="hover:text-wolf-green transition-colors duration-200">Sistemas POS / Ventas</a></li>
              <li><a routerLink="/sistemas" class="hover:text-wolf-green transition-colors duration-200">Plataformas de Clientes</a></li>
            </ul>
          </div>

          <!-- Column 4: Contact -->
          <div class="space-y-4">
            <h3 class="text-sm font-semibold text-white tracking-wider uppercase">Contacto</h3>
            <ul class="space-y-3 text-sm text-gray-400">
              <li class="flex items-start gap-2.5">
                <i class="pi pi-envelope text-wolf-green mt-1"></i>
                <a href="mailto:{{ config().contactEmail }}" class="hover:text-white transition-colors duration-200">{{ config().contactEmail }}</a>
              </li>
              <li class="flex items-start gap-2.5">
                <i class="pi pi-phone text-wolf-green mt-1"></i>
                <a href="tel:{{ config().contactPhone }}" class="hover:text-white transition-colors duration-200">{{ config().contactPhone }}</a>
              </li>
              @if (config().contactAddress) {
                <li class="flex items-start gap-2.5">
                  <i class="pi pi-map-marker text-wolf-green mt-1"></i>
                  <span>{{ config().contactAddress }}</span>
                </li>
              }
            </ul>

            <!-- Social Networks -->
            <div class="flex space-x-4 pt-2">
              @if (config().facebookUrl) {
                <a [href]="config().facebookUrl" target="_blank" class="h-8 w-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-wolf-green hover:text-white transition-all duration-200" aria-label="Facebook">
                  <i class="pi pi-facebook"></i>
                </a>
              }
              @if (config().instagramUrl) {
                <a [href]="config().instagramUrl" target="_blank" class="h-8 w-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-wolf-green hover:text-white transition-all duration-200" aria-label="Instagram">
                  <i class="pi pi-instagram"></i>
                </a>
              }
              @if (config().linkedinUrl) {
                <a [href]="config().linkedinUrl" target="_blank" class="h-8 w-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-wolf-green hover:text-white transition-all duration-200" aria-label="LinkedIn">
                  <i class="pi pi-linkedin"></i>
                </a>
              }
              @if (config().githubUrl) {
                <a [href]="config().githubUrl" target="_blank" class="h-8 w-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-wolf-green hover:text-white transition-all duration-200" aria-label="GitHub">
                  <i class="pi pi-github"></i>
                </a>
              }
            </div>
          </div>
        </div>

        <!-- Copyright -->
        <div class="border-t border-white/5 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <div>
            &copy; {{ currentYear }} {{ config().companyName }}. Todos los derechos reservados.
          </div>
          <div class="flex gap-4">
            <a routerLink="/" class="hover:text-white transition-colors">Términos de Servicio</a>
            <span class="text-white/10">|</span>
            <a routerLink="/" class="hover:text-white transition-colors">Política de Privacidad</a>
          </div>
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {
  private readonly contentService = inject(ContentService);
  readonly config = this.contentService.config;
  readonly currentYear = new Date().getFullYear();
}
