import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Button } from '../../shared/components/button/button';
import { VehicleCategory } from '../../shared/models/vehicle.model';

interface RegistrationSummary {
  referenceCode: string;
  nombre: string;
  apellidos: string;
  email: string;
  telefono: string;
  marca: string;
  modelo: string;
  anio: number;
  matricula: string;
  categoria: string;
  potencia?: string;
}

@Component({
  imports: [ReactiveFormsModule, Button],
  selector: 'app-registration',
  styleUrl: './registration.scss',
  templateUrl: './registration.html',
})
export class Registration {
  private readonly fb = inject(FormBuilder);

  protected readonly categories: readonly VehicleCategory[] = [
    'Gran Turismo',
    'Deportivo Clásico',
    'Descapotable Histórico',
    'Roadster Británico',
    'Rally Histórico',
  ];

  protected readonly submittedSummary = signal<RegistrationSummary | null>(null);
  protected readonly attemptedSubmit = signal<boolean>(false);

  protected readonly form = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, Validators.minLength(2)]],
    apellidos: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    telefono: ['', [Validators.required, Validators.pattern(/^[0-9+\s-]{9,15}$/)]],
    marca: ['', [Validators.required, Validators.minLength(2)]],
    modelo: ['', [Validators.required, Validators.minLength(1)]],
    anio: [
      '',
      [
        Validators.required,
        Validators.pattern(/^\d{4}$/),
        Validators.min(1920),
        Validators.max(1985),
      ],
    ],
    matricula: ['', [Validators.required, Validators.pattern(/^[A-Za-z0-9\s-]{4,12}$/)]],
    categoria: ['', [Validators.required]],
    potencia: ['', [Validators.pattern(/^\d{2,4}$/)]],
  });

  protected hasError(controlName: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[controlName];
    return control.invalid && (control.touched || this.attemptedSubmit());
  }

  protected isValid(controlName: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[controlName];
    return control.valid && control.dirty && String(control.value).trim() !== '';
  }

  protected getErrorMessage(controlName: keyof typeof this.form.controls): string {
    const control = this.form.controls[controlName];
    if (!control.errors) {
      return '';
    }

    if (control.errors['required']) {
      return 'Este campo es obligatorio.';
    }
    if (control.errors['email']) {
      return 'Introduzca una dirección de correo electrónico válida.';
    }
    if (control.errors['minlength']) {
      return `Debe contener al menos ${control.errors['minlength'].requiredLength} caracteres.`;
    }
    if (control.errors['min'] || control.errors['max']) {
      return 'El año de fabricación debe estar comprendido entre 1920 y 1985.';
    }
    if (control.errors['pattern']) {
      switch (controlName) {
        case 'telefono':
          return 'Introduzca un teléfono numérico válido (entre 9 y 15 dígitos).';
        case 'anio':
          return 'Introduzca un año numérico de 4 cifras (ej. 1964).';
        case 'matricula':
          return 'Introduzca una matrícula válida (ej. M-4821-B o H-1964-BB).';
        case 'potencia':
          return 'Si indica la potencia, utilice únicamente cifras en CV (ej. 185).';
        default:
          return 'El formato introducido no es válido.';
      }
    }

    return 'Revise el valor introducido.';
  }

  protected onSubmit(): void {
    this.attemptedSubmit.set(true);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const potenciaText = String(raw.potencia ?? '').trim();

    this.submittedSummary.set({
      referenceCode: `CM-2026-${randomCode}`,
      nombre: String(raw.nombre).trim(),
      apellidos: String(raw.apellidos).trim(),
      email: String(raw.email).trim(),
      telefono: String(raw.telefono).trim(),
      marca: String(raw.marca).trim(),
      modelo: String(raw.modelo).trim(),
      anio: Number(raw.anio),
      matricula: String(raw.matricula).trim().toUpperCase(),
      categoria: String(raw.categoria),
      potencia: potenciaText ? `${potenciaText} CV` : undefined,
    });
  }

  protected resetForm(): void {
    this.form.reset();
    this.attemptedSubmit.set(false);
    this.submittedSummary.set(null);
  }
}
