import { Component, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { ChartModule } from 'primeng/chart';
import { SystemService } from '../../../core/services/system.service';
import { CategoryService } from '../../../core/services/category.service';
import { ServiceService } from '../../../core/services/service.service';
import { ProjectService } from '../../../core/services/project.service';
import { ContentService } from '../../../core/services/content.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, ChartModule, DatePipe],
  template: `
    <div class="space-y-8 text-left font-sans">
      <!-- Title Header -->
      <div>
        <h1 class="text-3xl font-extrabold text-wolf-navy">Dashboard Administrativo</h1>
        <p class="text-sm text-gray-500 font-light mt-1">Resumen general del estado del portal y actividad reciente de clientes.</p>
      </div>

      <!-- Stats Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-5">
        <!-- Stat 1: Systems Published -->
        <div class="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div class="space-y-1">
            <span class="text-xs text-gray-400 font-bold uppercase tracking-wider block">Publicados</span>
            <div class="text-3xl font-extrabold text-wolf-navy">{{ publishedCount() }}</div>
          </div>
          <div class="h-10 w-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
            <i class="pi pi-check-circle text-lg"></i>
          </div>
        </div>

        <!-- Stat 2: System Drafts -->
        <div class="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div class="space-y-1">
            <span class="text-xs text-gray-400 font-bold uppercase tracking-wider block">Borradores</span>
            <div class="text-3xl font-extrabold text-wolf-navy">{{ draftCount() }}</div>
          </div>
          <div class="h-10 w-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
            <i class="pi pi-pencil text-lg"></i>
          </div>
        </div>

        <!-- Stat 3: Projects -->
        <div class="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div class="space-y-1">
            <span class="text-xs text-gray-400 font-bold uppercase tracking-wider block">Proyectos</span>
            <div class="text-3xl font-extrabold text-wolf-navy">{{ projectCount() }}</div>
          </div>
          <div class="h-10 w-10 rounded-xl bg-wolf-blue-electric/10 text-wolf-blue-electric flex items-center justify-center">
            <i class="pi pi-briefcase text-lg"></i>
          </div>
        </div>

        <!-- Stat 4: Services -->
        <div class="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div class="space-y-1">
            <span class="text-xs text-gray-400 font-bold uppercase tracking-wider block">Servicios</span>
            <div class="text-3xl font-extrabold text-wolf-navy">{{ serviceCount() }}</div>
          </div>
          <div class="h-10 w-10 rounded-xl bg-wolf-blue-tech/10 text-wolf-blue-tech flex items-center justify-center">
            <i class="pi pi-desktop text-lg"></i>
          </div>
        </div>

        <!-- Stat 5: Categories -->
        <div class="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div class="space-y-1">
            <span class="text-xs text-gray-400 font-bold uppercase tracking-wider block">Categorías</span>
            <div class="text-3xl font-extrabold text-wolf-navy">{{ categoryCount() }}</div>
          </div>
          <div class="h-10 w-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
            <i class="pi pi-tags text-lg"></i>
          </div>
        </div>

        <!-- Stat 6: Messages -->
        <div class="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div class="space-y-1">
            <span class="text-xs text-gray-400 font-bold uppercase tracking-wider block">Mensajes</span>
            <div class="text-3xl font-extrabold text-wolf-navy">{{ messageCount() }}</div>
          </div>
          <div class="h-10 w-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
            <i class="pi pi-envelope text-lg"></i>
          </div>
        </div>
      </div>

      <!-- Charts & Content split -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Chart Column -->
        <div class="lg:col-span-2 bg-white rounded-3xl p-6 border border-gray-200 shadow-sm space-y-4">
          <div class="flex justify-between items-center border-b border-gray-100 pb-3">
            <h3 class="font-bold text-wolf-navy">Sistemas por Categoría</h3>
            <span class="text-xs text-gray-400 font-light">Distribución de soluciones publicadas</span>
          </div>
          
          <div class="h-80 flex items-center justify-center">
            <p-chart type="bar" [data]="chartData()" [options]="chartOptions" class="w-full h-full"></p-chart>
          </div>
        </div>

        <!-- Quick Summary List: Recen Inquiries -->
        <div class="lg:col-span-1 bg-white rounded-3xl p-6 border border-gray-200 shadow-sm flex flex-col justify-between">
          <div>
            <div class="flex justify-between items-center border-b border-gray-100 pb-3 mb-4">
              <h3 class="font-bold text-wolf-navy">Mensajes Recientes</h3>
              <a routerLink="/contacto" class="text-xs text-wolf-blue-electric hover:underline">Ver todos</a>
            </div>

            @if (recentMessages().length === 0) {
              <div class="text-center py-12 text-xs text-gray-400 font-light">
                No hay consultas recibidas en bandeja de entrada.
              </div>
            } @else {
              <div class="space-y-3.5">
                @for (msg of recentMessages(); track msg.id) {
                  <div class="p-3 bg-gray-50 rounded-xl border border-gray-100 space-y-1.5 hover:border-gray-300 transition-colors">
                    <div class="flex justify-between items-center">
                      <span class="text-xs font-bold text-wolf-navy">{{ msg.name }}</span>
                      @if (!msg.read) {
                        <span class="h-2 w-2 rounded-full bg-wolf-blue-electric animate-pulse" title="Nuevo"></span>
                      }
                    </div>
                    <p class="text-[11px] text-gray-500 line-clamp-2 leading-relaxed">
                      {{ msg.message }}
                    </p>
                    <div class="flex justify-between items-center text-[9px] text-gray-400 font-mono">
                      <span>{{ msg.solutionType }}</span>
                      <span>{{ msg.createdAt | date: 'dd/MM/yyyy' }}</span>
                    </div>
                  </div>
                }
              </div>
            }
          </div>
        </div>
      </div>

      <!-- Newest systems grid list -->
      <div class="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm space-y-4">
        <div class="flex justify-between items-center border-b border-gray-100 pb-3">
          <h3 class="font-bold text-wolf-navy">Últimos Sistemas Registrados</h3>
          <a routerLink="/admin/sistemas" class="text-xs text-wolf-blue-electric hover:underline">Ver gestión de sistemas</a>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs border-collapse">
            <thead>
              <tr class="border-b border-gray-100 text-gray-400 uppercase font-mono tracking-wider">
                <th class="py-3 font-semibold">Nombre</th>
                <th class="py-3 font-semibold">Categoría</th>
                <th class="py-3 font-semibold">Estado</th>
                <th class="py-3 font-semibold">Destacado</th>
                <th class="py-3 font-semibold">Fecha Registro</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-50">
              @for (sys of recentSystems(); track sys.id) {
                <tr class="hover:bg-gray-50 transition-colors">
                  <td class="py-3.5 font-bold text-wolf-navy">{{ sys.name }}</td>
                  <td class="py-3.5 text-gray-500">{{ sys.category?.name || 'Inventario' }}</td>
                  <td class="py-3.5">
                    <span [class]="sys.status === 'published' ? 'bg-emerald-50 text-emerald-600 border-emerald-200' : sys.status === 'draft' ? 'bg-orange-50 text-orange-600 border-orange-200' : 'bg-gray-50 text-gray-500 border-gray-200'"
                          class="px-2.5 py-0.5 rounded-full font-semibold border text-[10px]">
                      {{ sys.status === 'published' ? 'Publicado' : sys.status === 'draft' ? 'Borrador' : 'Inactivo' }}
                    </span>
                  </td>
                  <td class="py-3.5">
                    <span [class]="sys.featured ? 'text-amber-500' : 'text-gray-300'">
                      <i class="pi" [class.pi-star-fill]="sys.featured" [class.pi-star]="!sys.featured"></i>
                    </span>
                  </td>
                  <td class="py-3.5 text-gray-400 font-mono">{{ sys.createdAt | date: 'dd/MM/yyyy' }}</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `
})
export class DashboardComponent {
  private readonly systemService = inject(SystemService);
  private readonly categoryService = inject(CategoryService);
  private readonly serviceService = inject(ServiceService);
  private readonly projectService = inject(ProjectService);
  private readonly contentService = inject(ContentService);

