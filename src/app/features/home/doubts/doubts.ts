import { Component } from '@angular/core';
import { whatsappUrl } from '../../../shared/utils/whatsapp';

@Component({
  selector: 'app-doubts',
  standalone: true,
  imports: [],
  templateUrl: './doubts.html',
  styleUrl: './doubts.css',
})
export class Doubts {
  readonly whatsappContactUrl = whatsappUrl(
    'Hola, tengo una duda sobre cómo comprar una fragancia.',
  );
}
