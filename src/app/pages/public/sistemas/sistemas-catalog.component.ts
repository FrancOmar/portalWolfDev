import { Component, inject, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PageHeaderComponent, BreadcrumbItem } from '../../../shared/components/page-header/page-header.component';
import { SystemCardComponent } from '../../../shared/components/system-card/system-card.component';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';
import { SystemService } from '../../../core/services/system.service';
import { CategoryService } from '../../../core/services/category.service';

@Component({
  selector: 'app-sistemas-catalog',
  standalone: true,
  imports: [FormsModule, PageHeaderComponent, SystemCardComponent, EmptyStateComponent],
  template: `
    <div>
      <!-- Header -->
      <app-page-header 
        title="Catálogo de Soluciones de Software" 
        description="Sistemas listos para implementar, desarrollados con tecnología de punta para optimizar la gestión de tu organización."
        [breadcrumbs]="breadcrumbs">
      </app-page-header>

      <!-- Catalog Filters & Grid -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <!-- Filters Sidebar (Desktop) -->
          <div class="lg:col-span-1 space-y-6">
            <!-- Search -->
            <div class="bg-white p-6 rounded-2xl border border-gray-150 shadow-sm space-y-3">
              <label for="search" class="text-sm font-bold text-wolf-navy block">Buscar solución</label>
              <div class="relative">
                <input id="search" type="text" [(ngModel)]="searchTerm" 
                       placeholder="Ej. inventario, pos, barber..." 
                       class="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric" />
                <i class="pi pi-search absolute left-3.5 top-3.5 text-gray-400"></i>
              </div>
            </div>

            <!-- Categories Filter -->
            <div class="bg-white p-6 rounded-2xl border border-gray-150 shadow-sm space-y-3">
              <span class="text-sm font-bold text-wolf-navy block">Categorías</span>
              <div class="flex flex-col gap-1.5">
                <button (click)="selectCategory(null)" 
                        [class]="selectedCategoryId() === null ? 'bg-wolf-blue-tech/10 text-wolf-blue-tech font-semibold' : 'text-gray-600 hover:bg-gray-50'"
                        class="w-full text-left px-4 py-2.5 rounded-xl text-sm transition-all duration-200 cursor-pointer">
                  Todos
                </button>
                @for (cat of categories(); track cat.id) {
                  <button (click)="selectCategory(cat.id)" 
                          [class]="selectedCategoryId() === cat.id ? 'bg-wolf-blue-tech/10 text-wolf-blue-tech font-semibold' : 'text-gray-600 hover:bg-gray-50'"
                          class="w-full text-left px-4 py-2.5 rounded-xl text-sm transition-all duration-200 flex items-center justify-between cursor-pointer">
                    <span class="truncate">{{ cat.name }}</span>
                    <span class="text-[10px] bg-gray-100 text-gray-400 px-2 py-0.5 rounded-md font-mono font-bold">
                      {{ countByCategory(cat.id) }}
                    </span>
                  </button>
                }
              </div>
            </div>

            <!-- Sort order -->
            <div class="bg-white p-6 rounded-2xl border border-gray-150 shadow-sm space-y-3">
              <label for="sort" class="text-sm font-bold text-wolf-navy block">Ordenar por</label>
              <select id="sort" [(ngModel)]="sortBy" 
                      class="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric bg-white">
                <option value="recent">Más recientes</option>
                <option value="name-asc">Nombre (A - Z)</option>
                <option value="name-desc">Nombre (Z - A)</option>
              </select>
            </div>
          </div>

          <!-- Catalog List Grid -->
          <div class="lg:col-span-3">
            <!-- Summary Header -->
            <div class="flex justify-between items-center mb-6 text-sm text-gray-500 font-medium">
              <div>
                Mostrando <span class="text-wolf-navy font-bold">{{ filteredSystems().length }}</span> soluciones
              </div>
              @if (searchTerm() || selectedCategoryId() !== null) {
                <button (click)="clearFilters()" 
                        class="text-wolf-blue-electric hover:text-wolf-blue-tech hover:underline flex items-center gap-1 cursor-pointer">
                  <i class="pi pi-filter-slash"></i> Limpiar filtros
                </button>
              }
            </div>

            <!-- Systems Grid -->
            @if (filteredSystems().length === 0) {
              <app-empty-state 
                title="No se encontraron soluciones" 
                description="Intenta ajustando tus criterios de búsqueda o seleccionando otra categoría."
                (actionClicked)="clearFilters()"
                actionText="Ver todo el catálogo">
              </app-empty-state>
            } @else {
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                @for (sys of filteredSystems(); track sys.id) {
                  <app-system-card [system]="sys"></app-system-card>
                }
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `
})
export class SistemasCatalogComponent {
  private readonly systemService = inject(SystemService);
  private readonly categoryService = inject(CategoryService);

  readonly breadcrumbs: BreadcrumbItem[] = [
    { label: 'Sistemas' }
  ];

  // Filters State Signals
  readonly searchTerm = signal<string>('');
  readonly selectedCategoryId = signal<number | null>(null);
  readonly sortBy = signal<'name-asc' | 'name-desc' | 'recent'>('recent');

  // Categories list
  readonly categories = computed(() => this.categoryService.categories().filter(c => c.status === 'active'));

  // Calculate systems counts per category
  countByCategory(categoryId: number): number {
    return this.systemService.systems().filter(s => s.categoryId === categoryId && s.status === 'published').length;
  }

  // Filtered and Sorted Systems List (Computed)
  readonly filteredSystems = computed(() => {
    let list = this.systemService.systems().filter(s => s.status === 'published');

    // 1. Filter by Category
    const catId = this.selectedCategoryId();
    if (catId !== null) {
      list = list.filter(s => s.categoryId === catId);
    }

    // 2. Filter by Search term
    const search = this.searchTerm().trim().toLowerCase();
    if (search) {
      list = list.filter(s => 
        s.name.toLowerCase().includes(search) || 
        (s.slogan && s.slogan.toLowerCase().includes(search)) || 
        s.shortDescription.toLowerCase().includes(search)
      );
    }

    // 3. Sort List
    const sort = this.sortBy();
    if (sort === 'name-asc') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === 'name-desc') {
      list.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sort === 'recent') {
      list.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    }

    return list;
  });

  selectCategory(categoryId: number | null) {
    this.selectedCategoryId.set(categoryId);
  }

  clearFilters() {
    this.searchTerm.set('');
    this.selectedCategoryId.set(null);
    this.sortBy.set('recent');
  }
}
