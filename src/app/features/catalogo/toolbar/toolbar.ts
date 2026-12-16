import { Component, EventEmitter, Input, Output } from '@angular/core';
import type { OrdenCatalogo } from '../../../models/orden-catalogo.type';

@Component({
  selector: 'app-toolbar',
  standalone: true,
  imports: [],
  templateUrl: './toolbar.html',
  styleUrl: './toolbar.css',
})
export class Toolbar {
  @Input() inicio = 0;
  @Input() fin = 0;
  @Input() total = 0;
  @Input() orden: OrdenCatalogo = 'mas-vendidos';
  @Output() ordenChange = new EventEmitter<OrdenCatalogo>();

  readonly opcionesOrden: ReadonlyArray<{ valor: OrdenCatalogo; texto: string }> = [
    { valor: 'mas-vendidos', texto: 'Más vendidos' },
    { valor: 'precio-asc', texto: 'Precio de menor a mayor' },
    { valor: 'precio-desc', texto: 'Precio de mayor a menor' },
  ];

  seleccionarOrden(valor: string): void {
    const opcion = this.opcionesOrden.find((opcion) => opcion.valor === valor);
    if (opcion) {
      this.ordenChange.emit(opcion.valor);
    }
  }
}
