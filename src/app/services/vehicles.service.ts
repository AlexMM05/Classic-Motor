import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { Vehicle } from '../shared/models/vehicle.model';

@Injectable({
  providedIn: 'root',
})
export class VehiclesService {
  private readonly http = inject(HttpClient);
  private readonly dataUrl = '/data/vehicles.json';

  private readonly vehiclesState = signal<Vehicle[]>([]);
  private readonly loadingState = signal<boolean>(false);
  private readonly errorState = signal<string | null>(null);
  private loaded = false;

  readonly vehicles = this.vehiclesState.asReadonly();
  readonly loading = this.loadingState.asReadonly();
  readonly error = this.errorState.asReadonly();

  readonly featuredVehicles = computed(() =>
    this.vehiclesState().filter((vehicle) => vehicle.destacado)
  );

  readonly categories = computed(() =>
    Array.from(new Set(this.vehiclesState().map((vehicle) => vehicle.categoria))).sort()
  );

  readonly decades = computed(() =>
    Array.from(new Set(this.vehiclesState().map((vehicle) => vehicle.decada))).sort()
  );

  readonly manufacturers = computed(() =>
    Array.from(new Set(this.vehiclesState().map((vehicle) => vehicle.fabricante))).sort()
  );

  loadVehicles(): void {
    if (this.loaded || this.loadingState()) {
      return;
    }

    this.loadingState.set(true);
    this.errorState.set(null);

    this.http.get<Vehicle[]>(this.dataUrl).subscribe({
      next: (data) => {
        this.vehiclesState.set(data);
        this.loaded = true;
        this.loadingState.set(false);
      },
      error: () => {
        this.errorState.set('No se pudo cargar el catálogo de vehículos históricos.');
        this.loadingState.set(false);
      },
    });
  }
}
