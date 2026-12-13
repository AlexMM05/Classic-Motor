import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Vehicles } from './pages/vehicles/vehicles';
import { Itinerary } from './pages/itinerary/itinerary';
import { Registration } from './pages/registration/registration';
import { StyleGuide } from './pages/style-guide/style-guide';

export const routes: Routes = [
  { path: '', component: Home, title: 'Inicio | Classic Motor' },
  { path: 'vehiculos', component: Vehicles, title: 'Vehículos | Classic Motor' },
  { path: 'itinerario', component: Itinerary, title: 'Itinerario | Classic Motor' },
  { path: 'inscripcion', component: Registration, title: 'Inscripción | Classic Motor' },
  { path: 'guia-estilo', component: StyleGuide, title: 'Guía de estilo | Classic Motor' },

  // si la ruta no existe, vuelve al inicio
  { path: '**', redirectTo: '' }
];
