import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { ServiceService } from '../../../core/services/service.service';
import { Service } from '../../../core/models/service.model';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';
import { ImageCropInputComponent } from '../../../shared/components/image-crop-input/image-crop-input.component';

@Component({
  selector: 'app-servicios-crud',
  standalone: true,
  imports: [ReactiveFormsModule, TableModule, ToastModule, ConfirmDialogComponent, ImageCropInputComponent],
  providers: [MessageService],
  template: `
    <div class="space-y-8 text-left font-sans">
      <p-toast></p-toast>

      <!-- Delete confirm dialog -->
      <app-confirm-dialog
        [visible]="confirmDeleteVisible()"
        title="¿Eliminar Servicio?"
        [message]="'¿Estás seguro de que deseas eliminar permanentemente el servicio: ' + serviceToDelete()?.name + '?'"
        (accept)="onConfirmDelete()"
        (reject)="onCancelDelete()">
      </app-confirm-dialog>

      <!-- Header -->
      <div>
        <h1 class="text-3xl font-extrabold text-wolf-navy">Gestión de Servicios</h1>
        <p class="text-sm text-gray-500 font-light mt-1">Administra la lista de servicios tecnológicos mostrados públicamente en la portada.</p>
      </div>

      <!-- Main Layout: Grid split table vs form -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        <!-- Table Column -->
        <div class="lg:col-span-8 bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden h-fit">
          <p-table [value]="services()" [rows]="6" [paginator]="true" class="w-full text-sm">
            <ng-template #header>
              <tr class="border-b border-gray-200 bg-gray-50/50 text-gray-400 font-mono text-xs uppercase tracking-wider">
                <th class="p-4 font-semibold">Icono</th>
                <th class="p-4 font-semibold">Nombre</th>
                <th class="p-4 font-semibold text-center">Orden</th>
                <th class="p-4 font-semibold">Estado</th>
                <th class="p-4 font-semibold text-center">Acciones</th>
              </tr>
            </ng-template>
            <ng-template #body let-srv>
              <tr class="border-b border-gray-100 hover:bg-gray-50/50 transition-colors">
                <td class="p-4">
                  <div class="h-9 w-9 rounded-xl bg-gray-100 flex items-center justify-center text-wolf-blue-electric overflow-hidden">
                    @if (srv.image) {
                      <img [src]="srv.image" [alt]="srv.name" class="w-full h-full object-cover" />
                    } @else {
                      <i [class]="srv.icon || 'pi pi-desktop'"></i>
                    }
                  </div>
                </td>
                <td class="p-4 font-bold text-wolf-navy">{{ srv.name }}</td>
                <td class="p-4 text-center font-mono text-xs">{{ srv.order }}</td>
                <td class="p-4">
                  <button (click)="toggleStatus(srv)" 
                          [class]="srv.status === 'active' ? 'bg-emerald-50 text-emerald-600 border-emerald-200 hover:bg-emerald-100/50' : 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100/50'"
                          class="px-2.5 py-0.5 rounded-full font-semibold border text-[10px] cursor-pointer transition-colors">
                    {{ srv.status === 'active' ? 'Activo' : 'Inactivo' }}
                  </button>
                </td>
                <td class="p-4">
                  <div class="flex items-center justify-center gap-2">
                    <button (click)="selectForEdit(srv)" class="p-2 text-wolf-blue-electric hover:bg-wolf-blue-electric/10 rounded-lg transition-colors cursor-pointer" title="Editar">
                      <i class="pi pi-pencil text-base"></i>
                    </button>
                    <button (click)="triggerDelete(srv)" class="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer" title="Eliminar">
                      <i class="pi pi-trash text-base"></i>
                    </button>
                  </div>
                </td>
              </tr>
            </ng-template>
            <ng-template #emptymessage>
              <tr>
                <td colspan="5" class="p-10 text-center text-gray-400">
                  No hay servicios registrados.
                </td>
              </tr>
            </ng-template>
          </p-table>
        </div>

        <!-- Form Column (Creates or Edits) -->
        <div class="lg:col-span-4 bg-white rounded-3xl p-6 border border-gray-200 shadow-sm space-y-6 h-fit">
          <div class="space-y-1">
            <h3 class="font-bold text-wolf-navy text-lg">
              {{ isEditing() ? 'Editar Servicio' : 'Nuevo Servicio' }}
            </h3>
            <p class="text-xs text-gray-400 font-light">Completa los detalles para configurar el servicio.</p>
          </div>

          <form [formGroup]="serviceForm" (ngSubmit)="onSubmit()" class="space-y-4">
            <div class="space-y-1.5">
              <label for="name" class="text-xs font-bold text-gray-600 block">Nombre *</label>
              <input id="name" type="text" formControlName="name"
                     class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric" />
            </div>

            <div class="space-y-1.5">
              <label for="icon" class="text-xs font-bold text-gray-600 block">Icono PrimeIcons</label>
              <input id="icon" type="text" formControlName="icon" placeholder="Ej. pi pi-desktop"
                     class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric" />
            </div>

            <app-image-crop-input label="Imagen del Servicio" formControlName="image" aspectRatio="16 / 10"></app-image-crop-input>

            <div class="space-y-1.5">
              <label for="order" class="text-xs font-bold text-gray-600 block">Orden de Aparición *</label>
              <input id="order" type="number" formControlName="order"
                     class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric" />
            </div>

            <div class="space-y-1.5">
              <label for="description" class="text-xs font-bold text-gray-600 block">Descripción *</label>
              <textarea id="description" formControlName="description" rows="4"
                        class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric"></textarea>
            </div>

            <div class="space-y-1.5">
              <label for="status" class="text-xs font-bold text-gray-600 block">Estado *</label>
              <select id="status" formControlName="status"
                      class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric bg-white">
                <option value="active">Activo</option>
                <option value="inactive">Inactivo</option>
              </select>
            </div>

            <!-- Form Actions -->
            <div class="flex gap-2 pt-2">
              @if (isEditing()) {
                <button type="button" (click)="cancelEdit()"
                        class="flex-1 px-4 py-2.5 rounded-full text-xs font-semibold border border-gray-300 text-gray-700 bg-white hover:bg-gray-50 cursor-pointer">
                  Cancelar
                </button>
              }
              <button type="submit"
                      class="flex-1 px-4 py-2.5 rounded-full text-xs font-semibold text-white bg-wolf-green hover:bg-wolf-green-light shadow-md shadow-wolf-green/10 cursor-pointer">
                {{ isEditing() ? 'Guardar' : 'Agregar' }}
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  `
})
export class ServiciosCrudComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly serviceService = inject(ServiceService);
  private readonly messageService = inject(MessageService);

  readonly services = computed(() =>
    [...this.serviceService.services()].sort((a, b) => a.order - b.order || b.id - a.id)
  );
  readonly isEditing = signal(false);

  // Delete control signals
  readonly confirmDeleteVisible = signal(false);
  readonly serviceToDelete = signal<Service | null>(null);

  serviceForm!: FormGroup;
  selectedServiceId: number | null = null;

  ngOnInit() {
    this.initForm();
  }

  private initForm() {
    this.serviceForm = this.fb.group({
      name: ['', [Validators.required]],
      icon: ['pi pi-desktop', [Validators.required]],
      image: [''],
      order: [1, [Validators.required, Validators.min(1)]],
      description: ['', [Validators.required]],
      status: ['active', [Validators.required]]
    });
  }

  selectForEdit(srv: Service) {
    this.selectedServiceId = srv.id;
    this.isEditing.set(true);
    this.serviceForm.patchValue({
      name: srv.name,
      icon: srv.icon || 'pi pi-desktop',
      image: srv.image || '',
      order: srv.order,
      description: srv.description,
      status: srv.status
    });
  }

  cancelEdit() {
    this.selectedServiceId = null;
    this.isEditing.set(false);
    this.serviceForm.reset({
      icon: 'pi pi-desktop',
      image: '',
      order: 1,
      status: 'active'
    });
  }

  toggleStatus(srv: Service) {
    const nextStatus = srv.status === 'active' ? 'inactive' : 'active';
    this.serviceService.updateService(srv.id, { status: nextStatus });
    this.messageService.add({
      severity: 'success',
      summary: 'Estado Actualizado',
      detail: `El servicio "${srv.name}" ahora está: ${nextStatus === 'active' ? 'Activo' : 'Inactivo'}`
    });
  }

  // Delete flow
  triggerDelete(srv: Service) {
    this.serviceToDelete.set(srv);
    this.confirmDeleteVisible.set(true);
  }

  onConfirmDelete() {
    const srv = this.serviceToDelete();
    if (srv) {
      const deleted = this.serviceService.deleteService(srv.id);
      if (deleted) {
        this.messageService.add({
          severity: 'success',
          summary: 'Servicio Eliminado',
          detail: `El servicio "${srv.name}" se eliminó exitosamente.`
        });
      }
    }
    this.confirmDeleteVisible.set(false);
    this.serviceToDelete.set(null);
  }

  onCancelDelete() {
    this.confirmDeleteVisible.set(false);
    this.serviceToDelete.set(null);
  }

  onSubmit() {
    if (this.serviceForm.invalid) {
      this.messageService.add({ severity: 'warn', summary: 'Campos requeridos', detail: 'Llena todos los campos obligatorios.' });
      return;
    }

    const payload = this.serviceForm.value;

    if (this.isEditing() && this.selectedServiceId !== null) {
      this.serviceService.updateService(this.selectedServiceId, payload);
      this.messageService.add({ severity: 'success', summary: 'Actualizado', detail: 'Servicio actualizado exitosamente.' });
      this.cancelEdit();
    } else {
      this.serviceService.createService(payload);
      this.messageService.add({ severity: 'success', summary: 'Creado', detail: 'Nuevo servicio registrado con éxito.' });
      this.serviceForm.reset({
        icon: 'pi pi-desktop',
        image: '',
        order: 1,
        status: 'active'
      });
    }
  }
}
