import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { CategoryService } from '../../../core/services/category.service';
import { Category } from '../../../core/models/category.model';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-categorias-crud',
  standalone: true,
  imports: [ReactiveFormsModule, TableModule, ToastModule, ConfirmDialogComponent],
  providers: [MessageService],
  template: `
    <div class="space-y-8 text-left font-sans">
      <p-toast></p-toast>

      <!-- Delete confirm dialog -->
      <app-confirm-dialog
        [visible]="confirmDeleteVisible()"
        title="¿Eliminar Categoría?"
        [message]="'¿Estás seguro de que deseas eliminar permanentemente la categoría: ' + categoryToDelete()?.name + '?'"
        (accept)="onConfirmDelete()"
        (reject)="onCancelDelete()">
      </app-confirm-dialog>

      <!-- Header -->
      <div>
        <h1 class="text-3xl font-extrabold text-wolf-navy">Gestión de Categorías</h1>
        <p class="text-sm text-gray-500 font-light mt-1">Administra las clasificaciones para organizar sistemas y proyectos.</p>
      </div>

      <!-- Main Layout: Grid split table vs form -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        <!-- Table Column -->
        <div class="lg:col-span-8 bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden h-fit">
          <p-table [value]="categories()" [rows]="6" [paginator]="true" class="w-full text-sm">
            <ng-template #header>
              <tr class="border-b border-gray-200 bg-gray-50/50 text-gray-400 font-mono text-xs uppercase tracking-wider">
                <th class="p-4 font-semibold">Icono</th>
                <th class="p-4 font-semibold">Nombre</th>
                <th class="p-4 font-semibold">Slug</th>
                <th class="p-4 font-semibold">Estado</th>
                <th class="p-4 font-semibold text-center">Acciones</th>
              </tr>
            </ng-template>
            <ng-template #body let-cat>
              <tr class="border-b border-gray-100 hover:bg-gray-50/50 transition-colors">
                <td class="p-4">
                  <div class="h-9 w-9 rounded-xl bg-gray-100 flex items-center justify-center text-wolf-blue-tech">
                    <i [class]="cat.icon || 'pi pi-folder'"></i>
                  </div>
                </td>
                <td class="p-4 font-bold text-wolf-navy">{{ cat.name }}</td>
                <td class="p-4 text-gray-400 font-mono text-xs">{{ cat.slug }}</td>
                <td class="p-4">
                  <button (click)="toggleStatus(cat)" 
                          [class]="cat.status === 'active' ? 'bg-emerald-50 text-emerald-600 border-emerald-200 hover:bg-emerald-100/50' : 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100/50'"
                          class="px-2.5 py-0.5 rounded-full font-semibold border text-[10px] cursor-pointer transition-colors">
                    {{ cat.status === 'active' ? 'Activo' : 'Inactivo' }}
                  </button>
                </td>
                <td class="p-4">
                  <div class="flex items-center justify-center gap-2">
                    <button (click)="selectForEdit(cat)" class="p-2 text-wolf-blue-electric hover:bg-wolf-blue-electric/10 rounded-lg transition-colors cursor-pointer" title="Editar">
                      <i class="pi pi-pencil text-base"></i>
                    </button>
                    <button (click)="triggerDelete(cat)" class="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer" title="Eliminar">
                      <i class="pi pi-trash text-base"></i>
                    </button>
                  </div>
                </td>
              </tr>
            </ng-template>
            <ng-template #emptymessage>
              <tr>
                <td colspan="5" class="p-10 text-center text-gray-400">
                  No hay categorías registradas.
                </td>
              </tr>
            </ng-template>
          </p-table>
        </div>

        <!-- Form Column (Creates or Edits) -->
        <div class="lg:col-span-4 bg-white rounded-3xl p-6 border border-gray-200 shadow-sm space-y-6 h-fit">
          <div class="space-y-1">
            <h3 class="font-bold text-wolf-navy text-lg">
              {{ isEditing() ? 'Editar Categoría' : 'Nueva Categoría' }}
            </h3>
            <p class="text-xs text-gray-400 font-light">Completa los detalles para configurar la categoría.</p>
          </div>

          <form [formGroup]="categoryForm" (ngSubmit)="onSubmit()" class="space-y-4">
            <div class="space-y-1.5">
              <label for="name" class="text-xs font-bold text-gray-600 block">Nombre *</label>
              <input id="name" type="text" formControlName="name" (input)="onNameChange()"
                     class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric" />
            </div>

            <div class="space-y-1.5">
              <label for="slug" class="text-xs font-bold text-gray-600 block">Slug *</label>
              <input id="slug" type="text" formControlName="slug"
                     class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric bg-gray-50" />
            </div>

            <div class="space-y-1.5">
              <label for="icon" class="text-xs font-bold text-gray-600 block">Icono PrimeIcons</label>
              <input id="icon" type="text" formControlName="icon" placeholder="Ej. pi pi-box"
                     class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric" />
            </div>

            <div class="space-y-1.5">
              <label for="description" class="text-xs font-bold text-gray-600 block">Descripción</label>
              <textarea id="description" formControlName="description" rows="3"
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
export class CategoriasCrudComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly categoryService = inject(CategoryService);
  private readonly messageService = inject(MessageService);

  readonly categories = computed(() => this.categoryService.categories());
  readonly isEditing = signal(false);

  // Delete control signals
  readonly confirmDeleteVisible = signal(false);
  readonly categoryToDelete = signal<Category | null>(null);

  categoryForm!: FormGroup;
  selectedCategoryId: number | null = null;

  ngOnInit() {
    this.initForm();
  }

  private initForm() {
    this.categoryForm = this.fb.group({
      name: ['', [Validators.required]],
      slug: ['', [Validators.required]],
      icon: ['pi pi-folder'],
      description: [''],
      status: ['active', [Validators.required]]
    });
  }

  onNameChange() {
    if (!this.isEditing()) {
      const name = this.categoryForm.get('name')?.value || '';
      const slug = name.toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-');
      this.categoryForm.patchValue({ slug });
    }
  }

  selectForEdit(cat: Category) {
    this.selectedCategoryId = cat.id;
    this.isEditing.set(true);
    this.categoryForm.patchValue({
      name: cat.name,
      slug: cat.slug,
      icon: cat.icon || 'pi pi-folder',
      description: cat.description || '',
      status: cat.status
    });
  }

  cancelEdit() {
    this.selectedCategoryId = null;
    this.isEditing.set(false);
    this.categoryForm.reset({
      icon: 'pi pi-folder',
      status: 'active'
    });
  }

  toggleStatus(cat: Category) {
    const nextStatus = cat.status === 'active' ? 'inactive' : 'active';
    this.categoryService.updateCategory(cat.id, { status: nextStatus });
    this.messageService.add({
      severity: 'success',
      summary: 'Estado Actualizado',
      detail: `La categoría "${cat.name}" ahora está: ${nextStatus === 'active' ? 'Activa' : 'Inactiva'}`
    });
  }

  // Delete flow
  triggerDelete(cat: Category) {
    this.categoryToDelete.set(cat);
    this.confirmDeleteVisible.set(true);
  }

  onConfirmDelete() {
    const cat = this.categoryToDelete();
    if (cat) {
      const deleted = this.categoryService.deleteCategory(cat.id);
      if (deleted) {
        this.messageService.add({
          severity: 'success',
          summary: 'Categoría Eliminada',
          detail: `La categoría "${cat.name}" se eliminó exitosamente.`
        });
      }
    }
    this.confirmDeleteVisible.set(false);
    this.categoryToDelete.set(null);
  }

  onCancelDelete() {
    this.confirmDeleteVisible.set(false);
    this.categoryToDelete.set(null);
  }

  onSubmit() {
    if (this.categoryForm.invalid) {
      this.messageService.add({ severity: 'warn', summary: 'Campos requeridos', detail: 'Llena todos los campos obligatorios.' });
      return;
    }

    const payload = this.categoryForm.value;

    if (this.isEditing() && this.selectedCategoryId !== null) {
      this.categoryService.updateCategory(this.selectedCategoryId, payload);
      this.messageService.add({ severity: 'success', summary: 'Actualizada', detail: 'Categoría actualizada exitosamente.' });
      this.cancelEdit();
    } else {
      this.categoryService.createCategory(payload);
      this.messageService.add({ severity: 'success', summary: 'Creada', detail: 'Nueva categoría registrada con éxito.' });
      this.categoryForm.reset({
        icon: 'pi pi-folder',
        status: 'active'
      });
    }
  }
}
