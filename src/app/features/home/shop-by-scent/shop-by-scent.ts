import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { GRUPOS_PERFILES_OLFATIVOS } from '../../../data/perfiles-olfativos';
import { ProductoService } from '../../../services/producto.service';

@Component({
  selector: 'app-shop-by-scent',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './shop-by-scent.html',
  styleUrl: './shop-by-scent.css',
})
export class ShopByScent {
  private readonly perfilesDelCatalogo = new Set(
    inject(ProductoService)
      .getProductos()
      .filter((producto) => producto.visible)
      .flatMap((producto) => producto.detalle?.perfilesOlfativos ?? []),
  );

  protected readonly familias = GRUPOS_PERFILES_OLFATIVOS.filter((grupo) =>
    grupo.etiquetas.some((etiqueta) => this.perfilesDelCatalogo.has(etiqueta)),
  );
}
