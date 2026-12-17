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
  @Input() total = 0;
  @Input() orden: OrdenCatalogo = 'mas-vendidos';
  @Input() busqueda = '';
  @Input() filtrosAbiertos = false;
  @Input() cantidadFiltrosActivos = 0;
  @Output() ordenChange = new EventEmitter<OrdenCatalogo>();
  @Output() busquedaChange = new EventEmitter<string>();
  @Output() filtrosToggle = new EventEmitter<void>();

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

  limpiarBusqueda(campo: HTMLInputElement): void {
    this.busquedaChange.emit('');
    campo.focus();
  }
}
