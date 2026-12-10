// Datos compartidos de los vehículos.
// Así Home y Vehículos usan la misma lista y no hay que duplicarla.

export interface Vehicle {
  id: number;
  name: string;
  year: number;
  category: string;
  description: string;
  image: string;
}

export const VEHICLE_CATEGORIES = ['Roadster', 'Rally', 'Gran turismo', 'Deportivo'];

export const VEHICLES: Vehicle[] = [
  {
    id: 1,
    name: 'Alfa Romeo Duetto',
    year: 1967,
    category: 'Roadster',
    description: 'Icono italiano firmado por Pininfarina, con motor bialbero de aluminio y cambio de cinco marchas.',
    image: '/images/vehicles/alfa-romeo-duetto-1967.jpg'
  },
  {
    id: 2,
    name: 'Alpine A110',
    year: 1973,
    category: 'Rally',
    description: 'Berlineta ligera de fibra de vidrio pensada para dominar los tramos más revirados.',
    image: '/images/vehicles/alpine-a110-1973.jpg'
  },
  {
    id: 3,
    name: 'Aston Martin DB5',
    year: 1964,
    category: 'Gran turismo',
    description: 'Gran turismo artesanal carrozado en aluminio con el sistema Superleggera de Touring.',
    image: '/images/vehicles/aston-martin-db5-1964.jpg'
  },
  {
    id: 4,
    name: 'Austin-Healey',
    year: 1959,
    category: 'Roadster',
    description: 'Roadster inglés de seis cilindros en línea, pintura bitono y llantas de radios cromados.',
    image: '/images/vehicles/austin-healey-1959.jpg'
  },
  {
    id: 5,
    name: 'Jaguar E-Type',
    year: 1963,
    category: 'Gran turismo',
    description: 'Coupé británico de línea aerodinámica con el mítico motor XK de seis cilindros.',
    image: '/images/vehicles/jaguar-etype-1963.jpg'
  },
  {
    id: 6,
    name: 'Lancia Fulvia',
    year: 1972,
    category: 'Rally',
    description: 'Coupé de tracción delantera con motor V4 estrecho y preparación histórica de competición.',
    image: '/images/vehicles/lancia-fulvia-1972.jpg'
  },
  {
    id: 7,
    name: 'Mercedes-Benz 300 SL',
    year: 1957,
    category: 'Deportivo',
    description: 'Evolución abierta del legendario Alas de Gaviota, con inyección mecánica directa.',
    image: '/images/vehicles/mercedes-300sl-1957.jpg'
  },
  {
    id: 8,
    name: 'Porsche 911',
    year: 1965,
    category: 'Deportivo',
    description: 'Primera generación de batalla corta con motor bóxer de seis cilindros refrigerado por aire.',
    image: '/images/vehicles/porsche-911-1965.jpg'
  },
  {
    id: 9,
    name: 'Triumph TR2',
    year: 1955,
    category: 'Roadster',
    description: 'Deportivo abierto de bajo peso, puertas recortadas y líneas limpias de posguerra.',
    image: '/images/vehicles/triumph-tr2-1955.jpg'
  }
];
