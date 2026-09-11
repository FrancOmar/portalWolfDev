import { Component, Input, forwardRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

interface IconOption {
  label: string;
  value: string;
}

@Component({
  selector: 'app-icon-picker',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => IconPickerComponent),
      multi: true
    }
  ],
  template: `
    <div class="space-y-2">
      <label class="text-xs font-bold text-gray-600 block">{{ label }}</label>

      <button
        type="button"
        (click)="toggleOpen()"
        [disabled]="disabled"
        class="w-full px-4 py-2.5 rounded-xl border border-gray-300 bg-white hover:border-wolf-blue-electric text-sm text-left flex items-center justify-between gap-3 transition-colors disabled:opacity-60">
        <span class="flex items-center gap-3 min-w-0">
          <span class="h-9 w-9 rounded-xl bg-wolf-blue-electric/10 text-wolf-blue-electric flex items-center justify-center">
            <i [class]="value || fallbackIcon"></i>
          </span>
          <span class="min-w-0">
            <span class="block font-semibold text-wolf-navy truncate">{{ selectedLabel }}</span>
            <span class="block text-xs text-gray-400">Seleccionar desde el menú</span>
          </span>
        </span>
        <i class="pi" [class.pi-chevron-up]="open" [class.pi-chevron-down]="!open"></i>
      </button>

      @if (open) {
        <div class="rounded-2xl border border-gray-200 bg-white shadow-sm p-3 space-y-3">
          <div class="grid grid-cols-4 sm:grid-cols-5 gap-2 max-h-64 overflow-y-auto pr-1">
            @for (icon of icons; track icon.value) {
              <button
                type="button"
                (click)="selectIcon(icon)"
                [class]="value === icon.value ? 'border-wolf-green bg-wolf-green/10 text-wolf-green' : 'border-gray-200 bg-gray-50 text-gray-500 hover:border-wolf-blue-electric hover:text-wolf-blue-electric'"
                class="h-16 rounded-2xl border flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer">
                <i [class]="icon.value + ' text-xl'"></i>
                <span class="text-[10px] font-semibold leading-tight px-1 text-center">{{ icon.label }}</span>
              </button>
            }
          </div>
        </div>
      }
    </div>
  `
})
export class IconPickerComponent implements ControlValueAccessor {
  @Input() label = 'Icono';
  @Input() fallbackIcon = 'pi pi-folder';

  readonly icons: IconOption[] = [
    { label: 'Web', value: 'pi pi-desktop' },
    { label: 'Movil', value: 'pi pi-mobile' },
    { label: 'Servidor', value: 'pi pi-server' },
    { label: 'Nube', value: 'pi pi-cloud' },
    { label: 'Seguridad', value: 'pi pi-shield' },
    { label: 'Grafico', value: 'pi pi-chart-line' },
    { label: 'Base datos', value: 'pi pi-database' },
    { label: 'Carpeta', value: 'pi pi-folder' },
    { label: 'Caja', value: 'pi pi-box' },
    { label: 'Briefcase', value: 'pi pi-briefcase' },
    { label: 'Codigo', value: 'pi pi-code' },
    { label: 'Cog', value: 'pi pi-cog' },
    { label: 'Monitor', value: 'pi pi-window-maximize' },
    { label: 'Usuarios', value: 'pi pi-users' },
    { label: 'Tienda', value: 'pi pi-shopping-cart' },
    { label: 'Calendario', value: 'pi pi-calendar' },
    { label: 'Email', value: 'pi pi-envelope' },
    { label: 'Telefono', value: 'pi pi-phone' },
    { label: 'Mapa', value: 'pi pi-map-marker' },
    { label: 'Camara', value: 'pi pi-camera' },
    { label: 'Imagen', value: 'pi pi-image' },
    { label: 'Estrella', value: 'pi pi-star' },
    { label: 'Check', value: 'pi pi-check-circle' },
    { label: 'Rayo', value: 'pi pi-bolt' }
  ];

  value = '';
  open = false;
  disabled = false;

  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  get selectedLabel(): string {
    return this.icons.find(icon => icon.value === this.value)?.label ?? 'Elegir icono';
  }

  writeValue(value: string | null): void {
    this.value = value ?? '';
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  toggleOpen(): void {
    if (this.disabled) return;
    this.open = !this.open;
    this.onTouched();
  }

  selectIcon(icon: IconOption): void {
    this.value = icon.value;
    this.onChange(icon.value);
    this.onTouched();
    this.open = false;
  }
}
