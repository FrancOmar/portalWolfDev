import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="bg-wolf-navy text-white sticky top-0 z-50 shadow-md border-b border-white/5 backdrop-blur-md bg-opacity-95">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-20">
          <!-- Logo -->
          <div class="flex-shrink-0 flex items-center">
            <a routerLink="/" class="flex items-center gap-3 group">
              <!-- SVG Wolf Icon (Modern Geometric style) -->
              <svg class="h-10 w-10 text-wolf-green transition-transform duration-300 group-hover:scale-110" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 10L80 35L70 50L85 65L50 90L15 65L30 50L20 35L50 10Z" fill="currentColor" opacity="0.15"/>
                <path d="M50 15L75 37L68 48L80 62L50 83L20 62L32 48L25 37L50 15Z" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/>
                <path d="M50 15V83" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4"/>
                <circle cx="50" cy="40" r="6" fill="#009B58"/>
              </svg>
              <div class="flex flex-col">
                <span class="font-extrabold text-xl tracking-wider text-white group-hover:text-wolf-green transition-colors duration-200">WOLF</span>
                <span class="text-[10px] tracking-[0.25em] text-wolf-green-light font-semibold -mt-1">DEV STUDIO</span>
              </div>
            </a>
          </div>

          <!-- Desktop Menu -->
          <div class="hidden md:flex items-center space-x-1 lg:space-x-4">
            <a routerLink="/" routerLinkActive="text-wolf-green font-semibold bg-white/5" [routerLinkActiveOptions]="{exact: true}" class="px-3 py-2 rounded-md text-sm font-medium hover:text-wolf-green hover:bg-white/5 transition-all duration-200">Inicio</a>
            <a routerLink="/sistemas" routerLinkActive="text-wolf-green font-semibold bg-white/5" class="px-3 py-2 rounded-md text-sm font-medium hover:text-wolf-green hover:bg-white/5 transition-all duration-200">Sistemas</a>
            <a routerLink="/servicios" routerLinkActive="text-wolf-green font-semibold bg-white/5" class="px-3 py-2 rounded-md text-sm font-medium hover:text-wolf-green hover:bg-white/5 transition-all duration-200">Servicios</a>
            <a routerLink="/portafolio" routerLinkActive="text-wolf-green font-semibold bg-white/5" class="px-3 py-2 rounded-md text-sm font-medium hover:text-wolf-green hover:bg-white/5 transition-all duration-200">Portafolio</a>
            <a routerLink="/nosotros" routerLinkActive="text-wolf-green font-semibold bg-white/5" class="px-3 py-2 rounded-md text-sm font-medium hover:text-wolf-green hover:bg-white/5 transition-all duration-200">Nosotros</a>
            <a routerLink="/contacto" routerLinkActive="text-wolf-green font-semibold bg-white/5" class="px-3 py-2 rounded-md text-sm font-medium hover:text-wolf-green hover:bg-white/5 transition-all duration-200">Contacto</a>
          </div>

          <!-- CTA Button -->
          <div class="hidden md:block">
            <a routerLink="/contacto" class="inline-flex items-center px-5 py-2.5 border border-transparent text-sm font-medium rounded-full text-white bg-wolf-green hover:bg-wolf-green-light shadow-md shadow-wolf-green/20 transition-all duration-300 hover:scale-105">
              Solicitar información
            </a>
          </div>

          <!-- Mobile menu button -->
          <div class="flex md:hidden">
            <button (click)="toggleMenu()" type="button" class="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-white/10 focus:outline-none" aria-controls="mobile-menu" aria-expanded="false">
              <span class="sr-only">Abrir menú</span>
              @if (isOpen()) {
                <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
              } @else {
                <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
                </svg>
              }
            </button>
          </div>
        </div>
      </div>

      <!-- Mobile Menu Overlay -->
      @if (isOpen()) {
        <div class="md:hidden bg-wolf-navy/95 border-t border-white/5 absolute w-full left-0 transition-all duration-300 shadow-xl backdrop-blur-md" id="mobile-menu">
          <div class="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            <a routerLink="/" (click)="closeMenu()" routerLinkActive="text-wolf-green font-semibold bg-white/5" [routerLinkActiveOptions]="{exact: true}" class="block px-3 py-3 rounded-md text-base font-medium hover:bg-white/5 hover:text-wolf-green">Inicio</a>
            <a routerLink="/sistemas" (click)="closeMenu()" routerLinkActive="text-wolf-green font-semibold bg-white/5" class="block px-3 py-3 rounded-md text-base font-medium hover:bg-white/5 hover:text-wolf-green">Sistemas</a>
            <a routerLink="/servicios" (click)="closeMenu()" routerLinkActive="text-wolf-green font-semibold bg-white/5" class="block px-3 py-3 rounded-md text-base font-medium hover:bg-white/5 hover:text-wolf-green">Servicios</a>
            <a routerLink="/portafolio" (click)="closeMenu()" routerLinkActive="text-wolf-green font-semibold bg-white/5" class="block px-3 py-3 rounded-md text-base font-medium hover:bg-white/5 hover:text-wolf-green">Portafolio</a>
            <a routerLink="/nosotros" (click)="closeMenu()" routerLinkActive="text-wolf-green font-semibold bg-white/5" class="block px-3 py-3 rounded-md text-base font-medium hover:bg-white/5 hover:text-wolf-green">Nosotros</a>
            <a routerLink="/contacto" (click)="closeMenu()" routerLinkActive="text-wolf-green font-semibold bg-white/5" class="block px-3 py-3 rounded-md text-base font-medium hover:bg-white/5 hover:text-wolf-green">Contacto</a>
            <div class="pt-4 pb-2 border-t border-white/10 px-3">
              <a routerLink="/contacto" (click)="closeMenu()" class="w-full flex items-center justify-center px-4 py-3 border border-transparent rounded-full text-base font-medium text-white bg-wolf-green hover:bg-wolf-green-light shadow-md shadow-wolf-green/20 transition-all duration-200">
                Solicitar información
              </a>
            </div>
          </div>
        </div>
      }
    </nav>
  `
})
export class NavbarComponent {
  readonly isOpen = signal(false);

  toggleMenu() {
    this.isOpen.update(val => !val);
  }

  closeMenu() {
    this.isOpen.set(false);
  }
}
