import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-explore',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './explore.html',
  styleUrl: './explore.css',
})
export class Explore {
  protected readonly colecciones = [
    {
      slug: 'caballero',
      nombre: 'Caballero',
      categoria: 'Hombre',
      descripcion: 'Maderas cálidas, frescura y notas especiadas.',
    },
    {
      slug: 'dama',
      nombre: 'Dama',
      categoria: 'Mujer',
      descripcion: 'Flores, frutas y notas dulces con distintos matices.',
    },
    {
      slug: 'unisex',
      nombre: 'Unisex',
      categoria: 'Unisex',
      descripcion: 'Fragancias con carácter que van con cualquier estilo.',
    },
  ] as const;
}
