import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { whatsappUrl } from '../../../shared/utils/whatsapp';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  readonly whatsappContactUrl = whatsappUrl(
    'Hola, visité la página de inicio y me gustaría recibir una recomendación de fragancias.',
  );
}
