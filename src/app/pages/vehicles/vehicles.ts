import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { VehicleCard } from '../../shared/vehicle-card/vehicle-card';
import { VEHICLES, VEHICLE_CATEGORIES } from '../../data/vehicles';

@Component({
  imports: [RouterLink, VehicleCard],
  selector: 'app-vehicles',
  templateUrl: './vehicles.html',
  styleUrl: './vehicles.scss',
})
export class Vehicles {
  vehicles = VEHICLES;
  categories = ['Todos', ...VEHICLE_CATEGORIES];

  selectedCategory = 'Todos';
  searchTerm = '';

  filterByCategory(category: string) {
    this.selectedCategory = category;
  }

  searchVehicles(event: Event) {
    const input = event.target as HTMLInputElement;
    this.searchTerm = input.value;
  }

  resetFilters(searchInput: HTMLInputElement) {
    this.selectedCategory = 'Todos';
    this.searchTerm = '';
    searchInput.value = '';
  }

  get filteredVehicles() {
    return this.vehicles.filter(vehicle => {

      const matchesCategory =
        this.selectedCategory === 'Todos' ||
        vehicle.category === this.selectedCategory;

      const matchesSearch =
        vehicle.name.toLowerCase().includes(this.searchTerm.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }
}
