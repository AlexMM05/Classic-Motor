import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Itinerary } from './itinerary';

describe('Itinerary', () => {
  let component: Itinerary;
  let fixture: ComponentFixture<Itinerary>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Itinerary],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Itinerary);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create and filter timeline milestones by period', () => {
    expect(component).toBeTruthy();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('.timeline__item').length).toBe(9);

    const afternoonBtn = Array.from(
      compiled.querySelectorAll('.program-section__filter-btn')
    ).find((btn) => btn.textContent?.includes('Mediodía y Tarde')) as HTMLButtonElement;
    afternoonBtn.click();
    fixture.detectChanges();

    expect(compiled.querySelectorAll('.timeline__item').length).toBe(4);
  });
});
