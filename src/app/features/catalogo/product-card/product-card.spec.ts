import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Producto } from '../../../models/producto.interface';
import { ProductCard } from './product-card';

describe('ProductCard', () => {
  let fixture: ComponentFixture<ProductCard>;
  const producto: Producto = {
    id: 4,
    slug: 'combo-sauvage-le-male-acqua',
    codigo: 'P004',
    nombre: 'Sauvage • Le Male • Acqua',
    categorias: ['Hombre', 'Combo'],
    marcas: ['Dior', 'Jean Paul Gaultier', 'Giorgio Armani'],
    precio: 220000,
    imagenes: ['assets/images/catalogo/product-list/combo-sauvage-le-male-acqua.webp'],
    ventas: 0,
    nuevo: true,
    destacado: false,
    estado: 'activo',
    visible: true,
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductCard],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductCard);
    fixture.componentRef.setInput('producto', producto);
    fixture.detectChanges();
  });

  it('incluye el destino y los datos completos del combo en el enlace de WhatsApp', () => {
    const tarjeta: HTMLElement = fixture.nativeElement;
    const enlace = tarjeta.querySelector<HTMLAnchorElement>('a.btn-whatsapp');
    const destino = new URL(enlace?.getAttribute('href') ?? '', document.baseURI);
    const mensaje = destino.searchParams.get('text') ?? '';

    expect(destino.origin).toBe('https://wa.me');
    expect(destino.pathname).toBe('/573106091050');
    expect(mensaje).toContain(producto.nombre);
    for (const marca of producto.marcas) {
      expect(mensaje).toContain(marca);
    }
    expect(mensaje).toContain(producto.codigo);
    expect(mensaje).toContain('$ 220.000 COP');
  });
});
