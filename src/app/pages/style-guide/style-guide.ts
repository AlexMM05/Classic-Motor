import { Component, signal } from '@angular/core';
import { Button } from '../../shared/components/button/button';
import { VehicleCard } from '../../shared/components/vehicle-card/vehicle-card';
import { Vehicle } from '../../shared/models/vehicle.model';

interface ColorToken {
  name: string;
  token: string;
  hex: string;
  modifier: string;
  usage: string;
}

interface SpacingToken {
  token: string;
  rem: string;
  px: string;
  modifier: string;
}

@Component({
  imports: [Button, VehicleCard],
  selector: 'app-style-guide',
  styleUrl: './style-guide.scss',
  templateUrl: './style-guide.html',
})
export class StyleGuide {
  protected readonly copiedToken = signal<string | null>(null);
  protected readonly demoDisabled = signal<boolean>(false);

  protected readonly colorTokens: readonly ColorToken[] = [
    {
      name: 'British Racing Green',
      token: '$color-british-green',
      hex: '#14352B',
      modifier: 'british-green',
      usage: 'Cabeceras, botones primarios y acentos institucionales',
    },
    {
      name: 'Verde Oscuro',
      token: '$color-dark-green',
      hex: '#0D211B',
      modifier: 'dark-green',
      usage: 'Titulares principales, footer y fondos de alto contraste',
    },
    {
      name: 'Burdeos',
      token: '$color-burgundy',
      hex: '#782E36',
      modifier: 'burgundy',
      usage: 'Llamadas de acción editoriales, dorsales y detalles de competición',
    },
    {
      name: 'Cuero',
      token: '$color-leather',
      hex: '#C3A77D',
      modifier: 'leather',
      usage: 'Bordes nobles, divisores, botones secundarios y foco accesible',
    },
    {
      name: 'Crema',
      token: '$color-cream',
      hex: '#EAE6DC',
      modifier: 'cream',
      usage: 'Fondos de sección alternos y placas de especificaciones',
    },
    {
      name: 'Blanco Cálido',
      token: '$color-warm-white',
      hex: '#F7F5F0',
      modifier: 'warm-white',
      usage: 'Fondo base del documento y tarjetas claras',
    },
    {
      name: 'Gris Carbón',
      token: '$color-charcoal',
      hex: '#242522',
      modifier: 'charcoal',
      usage: 'Texto principal de lectura con alto contraste',
    },
    {
      name: 'Gris Metálico',
      token: '$color-metallic-gray',
      hex: '#B8B8B3',
      modifier: 'metallic-gray',
      usage: 'Textos secundarios sobre fondo oscuro y detalles cromados',
    },
  ];

  protected readonly spacingTokens: readonly SpacingToken[] = [
    { token: '$space-1', rem: '0.25rem', px: '4px', modifier: '1' },
    { token: '$space-2', rem: '0.5rem', px: '8px', modifier: '2' },
    { token: '$space-3', rem: '0.75rem', px: '12px', modifier: '3' },
    { token: '$space-4', rem: '1rem', px: '16px', modifier: '4' },
    { token: '$space-5', rem: '1.5rem', px: '24px', modifier: '5' },
    { token: '$space-6', rem: '2rem', px: '32px', modifier: '6' },
    { token: '$space-8', rem: '3rem', px: '48px', modifier: '8' },
    { token: '$space-10', rem: '4rem', px: '64px', modifier: '10' },
  ];

  protected readonly sampleVehicle: Vehicle = {
    id: 99,
    dorsal: '01',
    marca: 'Jaguar',
    modelo: 'E-Type Series 1 Coupé',
    anio: 1963,
    decada: '1960s',
    categoria: 'Gran Turismo',
    potencia: '265 CV',
    imagen: '/images/vehicles/jaguar-etype-1963.jpg',
    descripcion: 'Ejemplo del componente reutilizable VehicleCard con estado destacado.',
    historia: 'Pieza de muestra para la documentación visual de componentes.',
    fabricante: 'Jaguar',
    destacado: true,
  };

  protected copyHex(token: ColorToken): void {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(token.hex).catch(() => undefined);
    }
    this.copiedToken.set(token.token);
  }

  protected toggleDemoDisabled(): void {
    this.demoDisabled.update((state) => !state);
  }
}
