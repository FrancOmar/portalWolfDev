import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { ContentService } from '../../../core/services/content.service';
import { ImageCropInputComponent } from '../../../shared/components/image-crop-input/image-crop-input.component';

@Component({
  selector: 'app-contenido-mgmt',
  standalone: true,
  imports: [ReactiveFormsModule, ToastModule, ImageCropInputComponent],
  providers: [MessageService],
  template: `
    <div class="space-y-8 text-left font-sans animate-fade-in">
      <p-toast></p-toast>

      <!-- Header -->
      <div>
        <h1 class="text-3xl font-extrabold text-wolf-navy">Gestión de Contenido General</h1>
        <p class="text-sm text-gray-500 font-light mt-1">Modifica la información de marca, textos corporativos y enlaces de contacto de tu portal web.</p>
      </div>

      <!-- Main Form -->
      <div class="bg-white rounded-3xl p-6 md:p-8 border border-gray-200 shadow-sm">
        <form [formGroup]="contentForm" (ngSubmit)="onSubmit()" class="space-y-8">
          <!-- Section 0: Visual identity -->
          <div class="space-y-4">
            <h3 class="font-extrabold text-wolf-navy text-lg border-b border-gray-100 pb-2 flex items-center gap-2">
              <i class="pi pi-palette text-wolf-green"></i> Identidad Visual
            </h3>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <app-image-crop-input label="Logo de la Página" formControlName="brandLogo" aspectRatio="1 / 1" [outputWidth]="512"></app-image-crop-input>
              <app-image-crop-input label="Icono de la Pestaña / Favicon" formControlName="siteIcon" aspectRatio="1 / 1" [outputWidth]="256"></app-image-crop-input>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div class="space-y-1.5">
                <label for="colorNavy" class="text-xs font-bold text-gray-600 block">Color Principal</label>
                <input id="colorNavy" type="color" formControlName="colorNavy" class="h-11 w-full rounded-xl border border-gray-300 bg-white p-1 cursor-pointer" />
              </div>
              <div class="space-y-1.5">
                <label for="colorBlueTech" class="text-xs font-bold text-gray-600 block">Azul Técnico</label>
                <input id="colorBlueTech" type="color" formControlName="colorBlueTech" class="h-11 w-full rounded-xl border border-gray-300 bg-white p-1 cursor-pointer" />
              </div>
              <div class="space-y-1.5">
                <label for="colorBlueElectric" class="text-xs font-bold text-gray-600 block">Azul Eléctrico</label>
                <input id="colorBlueElectric" type="color" formControlName="colorBlueElectric" class="h-11 w-full rounded-xl border border-gray-300 bg-white p-1 cursor-pointer" />
              </div>
              <div class="space-y-1.5">
                <label for="colorGreen" class="text-xs font-bold text-gray-600 block">Color de Acción</label>
                <input id="colorGreen" type="color" formControlName="colorGreen" class="h-11 w-full rounded-xl border border-gray-300 bg-white p-1 cursor-pointer" />
              </div>
              <div class="space-y-1.5">
                <label for="colorGreenLight" class="text-xs font-bold text-gray-600 block">Acción Clara</label>
                <input id="colorGreenLight" type="color" formControlName="colorGreenLight" class="h-11 w-full rounded-xl border border-gray-300 bg-white p-1 cursor-pointer" />
              </div>
              <div class="space-y-1.5">
                <label for="colorBgLight" class="text-xs font-bold text-gray-600 block">Fondo Claro</label>
                <input id="colorBgLight" type="color" formControlName="colorBgLight" class="h-11 w-full rounded-xl border border-gray-300 bg-white p-1 cursor-pointer" />
              </div>
              <div class="space-y-1.5">
                <label for="colorText" class="text-xs font-bold text-gray-600 block">Texto Principal</label>
                <input id="colorText" type="color" formControlName="colorText" class="h-11 w-full rounded-xl border border-gray-300 bg-white p-1 cursor-pointer" />
              </div>
            </div>
          </div>
          
          <!-- Section 1: Hero Banner Copy -->
          <div class="space-y-4 pt-4 border-t border-gray-100">
            <h3 class="font-extrabold text-wolf-navy text-lg border-b border-gray-100 pb-2 flex items-center gap-2">
              <i class="pi pi-desktop text-wolf-blue-electric"></i> Portada Principal (Hero Banner)
            </h3>
            
            <div class="space-y-1.5">
              <label for="heroTitle" class="text-xs font-bold text-gray-600 block">Título Principal Hero *</label>
              <input id="heroTitle" type="text" formControlName="heroTitle"
                     class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric" />
            </div>

            <div class="space-y-1.5">
              <label for="heroDescription" class="text-xs font-bold text-gray-600 block">Descripción Corta Hero *</label>
              <textarea id="heroDescription" formControlName="heroDescription" rows="3"
                        class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric"></textarea>
            </div>
          </div>

          <!-- Section 2: Us statements -->
          <div class="space-y-4 pt-4 border-t border-gray-100">
            <h3 class="font-extrabold text-wolf-navy text-lg border-b border-gray-100 pb-2 flex items-center gap-2">
              <i class="pi pi-compass text-wolf-green"></i> Textos Institucionales
            </h3>
            
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div class="space-y-1.5">
                <label for="companyName" class="text-xs font-bold text-gray-600 block">Nombre de Empresa *</label>
                <input id="companyName" type="text" formControlName="companyName"
                       class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric" />
              </div>

              <div class="space-y-1.5">
                <label for="slogan" class="text-xs font-bold text-gray-600 block">Lema / Slogan Corporativo *</label>
                <input id="slogan" type="text" formControlName="slogan"
                       class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric" />
              </div>
            </div>

            <div class="space-y-1.5">
              <label for="aboutText" class="text-xs font-bold text-gray-600 block">Acerca de la Empresa *</label>
              <textarea id="aboutText" formControlName="aboutText" rows="4"
                        class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric"></textarea>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="space-y-1.5">
                <label for="missionText" class="text-xs font-bold text-gray-600 block">Misión *</label>
                <textarea id="missionText" formControlName="missionText" rows="4"
                          class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric"></textarea>
              </div>

              <div class="space-y-1.5">
                <label for="visionText" class="text-xs font-bold text-gray-600 block">Visión *</label>
                <textarea id="visionText" formControlName="visionText" rows="4"
                          class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric"></textarea>
              </div>
            </div>
          </div>

          <!-- Section 3: Contact coordinates -->
          <div class="space-y-4 pt-4 border-t border-gray-100">
            <h3 class="font-extrabold text-wolf-navy text-lg border-b border-gray-100 pb-2 flex items-center gap-2">
              <i class="pi pi-phone text-wolf-blue-tech"></i> Datos de Contacto
            </h3>
            
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div class="space-y-1.5">
                <label for="contactEmail" class="text-xs font-bold text-gray-600 block">Correo Electrónico *</label>
                <input id="contactEmail" type="email" formControlName="contactEmail"
                       class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric" />
              </div>

              <div class="space-y-1.5">
                <label for="contactPhone" class="text-xs font-bold text-gray-600 block">Teléfono Visible (Formato Texto) *</label>
                <input id="contactPhone" type="text" formControlName="contactPhone"
                       class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric" />
              </div>

              <div class="space-y-1.5">
                <label for="whatsappNumber" class="text-xs font-bold text-gray-600 block">Número WhatsApp Link (Sólo Números) *</label>
                <input id="whatsappNumber" type="text" formControlName="whatsappNumber" placeholder="Ej. 56912345678"
                       class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric" />
              </div>
            </div>

            <div class="space-y-1.5">
              <label for="contactAddress" class="text-xs font-bold text-gray-600 block">Dirección Física</label>
              <input id="contactAddress" type="text" formControlName="contactAddress"
                     class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric" />
            </div>
          </div>

          <!-- Section 4: Social networks -->
          <div class="space-y-4 pt-4 border-t border-gray-100">
            <h3 class="font-extrabold text-wolf-navy text-lg border-b border-gray-100 pb-2 flex items-center gap-2">
              <i class="pi pi-share-alt text-gray-500"></i> Enlaces de Redes Sociales
            </h3>
            
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div class="space-y-1.5">
                <label for="facebookUrl" class="text-xs font-bold text-gray-600 block">Facebook URL</label>
                <input id="facebookUrl" type="text" formControlName="facebookUrl"
                       class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric" />
              </div>

              <div class="space-y-1.5">
                <label for="instagramUrl" class="text-xs font-bold text-gray-600 block">Instagram URL</label>
                <input id="instagramUrl" type="text" formControlName="instagramUrl"
                       class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric" />
              </div>

              <div class="space-y-1.5">
                <label for="linkedinUrl" class="text-xs font-bold text-gray-600 block">LinkedIn URL</label>
                <input id="linkedinUrl" type="text" formControlName="linkedinUrl"
                       class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric" />
              </div>

              <div class="space-y-1.5">
                <label for="githubUrl" class="text-xs font-bold text-gray-600 block">GitHub URL</label>
                <input id="githubUrl" type="text" formControlName="githubUrl"
                       class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric" />
              </div>
            </div>
          </div>

          <!-- Form Action Button -->
          <div class="pt-6 border-t border-gray-100 flex justify-end">
            <button type="submit" 
                    class="px-8 py-3.5 rounded-full text-sm font-semibold text-white bg-wolf-green hover:bg-wolf-green-light shadow-md shadow-wolf-green/10 hover:scale-103 transition-all duration-200 cursor-pointer">
              <i class="pi pi-save mr-1.5"></i> Guardar Cambios
            </button>
          </div>

        </form>
      </div>

    </div>
  `
})
export class ContenidoMgmtComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly contentService = inject(ContentService);
  private readonly messageService = inject(MessageService);

  contentForm!: FormGroup;

  ngOnInit() {
    this.initForm();
    this.loadValues();
  }

  private initForm() {
    this.contentForm = this.fb.group({
      heroTitle: ['', [Validators.required]],
      heroDescription: ['', [Validators.required]],
      brandLogo: [''],
      siteIcon: [''],
      colorNavy: ['#071B4A'],
      colorBlueTech: ['#0047C8'],
      colorBlueElectric: ['#006BFF'],
      colorGreen: ['#009B58'],
      colorGreenLight: ['#16B76A'],
      colorBgLight: ['#F5F7FB'],
      colorText: ['#101D42'],
      companyName: ['', [Validators.required]],
      slogan: ['', [Validators.required]],
      aboutText: ['', [Validators.required]],
      missionText: ['', [Validators.required]],
      visionText: ['', [Validators.required]],
      contactEmail: ['', [Validators.required, Validators.email]],
      contactPhone: ['', [Validators.required]],
      whatsappNumber: ['', [Validators.required]],
      contactAddress: [''],
      facebookUrl: [''],
      instagramUrl: [''],
      linkedinUrl: [''],
      githubUrl: ['']
    });
  }

  private loadValues() {
    const config = this.contentService.config();
    this.contentForm.patchValue({
      heroTitle: config.heroTitle,
      heroDescription: config.heroDescription,
      brandLogo: config.brandLogo || '',
      siteIcon: config.siteIcon || '',
      colorNavy: config.colorNavy || '#071B4A',
      colorBlueTech: config.colorBlueTech || '#0047C8',
      colorBlueElectric: config.colorBlueElectric || '#006BFF',
      colorGreen: config.colorGreen || '#009B58',
      colorGreenLight: config.colorGreenLight || '#16B76A',
      colorBgLight: config.colorBgLight || '#F5F7FB',
      colorText: config.colorText || '#101D42',
      companyName: config.companyName,
      slogan: config.slogan,
      aboutText: config.aboutText,
      missionText: config.missionText,
      visionText: config.visionText,
      contactEmail: config.contactEmail,
      contactPhone: config.contactPhone,
      whatsappNumber: config.whatsappNumber,
      contactAddress: config.contactAddress || '',
      facebookUrl: config.facebookUrl || '',
      instagramUrl: config.instagramUrl || '',
      linkedinUrl: config.linkedinUrl || '',
      githubUrl: config.githubUrl || ''
    });
  }

  onSubmit() {
    if (this.contentForm.invalid) {
      this.messageService.add({ severity: 'warn', summary: 'Campos incompletos', detail: 'Por favor, rellena los campos requeridos.' });
      return;
    }

    const payload = this.contentForm.value;
    this.contentService.updateConfig(payload);
    this.messageService.add({ severity: 'success', summary: 'Guardado', detail: 'El contenido corporativo se actualizó exitosamente.' });
  }
}
