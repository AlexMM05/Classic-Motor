export interface Vehicle {
  id: number;
  name: string;
  year: number;
  category: string;
  description: string;
  image: string;
}

export const VEHICLE_CATEGORIES = ['Roadster', 'Rally', 'Gran turismo', 'Deportivo'];
