import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-itinerary',
  templateUrl: './itinerary.html',
  styleUrl: './itinerary.scss',
})
export class Itinerary {
  stages = [
    {
      id: 1,
      time: '09:00',
      title: 'Salida desde Tossa de Mar',
      location: 'Tossa de Mar',
      description: 'Punto de encuentro de los participantes y salida de la concentración.'
    },
    {
      id: 2,
      time: '10:00',
      title: 'Ruta por la GI-682',
      location: 'Costa Brava',
      description: 'Tramo por la carretera de la costa, la parte con más curvas del día.'
    },
    {
      id: 3,
      time: '11:30',
      title: 'Parada de descanso',
      location: 'Costa Brava',
      description: 'Paramos un rato para descansar, tomar algo y ver los coches de los demás.'
    },
    {
      id: 4,
      time: '13:00',
      title: 'Llegada a Sant Feliu de Guíxols',
      location: 'Sant Feliu de Guíxols',
      description: 'Final del recorrido y exposición de los vehículos participantes.'
    }
  ];
}
