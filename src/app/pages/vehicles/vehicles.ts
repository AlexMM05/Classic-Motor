import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { VehicleCard } from '../../shared/vehicle-card/vehicle-card';
import { VehiclesService } from '../../services/vehicles.service';
import { Vehicle, VEHICLE_CATEGORIES } from '../../models/vehicle';

@Component({
  imports: [RouterLink, VehicleCard],
  selector: 'app-vehicles',
  templateUrl: './vehicles.html',
  styleUrl: './vehicles.scss',
})
export class Vehicles {
  private readonly vehiclesService = inject(VehiclesService);

  vehicles = toSignal(this.vehiclesService.getVehicles(), { initialValue: [] as Vehicle[] });
  categories = ['Todos', ...VEHICLE_CATEGORIES];

  selectedCategory = signal('Todos');
  searchTerm = signal('');

  // se recalcula solo cuando cambia la categoría, la búsqueda o la lista
  filteredVehicles = computed(() => {
    const category = this.selectedCategory();
    const term = this.searchTerm().toLowerCase();

    return this.vehicles().filter(vehicle => {
      const matchesCategory = category === 'Todos' || vehicle.category === category;
      const matchesSearch = vehicle.name.toLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    });
  });

  filterByCategory(category: string) {
    this.selectedCategory.set(category);
  }

  searchVehicles(event: Event) {
    const input = event.target as HTMLInputElement;
    this.searchTerm.set(input.value);
  }

  resetFilters(searchInput: HTMLInputElement) {
    this.selectedCategory.set('Todos');
    this.searchTerm.set('');
    searchInput.value = '';
  }
}
