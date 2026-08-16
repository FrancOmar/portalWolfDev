import { Routes } from '@angular/router';
import { PublicLayoutComponent } from './layouts/public-layout/public-layout.component';
import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  // Public Portal Route Group
  {
    path: '',
    component: PublicLayoutComponent,
    children: [
      {
        path: '',
        loadComponent: () => import('./pages/public/home/home.component').then(c => c.HomeComponent),
        title: 'Wolf Dev Studio - Soluciones Digitales'
      },
      {
        path: 'sistemas',
        loadComponent: () => import('./pages/public/sistemas/sistemas-catalog.component').then(c => c.SistemasCatalogComponent),
        title: 'Sistemas de Software - Wolf Dev Studio'
      },
      {
        path: 'sistemas/:slug',
        loadComponent: () => import('./pages/public/sistemas/sistema-detail.component').then(c => c.SistemaDetailComponent),
        title: 'Detalle de Solución - Wolf Dev Studio'
      },
      {
        path: 'portafolio',
        loadComponent: () => import('./pages/public/portafolio/portafolio.component').then(c => c.PortafolioComponent),
        title: 'Portafolio de Proyectos - Wolf Dev Studio'
      },
      {
        path: 'nosotros',
        loadComponent: () => import('./pages/public/nosotros/nosotros.component').then(c => c.NosotrosComponent),
        title: 'Quiénes Somos - Wolf Dev Studio'
      },
      {
        path: 'contacto',
        loadComponent: () => import('./pages/public/contacto/contacto.component').then(c => c.ContactoComponent),
        title: 'Contacto - Wolf Dev Studio'
      }
    ]
  },
  
  // Admin Login (independent of AdminLayout)
  {
    path: 'admin/login',
    loadComponent: () => import('./pages/admin/login/login.component').then(c => c.LoginComponent),
    title: 'Iniciar Sesión - Wolf CMS'
  },

  // Admin CMS Route Group (Protected)
  {
    path: 'admin',
    component: AdminLayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        loadComponent: () => import('./pages/admin/dashboard/dashboard.component').then(c => c.DashboardComponent),
        title: 'Dashboard - Wolf CMS'
      },
      {
        path: 'sistemas',
        loadComponent: () => import('./pages/admin/sistemas/sistemas-crud.component').then(c => c.SistemasCrudComponent),
        title: 'Gestión de Sistemas - Wolf CMS'
      },
      {
        path: 'categorias',
        loadComponent: () => import('./pages/admin/categorias/categorias-crud.component').then(c => c.CategoriasCrudComponent),
        title: 'Gestión de Categorías - Wolf CMS'
      },
      {
        path: 'servicios',
        loadComponent: () => import('./pages/admin/servicios/servicios-crud.component').then(c => c.ServiciosCrudComponent),
        title: 'Gestión de Servicios - Wolf CMS'
      },
      {
        path: 'portafolio',
        loadComponent: () => import('./pages/admin/portafolio/portafolio-crud.component').then(c => c.PortafolioCrudComponent),
        title: 'Gestión de Portafolio - Wolf CMS'
      },
      {
        path: 'contenido',
        loadComponent: () => import('./pages/admin/contenido/contenido-mgmt.component').then(c => c.ContenidoMgmtComponent),
        title: 'Gestión de Contenido - Wolf CMS'
      }
    ]
  },

  // Catch-all redirect
  {
    path: '**',
    redirectTo: ''
  }
];
