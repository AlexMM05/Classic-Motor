import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { VehicleCard } from '../../shared/vehicle-card/vehicle-card';
import { VehiclesService } from '../../services/vehicles.service';
import { Vehicle } from '../../models/vehicle';

@Component({
  imports: [RouterLink, VehicleCard],
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  private readonly vehiclesService = inject(VehiclesService);

  vehicles = toSignal(this.vehiclesService.getVehicles(), { initialValue: [] as Vehicle[] });

  featuredVehicles = computed(() => this.vehicles().slice(0, 3));
}
