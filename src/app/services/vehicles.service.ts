import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Vehicle } from '../models/vehicle';

@Injectable({ providedIn: 'root' })
export class VehiclesService {
  private readonly http = inject(HttpClient);

  // los datos están en public/data/vehicles.json
  getVehicles() {
    return this.http.get<Vehicle[]>('/data/vehicles.json');
  }
}
