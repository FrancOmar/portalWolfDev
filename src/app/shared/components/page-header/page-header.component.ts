import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface BreadcrumbItem {
  label: string;
  link?: string;
}

@Component({
  selector: 'app-page-header',
  standalone: true,
  imports: [RouterLink],
  template: `
    <header class="relative bg-wolf-navy text-white py-16 overflow-hidden">
      <!-- Background overlays -->
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_120%,rgba(0,107,255,0.15),rgba(255,255,255,0))]"></div>
      <div class="absolute inset-0 opacity-10" style="background-image: radial-gradient(var(--color-wolf-blue-electric) 1px, transparent 1px); background-size: 20px 20px;"></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <!-- Breadcrumbs -->
        @if (breadcrumbs().length > 0) {
          <nav class="flex items-center gap-2 text-xs text-gray-400 mb-4 font-mono">
            <a routerLink="/" class="hover:text-wolf-green transition-colors">Inicio</a>
            @for (item of breadcrumbs(); track $index) {
              <i class="pi pi-angle-right text-[10px]"></i>
              @if (item.link) {
                <a [routerLink]="item.link" class="hover:text-wolf-green transition-colors">{{ item.label }}</a>
              } @else {
                <span class="text-white font-medium">{{ item.label }}</span>
              }
            }
          </nav>
        }

        <!-- Title & description -->
        <h1 class="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-2">
          {{ title() }}
        </h1>
        @if (description()) {
          <p class="text-base text-gray-300 max-w-3xl font-light">
            {{ description() }}
          </p>
        }
      </div>
    </header>
  `
})
export class PageHeaderComponent {
  readonly title = input.required<string>();
  readonly description = input<string>('');
  readonly breadcrumbs = input<BreadcrumbItem[]>([]);
}
