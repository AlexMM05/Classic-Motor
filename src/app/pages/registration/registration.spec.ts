import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Registration } from './registration';

describe('Registration', () => {
  let component: Registration;
  let fixture: ComponentFixture<Registration>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Registration],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Registration);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should show validation errors on empty submit and confirm valid submit', () => {
    expect(component).toBeTruthy();
    const compiled = fixture.nativeElement as HTMLElement;

    const form = compiled.querySelector('form') as HTMLFormElement;
    form.dispatchEvent(new Event('submit'));
    fixture.detectChanges();

    expect(compiled.querySelectorAll('.form-field__error').length).toBeGreaterThan(0);

    const setInput = (selector: string, value: string) => {
      const el = compiled.querySelector(selector) as HTMLInputElement | HTMLSelectElement;
      el.value = value;
      el.dispatchEvent(new Event(el.tagName === 'SELECT' ? 'change' : 'input'));
    };

    setInput('#reg-nombre', 'Carlos');
    setInput('#reg-apellidos', 'Sainz Cenamor');
    setInput('#reg-email', 'carlos@classicmotor.es');
    setInput('#reg-telefono', '612345678');
    setInput('#reg-marca', 'Porsche');
    setInput('#reg-modelo', '911 2.0');
    setInput('#reg-anio', '1965');
    setInput('#reg-matricula', 'M-1965-CM');
    setInput('#reg-categoria', 'Deportivo Clásico');
    setInput('#reg-potencia', '130');

    form.dispatchEvent(new Event('submit'));
    fixture.detectChanges();

    expect(compiled.querySelector('.registration-confirmation')?.textContent).toContain('Porsche 911 2.0 (1965)');
  });
});
