import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { VehiclesService } from '../../services/vehicles.service';
import { Button } from '../../shared/components/button/button';
import { VehicleCard } from '../../shared/components/vehicle-card/vehicle-card';

@Component({
  imports: [RouterLink, Button, VehicleCard],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home implements OnInit {
  private readonly vehiclesService = inject(VehiclesService);

  protected readonly featuredVehicles = this.vehiclesService.featuredVehicles;
  protected readonly loading = this.vehiclesService.loading;

  protected readonly eventHighlights = [
    { value: 'GI-682', label: 'Carretera costera panorámica entre acantilados' },
    { value: '45', label: 'Dorsales históricos admitidos hasta 1985' },
    { value: 'Costa Brava', label: 'Tossa de Mar como salida y Sant Feliu de Guíxols como meta' },
    { value: '1 Jornada', label: 'Concentración matinal, ruta escénica y clausura' },
  ];

  protected readonly routeStages = [
    {
      code: 'Tramo I',
      title: 'Tossa de Mar — Acantilados de la GI-682',
      distance: 'Salida costera',
      description:
        'Partida junto a la Vila Vella y primer enlace panorámico entre pinares y calas sobre el Mediterráneo.',
    },
    {
      code: 'Tramo II',
      title: 'Miradores y entorno de Sant Grau',
      distance: 'Parada panorámica',
      description:
        'Curvas clásicas enlazadas de la Costa Brava con descanso matinal en zona de miradores antes de retomar la marcha.',
    },
    {
      code: 'Tramo III',
      title: 'Llegada a Sant Feliu de Guíxols',
      distance: 'Meta y clausura',
      description:
        'Descenso final hacia la bahía de Sant Feliu para la comida de participantes, exposición abierta y entrega de reconocimientos.',
    },
  ];

  ngOnInit(): void {
    this.vehiclesService.loadVehicles();
  }
}
