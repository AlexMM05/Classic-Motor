import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { VehicleCard } from '../../shared/vehicle-card/vehicle-card';
import { VEHICLES } from '../../data/vehicles';

@Component({
  imports: [RouterLink, VehicleCard],
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  vehicles = VEHICLES;

  get featuredVehicles() {
    return this.vehicles.slice(0, 3);
  }
}
