import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { GRUPOS_OCASIONES } from '../../../data/ocasiones';
import { ProductoService } from '../../../services/producto.service';

@Component({
  selector: 'app-shop-by-occasion',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './shop-by-occasion.html',
  styleUrl: './shop-by-occasion.css',
})
export class ShopByOccasion {
  private readonly ocasionesDelCatalogo = new Set(
    inject(ProductoService)
      .getProductos()
      .filter((producto) => producto.visible)
      .flatMap((producto) => producto.detalle?.ocasiones ?? []),
  );

  protected readonly ocasiones = GRUPOS_OCASIONES.filter((grupo) =>
    grupo.etiquetas.some((etiqueta) => this.ocasionesDelCatalogo.has(etiqueta)),
  );
}
