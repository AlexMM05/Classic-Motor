import { Component, input } from '@angular/core';

@Component({
  selector: 'app-vehicle-card',
  templateUrl: './vehicle-card.html',
  styleUrl: './vehicle-card.scss',
})
export class VehicleCard {
  name = input.required<string>();
  category = input.required<string>();
  description = input.required<string>();
  image = input.required<string>();

  // Input opcional: si no se pasa, vale undefined y no se muestra.
  year = input<number>();
}
