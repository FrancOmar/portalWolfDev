import { Component, input } from '@angular/core';
import { Service } from '../../../core/models/service.model';

@Component({
  selector: 'app-service-card',
  standalone: true,
  template: `
    <div class="group bg-white rounded-2xl p-6 md:p-8 border border-gray-150 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-start gap-4 hover:-translate-y-1.5 relative overflow-hidden">
      <!-- Top Accent Bar -->
      <div class="absolute top-0 left-0 w-full h-1.5 bg-wolf-blue-tech opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

      <!-- Media / Icon Container -->
      <div class="h-14 w-14 rounded-2xl bg-wolf-blue-electric/10 text-wolf-blue-electric flex items-center justify-center transition-all duration-300 group-hover:bg-wolf-green/10 group-hover:text-wolf-green overflow-hidden">
        @if (service().image) {
          <img [src]="service().image" [alt]="service().name" class="w-full h-full object-cover" />
        } @else {
          <i [class]="service().icon + ' text-2xl'"></i>
        }
      </div>

      <!-- Title & Description -->
      <div class="space-y-2">
        <h3 class="text-xl font-bold text-wolf-navy group-hover:text-wolf-blue-tech transition-colors duration-200">
          {{ service().name }}
        </h3>
        <p class="text-sm text-gray-500 leading-relaxed">
          {{ service().description }}
        </p>
      </div>
    </div>
  `
})
export class ServiceCardComponent {
  readonly service = input.required<Service>();
}
