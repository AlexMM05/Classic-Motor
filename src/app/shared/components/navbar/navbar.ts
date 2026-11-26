import { Component, HostListener, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavItem {
  label: string;
  path: string;
  exact?: boolean;
  isCta?: boolean;
}

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-navbar',
  styleUrl: './navbar.scss',
  templateUrl: './navbar.html',
})
export class Navbar {
  protected readonly isMenuOpen = signal(false);

  protected readonly navItems: readonly NavItem[] = [
    { label: 'Inicio', path: '/', exact: true },
    { label: 'Vehículos', path: '/vehiculos' },
    { label: 'Itinerario', path: '/itinerario' },
    { label: 'Guía de Estilo', path: '/guia-estilo' },
    { label: 'Inscripción', path: '/inscripcion', isCta: true },
  ];

  protected toggleMenu(): void {
    this.isMenuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.isMenuOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    this.closeMenu();
  }
}
