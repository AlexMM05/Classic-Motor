import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VehicleCard } from './vehicle-card';
import { Vehicle } from '../../models/vehicle.model';

describe('VehicleCard', () => {
  let component: VehicleCard;
  let fixture: ComponentFixture<VehicleCard>;

  const mockVehicle: Vehicle = {
    id: 1,
    dorsal: '01',
    marca: 'Jaguar',
    modelo: 'E-Type Series 1',
    anio: 1963,
    decada: '1960s',
    categoria: 'Gran Turismo',
    potencia: '265 CV',
    imagen: '/images/vehicles/jaguar-etype-1963.jpg',
    descripcion: 'Coupé británico clásico.',
    historia: 'Historia de prueba.',
    fabricante: 'Jaguar',
    destacado: true,
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VehicleCard],
    }).compileComponents();

    fixture = TestBed.createComponent(VehicleCard);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('vehicle', mockVehicle);
    await fixture.whenStable();
  });

  it('should create and render vehicle title', () => {
    expect(component).toBeTruthy();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Jaguar E-Type Series 1');
  });
});
