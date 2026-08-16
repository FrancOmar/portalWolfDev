import { Component, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

interface SidebarItem {
  label: string;
  link: string;
  icon: string;
}

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="flex h-screen bg-gray-100 overflow-hidden font-sans">
      <!-- Sidebar Desktop -->
      <aside class="hidden lg:flex flex-col w-64 bg-wolf-navy text-white flex-shrink-0 border-r border-white/5">
        <!-- Sidebar Brand -->
        <div class="h-20 flex items-center px-6 gap-3 border-b border-white/5">
          <svg class="h-8 w-8 text-wolf-green" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 10L80 35L70 50L85 65L50 90L15 65L30 50L20 35L50 10Z" stroke="currentColor" stroke-width="6" stroke-linejoin="round"/>
            <circle cx="50" cy="40" r="8" fill="#009B58"/>
          </svg>
          <div class="flex flex-col">
            <span class="font-extrabold text-lg tracking-wider text-white">WOLF</span>
            <span class="text-[9px] tracking-[0.25em] text-wolf-green-light font-semibold -mt-1">CMS PANEL</span>
          </div>
        </div>

        <!-- Sidebar Navigation -->
        <nav class="flex-1 overflow-y-auto px-4 py-6 space-y-1">
          @for (item of menuItems; track item.link) {
            <a [routerLink]="item.link" routerLinkActive="bg-white/10 text-wolf-green font-semibold"
               class="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium hover:bg-white/5 transition-all duration-200">
              <i [class]="item.icon + ' text-lg'"></i>
              <span>{{ item.label }}</span>
            </a>
          }
        </nav>

        <!-- Sidebar User Footer -->
        <div class="p-4 border-t border-white/5 bg-black/10 flex items-center justify-between">
          <div class="flex items-center gap-2.5 overflow-hidden">
            <div class="h-9 w-9 rounded-full bg-wolf-green/20 border border-wolf-green/30 flex items-center justify-center text-wolf-green font-bold">
              A
            </div>
            <div class="flex flex-col min-w-0">
              <span class="text-xs font-bold text-white truncate">{{ auth().currentUser()?.name }}</span>
              <span class="text-[9px] text-gray-400 truncate">{{ auth().currentUser()?.email }}</span>
            </div>
          </div>
          <button (click)="logout()" class="p-2 text-gray-400 hover:text-red-400 hover:bg-white/5 rounded-lg transition-colors cursor-pointer" title="Cerrar sesión">
            <i class="pi pi-sign-out text-lg"></i>
          </button>
        </div>
      </aside>

      <!-- Sidebar Mobile Drawer Overlay -->
      @if (isMobileOpen()) {
        <div class="lg:hidden fixed inset-0 z-40 flex">
          <!-- Backdrop -->
          <div class="fixed inset-0 bg-wolf-navy/60 backdrop-blur-xs transition-opacity" (click)="toggleMobileSidebar()"></div>
          
          <!-- Drawer Content -->
          <aside class="relative flex flex-col w-64 bg-wolf-navy text-white h-full max-w-xs shadow-2xl z-50 border-r border-white/5 animate-slide-in">
            <div class="h-20 flex items-center px-6 gap-3 border-b border-white/5">
              <svg class="h-8 w-8 text-wolf-green" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 10L80 35L70 50L85 65L50 90L15 65L30 50L20 35L50 10Z" stroke="currentColor" stroke-width="6" stroke-linejoin="round"/>
                <circle cx="50" cy="40" r="8" fill="#009B58"/>
              </svg>
              <div class="flex flex-col">
                <span class="font-extrabold text-lg tracking-wider text-white">WOLF</span>
                <span class="text-[9px] tracking-[0.25em] text-wolf-green-light font-semibold -mt-1">CMS PANEL</span>
              </div>
            </div>

            <!-- Mobile Nav -->
            <nav class="flex-1 overflow-y-auto px-4 py-6 space-y-1">
              @for (item of menuItems; track item.link) {
                <a [routerLink]="item.link" (click)="toggleMobileSidebar()" routerLinkActive="bg-white/10 text-wolf-green font-semibold"
                   class="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium hover:bg-white/5 transition-all duration-200">
                  <i [class]="item.icon + ' text-lg'"></i>
                  <span>{{ item.label }}</span>
                </a>
              }
            </nav>

            <!-- Mobile User Footer -->
            <div class="p-4 border-t border-white/5 bg-black/10 flex items-center justify-between">
              <div class="flex items-center gap-2.5 overflow-hidden">
                <div class="h-9 w-9 rounded-full bg-wolf-green/20 border border-wolf-green/30 flex items-center justify-center text-wolf-green font-bold">
                  A
                </div>
                <div class="flex flex-col min-w-0">
                  <span class="text-xs font-bold text-white truncate">{{ auth().currentUser()?.name }}</span>
                  <span class="text-[9px] text-gray-400 truncate">{{ auth().currentUser()?.email }}</span>
                </div>
              </div>
              <button (click)="logout()" class="p-2 text-gray-400 hover:text-red-400 hover:bg-white/5 rounded-lg transition-colors cursor-pointer" title="Cerrar sesión">
                <i class="pi pi-sign-out text-lg"></i>
              </button>
            </div>
          </aside>
        </div>
      }

      <!-- Main Layout Body -->
      <div class="flex-1 flex flex-col overflow-hidden">
        <!-- Topbar -->
        <header class="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-6 z-10 flex-shrink-0">
          <div class="flex items-center gap-4">
            <!-- Mobile Menu Toggle Button -->
            <button (click)="toggleMobileSidebar()" class="lg:hidden p-2 -ml-2 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-100 cursor-pointer">
              <i class="pi pi-bars text-xl"></i>
            </button>
            
            <!-- Context Title -->
            <div class="flex items-center gap-2 text-sm text-gray-400 font-medium">
              <a routerLink="/" class="hover:text-wolf-blue-tech transition-colors flex items-center gap-1">
                <i class="pi pi-home"></i>
                <span>Ver sitio web público</span>
              </a>
            </div>
          </div>

          <!-- User Quick Profile / Actions -->
          <div class="flex items-center gap-4">
            <span class="text-xs font-semibold px-3 py-1 rounded-full bg-wolf-blue-tech/10 text-wolf-blue-tech border border-wolf-blue-tech/10">
              CMS Admin v1.0
            </span>
          </div>
        </header>

        <!-- Main Content Area -->
        <main class="flex-1 overflow-y-auto bg-wolf-bg-light p-6 md:p-8">
          <div class="max-w-7xl mx-auto">
            <router-outlet></router-outlet>
          </div>
        </main>
      </div>
    </div>
  `
})
export class AdminLayoutComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  readonly isMobileOpen = signal(false);

  readonly menuItems: SidebarItem[] = [
    { label: 'Dashboard', link: '/admin/dashboard', icon: 'pi pi-chart-bar' },
    { label: 'Sistemas', link: '/admin/sistemas', icon: 'pi pi-th-large' },
    { label: 'Categorías', link: '/admin/categorias', icon: 'pi pi-tags' },
    { label: 'Servicios', link: '/admin/servicios', icon: 'pi pi-desktop' },
    { label: 'Portafolio', link: '/admin/portafolio', icon: 'pi pi-briefcase' },
    { label: 'Contenido General', link: '/admin/contenido', icon: 'pi pi-file-edit' },
  ];

  auth() {
    return this.authService;
  }

  toggleMobileSidebar() {
    this.isMobileOpen.update(val => !val);
  }

  logout() {
    this.authService.logout();
  }
}
