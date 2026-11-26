import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Vehicles } from './pages/vehicles/vehicles';
import { Itinerary } from './pages/itinerary/itinerary';
import { Registration } from './pages/registration/registration';
import { StyleGuide } from './pages/style-guide/style-guide';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: 'Inicio | I Rally Classic Motor',
  },
  {
    path: 'vehiculos',
    component: Vehicles,
    title: 'Catálogo de Vehículos | I Rally Classic Motor',
  },
  {
    path: 'itinerario',
    component: Itinerary,
    title: 'Itinerario y Programa | I Rally Classic Motor',
  },
  {
    path: 'inscripcion',
    component: Registration,
    title: 'Inscripción | I Rally Classic Motor',
  },
  {
    path: 'guia-estilo',
    component: StyleGuide,
    title: 'Guía de Estilo | I Rally Classic Motor',
  },
  {
    path: '**',
    redirectTo: '',
  },
];