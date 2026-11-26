import { Component, computed, signal } from '@angular/core';
import { Button } from '../../shared/components/button/button';

interface ScheduleMilestone {
  id: number;
  period: 'manana' | 'tarde';
  time: string;
  phase: string;
  title: string;
  location: string;
  details: string;
  highlight?: boolean;
}

interface RouteCheckpoint {
  id: number;
  code: string;
  name: string;
  sector: string;
  role: string;
  notes: string;
  cx: number;
  cy: number;
}

@Component({
  imports: [Button],
  selector: 'app-itinerary',
  styleUrl: './itinerary.scss',
  templateUrl: './itinerary.html',
})
export class Itinerary {
  protected readonly activePeriod = signal<'todos' | 'manana' | 'tarde'>('todos');
  protected readonly selectedCheckpointId = signal<number>(1);

  protected readonly milestones: readonly ScheduleMilestone[] = [
    {
      id: 1,
      period: 'manana',
      time: '09:00 h',
      phase: 'Recepción',
      title: 'Recepción de participantes y exposición de vehículos clásicos',
      location: 'Passeig del Mar · Tossa de Mar',
      details:
        'Acreditación de equipos, entrega de dorsales conmemorativos y muestra estática de los vehículos junto a las murallas de la Vila Vella.',
      highlight: true,
    },
    {
      id: 2,
      period: 'manana',
      time: '10:00 h',
      phase: 'Briefing',
      title: 'Briefing de pilotos y presentación de la ruta',
      location: 'Parque Cerrado · Tossa de Mar',
      details:
        'Repaso de las indicaciones del libro de ruta, recomendaciones de circulación por carretera abierta y orden de salida.',
    },
    {
      id: 3,
      period: 'manana',
      time: '10:30 h',
      phase: 'Salida',
      title: 'Salida del rally por la carretera costera GI-682',
      location: 'Arco de Salida · Tossa de Mar',
      details:
        'Partida escalonada en dirección noreste afrontando las primeras curvas sobre los acantilados de la Costa Brava.',
      highlight: true,
    },
    {
      id: 4,
      period: 'manana',
      time: '11:15 h',
      phase: 'Parada panorámica',
      title: 'Parada panorámica y descanso en ruta',
      location: 'Miradores y entorno de Sant Grau',
      details:
        'Reagrupamiento de la caravana histórica en zona de vistas sobre el litoral, café de cortesía y sesión fotográfica.',
    },
    {
      id: 5,
      period: 'manana',
      time: '12:00 h',
      phase: 'Continuación',
      title: 'Continuación del recorrido hacia el tramo norte',
      location: 'Carretera GI-682 · Costa Brava',
      details:
        'Segundo sector escénico entre calas, pinares mediterráneos y suaves descensos en dirección a Sant Feliu de Guíxols.',
    },
    {
      id: 6,
      period: 'tarde',
      time: '13:30 h',
      phase: 'Llegada',
      title: 'Llegada a Sant Feliu de Guíxols y parque cerrado',
      location: 'Passeig del Mar · Sant Feliu de Guíxols',
      details:
        'Recepción oficial de los equipos en la bahía de Sant Feliu y estacionamiento reservado junto al paseo marítimo.',
      highlight: true,
    },
    {
      id: 7,
      period: 'tarde',
      time: '13:30 h',
      phase: 'Comida',
      title: 'Comida y encuentro entre participantes',
      location: 'Restaurante colaborador · Sant Feliu de Guíxols',
      details:
        'Almuerzo mediterráneo de confraternización para pilotos, acompañantes y miembros de la organización.',
    },
    {
      id: 8,
      period: 'tarde',
      time: '16:00 h',
      phase: 'Exposición',
      title: 'Exposición abierta de vehículos clásicos',
      location: 'Passeig del Mar · Sant Feliu de Guíxols',
      details:
        'Apertura del parque cerrado al público visitante para contemplar de cerca las carrocerías históricas de la edición.',
    },
    {
      id: 9,
      period: 'tarde',
      time: '17:00 h',
      phase: 'Clausura',
      title: 'Entrega de reconocimientos y clausura del evento',
      location: 'Escenario del Paseo Marítimo · Sant Feliu de Guíxols',
      details:
        'Menciones especiales al vehículo más antiguo, mejor estado de conservación y despedida oficial de la I edición.',
      highlight: true,
    },
  ];

  protected readonly checkpoints: readonly RouteCheckpoint[] = [
    {
      id: 1,
      code: 'SALIDA',
      name: 'Tossa de Mar (Vila Vella)',
      sector: 'Inicio de ruta · 09:00 – 10:30 h',
      role: 'Concentración y salida oficial',
      notes:
        'Recepción matinal junto al litoral amurallado de Tossa de Mar, briefing de pilotos y salida hacia la GI-682.',
      cx: 135,
      cy: 315,
    },
    {
      id: 2,
      code: 'GI-682',
      name: 'Miradores costeros de la GI-682',
      sector: 'Tramo escénico · Mañana',
      role: 'Carretera de los acantilados',
      notes:
        'Célebre sucesión de curvas enlazadas suspendidas sobre el Mediterráneo entre pinares y calas rocosas.',
      cx: 240,
      cy: 235,
    },
    {
      id: 3,
      code: 'S. GRAU',
      name: 'Entorno de Sant Grau',
      sector: 'Parada panorámica · 11:15 h',
      role: 'Descanso y reagrupamiento',
      notes:
        'Enclave elevado sobre la sierra litoral ideal para reagrupar los vehículos clásicos y disfrutar de la panorámica.',
      cx: 310,
      cy: 145,
    },
    {
      id: 4,
      code: 'COSTA',
      name: 'Tramo norte hacia la bahía',
      sector: 'Continuación · 12:00 h',
      role: 'Enlace litoral',
      notes:
        'Regreso al trazado costero rodeando pequeños miradores y calas camino de la llegada final.',
      cx: 415,
      cy: 140,
    },
    {
      id: 5,
      code: 'META',
      name: 'Sant Feliu de Guíxols',
      sector: 'Llegada y clausura · 13:30 – 17:00 h',
      role: 'Destino final y exposición',
      notes:
        'Parque cerrado en el paseo marítimo, comida de encuentro, exposición vespertina y entrega de reconocimientos.',
      cx: 510,
      cy: 95,
    },
  ];

  protected readonly visibleMilestones = computed(() => {
    const period = this.activePeriod();
    if (period === 'todos') {
      return this.milestones;
    }
    return this.milestones.filter((item) => item.period === period);
  });

  protected readonly activeCheckpoint = computed(
    () =>
      this.checkpoints.find((cp) => cp.id === this.selectedCheckpointId()) ?? this.checkpoints[0]
  );

  protected setPeriod(period: 'todos' | 'manana' | 'tarde'): void {
    this.activePeriod.set(period);
  }

  protected selectCheckpoint(id: number): void {
    this.selectedCheckpointId.set(id);
  }
}
