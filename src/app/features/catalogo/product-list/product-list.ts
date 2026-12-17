import { Component, Input, output } from '@angular/core';
import { ProductCard } from '../product-card/product-card';
import { Producto } from '../../../models/producto.interface';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [ProductCard],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  @Input() productos: Producto[] = [];
  @Input() mensajeVacio?: string;
  verDetalles = output<Producto>();
}
