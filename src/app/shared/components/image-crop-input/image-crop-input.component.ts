import { Component, ElementRef, Input, ViewChild, forwardRef } from '@angular/core';
import { ControlValueAccessor, FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-image-crop-input',
  standalone: true,
  imports: [FormsModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ImageCropInputComponent),
      multi: true
    }
  ],
  template: `
    <div class="space-y-2">
      <label class="text-xs font-bold text-gray-600 block">{{ label }} @if (required) { <span>*</span> }</label>

      <div class="flex gap-2">
        <input
          type="text"
          [value]="value"
          (input)="onUrlInput($event)"
          [disabled]="disabled"
          [placeholder]="placeholder"
          class="flex-1 min-w-0 px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric bg-white" />

        <label class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-wolf-navy hover:bg-wolf-blue-tech cursor-pointer transition-colors">
          <i class="pi pi-upload"></i>
          Seleccionar
          <input #fileInput type="file" accept="image/*" class="hidden" (change)="onFileSelected($event)" [disabled]="disabled" />
        </label>
      </div>

      @if (value) {
        <div class="relative h-28 rounded-2xl overflow-hidden border border-gray-200 bg-gray-100">
          <img [src]="value" alt="Vista previa" class="w-full h-full object-cover" />
        </div>
      }

      @if (cropSource) {
        <div class="fixed inset-0 z-[80] bg-wolf-navy/70 backdrop-blur-sm grid place-items-center p-4">
          <div class="w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden">
            <div class="flex items-center justify-between p-5 border-b border-gray-100">
              <div>
                <h3 class="font-extrabold text-wolf-navy">Recortar imagen</h3>
                <p class="text-xs text-gray-500">Ajusta el encuadre que se utilizará en la tarjeta o banner.</p>
              </div>
              <button type="button" (click)="cancelCrop()" class="h-9 w-9 rounded-full hover:bg-gray-100 text-gray-500 cursor-pointer">
                <i class="pi pi-times"></i>
              </button>
            </div>

            <div class="p-5 space-y-5">
              <div class="mx-auto overflow-hidden rounded-2xl border border-gray-200 bg-gray-950"
                   [style.aspect-ratio]="aspectRatio"
                   style="width:min(100%, 720px)">
                <img
                  [src]="cropSource"
                  alt="Imagen a recortar"
                  class="w-full h-full object-cover select-none"
                  [style.object-position]="cropX + '% ' + cropY + '%'"
                  [style.transform]="'scale(' + zoom + ')'"
                  style="transform-origin:center" />
              </div>

              <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-bold text-gray-600">
                <label>
                  Horizontal
                  <input type="range" min="0" max="100" [(ngModel)]="cropX" class="w-full accent-wolf-green" />
                </label>
                <label>
                  Vertical
                  <input type="range" min="0" max="100" [(ngModel)]="cropY" class="w-full accent-wolf-green" />
                </label>
                <label>
                  Zoom
                  <input type="range" min="1" max="2.5" step="0.05" [(ngModel)]="zoom" class="w-full accent-wolf-green" />
                </label>
              </div>
            </div>

            <div class="flex justify-end gap-3 p-5 border-t border-gray-100">
              <button type="button" (click)="cancelCrop()" class="px-5 py-2.5 rounded-full text-sm font-semibold border border-gray-300 text-gray-700 bg-white hover:bg-gray-50 cursor-pointer">
                Cancelar
              </button>
              <button type="button" (click)="applyCrop()" class="px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-wolf-green hover:bg-wolf-green-light cursor-pointer">
                Usar recorte
              </button>
            </div>
          </div>
        </div>
      }
    </div>
  `
})
export class ImageCropInputComponent implements ControlValueAccessor {
  @Input() label = 'Imagen';
  @Input() placeholder = 'Pega una URL o selecciona una imagen';
  @Input() required = false;
  @Input() aspectRatio = '16 / 9';
  @Input() outputWidth = 1200;

  @ViewChild('fileInput') private readonly fileInput?: ElementRef<HTMLInputElement>;

  value = '';
  disabled = false;
  cropSource = '';
  cropX = 50;
  cropY = 50;
  zoom = 1;

  private imageElement: HTMLImageElement | null = null;
  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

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

  onUrlInput(event: Event): void {
    this.setValue((event.target as HTMLInputElement).value);
  }

  onFileSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const source = String(reader.result);
      const image = new Image();
      image.onload = () => {
        this.imageElement = image;
        this.cropSource = source;
        this.cropX = 50;
        this.cropY = 50;
        this.zoom = 1;
      };
      image.src = source;
    };
    reader.readAsDataURL(file);
  }

  cancelCrop(): void {
    this.cropSource = '';
    this.imageElement = null;
    if (this.fileInput) this.fileInput.nativeElement.value = '';
  }

  applyCrop(): void {
    if (!this.imageElement) return;

    const ratio = this.parseAspectRatio();
    const canvas = document.createElement('canvas');
    canvas.width = this.outputWidth;
    canvas.height = Math.round(this.outputWidth / ratio);

    const context = canvas.getContext('2d');
    if (!context) return;

    const image = this.imageElement;
    const scale = Math.max(canvas.width / image.naturalWidth, canvas.height / image.naturalHeight) * this.zoom;
    const sourceWidth = canvas.width / scale;
    const sourceHeight = canvas.height / scale;
    const centerX = (this.cropX / 100) * image.naturalWidth;
    const centerY = (this.cropY / 100) * image.naturalHeight;
    const sourceX = this.clamp(centerX - sourceWidth / 2, 0, image.naturalWidth - sourceWidth);
    const sourceY = this.clamp(centerY - sourceHeight / 2, 0, image.naturalHeight - sourceHeight);

    context.drawImage(image, sourceX, sourceY, sourceWidth, sourceHeight, 0, 0, canvas.width, canvas.height);
    this.setValue(canvas.toDataURL('image/jpeg', 0.9));
    this.cancelCrop();
  }

  private setValue(value: string): void {
    this.value = value;
    this.onChange(value);
    this.onTouched();
  }

  private parseAspectRatio(): number {
    const [width, height] = this.aspectRatio.split('/').map(part => Number(part.trim()));
    return width > 0 && height > 0 ? width / height : 16 / 9;
  }

  private clamp(value: number, min: number, max: number): number {
    if (max < min) return min;
    return Math.min(Math.max(value, min), max);
  }
}
