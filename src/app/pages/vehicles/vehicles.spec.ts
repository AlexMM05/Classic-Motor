import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Vehicles } from './vehicles';
import { Vehicle } from '../../shared/models/vehicle.model';

describe('Vehicles', () => {
  let component: Vehicles;
  let fixture: ComponentFixture<Vehicles>;
  let httpMock: HttpTestingController;

  const mockVehicles: Vehicle[] = [
    {
      id: 1,
      dorsal: '01',
      marca: 'Jaguar',
      modelo: 'E-Type',
      anio: 1963,
      decada: '1960s',
      categoria: 'Gran Turismo',
      potencia: '265 CV',
      imagen: '/images/vehicles/jaguar-etype-1963.jpg',
      descripcion: 'Coupé británico',
      historia: 'Historia Jaguar',
      fabricante: 'Jaguar',
      destacado: true,
    },
    {
      id: 2,
      dorsal: '08',
      marca: 'Alpine-Renault',
      modelo: 'A110 1600S',
      anio: 1973,
      decada: '1970s',
      categoria: 'Rally Histórico',
      potencia: '138 CV',
      imagen: '/images/vehicles/alpine-a110-1973.jpg',
      descripcion: 'Berlineta de rally',
      historia: 'Historia Alpine',
      fabricante: 'Alpine-Renault',
      destacado: false,
    },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Vehicles],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(Vehicles);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
    fixture.detectChanges();

    const req = httpMock.expectOne('/data/vehicles.json');
    req.flush(mockVehicles);
    await fixture.whenStable();
    fixture.detectChanges();
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should filter vehicles reactively using signals', () => {
    expect(component).toBeTruthy();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('app-vehicle-card').length).toBe(2);

    const searchInput = compiled.querySelector('#vehicle-search') as HTMLInputElement;
    searchInput.value = 'Alpine';
    searchInput.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(compiled.querySelectorAll('app-vehicle-card').length).toBe(1);
    expect(compiled.textContent).toContain('Alpine-Renault A110 1600S');
  });
});
