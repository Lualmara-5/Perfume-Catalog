import {
  afterNextRender,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { whatsappUrl } from '../../../shared/utils/whatsapp';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
  host: {
    '[class.hero-behind-navbar]': 'heroBehindNavbar()',
  },
})
export class Hero {
  protected readonly heroBehindNavbar = signal(true);
  private readonly navbarBoundary = viewChild.required<ElementRef<HTMLElement>>('navbarBoundary');

  readonly whatsappContactUrl = whatsappUrl(
    'Hola, visité la página de inicio y me gustaría recibir una recomendación de fragancias.',
  );

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender({
      read: () => {
        const observer = new IntersectionObserver(([entry]) => {
          this.heroBehindNavbar.set(entry.boundingClientRect.bottom >= 0);
        });

        observer.observe(this.navbarBoundary().nativeElement);
        destroyRef.onDestroy(() => observer.disconnect());
      },
    });
  }
}
