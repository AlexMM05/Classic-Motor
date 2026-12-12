// lista de coches (la usan home y vehicles)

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
    description: 'Descapotable italiano diseñado por Pininfarina. Es uno de los coches más conocidos de los años 60.',
    image: '/images/vehicles/alfa-romeo-duetto-1967.jpg'
  },
  {
    id: 2,
    name: 'Alpine A110',
    year: 1973,
    category: 'Rally',
    description: 'Pequeño, ligero y con la carrocería de fibra de vidrio. Fue muy rápido en los rallies de los 70.',
    image: '/images/vehicles/alpine-a110-1973.jpg'
  },
  {
    id: 3,
    name: 'Aston Martin DB5',
    year: 1964,
    category: 'Gran turismo',
    description: 'Gran turismo británico hecho a mano, famoso por salir en las películas de James Bond.',
    image: '/images/vehicles/aston-martin-db5-1964.jpg'
  },
  {
    id: 4,
    name: 'Austin-Healey',
    year: 1959,
    category: 'Roadster',
    description: 'Descapotable inglés de seis cilindros, con pintura de dos colores y llantas de radios.',
    image: '/images/vehicles/austin-healey-1959.jpg'
  },
  {
    id: 5,
    name: 'Jaguar E-Type',
    year: 1963,
    category: 'Gran turismo',
    description: 'Coupé británico con un diseño muy alargado y motor de seis cilindros en línea.',
    image: '/images/vehicles/jaguar-etype-1963.jpg'
  },
  {
    id: 6,
    name: 'Lancia Fulvia',
    year: 1972,
    category: 'Rally',
    description: 'Coupé italiano con tracción delantera y motor V4. Tuvo mucho éxito en los rallies de principios de los 70.',
    image: '/images/vehicles/lancia-fulvia-1972.jpg'
  },
  {
    id: 7,
    name: 'Mercedes-Benz 300 SL',
    year: 1957,
    category: 'Deportivo',
    description: 'Versión descapotable del famoso Alas de Gaviota, uno de los primeros coches con inyección.',
    image: '/images/vehicles/mercedes-300sl-1957.jpg'
  },
  {
    id: 8,
    name: 'Porsche 911',
    year: 1965,
    category: 'Deportivo',
    description: 'Primera generación del 911, con motor bóxer de seis cilindros refrigerado por aire.',
    image: '/images/vehicles/porsche-911-1965.jpg'
  },
  {
    id: 9,
    name: 'Triumph TR2',
    year: 1955,
    category: 'Roadster',
    description: 'Deportivo inglés sencillo y ligero de los años 50, con las puertas muy bajas.',
    image: '/images/vehicles/triumph-tr2-1955.jpg'
  }
];
