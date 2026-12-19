import {
  afterNextRender,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';

import { Producto } from '../../../models/producto.interface';
import { ProductoService } from '../../../services/producto.service';
import { CurrencyCopPipe } from '../../../shared/pipes/currency-cop.pipe';
import { ProductDetails } from '../../catalogo/product-details/product-details';

const FRAGANCIAS_DESTACADAS = [
  'le-male-elixir',
  'sauvage-eau-de-parfum',
  'yum-yum',
  'millesime-imperial',
  'acqua-di-gio-edt',
  'le-beau-le-parfum',
  'le-male-le-parfum',
  'le-beau',
];

@Component({
  selector: 'app-featured-fragrances',
  standalone: true,
  imports: [CurrencyCopPipe, ProductDetails],
  templateUrl: './featured-fragrances.html',
  styleUrl: './featured-fragrances.css',
})
export class FeaturedFragrances {
  private readonly productos = inject(ProductoService).getProductos();
  private readonly carrusel = viewChild<ElementRef<HTMLElement>>('carrusel');

  protected readonly fragancias = FRAGANCIAS_DESTACADAS.map((slug) =>
    this.productos.find((producto) => producto.slug === slug && producto.visible),
  ).filter((producto): producto is Producto => producto !== undefined);

  protected readonly enBucle = this.fragancias.length > 4;
  protected readonly copias = this.enBucle ? [0, 1, 2] : [0];
  protected readonly productoSeleccionado = signal<Producto | null>(null);
  protected readonly primeraAccesible = signal(this.enBucle ? this.fragancias.length : 0);
  protected readonly puedeRetroceder = signal(false);
  protected readonly puedeAvanzar = signal(false);
  private readonly movimientosPendientes: (-1 | 1)[] = [];
  private destinoConFlecha?: number;
  private finDeScroll?: ReturnType<typeof setTimeout>;

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const carrusel = this.carrusel()?.nativeElement;
      if (!carrusel) return;

      const resizeObserver = new ResizeObserver(() => {
        if (this.enBucle) {
          carrusel.scrollTo({
            left: this.primeraAccesible() * this.pasoTarjeta(carrusel),
            behavior: 'instant',
          });
        }
        this.actualizarFlechas(carrusel);
      });
      resizeObserver.observe(carrusel);
      destroyRef.onDestroy(() => {
        resizeObserver.disconnect();
        clearTimeout(this.finDeScroll);
      });
    });
  }

  protected alDesplazar(carrusel: HTMLElement): void {
    clearTimeout(this.finDeScroll);
    this.finDeScroll = setTimeout(() => {
      const destino = this.destinoConFlecha;
      this.destinoConFlecha = undefined;
      if (destino !== undefined && Math.abs(carrusel.scrollLeft - destino) > 1) {
        carrusel.scrollTo({ left: destino, behavior: 'instant' });
      }
      if (this.enBucle && !this.productoSeleccionado()) {
        this.recentrar(carrusel);
      }
      this.actualizarFlechas(carrusel);
      this.avanzarUnPaso(carrusel);
    }, 120);
  }

  protected desplazar(carrusel: HTMLElement, direccion: -1 | 1): void {
    this.movimientosPendientes.push(direccion);
    this.avanzarUnPaso(carrusel);
  }

  protected continuarManualmente(): void {
    this.movimientosPendientes.length = 0;
    this.destinoConFlecha = undefined;
  }

  protected abrirDetalles(producto: Producto, tarjeta: HTMLButtonElement): void {
    this.continuarManualmente();
    tarjeta.focus({ preventScroll: true });
    this.productoSeleccionado.set(producto);
  }

  protected cerrarDetalles(): void {
    this.productoSeleccionado.set(null);
    const carrusel = this.carrusel()?.nativeElement;
    if (carrusel && this.enBucle) this.recentrar(carrusel);
  }

  private pasoTarjeta(carrusel: HTMLElement): number {
    const primera = carrusel.children.item(0);
    const segunda = carrusel.children.item(1);
    return primera && segunda
      ? segunda.getBoundingClientRect().left - primera.getBoundingClientRect().left
      : 0;
  }

  private avanzarUnPaso(carrusel: HTMLElement): void {
    if (this.destinoConFlecha !== undefined) return;

    const direccion = this.movimientosPendientes.shift();
    const paso = this.pasoTarjeta(carrusel);
    if (!direccion || !paso) return;

    const indice = Math.round(carrusel.scrollLeft / paso);
    const limite = carrusel.scrollWidth - carrusel.clientWidth;
    const destino = Math.max(0, Math.min(limite, (indice + direccion) * paso));
    this.destinoConFlecha = destino;
    carrusel.scrollTo({ left: destino });
    this.alDesplazar(carrusel);
  }

  private actualizarFlechas(carrusel: HTMLElement): void {
    this.puedeRetroceder.set(this.enBucle || carrusel.scrollLeft > 1);
    this.puedeAvanzar.set(
      this.enBucle || carrusel.scrollLeft + carrusel.clientWidth < carrusel.scrollWidth - 1,
    );
  }

  private recentrar(carrusel: HTMLElement): void {
    const paso = this.pasoTarjeta(carrusel);
    if (!paso) return;

    const cantidad = this.fragancias.length;
    const indice = Math.max(0, Math.round(carrusel.scrollLeft / paso));
    const centro = cantidad + (indice % cantidad);
    const ajuste = centro - indice;
    this.primeraAccesible.set(centro);
    if (!ajuste) return;

    // Las copias se ven iguales. Reubicar la pista aquí deja el mismo producto a la vista.
    const foco = carrusel.ownerDocument.activeElement;
    const enfocada = Array.from(carrusel.children).findIndex((tarjeta) => tarjeta.contains(foco));
    carrusel.scrollTo({ left: centro * paso, behavior: 'instant' });
    if (enfocada >= 0) {
      carrusel.children.item(enfocada + ajuste)?.querySelector('button')?.focus({
        preventScroll: true,
      });
    }
  }
}
