import { Component, inject, input, computed } from '@angular/core';
import { ContentService } from '../../../core/services/content.service';

@Component({
  selector: 'app-whatsapp-button',
  standalone: true,
  template: `
    @if (floating()) {
      <a [href]="whatsappUrl()" target="_blank" 
         class="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-xl shadow-emerald-500/20 hover:bg-emerald-400 hover:scale-110 transition-all duration-300 group"
         aria-label="Contacto por WhatsApp">
        <i class="pi pi-whatsapp text-3xl animate-bounce"></i>
        <!-- Tooltip -->
        <span class="absolute right-16 scale-0 group-hover:scale-100 transition-all duration-200 bg-wolf-navy text-white text-xs px-3 py-1.5 rounded-lg whitespace-nowrap border border-white/10 shadow-lg">
          ¡Chatea con nosotros!
        </span>
      </a>
    } @else {
      <a [href]="whatsappUrl()" target="_blank" 
         [class]="btnClass()">
        <i class="pi pi-whatsapp text-lg"></i>
        {{ label() }}
      </a>
    }
  `
})
export class WhatsAppButtonComponent {
  private readonly contentService = inject(ContentService);
  
  readonly phone = input<string>('');
  readonly text = input<string>('Hola, me interesa solicitar información sobre sus servicios.');
  readonly floating = input<boolean>(false);
  readonly label = input<string>('Consultar por WhatsApp');
  readonly btnClass = input<string>('inline-flex items-center gap-2 justify-center px-6 py-3 rounded-full text-base font-semibold text-white bg-emerald-600 hover:bg-emerald-500 shadow-md shadow-emerald-600/10 transition-all duration-200 cursor-pointer');

  readonly whatsappUrl = computed(() => {
    const number = this.phone() || this.contentService.config().whatsappNumber;
    const cleanNumber = number.replace(/\D/g, ''); // leave only digits
    const encodedText = encodeURIComponent(this.text());
    return `https://wa.me/${cleanNumber}?text=${encodedText}`;
  });
}
