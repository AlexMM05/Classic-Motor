import { Component, computed, HostListener, inject, OnInit, signal } from '@angular/core';
import { VehiclesService } from '../../services/vehicles.service';
import { Vehicle } from '../../shared/models/vehicle.model';
import { Button } from '../../shared/components/button/button';
import { VehicleCard } from '../../shared/components/vehicle-card/vehicle-card';

@Component({
  imports: [Button, VehicleCard],
  selector: 'app-vehicles',
  styleUrl: './vehicles.scss',
  templateUrl: './vehicles.html',
})
export class Vehicles implements OnInit {
  private readonly vehiclesService = inject(VehiclesService);

  protected readonly loading = this.vehiclesService.loading;
  protected readonly error = this.vehiclesService.error;
  protected readonly allVehicles = this.vehiclesService.vehicles;
  protected readonly categories = this.vehiclesService.categories;
  protected readonly decades = this.vehiclesService.decades;
  protected readonly manufacturers = this.vehiclesService.manufacturers;

  // Signals locales para los filtros reactivos
  protected readonly searchQuery = signal<string>('');
  protected readonly selectedCategory = signal<string>('all');
  protected readonly selectedDecade = signal<string>('all');
  protected readonly selectedManufacturer = signal<string>('all');
  protected readonly selectedVehicle = signal<Vehicle | null>(null);

  protected readonly hasActiveFilters = computed(
    () =>
      this.searchQuery().trim() !== '' ||
      this.selectedCategory() !== 'all' ||
      this.selectedDecade() !== 'all' ||
      this.selectedManufacturer() !== 'all'
  );

  // Lista reactiva calculada automáticamente al cambiar cualquier filtro
  protected readonly filteredVehicles = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const category = this.selectedCategory();
    const decade = this.selectedDecade();
    const manufacturer = this.selectedManufacturer();

    return this.allVehicles().filter((vehicle) => {
      const matchesCategory = category === 'all' || vehicle.categoria === category;
      const matchesDecade = decade === 'all' || vehicle.decada === decade;
      const matchesManufacturer = manufacturer === 'all' || vehicle.fabricante === manufacturer;
      const matchesQuery =
        query === '' ||
        `${vehicle.marca} ${vehicle.modelo} ${vehicle.anio} ${vehicle.descripcion}`
          .toLowerCase()
          .includes(query);

      return matchesCategory && matchesDecade && matchesManufacturer && matchesQuery;
    });
  });

  ngOnInit(): void {
    this.vehiclesService.loadVehicles();
  }

  protected onSearchInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchQuery.set(input.value);
  }

  protected onCategoryChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.selectedCategory.set(select.value);
  }

  protected onDecadeChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.selectedDecade.set(select.value);
  }

  protected onManufacturerChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.selectedManufacturer.set(select.value);
  }

  protected clearFilters(): void {
    this.searchQuery.set('');
    this.selectedCategory.set('all');
    this.selectedDecade.set('all');
    this.selectedManufacturer.set('all');
  }

  protected openVehicleDetail(vehicle: Vehicle): void {
    this.selectedVehicle.set(vehicle);
  }

  protected closeVehicleDetail(): void {
    this.selectedVehicle.set(null);
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    if (this.selectedVehicle()) {
      this.closeVehicleDetail();
    }
  }
}
