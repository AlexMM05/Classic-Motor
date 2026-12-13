import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { VEHICLE_CATEGORIES } from '../../models/vehicle';

interface RegistrationSummary {
  reference: string;
  fullName: string;
  email: string;
  vehicle: string;
  category: string;
}

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-registration',
  templateUrl: './registration.html',
  styleUrl: './registration.scss',
})
export class Registration {
  private readonly fb = inject(FormBuilder);

  readonly categories = VEHICLE_CATEGORIES;
  readonly maxYear = 1985;
  readonly minYear = 1900;

  readonly submitted = signal(false);
  readonly summary = signal<RegistrationSummary | null>(null);

  readonly form = this.fb.nonNullable.group({
    firstName: ['', [Validators.required, Validators.minLength(2)]],
    lastName: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^(\+34\s?)?[6789]\d{8}$/)]],
    brand: ['', Validators.required],
    model: ['', Validators.required],
    year: [
      null as number | null,
      [Validators.required, Validators.min(this.minYear), Validators.max(this.maxYear)]
    ],
    category: ['', Validators.required],
    // matrícula española actual: 4 números y 3 consonantes (sin vocales, Ñ ni Q)
    plate: ['', [Validators.required, Validators.pattern(/^\d{4}[\s-]?[BCDFGHJKLMNPRSTVWXYZ]{3}$/i)]],
    comments: ['', Validators.maxLength(300)],
    acceptRules: [false, Validators.requiredTrue]
  });

  // el error solo sale si el campo se ha tocado o se ha intentado enviar
  hasError(field: string, error: string): boolean {
    const control = this.form.get(field);
    return !!control && control.hasError(error) && (control.touched || this.submitted());
  }

  isInvalid(field: string): boolean {
    const control = this.form.get(field);
    return !!control && control.invalid && (control.touched || this.submitted());
  }

  onSubmit() {
    this.submitted.set(true);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();

    this.summary.set({
      reference: 'CM-2026-' + Math.floor(1000 + Math.random() * 9000),
      fullName: `${value.firstName} ${value.lastName}`,
      email: value.email,
      vehicle: `${value.brand} ${value.model} (${value.year})`,
      category: value.category
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  newRegistration() {
    this.form.reset();
    this.submitted.set(false);
    this.summary.set(null);
  }
}
