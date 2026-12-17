import {
  afterNextRender,
  Component,
  computed,
  ElementRef,
  inject,
  input,
  output,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';

import { PerfumeCombo, Producto } from '../../../models/producto.interface';
import { ProductoService } from '../../../services/producto.service';
import { CurrencyCopPipe } from '../../../shared/pipes/currency-cop.pipe';
import { pedidoProductoWhatsAppUrl } from '../../../shared/utils/whatsapp';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CurrencyCopPipe],
  templateUrl: './product-details.html',
  styleUrls: [
    './product-details.css',
    './product-details-cover.css',
    './product-details-combo.css',
  ],
})
export class ProductDetails {
  readonly producto = input.required<Producto>();
  readonly cerrado = output<void>();
  readonly pedidoWhatsAppUrl = computed(() => pedidoProductoWhatsAppUrl(this.producto()));

  readonly seleccionPerfume = signal<PerfumeCombo | null>(null);
  readonly perfumeActivo = computed(() => {
    const perfumes = this.producto().perfumes;
    const seleccion = this.seleccionPerfume();
    return seleccion && perfumes?.includes(seleccion) ? seleccion : null;
  });

  private readonly productos = inject(ProductoService).getProductos();
  readonly fichaPerfumeActivo = computed(() => {
    const slug = this.perfumeActivo()?.productoSlug;
    return slug
      ? this.productos.find((producto) => producto.slug === slug)
      : undefined;
  });

  readonly detallePerfumeActivo = computed(() => ({
    ...this.perfumeActivo()?.detalle,
    ...this.fichaPerfumeActivo()?.detalle,
  }));

  private readonly dialogo = viewChild.required<ElementRef<HTMLDialogElement>>('dialogo');
  private readonly opcionesPerfume = viewChildren<ElementRef<HTMLButtonElement>>('opcionPerfume');

  constructor() {
    afterNextRender(() => this.dialogo().nativeElement.showModal());
  }

  seleccionarDesdeResumen(perfume: PerfumeCombo, indice: number): void {
    this.opcionesPerfume()[indice]?.nativeElement.focus();
    this.seleccionPerfume.set(perfume);
  }

  cerrarDesdeFondo(evento: MouseEvent): void {
    if (evento.target === this.dialogo().nativeElement) {
      void this.cerrarModal();
    }
  }

  cancelar(evento: Event): void {
    evento.preventDefault();
    void this.cerrarModal();
  }

  async cerrarModal(): Promise<void> {
    const dialogo = this.dialogo().nativeElement;
    if (!dialogo.open || dialogo.classList.contains('details-closing')) {
      return;
    }

    dialogo.classList.add('details-closing');
    await Promise.allSettled(dialogo.getAnimations().map((animacion) => animacion.finished));
    dialogo.close();
  }
}
