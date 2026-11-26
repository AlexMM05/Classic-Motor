import { Component, input, output } from '@angular/core';
import { Vehicle } from '../../models/vehicle.model';

@Component({
  imports: [],
  selector: 'app-vehicle-card',
  styleUrl: './vehicle-card.scss',
  templateUrl: './vehicle-card.html',
})
export class VehicleCard {
  readonly vehicle = input.required<Vehicle>();
  readonly featured = input<boolean>(false);
  readonly showDetailsAction = input<boolean>(true);
  readonly selectVehicle = output<Vehicle>();

  protected onSelect(): void {
    this.selectVehicle.emit(this.vehicle());
  }
}
