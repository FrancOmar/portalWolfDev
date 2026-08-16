import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { MultiSelectModule } from 'primeng/multiselect';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { SystemService } from '../../../core/services/system.service';
import { CategoryService } from '../../../core/services/category.service';
import { TechnologyService } from '../../../core/services/technology.service';
import { System } from '../../../core/models/system.model';
import { Feature } from '../../../core/models/feature.model';
import { Technology } from '../../../core/models/technology.model';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-sistemas-crud',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    FormsModule,
    TableModule,
    MultiSelectModule,
    ToastModule,
    ConfirmDialogComponent
  ],
  providers: [MessageService],
  template: `
    <div class="space-y-8 text-left font-sans">
      <p-toast></p-toast>

      <!-- Confirmation dialog -->
      <app-confirm-dialog
        [visible]="confirmDeleteVisible()"
        title="¿Eliminar Solución?"
        [message]="'¿Estás seguro de que deseas eliminar permanentemente el sistema: ' + systemToDelete()?.name + '?'"
        (accept)="onConfirmDelete()"
        (reject)="onCancelDelete()">
      </app-confirm-dialog>

      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 class="text-3xl font-extrabold text-wolf-navy">Gestión de Sistemas</h1>
          <p class="text-sm text-gray-500 font-light mt-1">Crea, edita y publica las soluciones de software del portafolio.</p>
        </div>
        
        @if (view() === 'list') {
          <button (click)="openCreateForm()" 
                  class="inline-flex items-center gap-2 px-5 py-3.5 rounded-full text-sm font-semibold text-white bg-wolf-green hover:bg-wolf-green-light shadow-md shadow-wolf-green/10 transition-all duration-200 cursor-pointer">
            <i class="pi pi-plus"></i>
            Nuevo Sistema
          </button>
        }
      </div>

      <!-- VIEW: LIST -->
      @if (view() === 'list') {
        <div class="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
          <p-table [value]="systems()" [rows]="8" [paginator]="true" 
                   [globalFilterFields]="['name', 'slogan', 'shortDescription']"
                   class="w-full text-sm">
            <ng-template pTemplate="header">
              <tr class="border-b border-gray-200 bg-gray-50/50 text-gray-400 font-mono text-xs uppercase tracking-wider">
                <th class="p-4 font-semibold">Imagen</th>
                <th class="p-4 font-semibold">Nombre</th>
                <th class="p-4 font-semibold">Categoría</th>
                <th class="p-4 font-semibold">Estado</th>
                <th class="p-4 font-semibold text-center">Destacado</th>
                <th class="p-4 font-semibold text-center">Acciones</th>
              </tr>
            </ng-template>
            <ng-template pTemplate="body" let-sys>
              <tr class="border-b border-gray-100 hover:bg-gray-50/50 transition-colors">
                <td class="p-4">
                  <div class="h-12 w-20 rounded-lg overflow-hidden bg-gray-100 border border-gray-200">
                    <img [src]="sys.coverImage" [alt]="sys.name" class="w-full h-full object-cover" />
                  </div>
                </td>
                <td class="p-4 font-bold text-wolf-navy">{{ sys.name }}</td>
                <td class="p-4 text-gray-500">{{ sys.category?.name }}</td>
                <td class="p-4">
                  <button (click)="togglePublish(sys)" 
                          [class]="sys.status === 'published' ? 'bg-emerald-50 text-emerald-600 border-emerald-200 hover:bg-emerald-100/50' : 'bg-orange-50 text-orange-600 border-orange-200 hover:bg-orange-100/50'"
                          class="px-2.5 py-0.5 rounded-full font-semibold border text-[10px] cursor-pointer transition-colors"
                          [title]="sys.status === 'published' ? 'Haga clic para despublicar' : 'Haga clic para publicar'">
                    {{ sys.status === 'published' ? 'Publicado' : 'Borrador' }}
                  </button>
                </td>
                <td class="p-4 text-center">
                  <button (click)="toggleFeatured(sys)" class="text-lg cursor-pointer transition-transform hover:scale-115">
                    <i class="pi" [class.pi-star-fill]="sys.featured" [class.pi-star]="!sys.featured"
                       [class.text-amber-500]="sys.featured" [class.text-gray-300]="!sys.featured"></i>
                  </button>
                </td>
                <td class="p-4">
                  <div class="flex items-center justify-center gap-2">
                    <button (click)="openEditForm(sys)" class="p-2 text-wolf-blue-electric hover:bg-wolf-blue-electric/10 rounded-lg transition-colors cursor-pointer" title="Editar">
                      <i class="pi pi-file-edit text-base"></i>
                    </button>
                    <button (click)="triggerDelete(sys)" class="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer" title="Eliminar">
                      <i class="pi pi-trash text-base"></i>
                    </button>
                  </div>
                </td>
              </tr>
            </ng-template>
          </p-table>
        </div>
      }

      <!-- VIEW: FORM (Create/Edit) -->
      @if (view() === 'create' || view() === 'edit') {
        <div class="bg-white rounded-3xl p-6 md:p-8 border border-gray-200 shadow-sm">
          <form [formGroup]="systemForm" (ngSubmit)="onSubmit()" class="space-y-8">
            
            <!-- Grid sections split -->
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              <!-- Left section: General and Multimedia -->
              <div class="space-y-6">
                <h3 class="font-extrabold text-wolf-navy text-lg border-b border-gray-100 pb-2 flex items-center gap-2">
                  <i class="pi pi-info-circle text-wolf-blue-electric"></i> Informacion General
                </h3>
                
                <!-- Name & Slug -->
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div class="space-y-1.5">
                    <label for="name" class="text-xs font-bold text-gray-600 block">Nombre del Sistema *</label>
                    <input id="name" type="text" formControlName="name" (input)="onNameChange()"
                           class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric" />
                  </div>
                  <div class="space-y-1.5">
                    <label for="slug" class="text-xs font-bold text-gray-600 block">Slug (URL Amigable) *</label>
                    <input id="slug" type="text" formControlName="slug"
                           class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric bg-gray-50" />
                  </div>
                </div>

                <!-- Slogan & Category -->
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div class="space-y-1.5">
                    <label for="slogan" class="text-xs font-bold text-gray-600 block">Slogan Comercial</label>
                    <input id="slogan" type="text" formControlName="slogan"
                           class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric" 
                           placeholder="Ej. Control ágil de existencias" />
                  </div>
                  
                  <div class="space-y-1.5">
                    <label for="categoryId" class="text-xs font-bold text-gray-600 block">Categoría *</label>
                    <select id="categoryId" formControlName="categoryId"
                            class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric bg-white">
                      <option value="" disabled>Selecciona una categoría...</option>
                      @for (cat of categories(); track cat.id) {
                        <option [value]="cat.id">{{ cat.name }}</option>
                      }
                    </select>
                  </div>
                </div>

                <!-- Descriptions -->
                <div class="space-y-1.5">
                  <label for="shortDescription" class="text-xs font-bold text-gray-600 block">Descripción Corta * (Para listados)</label>
                  <input id="shortDescription" type="text" formControlName="shortDescription"
                         class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric" />
                </div>

                <div class="space-y-1.5">
                  <label for="description" class="text-xs font-bold text-gray-600 block">Descripción Completa *</label>
                  <textarea id="description" formControlName="description" rows="5"
                            class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric"></textarea>
                </div>

                <!-- Multimedia Section -->
                <h3 class="font-extrabold text-wolf-navy text-lg border-b border-gray-100 pb-2 flex items-center gap-2 pt-4">
                  <i class="pi pi-images text-wolf-blue-tech"></i> Multimedia & Galería
                </h3>

                <div class="space-y-1.5">
                  <label for="coverImage" class="text-xs font-bold text-gray-600 block">URL Imagen Principal (Cover) *</label>
                  <input id="coverImage" type="text" formControlName="coverImage"
                         class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric" />
                </div>

                <div class="space-y-1.5">
                  <label for="bannerImage" class="text-xs font-bold text-gray-600 block">URL Imagen de Banner (Fondo Detalle)</label>
                  <input id="bannerImage" type="text" formControlName="bannerImage"
                         class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric" />
                </div>

                <div class="space-y-1.5">
                  <label for="galleryUrls" class="text-xs font-bold text-gray-600 block">Galería (URLs separadas por comas)</label>
                  <textarea id="galleryUrls" formControlName="galleryUrls" rows="3"
                            class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric"
                            placeholder="Ej. https://url1.com, https://url2.com"></textarea>
                </div>
              </div>

              <!-- Right section: Specs, Features & Commercial -->
              <div class="space-y-6">
                <h3 class="font-extrabold text-wolf-navy text-lg border-b border-gray-100 pb-2 flex items-center gap-2">
                  <i class="pi pi-sliders-h text-wolf-green"></i> Aspectos Técnicos & Funcionales
                </h3>

                <!-- Technologies (PrimeNG MultiSelect) -->
                <div class="space-y-1.5">
                  <label class="text-xs font-bold text-gray-600 block">Tecnologías Utilizadas *</label>
                  <p-multiselect [options]="techOptions()" formControlName="technologies" 
                                 optionLabel="name" placeholder="Selecciona tecnologías..." 
                                 class="w-full text-sm block" styleClass="w-full rounded-xl border border-gray-300 focus-within:border-wolf-blue-electric p-1"></p-multiselect>
                </div>

                <!-- Features list custom manager -->
                <div class="space-y-3.5 bg-gray-50/50 p-5 rounded-2xl border border-gray-100">
                  <span class="text-xs font-bold text-gray-700 block">Gestionar Funcionalidades</span>
                  
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input type="text" [(ngModel)]="newFeatureTitle" [ngModelOptions]="{standalone: true}"
                           placeholder="Título, Ej. Control Caja" 
                           class="px-3 py-2 rounded-lg border border-gray-300 text-xs focus:outline-none bg-white" />
                    <input type="text" [(ngModel)]="newFeatureDesc" [ngModelOptions]="{standalone: true}"
                           placeholder="Descripción corta..." 
                           class="px-3 py-2 rounded-lg border border-gray-300 text-xs focus:outline-none bg-white" />
                  </div>
                  
                  <button type="button" (click)="addFeature()" 
                          class="inline-flex items-center gap-1.5 px-3 py-2 bg-wolf-navy text-white text-xs font-bold rounded-lg hover:bg-wolf-blue-tech transition-colors cursor-pointer">
                    <i class="pi pi-plus"></i> Agregar Funcionalidad
                  </button>

                  <!-- Visual list of current features -->
                  <div class="space-y-2 mt-2">
                    @for (f of currentFeatures(); track $index) {
                      <div class="flex justify-between items-center bg-white p-2.5 rounded-lg border border-gray-200 text-xs">
                        <div class="min-w-0 pr-4">
                          <strong class="font-bold text-wolf-navy block">{{ f.title }}</strong>
                          <span class="text-gray-400 truncate block">{{ f.description }}</span>
                        </div>
                        <button type="button" (click)="removeFeature($index)" class="text-red-500 hover:text-red-700 cursor-pointer">
                          <i class="pi pi-trash"></i>
                        </button>
                      </div>
                    }
                  </div>
                </div>

                <!-- Benefits custom manager -->
                <div class="space-y-3.5 bg-gray-50/50 p-5 rounded-2xl border border-gray-100">
                  <span class="text-xs font-bold text-gray-700 block">Beneficios de la Solución</span>
                  
                  <div class="flex gap-2">
                    <input type="text" [(ngModel)]="newBenefit" [ngModelOptions]="{standalone: true}"
                           placeholder="Ej. Reduce costos operativos en 20%" 
                           class="flex-grow px-3 py-2 rounded-lg border border-gray-300 text-xs focus:outline-none bg-white" />
                    
                    <button type="button" (click)="addBenefit()" 
                            class="inline-flex items-center justify-center h-9 w-9 rounded-lg bg-wolf-navy text-white hover:bg-wolf-blue-tech transition-colors cursor-pointer">
                      <i class="pi pi-plus"></i>
                    </button>
                  </div>

                  <!-- Visual list of benefits -->
                  <div class="flex flex-wrap gap-1.5 mt-2">
                    @for (b of currentBenefits(); track $index) {
                      <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs bg-white border border-gray-200 text-gray-600">
                        {{ b }}
                        <button type="button" (click)="removeBenefit($index)" class="text-red-500 hover:text-red-700 font-bold cursor-pointer">×</button>
                      </span>
                    }
                  </div>
                </div>

                <!-- Commercial settings -->
                <h3 class="font-extrabold text-wolf-navy text-lg border-b border-gray-100 pb-2 flex items-center gap-2 pt-4">
                  <i class="pi pi-shopping-cart text-gray-500"></i> Configuración Comercial & Publicación
                </h3>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div class="space-y-1.5">
                    <label for="demoUrl" class="text-xs font-bold text-gray-600 block">URL de Demostración</label>
                    <input id="demoUrl" type="text" formControlName="demoUrl"
                           class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric" 
                           placeholder="https://demo.example.com" />
                  </div>
                  
                  <div class="space-y-1.5">
                    <label for="status" class="text-xs font-bold text-gray-600 block">Estado de Publicación *</label>
                    <select id="status" formControlName="status"
                            class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric bg-white">
                      <option value="draft">Borrador</option>
                      <option value="published">Publicado</option>
                      <option value="inactive">Inactivo</option>
                    </select>
                  </div>
                </div>

                <!-- Toggle options -->
                <div class="flex items-center gap-6 pt-2 text-sm font-semibold text-gray-600">
                  <label class="flex items-center gap-2.5 cursor-pointer">
                    <input type="checkbox" formControlName="featured" class="h-4.5 w-4.5 rounded-lg border-gray-300 text-wolf-blue-electric focus:ring-0" />
                    <span>Destacar en Portada</span>
                  </label>

                  <label class="flex items-center gap-2.5 cursor-pointer">
                    <input type="checkbox" formControlName="whatsappEnabled" class="h-4.5 w-4.5 rounded-lg border-gray-300 text-wolf-blue-electric focus:ring-0" />
                    <span>Habilitar WhatsApp</span>
                  </label>
                </div>
              </div>
            </div>

            <!-- Form Actions -->
            <div class="flex justify-end gap-3 pt-6 border-t border-gray-100">
              <button type="button" (click)="closeForm()"
                      class="px-6 py-3.5 rounded-full text-sm font-semibold border border-gray-300 text-gray-700 bg-white hover:bg-gray-50 transition-colors cursor-pointer">
                Cancelar
              </button>
              
              <button type="submit" 
                      class="px-6 py-3.5 rounded-full text-sm font-semibold text-white bg-wolf-green hover:bg-wolf-green-light shadow-md shadow-wolf-green/10 transition-all duration-200 cursor-pointer">
                Guardar Cambios
              </button>
            </div>
          </form>
        </div>
      }
    </div>
  `
})
export class SistemasCrudComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly systemService = inject(SystemService);
  private readonly categoryService = inject(CategoryService);
  private readonly techService = inject(TechnologyService);
  private readonly messageService = inject(MessageService);

  // View state signals
  readonly view = signal<'list' | 'create' | 'edit'>('list');
  readonly systems = computed(() => this.systemService.systems());
  readonly categories = computed(() => this.categoryService.categories().filter(c => c.status === 'active'));
  readonly techOptions = computed(() => this.techService.technologies().filter(t => t.status === 'active'));

  // Feature / Benefits local builders state
  readonly currentFeatures = signal<Feature[]>([]);
  readonly currentBenefits = signal<string[]>([]);
  
  newFeatureTitle = '';
  newFeatureDesc = '';
  newBenefit = '';

  // Delete control signals
  readonly confirmDeleteVisible = signal(false);
  readonly systemToDelete = signal<System | null>(null);

  systemForm!: FormGroup;
  selectedSystemId: number | null = null;

  ngOnInit() {
    this.initForm();
  }

  private initForm() {
    this.systemForm = this.fb.group({
      name: ['', [Validators.required]],
      slug: ['', [Validators.required]],
      slogan: [''],
      shortDescription: ['', [Validators.required]],
      description: ['', [Validators.required]],
      categoryId: ['', [Validators.required]],
      coverImage: ['', [Validators.required]],
      bannerImage: [''],
      galleryUrls: [''], // Will split on submit
      technologies: [[], [Validators.required]],
      status: ['draft', [Validators.required]],
      featured: [false],
      whatsappEnabled: [true],
      demoUrl: ['']
    });
  }

  onNameChange() {
    if (this.view() === 'create') {
      const name = this.systemForm.get('name')?.value || '';
      const slug = name.toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-');
      this.systemForm.patchValue({ slug });
    }
  }

  // Swap to create view
  openCreateForm() {
    this.selectedSystemId = null;
    this.currentFeatures.set([]);
    this.currentBenefits.set([]);
    this.systemForm.reset({
      status: 'draft',
      featured: false,
      whatsappEnabled: true,
      technologies: [],
      categoryId: ''
    });
    this.view.set('create');
  }

  // Swap to edit view
  openEditForm(sys: System) {
    this.selectedSystemId = sys.id;
    this.currentFeatures.set([...sys.features]);
    this.currentBenefits.set([...sys.benefits]);
    
    // Format gallery URLs back to text
    const galleryText = sys.gallery ? sys.gallery.join(', ') : '';

    this.systemForm.patchValue({
      name: sys.name,
      slug: sys.slug,
      slogan: sys.slogan || '',
      shortDescription: sys.shortDescription,
      description: sys.description,
      categoryId: sys.categoryId,
      coverImage: sys.coverImage,
      bannerImage: sys.bannerImage || '',
      galleryUrls: galleryText,
      technologies: sys.technologies,
      status: sys.status,
      featured: sys.featured,
      whatsappEnabled: sys.whatsappEnabled,
      demoUrl: sys.demoUrl || ''
    });
    this.view.set('edit');
  }

  closeForm() {
    this.view.set('list');
  }

  // Manage Features local list
  addFeature() {
    if (!this.newFeatureTitle.trim()) {
      this.messageService.add({ severity: 'warn', summary: 'Título requerido', detail: 'Ingresa un título para la funcionalidad.' });
      return;
    }
    const newF: Feature = {
      id: Date.now(),
      title: this.newFeatureTitle.trim(),
      description: this.newFeatureDesc.trim()
    };
    this.currentFeatures.update(feats => [...feats, newF]);
    this.newFeatureTitle = '';
    this.newFeatureDesc = '';
  }

  removeFeature(index: number) {
    this.currentFeatures.update(feats => feats.filter((_, i) => i !== index));
  }

  // Manage Benefits local list
  addBenefit() {
    if (!this.newBenefit.trim()) return;
    this.currentBenefits.update(bens => [...bens, this.newBenefit.trim()]);
    this.newBenefit = '';
  }

  removeBenefit(index: number) {
    this.currentBenefits.update(bens => bens.filter((_, i) => i !== index));
  }

  // Publish / Unpublish Toggle
  togglePublish(sys: System) {
    const newStatus = sys.status === 'published' ? 'draft' : 'published';
    this.systemService.updateSystem(sys.id, { status: newStatus });
    this.messageService.add({
      severity: 'success',
      summary: 'Estado Actualizado',
      detail: `El sistema "${sys.name}" ahora está en modo: ${newStatus === 'published' ? 'Publicado' : 'Borrador'}`
    });
  }

  // Featured Toggle
  toggleFeatured(sys: System) {
    this.systemService.updateSystem(sys.id, { featured: !sys.featured });
    this.messageService.add({
      severity: 'success',
      summary: 'Destacado Toggled',
      detail: `El sistema "${sys.name}" ahora ${!sys.featured ? 'se muestra' : 'no se muestra'} en portada.`
    });
  }

  // Delete flow
  triggerDelete(sys: System) {
    this.systemToDelete.set(sys);
    this.confirmDeleteVisible.set(true);
  }

  onConfirmDelete() {
    const sys = this.systemToDelete();
    if (sys) {
      this.systemService.deleteSystem(sys.id);
      this.messageService.add({
        severity: 'success',
        summary: 'Sistema Eliminado',
        detail: `El sistema "${sys.name}" ha sido eliminado exitosamente.`
      });
    }
    this.confirmDeleteVisible.set(false);
    this.systemToDelete.set(null);
  }

  onCancelDelete() {
    this.confirmDeleteVisible.set(false);
    this.systemToDelete.set(null);
  }

  // Form Submit
  onSubmit() {
    if (this.systemForm.invalid) {
      this.messageService.add({ severity: 'warn', summary: 'Campos incompletos', detail: 'Por favor, llena los campos requeridos.' });
      return;
    }

    const formVal = this.systemForm.value;
    const catId = Number(formVal.categoryId);
    const matchedCategory = this.categories().find(c => c.id === catId);

    // Format gallery URLs back to string array
    const gallery = formVal.galleryUrls
      ? formVal.galleryUrls.split(',').map((u: string) => u.trim()).filter((u: string) => u.length > 0)
      : [];

    const systemPayload: Omit<System, 'id' | 'createdAt'> = {
      name: formVal.name,
      slug: formVal.slug,
      slogan: formVal.slogan,
      shortDescription: formVal.shortDescription,
      description: formVal.description,
      categoryId: catId,
      category: matchedCategory,
      coverImage: formVal.coverImage,
      bannerImage: formVal.bannerImage,
      gallery: gallery,
      technologies: formVal.technologies,
      features: this.currentFeatures(),
      benefits: this.currentBenefits(),
      status: formVal.status,
      featured: formVal.featured,
      demoUrl: formVal.demoUrl,
      whatsappEnabled: formVal.whatsappEnabled
    };

    if (this.view() === 'create') {
      this.systemService.createSystem(systemPayload);
      this.messageService.add({ severity: 'success', summary: 'Creado', detail: 'El sistema ha sido registrado exitosamente.' });
    } else {
      if (this.selectedSystemId !== null) {
        this.systemService.updateSystem(this.selectedSystemId, systemPayload);
        this.messageService.add({ severity: 'success', summary: 'Actualizado', detail: 'El sistema ha sido actualizado de forma exitosa.' });
      }
    }

    this.view.set('list');
  }
}
