import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Vehicles } from './pages/vehicles/vehicles';
import { Itinerary } from './pages/itinerary/itinerary';
import { Registration } from './pages/registration/registration';

export const routes: Routes = [
  { path: '', component: Home, title: 'Inicio | Classic Motor' },
  { path: 'vehiculos', component: Vehicles, title: 'Vehículos | Classic Motor' },
  { path: 'itinerario', component: Itinerary, title: 'Itinerario | Classic Motor' },
  { path: 'inscripcion', component: Registration, title: 'Inscripción | Classic Motor' },

  // Cualquier ruta que no exista vuelve a la página de inicio
  { path: '**', redirectTo: '' }
];
