import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

/** Valida que "password" y "confirmar" coincidan (validacion a nivel de grupo). */
function passwordsCoinciden(group: AbstractControl): ValidationErrors | null {
  const password = group.get('password')?.value;
  const confirmar = group.get('confirmar')?.value;
  if (!password || !confirmar) return null;
  return password === confirmar ? null : { noCoinciden: true };
}

@Component({
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  selector: 'app-register',
  template: `
    <div class="login-page">
      <form class="login-card" [formGroup]="form" (ngSubmit)="registrar()" novalidate>
        <div class="login-brand">
          <span class="material-symbols-outlined">ac_unit</span>
          <b>ColdTrace</b>
        </div>
        <h2>Crear cuenta</h2>
        <small>La cuenta se crea con rol USER: puede consultar, registrar y editar. Un ADMIN puede eliminarla.</small>

        <label class="login-field">
          Usuario
          <input
            type="text"
            formControlName="username"
            placeholder="Usuario"
            autocomplete="username"
            [class.campo-invalido]="invalido('username')"
          />
          <small class="field-error" *ngIf="invalido('username')">
            <ng-container *ngIf="form.get('username')?.hasError('required')">El usuario es obligatorio.</ng-container>
            <ng-container *ngIf="form.get('username')?.hasError('minlength')">Debe tener al menos 3 caracteres.</ng-container>
            <ng-container *ngIf="form.get('username')?.hasError('maxlength')">Máximo 30 caracteres.</ng-container>
            <ng-container *ngIf="form.get('username')?.hasError('pattern')">Solo letras, números, punto, guion y guion bajo.</ng-container>
          </small>
        </label>

        <label class="login-field">
          Contraseña
          <input
            type="password"
            formControlName="password"
            placeholder="Contraseña"
            autocomplete="new-password"
            [class.campo-invalido]="invalido('password')"
          />
          <small class="field-error" *ngIf="invalido('password')">
            <ng-container *ngIf="form.get('password')?.hasError('required')">La contraseña es obligatoria.</ng-container>
            <ng-container *ngIf="form.get('password')?.hasError('minlength')">Debe tener al menos 6 caracteres.</ng-container>
            <ng-container *ngIf="form.get('password')?.hasError('maxlength')">Máximo 72 caracteres.</ng-container>
          </small>
        </label>

        <label class="login-field">
          Repetir contraseña
          <input
            type="password"
            formControlName="confirmar"
            placeholder="Repetir contraseña"
            autocomplete="new-password"
            [class.campo-invalido]="mostrarErrorConfirmar()"
          />
          <small class="field-error" *ngIf="mostrarErrorConfirmar()">
            <ng-container *ngIf="form.get('confirmar')?.hasError('required')">Debes repetir la contraseña.</ng-container>
            <ng-container *ngIf="form.hasError('noCoinciden')">Las contraseñas no coinciden.</ng-container>
          </small>
        </label>

        <button type="submit" class="login-submit" [disabled]="form.invalid || enviando()">
          {{ enviando() ? 'Creando cuenta...' : 'Registrarme' }}
        </button>

        <p class="login-error" *ngIf="error()">{{ error() }}</p>

        <p class="login-links">
          ¿Ya tienes cuenta?
          <a routerLink="/login">Ingresar</a>
        </p>
      </form>
    </div>
  `,
})
export class RegisterComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);

  enviando = signal(false);
  error = signal('');

  readonly form = this.fb.nonNullable.group(
    {
      username: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(30),
        Validators.pattern(/^[A-Za-z0-9._-]+$/)]],
      password: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(72)]],
      confirmar: ['', [Validators.required]],
    },
    { validators: passwordsCoinciden }
  );

  invalido(campo: 'username' | 'password' | 'confirmar'): boolean {
    const control = this.form.get(campo)!;
    return control.invalid && (control.dirty || control.touched);
  }

  /**
   * El error de coincidencia vive en el grupo, no en el control "confirmar".
   * Por eso se evalúan ambos: el required del control y el validador cruzado.
   */
  mostrarErrorConfirmar(): boolean {
    const confirmar = this.form.get('confirmar')!;
    const tocado = confirmar.dirty || confirmar.touched;
    return tocado && (confirmar.invalid || this.form.hasError('noCoinciden'));
  }

  registrar(): void {
    this.error.set('');
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { username, password } = this.form.getRawValue();
    this.enviando.set(true);

    this.auth.register(username.trim(), password).subscribe({
      next: () => {
        this.enviando.set(false);
        this.router.navigateByUrl(this.auth.rutaInicio);
      },
      error: (err) => {
        this.enviando.set(false);
        this.error.set(
          err?.status === 400
            ? err?.error?.message ?? 'El usuario ya existe o los datos no son válidos.'
            : err?.error?.message ?? 'No se pudo crear la cuenta. Inténtalo de nuevo en unos segundos.'
        );
      },
    });
  }
}
