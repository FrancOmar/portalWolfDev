import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  template: `
    <div class="flex flex-col items-center justify-center text-center p-12 border border-dashed border-gray-300 rounded-2xl bg-white shadow-sm max-w-lg mx-auto my-8">
      <div class="h-16 w-16 rounded-full bg-wolf-bg-light flex items-center justify-center text-wolf-blue-electric mb-4">
        <i [class]="icon() + ' text-3xl'"></i>
      </div>
      <h3 class="text-xl font-bold text-wolf-navy mb-2">{{ title() }}</h3>
      <p class="text-sm text-gray-500 leading-relaxed max-w-sm mb-6">{{ description() }}</p>
      
      @if (actionText()) {
        <button (click)="actionClicked.emit()" 
                class="inline-flex items-center px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-wolf-blue-electric hover:bg-wolf-blue-tech transition-all duration-200 cursor-pointer">
          {{ actionText() }}
        </button>
      }
    </div>
  `
})
export class EmptyStateComponent {
  readonly title = input<string>('No se encontraron registros');
  readonly description = input<string>('No hay datos disponibles en esta sección por el momento o no coinciden con los filtros aplicados.');
  readonly icon = input<string>('pi pi-search-minus');
  readonly actionText = input<string>('');
  
  readonly actionClicked = output<void>();
}
