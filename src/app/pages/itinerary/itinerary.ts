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
      title: 'Salida · Tossa de Mar',
      location: 'Tossa de Mar',
      description: 'Punto de encuentro de los participantes y salida de la concentración.'
    },
    {
      id: 2,
      time: '10:00',
      title: 'Ruta panorámica · GI-682',
      location: 'Costa Brava',
      description: 'Recorrido por la carretera costera, disfrutando de las curvas y del paisaje mediterráneo.'
    },
    {
      id: 3,
      time: '11:30',
      title: 'Parada de descanso',
      location: 'Costa Brava',
      description: 'Pausa para disfrutar del entorno y compartir la experiencia con otros participantes.'
    },
    {
      id: 4,
      time: '13:00',
      title: 'Llegada · Sant Feliu de Guíxols',
      location: 'Sant Feliu de Guíxols',
      description: 'Final del recorrido y exposición de los vehículos participantes.'
    }
  ];
}
