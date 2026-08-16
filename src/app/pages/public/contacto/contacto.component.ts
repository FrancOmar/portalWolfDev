import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { PageHeaderComponent, BreadcrumbItem } from '../../../shared/components/page-header/page-header.component';
import { ContentService } from '../../../core/services/content.service';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [ReactiveFormsModule, ToastModule, PageHeaderComponent],
  providers: [MessageService],
  template: `
    <div class="bg-gray-50 pb-24 font-sans text-left">
      <!-- Toast component for success/error messages -->
      <p-toast></p-toast>

      <!-- Header -->
      <app-page-header 
        title="Contacto" 
        description="Estamos aquí para ayudarte. Completa el formulario de contacto o utiliza cualquiera de nuestros canales directos para solicitar asesoría técnica."
        [breadcrumbs]="breadcrumbs">
      </app-page-header>

      <!-- Contact Main Content -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <!-- Column 1: Direct Contact channels -->
          <div class="lg:col-span-5 space-y-8">
            <div class="space-y-4">
              <h2 class="text-3xl font-extrabold text-wolf-navy">Canales de Atención</h2>
              <p class="text-gray-500 font-light leading-relaxed">
                ¿Prefieres llamarnos directamente o escribirnos por chat? Nuestro equipo está disponible para responder tus dudas comerciales o técnicas.
              </p>
            </div>

            <!-- Channels list -->
            <div class="space-y-6">
              <!-- Channel 1: Email -->
              <div class="bg-white p-6 rounded-2xl border border-gray-150 shadow-xs flex gap-4 items-start">
                <div class="h-10 w-10 rounded-xl bg-wolf-blue-electric/10 text-wolf-blue-electric flex-shrink-0 flex items-center justify-center">
                  <i class="pi pi-envelope text-lg"></i>
                </div>
                <div class="space-y-1">
                  <h4 class="font-bold text-wolf-navy text-sm">Correo Electrónico</h4>
                  <a href="mailto:{{ config().contactEmail }}" class="text-sm text-wolf-blue-tech hover:underline break-all">
                    {{ config().contactEmail }}
                  </a>
                  <p class="text-[10px] text-gray-400">Respuesta en menos de 24 horas hábiles.</p>
                </div>
              </div>

              <!-- Channel 2: WhatsApp -->
              <div class="bg-white p-6 rounded-2xl border border-gray-150 shadow-xs flex gap-4 items-start">
                <div class="h-10 w-10 rounded-xl bg-emerald-100 text-emerald-600 flex-shrink-0 flex items-center justify-center">
                  <i class="pi pi-whatsapp text-lg"></i>
                </div>
                <div class="space-y-1">
                  <h4 class="font-bold text-wolf-navy text-sm">WhatsApp Business</h4>
                  <a [href]="'https://wa.me/' + config().whatsappNumber" target="_blank" class="text-sm text-emerald-600 hover:underline">
                    {{ config().contactPhone }}
                  </a>
                  <p class="text-[10px] text-gray-400">Atención en línea inmediata.</p>
                </div>
              </div>

              <!-- Channel 3: Address -->
              @if (config().contactAddress) {
                <div class="bg-white p-6 rounded-2xl border border-gray-150 shadow-xs flex gap-4 items-start">
                  <div class="h-10 w-10 rounded-xl bg-gray-100 text-gray-500 flex-shrink-0 flex items-center justify-center">
                    <i class="pi pi-map-marker text-lg"></i>
                  </div>
                  <div class="space-y-1">
                    <h4 class="font-bold text-wolf-navy text-sm">Oficina Central</h4>
                    <p class="text-sm text-gray-600">{{ config().contactAddress }}</p>
                    <p class="text-[10px] text-gray-400">Atención con previa cita agendada.</p>
                  </div>
                </div>
              }
            </div>

            <!-- Social Networks card -->
            <div class="bg-white p-6 rounded-2xl border border-gray-150 shadow-xs space-y-4">
              <h4 class="font-bold text-wolf-navy text-sm">Síguenos en Redes</h4>
              <div class="flex gap-3">
                @if (config().facebookUrl) {
                  <a [href]="config().facebookUrl" target="_blank" class="h-9 w-9 rounded-xl bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-wolf-blue-tech hover:text-white transition-all duration-200" aria-label="Facebook">
                    <i class="pi pi-facebook"></i>
                  </a>
                }
                @if (config().instagramUrl) {
                  <a [href]="config().instagramUrl" target="_blank" class="h-9 w-9 rounded-xl bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-pink-555 hover:bg-wolf-blue-electric hover:text-white transition-all duration-200" aria-label="Instagram">
                    <i class="pi pi-instagram"></i>
                  </a>
                }
                @if (config().linkedinUrl) {
                  <a [href]="config().linkedinUrl" target="_blank" class="h-9 w-9 rounded-xl bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-wolf-blue-tech hover:text-white transition-all duration-200" aria-label="LinkedIn">
                    <i class="pi pi-linkedin"></i>
                  </a>
                }
                @if (config().githubUrl) {
                  <a [href]="config().githubUrl" target="_blank" class="h-9 w-9 rounded-xl bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-wolf-navy hover:text-white transition-all duration-200" aria-label="GitHub">
                    <i class="pi pi-github"></i>
                  </a>
                }
              </div>
            </div>
          </div>

          <!-- Column 2: Reactive Form -->
          <div class="lg:col-span-7 bg-white rounded-3xl p-8 border border-gray-150 shadow-sm space-y-6">
            <div class="space-y-2">
              <h2 class="text-2xl font-bold text-wolf-navy">Envíanos un Mensaje</h2>
              <p class="text-sm text-gray-400 font-light">Completa los campos requeridos y nos pondremos en contacto contigo a la brevedad.</p>
            </div>

            <form [formGroup]="contactForm" (ngSubmit)="onSubmit()" class="space-y-5">
              <!-- Name & Company -->
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="space-y-1.5">
                  <label for="name" class="text-xs font-bold text-gray-600 block">Tu Nombre *</label>
                  <input id="name" type="text" formControlName="name" 
                         [class.border-red-500]="isFieldInvalid('name')"
                         class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric" 
                         placeholder="Ej. Juan Pérez" />
                  @if (isFieldInvalid('name')) {
                    <span class="text-[10px] text-red-500 font-semibold block">El nombre es requerido</span>
                  }
                </div>
                
                <div class="space-y-1.5">
                  <label for="company" class="text-xs font-bold text-gray-600 block">Nombre de Empresa</label>
                  <input id="company" type="text" formControlName="company" 
                         class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric" 
                         placeholder="Ej. Mi Negocio SpA" />
                </div>
              </div>

              <!-- Phone & Email -->
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="space-y-1.5">
                  <label for="phone" class="text-xs font-bold text-gray-600 block">Teléfono / WhatsApp</label>
                  <input id="phone" type="text" formControlName="phone" 
                         class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric" 
                         placeholder="Ej. +56912345678" />
                </div>
                
                <div class="space-y-1.5">
                  <label for="email" class="text-xs font-bold text-gray-600 block">Correo Electrónico *</label>
                  <input id="email" type="email" formControlName="email" 
                         [class.border-red-500]="isFieldInvalid('email')"
                         class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric" 
                         placeholder="Ej. juan@empresa.com" />
                  @if (isFieldInvalid('email')) {
                    <span class="text-[10px] text-red-500 font-semibold block">Introduce un correo electrónico válido</span>
                  }
                </div>
              </div>

              <!-- Solution Type drop down -->
              <div class="space-y-1.5">
                <label for="solutionType" class="text-xs font-bold text-gray-600 block">Tipo de Solución *</label>
                <select id="solutionType" formControlName="solutionType" 
                        [class.border-red-500]="isFieldInvalid('solutionType')"
                        class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric bg-white">
                  <option value="" disabled selected>Selecciona una opción...</option>
                  <option value="Desarrollo Web">Desarrollo Web (Sitio, Plataforma corporativa)</option>
                  <option value="Aplicaciones Móviles">Aplicaciones Móviles (iOS / Android)</option>
                  <option value="Sistemas Empresariales">Sistemas Empresariales (Inventarios, Reservas, POS)</option>
                  <option value="Cloud & DevOps">Cloud & DevOps / Infraestructura de Nube</option>
                  <option value="Otro">Otro requerimiento tecnológico</option>
                </select>
                @if (isFieldInvalid('solutionType')) {
                  <span class="text-[10px] text-red-500 font-semibold block">Selecciona un tipo de solución</span>
                }
              </div>

              <!-- Message -->
              <div class="space-y-1.5">
                <label for="message" class="text-xs font-bold text-gray-600 block">Tu Mensaje o Requerimiento *</label>
                <textarea id="message" formControlName="message" rows="5"
                          [class.border-red-500]="isFieldInvalid('message')"
                          class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric" 
                          placeholder="Cuéntanos un poco sobre tu idea, tiempos estimados o funcionalidades clave..."></textarea>
                @if (isFieldInvalid('message')) {
                  <span class="text-[10px] text-red-500 font-semibold block">El mensaje es obligatorio y debe tener al menos 10 caracteres</span>
                }
              </div>

              <!-- Submit button -->
              <div class="pt-2">
                <button type="submit" [disabled]="loading()"
                        class="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-white bg-wolf-green hover:bg-wolf-green-light disabled:bg-gray-300 disabled:cursor-not-allowed shadow-md shadow-wolf-green/10 transition-all duration-200 cursor-pointer">
                  @if (loading()) {
                    <i class="pi pi-spin pi-spinner"></i>
                    Enviando solicitud...
                  } @else {
                    <i class="pi pi-send"></i>
                    Enviar Mensaje
                  }
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ContactoComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly messageService = inject(MessageService);
  private readonly contentService = inject(ContentService);

  readonly config = this.contentService.config;
  readonly loading = signal(false);

  readonly breadcrumbs: BreadcrumbItem[] = [
    { label: 'Contacto' }
  ];

  contactForm!: FormGroup;

  ngOnInit() {
    this.initForm();
    
    // Check for pre-filled query param 'sistema'
    this.route.queryParams.subscribe(params => {
      const systemName = params['sistema'];
      if (systemName) {
        this.contactForm.patchValue({
          solutionType: 'Sistemas Empresariales',
          message: `Hola, me interesa solicitar cotización e información detallada sobre el sistema: "${systemName}".`
        });
      }
    });
  }

  private initForm() {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required]],
      company: [''],
      phone: [''],
      email: ['', [Validators.required, Validators.email]],
      solutionType: ['', [Validators.required]],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  isFieldInvalid(field: string): boolean {
    const control = this.contactForm.get(field);
    return control ? (control.invalid && (control.dirty || control.touched)) : false;
  }

  onSubmit() {
    if (this.contactForm.invalid) {
      // Mark fields as touched to trigger errors
      Object.keys(this.contactForm.controls).forEach(key => {
        this.contactForm.get(key)?.markAsTouched();
      });
      this.messageService.add({
        severity: 'warn',
        summary: 'Formulario incompleto',
        detail: 'Por favor completa todos los campos obligatorios correctamente antes de enviar.'
      });
      return;
    }

    this.loading.set(true);

    // Simulate sending network request (500ms delay)
    setTimeout(() => {
      try {
        const formData = this.contactForm.value;
        this.contentService.addMessage(formData);
        
        this.messageService.add({
          severity: 'success',
          summary: '¡Mensaje Enviado!',
          detail: `Gracias ${formData.name}. Recibimos tu consulta sobre "${formData.solutionType}" y te responderemos pronto.`
        });
        
        this.contactForm.reset({
          name: '',
          company: '',
          phone: '',
          email: '',
          solutionType: '',
          message: ''
        });
        
        this.loading.set(false);
      } catch (e) {
        this.messageService.add({
          severity: 'error',
          summary: 'Error al enviar',
          detail: 'Ocurrió un error inesperado al guardar tu solicitud. Inténtalo de nuevo.'
        });
        this.loading.set(false);
      }
    }, 1200);
  }
}
