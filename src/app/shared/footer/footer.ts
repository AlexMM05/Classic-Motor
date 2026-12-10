import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  // Año actual calculado en TypeScript para no escribirlo a mano
  readonly currentYear = new Date().getFullYear();
}
