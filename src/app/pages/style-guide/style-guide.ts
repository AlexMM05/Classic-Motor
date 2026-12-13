import { Component } from '@angular/core';
import { VehicleCard } from '../../shared/vehicle-card/vehicle-card';

@Component({
  imports: [VehicleCard],
  selector: 'app-style-guide',
  templateUrl: './style-guide.html',
  styleUrl: './style-guide.scss',
})
export class StyleGuide {
  colors = [
    { name: 'Verde', variable: '$verde', hex: '#0d211b', use: 'Fondos principales' },
    { name: 'Cuero', variable: '$cuero', hex: '#a47750', use: 'Detalles y botones' },
    { name: 'Crema', variable: '$crema', hex: '#f5f1e8', use: 'Fondos claros' },
    { name: 'Beige', variable: '$beige', hex: '#eae6dc', use: 'Secciones alternativas' },
    { name: 'Cuero claro', variable: '$cuero-claro', hex: '#c9a27c', use: 'Textos secundarios' }
  ];
}
