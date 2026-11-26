export type VehicleCategory =
  | 'Gran Turismo'
  | 'Deportivo Clásico'
  | 'Descapotable Histórico'
  | 'Roadster Británico'
  | 'Rally Histórico';

export interface Vehicle {
  id: number;
  dorsal: string;
  marca: string;
  modelo: string;
  anio: number;
  decada: string;
  categoria: VehicleCategory;
  potencia: string;
  imagen: string;
  descripcion: string;
  historia: string;
  fabricante: string;
  destacado: boolean;
}
