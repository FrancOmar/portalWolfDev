import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <div class="min-h-screen bg-wolf-navy flex items-center justify-center p-4 relative overflow-hidden font-sans">
      <!-- Background Glowing Orbits -->
      <div class="absolute inset-0 opacity-15" style="background-image: radial-gradient(var(--color-wolf-blue-electric) 1px, transparent 1px); background-size: 24px 24px;"></div>
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-wolf-blue-tech/20 rounded-full blur-3xl"></div>
      <div class="absolute -bottom-20 -left-20 w-72 h-72 bg-wolf-green/10 rounded-full blur-3xl"></div>

      <!-- Login Card -->
      <div class="relative z-10 w-full max-w-md bg-white rounded-3xl p-8 border border-gray-100 shadow-2xl flex flex-col justify-between space-y-6">
        <!-- Logo Header -->
        <div class="text-center space-y-2">
          <div class="flex items-center justify-center gap-3">
            <svg class="h-10 w-10 text-wolf-green" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M50 10L80 35L70 50L85 65L50 90L15 65L30 50L20 35L50 10Z" stroke="currentColor" stroke-width="6" stroke-linejoin="round"/>
              <circle cx="50" cy="40" r="8" fill="#009B58"/>
            </svg>
            <div class="flex flex-col text-left">
              <span class="font-extrabold text-xl tracking-wider text-wolf-navy">WOLF</span>
              <span class="text-[10px] tracking-[0.25em] text-wolf-green font-semibold -mt-1">CMS MANAGER</span>
            </div>
          </div>
          <p class="text-xs text-gray-400 font-light pt-2">Introduce tus credenciales para acceder al panel de control.</p>
        </div>

        <!-- Local Error Notice -->
        @if (errorMessage()) {
          <div class="bg-red-50 border border-red-200 rounded-xl p-3 text-xs text-red-600 font-medium flex gap-2 items-center">
            <i class="pi pi-exclamation-circle text-base"></i>
            <span>{{ errorMessage() }}</span>
          </div>
        }

        <!-- Login Form -->
        <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="space-y-4 text-left">
          <!-- Email -->
          <div class="space-y-1.5">
            <label for="email" class="text-xs font-bold text-gray-600 block">Correo Electrónico</label>
            <div class="relative">
              <input id="email" type="email" formControlName="email" 
                     [class.border-red-500]="isFieldInvalid('email')"
                     class="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric" 
                     placeholder="admin&#64;wolfdev.studio" />
              <i class="pi pi-envelope absolute left-3.5 top-3.5 text-gray-400"></i>
            </div>
            @if (isFieldInvalid('email')) {
              <span class="text-[9px] text-red-500 font-semibold block">Introduce un correo electrónico válido</span>
            }
          </div>

          <!-- Password -->
          <div class="space-y-1.5">
            <label for="password" class="text-xs font-bold text-gray-600 block">Contraseña</label>
            <div class="relative">
              <input id="password" type="password" formControlName="password" 
                     [class.border-red-500]="isFieldInvalid('password')"
                     class="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-wolf-blue-electric" 
                     placeholder="••••••••" />
              <i class="pi pi-lock absolute left-3.5 top-3.5 text-gray-400"></i>
            </div>
            @if (isFieldInvalid('password')) {
              <span class="text-[9px] text-red-500 font-semibold block">La contraseña es obligatoria</span>
            }
          </div>

          <!-- Submit Button -->
          <button type="submit" [disabled]="loading()"
                  class="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-wolf-navy hover:bg-wolf-blue-tech hover:scale-102 transition-all duration-200 cursor-pointer disabled:bg-gray-300 disabled:cursor-not-allowed">
            @if (loading()) {
              <i class="pi pi-spin pi-spinner"></i>
              Autenticando...
            } @else {
              Acceder al panel
            }
          </button>
        </form>

        <!-- Fixed Credentials Info -->
        <div class="pt-4 border-t border-gray-100 text-center space-y-1 text-[10px] text-gray-400 leading-relaxed font-light">
          <div>Credenciales de prueba:</div>
          <div><strong class="font-bold text-gray-500">Usuario:</strong> admin&#64;wolfdev.studio</div>
          <div><strong class="font-bold text-gray-500">Contraseña:</strong> admin123</div>
        </div>
      </div>
    </div>
  `
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly authService = inject(AuthService);

  readonly loading = signal(false);
  readonly errorMessage = signal<string>('');

  readonly loginForm: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]]
  });

  isFieldInvalid(field: string): boolean {
    const control = this.loginForm.get(field);
    return control ? (control.invalid && (control.dirty || control.touched)) : false;
  }

  onSubmit() {
    if (this.loginForm.invalid) {
      Object.keys(this.loginForm.controls).forEach(k => this.loginForm.get(k)?.markAsTouched());
      return;
    }

    this.loading.set(true);
    this.errorMessage.set('');

    setTimeout(() => {
      const { email, password } = this.loginForm.value;
      const success = this.authService.login(email, password);

      if (success) {
        this.router.navigate(['/admin/dashboard']);
      } else {
        this.errorMessage.set('Credenciales incorrectas. Inténtalo de nuevo.');
      }
      this.loading.set(false);
    }, 800);
  }
}