  // Statistics signals
  readonly publishedCount = computed(() => this.systemService.systems().filter(s => s.status === 'published').length);
  readonly draftCount = computed(() => this.systemService.systems().filter(s => s.status === 'draft').length);
  readonly projectCount = computed(() => this.projectService.projects().length);
  readonly serviceCount = computed(() => this.serviceService.services().length);
  readonly categoryCount = computed(() => this.categoryService.categories().length);
  readonly messageCount = computed(() => this.contentService.messages().length);

  // Lists
  readonly recentSystems = computed(() => this.systemService.systems().slice(0, 4));
  readonly recentMessages = computed(() => this.contentService.messages().slice(0, 3));

  // Chart Setup
  readonly chartData = computed(() => {
    const cats = this.categoryService.categories().filter(c => c.status === 'active');
    const labels = cats.map(c => c.name);
    const data = cats.map(c => this.systemService.systems().filter(s => s.categoryId === c.id && s.status === 'published').length);

    return {
      labels: labels,
      datasets: [
        {
          label: 'Sistemas Activos',
          data: data,
          backgroundColor: '#006BFF',
          borderColor: '#0047C8',
          borderWidth: 1,
          borderRadius: 8
        }
      ]
    };
  });

  readonly chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
          color: '#94a3b8'
        },
        grid: {
          color: '#f1f5f9'
        }
      },
      x: {
        ticks: {
          color: '#94a3b8'
        },
        grid: {
          display: false
        }
      }
    }
  };
}
