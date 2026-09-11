import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { MultiSelectModule } from 'primeng/multiselect';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { ProjectService } from '../../../core/services/project.service';
import { TechnologyService } from '../../../core/services/technology.service';
import { Project } from '../../../core/models/project.model';
import { Technology } from '../../../core/models/technology.model';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';
import { ImageCropInputComponent } from '../../../shared/components/image-crop-input/image-crop-input.component';

@Component({
  selector: 'app-portafolio-crud',
  standalone: true,
  imports: [ReactiveFormsModule, TableModule, MultiSelectModule, ToastModule, ConfirmDialogComponent, ImageCropInputComponent],
  providers: [MessageService],
  template: `
    <div class="space-y-8 text-left font-sans">
      <p-toast></p-toast>

      <!-- Delete confirm dialog -->
      <app-confirm-dialog
        [visible]="confirmDeleteVisible()"
        title="¿Eliminar Proyecto?"
        [message]="'¿Estás seguro de que deseas eliminar permanentemente el proyecto: ' + projectToDelete()?.name + '?'"
        (accept)="onConfirmDelete()"
        (reject)="onCancelDelete()">
      </app-confirm-dialog>

      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 class="text-3xl font-extrabold text-wolf-navy">Gestión de Portafolio</h1>
          <p class="text-sm text-gray-500 font-light mt-1">Administra los casos de éxito y proyectos desarrollados por el estudio.</p>
        </div>
        
        @if (view() === 'list') {
          <button (click)="openCreateForm()" 
                  class="inline-flex items-center gap-2 px-5 py-3.5 rounded-full text-sm font-semibold text-white bg-wolf-green hover:bg-wolf-green-light shadow-md shadow-wolf-green/10 transition-all duration-200 cursor-pointer">
            <i class="pi pi-plus"></i>
            Nuevo Proyecto
          </button>
        }
      </div>

      <!-- VIEW: LIST -->
      @if (view() === 'list') {
        <div class="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
          <p-table [value]="projects()" [rows]="6" [paginator]="true" class="w-full text-sm">
            <ng-template #header>
              <tr class="border-b border-gray-200 bg-gray-50/50 text-gray-400 font-mono text-xs uppercase tracking-wider">
                <th class="p-4 font-semibold">Portada</th>
                <th class="p-4 font-semibold">Nombre</th>
                <th class="p-4 font-semibold">Categoría</th>
                <th class="p-4 font-semibold">Año</th>
                <th class="p-4 font-semibold">Estado</th>
                <th class="p-4 font-semibold text-center">Acciones</th>
              </tr>
            </ng-template>
            <ng-template #body let-proj>
              <tr class="border-b border-gray-100 hover:bg-gray-50/50 transition-colors">
                <td class="p-4">
                  <div class="h-10 w-16 rounded bg-gray-100 border border-gray-200 overflow-hidden">
                    <img [src]="proj.coverImage" [alt]="proj.name" class="w-full h-full object-cover" />
                  </div>
                </td>
                <td class="p-4 font-bold text-wolf-navy">{{ proj.name }}</td>
                <td class="p-4 text-gray-500">{{ proj.category }}</td>
                <td class="p-4 font-mono text-xs">{{ proj.year }}</td>
                <td class="p-4">
                  <button (click)="togglePublish(proj)"
                          [class]="proj.status === 'published' ? 'bg-emerald-50 text-emerald-600 border-emerald-200 hover:bg-emerald-100/50' : 'bg-orange-50 text-orange-600 border-orange-200 hover:bg-orange-100/50'"
                          class="px-2.5 py-0.5 rounded-full font-semibold border text-[10px] cursor-pointer transition-colors">
                    {{ proj.status === 'published' ? 'Publicado' : 'Borrador' }}
                  </button>
                </td>
                <td class="p-4">
                  <div class="flex items-center justify-center gap-2">
                    <button (click)="openEditForm(proj)" class="p-2 text-wolf-blue-electric hover:bg-wolf-blue-electric/10 rounded-lg transition-colors cursor-pointer" title="Editar">
                      <i class="pi pi-pencil text-base"></i>
                    </button>
                    <button (click)="triggerDelete(proj)" class="p-2 text-red-500 hover:bg-red-55 rounded-lg transition-colors cursor-pointer" title="Eliminar">
                      <i class="pi pi-trash text-base"></i>
                    </button>
                  </div>
                </td>
              </tr>
            </ng-template>
            <ng-template #emptymessage>
              <tr>
                <td colspan="6" class="p-10 text-center text-gray-400">
                  No hay proyectos registrados en el portafolio.
                </td>
              </tr>
            </ng-template>
          </p-table>
        </div>
      }

      <!-- VIEW: FORM -->
      @if (view() === 'create' || view() === 'edit') {
        <div class="bg-white rounded-3xl p-6 md:p-8 border border-gray-200 shadow-sm">
          <form [formGroup]="projectForm" (ngSubmit)="onSubmit()" class="space-y-6">
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <!-- General Info -->
              <div class="space-y-4">
                <div class="space-y-1.5">
                  <label for="name" class="text-xs font-bold text-gray-600 block">Nombre del Proyecto *</label>
                  <input id="name" type="text" formControlName="name"
                         class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric" />
                </div>

                <div class="grid grid-cols-2 gap-4">
                  <div class="space-y-1.5">
                    <label for="category" class="text-xs font-bold text-gray-600 block">Categoría *</label>
                    <select id="category" formControlName="category"
                            class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric bg-white">
                      <option value="" disabled>Selecciona...</option>
                      <option value="Gestión Empresarial">Gestión Empresarial</option>
                      <option value="Aplicaciones Móviles">Aplicaciones Móviles</option>
                      <option value="Comercio">Comercio</option>
                      <option value="Servicios">Servicios</option>
                    </select>
                  </div>
                  
                  <div class="space-y-1.5">
                    <label for="year" class="text-xs font-bold text-gray-600 block">Año Desarrollo *</label>
                    <input id="year" type="number" formControlName="year"
                           class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric" />
                  </div>
                </div>

                <div class="space-y-1.5">
                  <label for="description" class="text-xs font-bold text-gray-600 block">Descripción *</label>
                  <textarea id="description" formControlName="description" rows="5"
                            class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric"></textarea>
                </div>
              </div>

              <!-- Media & Specs -->
              <div class="space-y-4">
                <app-image-crop-input label="Imagen Portada" formControlName="coverImage" [required]="true" aspectRatio="16 / 9"></app-image-crop-input>

                <div class="space-y-1.5">
                  <label for="link" class="text-xs font-bold text-gray-600 block">Enlace URL del Proyecto (En vivo)</label>
                  <input id="link" type="text" formControlName="link"
                         class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric" 
                         placeholder="https://example.com" />
                </div>

                <!-- Technologies (PrimeNG MultiSelect) -->
                <div class="space-y-1.5">
                  <label class="text-xs font-bold text-gray-600 block">Tecnologías Utilizadas *</label>
                  <p-multiselect [options]="techOptions()" formControlName="technologies" 
                                 optionLabel="name" placeholder="Selecciona tecnologías..." 
                                 class="w-full text-sm block" styleClass="w-full rounded-xl border border-gray-300 focus-within:border-wolf-blue-electric p-1"></p-multiselect>
                </div>

                <div class="space-y-1.5">
                  <label for="status" class="text-xs font-bold text-gray-600 block">Estado *</label>
                  <select id="status" formControlName="status"
                          class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric bg-white">
                    <option value="draft">Borrador</option>
                    <option value="published">Publicado</option>
                    <option value="inactive">Inactivo</option>
                  </select>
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
                Guardar Proyecto
              </button>
            </div>

          </form>
        </div>
      }
    </div>
  `
})
export class PortafolioCrudComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly projectService = inject(ProjectService);
  private readonly techService = inject(TechnologyService);
  private readonly messageService = inject(MessageService);

  readonly view = signal<'list' | 'create' | 'edit'>('list');
  readonly projects = computed(() => this.projectService.projects());
  readonly techOptions = computed(() => this.techService.technologies().filter(t => t.status === 'active'));

  // Delete control signals
  readonly confirmDeleteVisible = signal(false);
  readonly projectToDelete = signal<Project | null>(null);

  projectForm!: FormGroup;
  selectedProjectId: number | null = null;

  ngOnInit() {
    this.initForm();
  }

  private initForm() {
    this.projectForm = this.fb.group({
      name: ['', [Validators.required]],
      description: ['', [Validators.required]],
      category: ['', [Validators.required]],
      year: [new Date().getFullYear(), [Validators.required, Validators.min(2000)]],
      coverImage: ['', [Validators.required]],
      link: [''],
      technologies: [[], [Validators.required]],
      status: ['draft', [Validators.required]]
    });
  }

  openCreateForm() {
    this.selectedProjectId = null;
    this.projectForm.reset({
      year: new Date().getFullYear(),
      status: 'draft',
      technologies: [],
      category: ''
    });
    this.view.set('create');
  }

  openEditForm(proj: Project) {
    this.selectedProjectId = proj.id;
    this.projectForm.patchValue({
      name: proj.name,
      description: proj.description,
      category: proj.category,
      year: proj.year,
      coverImage: proj.coverImage,
      link: proj.link || '',
      technologies: proj.technologies,
      status: proj.status
    });
    this.view.set('edit');
  }

  closeForm() {
    this.view.set('list');
  }

  togglePublish(proj: Project) {
    const nextStatus = proj.status === 'published' ? 'draft' : 'published';
    this.projectService.updateProject(proj.id, { status: nextStatus });
    this.messageService.add({
      severity: 'success',
      summary: 'Estado Actualizado',
      detail: `El proyecto "${proj.name}" ahora está en modo: ${nextStatus === 'published' ? 'Publicado' : 'Borrador'}`
    });
  }

  triggerDelete(proj: Project) {
    this.projectToDelete.set(proj);
    this.confirmDeleteVisible.set(true);
  }

  onConfirmDelete() {
    const proj = this.projectToDelete();
    if (proj) {
      const deleted = this.projectService.deleteProject(proj.id);
      if (deleted) {
        this.messageService.add({
          severity: 'success',
          summary: 'Proyecto Eliminado',
          detail: `El proyecto "${proj.name}" se eliminó del portafolio.`
        });
      }
    }
    this.confirmDeleteVisible.set(false);
    this.projectToDelete.set(null);
  }

  onCancelDelete() {
    this.confirmDeleteVisible.set(false);
    this.projectToDelete.set(null);
  }

  onSubmit() {
    if (this.projectForm.invalid) {
      this.messageService.add({ severity: 'warn', summary: 'Campos requeridos', detail: 'Llena todos los campos obligatorios.' });
      return;
    }

    const payload = this.projectForm.value;

    if (this.view() === 'create') {
      this.projectService.createProject(payload);
      this.messageService.add({ severity: 'success', summary: 'Creado', detail: 'Proyecto guardado con éxito.' });
    } else {
      if (this.selectedProjectId !== null) {
        this.projectService.updateProject(this.selectedProjectId, payload);
        this.messageService.add({ severity: 'success', summary: 'Actualizado', detail: 'Proyecto editado con éxito.' });
      }
    }
    this.view.set('list');
  }
}
