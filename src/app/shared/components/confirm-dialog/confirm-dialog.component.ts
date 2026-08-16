import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  template: `
    @if (visible()) {
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <!-- Backdrop -->
        <div class="absolute inset-0 bg-wolf-navy/60 backdrop-blur-sm transition-opacity" (click)="onCancel()"></div>
        
        <!-- Dialog box -->
        <div class="relative bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-gray-200 transform transition-all duration-300 scale-100">
          <div class="flex items-start gap-4">
            <!-- Icon -->
            <div class="h-10 w-10 rounded-full bg-red-100 flex-shrink-0 flex items-center justify-center text-red-600">
              <i [class]="icon() + ' text-xl'"></i>
            </div>
            
            <!-- Content -->
            <div class="flex-grow">
              <h3 class="text-lg font-bold text-wolf-navy">{{ title() }}</h3>
              <p class="text-sm text-gray-500 mt-2 leading-relaxed">{{ message() }}</p>
            </div>
          </div>
          
          <!-- Actions -->
          <div class="flex justify-end gap-3 mt-6">
            <button (click)="onCancel()" 
                    class="px-4 py-2 text-sm font-semibold rounded-full border border-gray-355 text-gray-700 bg-white hover:bg-gray-50 transition-colors cursor-pointer">
              {{ rejectLabel() }}
            </button>
            <button (click)="onConfirm()" 
                    class="px-4 py-2 text-sm font-semibold rounded-full text-white bg-red-600 hover:bg-red-500 shadow-md shadow-red-600/15 transition-all duration-200 cursor-pointer">
              {{ acceptLabel() }}
            </button>
          </div>
        </div>
      </div>
    }
  `
})
export class ConfirmDialogComponent {
  readonly visible = input<boolean>(false);
  readonly title = input<string>('¿Confirmar acción?');
  readonly message = input<string>('Esta acción es irreversible y podría afectar datos vinculados.');
  readonly icon = input<string>('pi pi-exclamation-triangle');
  readonly acceptLabel = input<string>('Confirmar');
  readonly rejectLabel = input<string>('Cancelar');
  
  readonly accept = output<void>();
  readonly reject = output<void>();

  onConfirm() {
    this.accept.emit();
  }

  onCancel() {
    this.reject.emit();
  }
}
