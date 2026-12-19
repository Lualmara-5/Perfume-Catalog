import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { routes } from '../../app.routes';
import { Producto } from '../../models/producto.interface';
import { ProductoService } from '../../services/producto.service';
import { Catalogo } from './catalogo';

describe('Catalogo', () => {
  let fixture: ComponentFixture<Catalogo>;
  let catalogo: HTMLElement;
  let productos: Producto[];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Catalogo],
      providers: [
        provideRouter(routes),
        { provide: ProductoService, useValue: { getProductos: () => productos } },
      ],
    }).compileComponents();
  });

  function prepararProductos(cantidad: number, precios: Partial<Record<number, number>> = {}): void {
    productos = Array.from({ length: cantidad }, (_, index): Producto => {
      const id = index + 1;

      return {
        id,
        slug: `perfume-${id}`,
        codigo: `P${id}`,
        nombre: `Perfume ${id}`,
        categorias: [id % 5 === 0 ? 'Mujer' : 'Hombre'],
        marcas: [id === 3 ? 'Creed' : 'Dior'],
        precio: precios[id] ?? (id === 1 ? 74000 : 100000),
        imagenes: ['assets/images/catalogo/product-list/le-beau.webp'],
        ventas: 0,
        nuevo: false,
        destacado: false,
        estado: 'activo',
        visible: true,
      };
    });
  }

  function crearCatalogo(cantidad: number, precios?: Partial<Record<number, number>>): void {
    prepararProductos(cantidad, precios);
    montarCatalogo();
  }

  function montarCatalogo(): void {
    fixture = TestBed.createComponent(Catalogo);
    catalogo = fixture.nativeElement;
    fixture.detectChanges();
  }

  function leerContador(): string | undefined {
    return catalogo.querySelector('.results')?.textContent?.replace(/\s+/g, ' ').trim();
  }

  function leerProductos(): (string | undefined)[] {
    return Array.from(catalogo.querySelectorAll('.product-name'), (nombre) =>
      nombre.textContent?.trim(),
    );
  }

  function buscarFiltro(texto: string): HTMLInputElement | null | undefined {
    const etiqueta = Array.from(catalogo.querySelectorAll('app-filters label')).find(
      (label) => label.textContent?.trim() === texto,
    );
    return etiqueta?.querySelector<HTMLInputElement>('input[type="checkbox"]');
  }

  function seleccionarFiltro(texto: string): void {
    const campo = buscarFiltro(texto);
    expect(campo).toBeTruthy();
    campo?.click();
    fixture.detectChanges();
  }

  it('permite abrir el enlace de WhatsApp desde los detalles del producto', async () => {
    crearCatalogo(1);
    catalogo.querySelector<HTMLButtonElement>('.btn-details')!.click();
    fixture.detectChanges();
    await fixture.whenStable();

    const dialogo = catalogo.querySelector<HTMLDialogElement>('dialog[open]')!;
    const enlace = dialogo.querySelector<HTMLAnchorElement>('.details-actions a')!;
    const enlaceTarjeta = catalogo.querySelector<HTMLAnchorElement>('.btn-whatsapp')!;
    expect(enlace.href).toBe(enlaceTarjeta.href);

    let navegacionPermitida = false;
    dialogo.addEventListener('click', (evento) => {
      navegacionPermitida = !evento.defaultPrevented;
      evento.preventDefault();
    }, { once: true });

    enlace.click();
    expect(navegacionPermitida).toBeTrue();
    expect(dialogo.open).toBeTrue();
  });

  it('alterna entre el combo y la portada y las etiquetas de cada perfume', async () => {
    prepararProductos(2);
    const [combo, individual] = productos;
    individual.imagenes = ['assets/images/catalogo/product-list/le-beau-le-parfum.webp'];
    individual.detalle = {
      descripcion: 'Descripción de la ficha individual',
      perfilesOlfativos: ['Amaderado'],
    };
    combo.perfumes = [
      {
        marca: 'Marca uno',
        nombre: 'Perfume uno completo',
        nombreCorto: 'Uno',
        productoSlug: individual.slug,
        detalle: { descripcion: 'Descripción del combo', ocasiones: ['Día a día'] },
      },
      {
        marca: 'Marca dos',
        nombre: 'Perfume dos completo',
        nombreCorto: 'Dos',
        productoSlug: 'perfume-aun-no-publicado',
        detalle: { descripcion: 'Descripción del perfume dos' },
      },
    ];
    montarCatalogo();

    catalogo.querySelector<HTMLButtonElement>('.btn-details')!.click();
    fixture.detectChanges();
    await fixture.whenStable();

    const perfil = catalogo.querySelector('.details-perfume-profile')!;
    const portada = () => catalogo.querySelector('.details-cover img:not(.cover-out)');
    const enlace = catalogo.querySelector<HTMLAnchorElement>('.details-actions a')!;
    const pedidoCombo = enlace.href;
    const [resumen, primero, segundo] = catalogo.querySelectorAll<HTMLButtonElement>(
      '.details-perfume-selector button',
    );
    expect(resumen.getAttribute('aria-pressed')).toBe('true');
    expect(perfil.textContent).toContain('Perfume uno completo');
    expect(perfil.textContent).toContain('Perfume dos completo');
    expect(portada()?.getAttribute('src')).toBe(combo.imagenes[0]);

    perfil.querySelector<HTMLButtonElement>('.details-combo-list button')!.click();
    fixture.detectChanges();

    expect(primero.getAttribute('aria-pressed')).toBe('true');
    expect(document.activeElement).toBe(primero);
    expect(portada()?.getAttribute('src')).toBe(individual.imagenes[0]);
    expect(perfil.textContent).toContain('Descripción de la ficha individual');
    expect(perfil.querySelector('.details-tags li')?.textContent).toBe('Amaderado');
    expect(perfil.querySelector('.details-occasions li')?.textContent).toBe('Día a día');
    expect(perfil.textContent).not.toContain('Descripción del perfume dos');
    expect(enlace.href).toBe(pedidoCombo);

    segundo.click();
    fixture.detectChanges();

    expect(primero.getAttribute('aria-pressed')).toBe('false');
    expect(segundo.getAttribute('aria-pressed')).toBe('true');
    expect(portada()?.getAttribute('src')).toBe(combo.imagenes[0]);
    expect(perfil.textContent).toContain('Descripción del perfume dos');
    expect(perfil.textContent).not.toContain('Descripción de la ficha individual');

    resumen.click();
    fixture.detectChanges();

    expect(resumen.getAttribute('aria-pressed')).toBe('true');
    expect(perfil.textContent).toContain('Perfume uno completo');
    expect(portada()?.getAttribute('src')).toBe(combo.imagenes[0]);
  });

  for (const cantidad of [5, 6, 8]) {
    it(`muestra el total real cuando hay ${cantidad} productos`, () => {
      crearCatalogo(cantidad);

      expect(leerContador()).toBe(`${cantidad} Productos`);
      expect(leerProductos().length).toBe(cantidad);
      expect(catalogo.querySelector('.catalog-pagination')).toBeNull();
    });
  }

  it('muestra una segunda página parcial y permite regresar a la primera', () => {
    crearCatalogo(9);

    expect(leerContador()).toBe('9 Productos');
    expect(leerProductos().length).toBe(8);
    expect(catalogo.querySelector('[aria-current="page"]')?.textContent?.trim()).toBe('1');

    catalogo.querySelector<HTMLButtonElement>('[aria-label="Página 2"]')?.click();
    fixture.detectChanges();

    expect(leerContador()).toBe('9 Productos');
    expect(leerProductos()).toEqual(['Perfume 9']);
    expect(catalogo.querySelector('[aria-current="page"]')?.textContent?.trim()).toBe('2');
    expect(catalogo.querySelector<HTMLButtonElement>('.pagination-next')?.disabled).toBe(true);

    catalogo.querySelector<HTMLButtonElement>('.pagination-prev')?.click();
    fixture.detectChanges();

    expect(leerContador()).toBe('9 Productos');
    expect(catalogo.querySelector<HTMLButtonElement>('.pagination-prev')?.disabled).toBe(true);
  });

  it('busca por perfume y marca, combina filtros y vuelve a la primera página', () => {
    prepararProductos(9);
    Object.assign(productos[7], { nombre: 'Acqua Di Giò EDT', marcas: ['Giorgio Armani'] });
    Object.assign(productos[8], {
      nombre: 'Set Esencial',
      categorias: ['Hombre', 'Combo'],
      marcas: ['Dior', 'Giorgio Armani'],
      perfumes: [{ nombre: 'Acqua Di Giò EDT', marca: 'Giorgio Armani' }],
    });
    montarCatalogo();

    catalogo.querySelector<HTMLButtonElement>('.pagination-next')?.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.pagina).toBe(2);

    const campo = catalogo.querySelector<HTMLInputElement>('input[type="search"]')!;
    const buscar = (texto: string): void => {
      campo.value = texto;
      campo.dispatchEvent(new Event('input', { bubbles: true }));
      fixture.detectChanges();
    };

    buscar('  ACQUA di gio  ');
    expect(fixture.componentInstance.pagina).toBe(1);
    expect(leerProductos()).toEqual(['Acqua Di Giò EDT', 'Set Esencial']);
    expect(leerContador()).toBe('2 Productos');
    expect(catalogo.querySelector('.catalog-pagination')).toBeNull();

    seleccionarFiltro('Dior');
    expect(leerProductos()).toEqual(['Set Esencial']);
    buscar('giorgio armani');
    expect(leerProductos()).toEqual(['Set Esencial']);

    buscar('sin coincidencias');
    expect(leerContador()).toBe('0 Productos');
    expect(catalogo.querySelector('.product-list-empty')?.textContent).toContain(
      'No encontramos productos para “sin coincidencias”.',
    );

    catalogo.querySelector<HTMLButtonElement>('[aria-label="Borrar búsqueda"]')!.click();
    fixture.detectChanges();
    expect(campo.value).toBe('');
    expect(document.activeElement).toBe(campo);
    expect(buscarFiltro('Dior')?.checked).toBeTrue();
    expect(leerProductos()).toContain('Set Esencial');
    expect(leerProductos()).not.toContain('Acqua Di Giò EDT');
  });

  it('mantiene accesibles la primera y la última página en catálogos largos', () => {
    crearCatalogo(81);
    fixture.componentInstance.irAPagina(6);
    fixture.detectChanges();

    const opciones = Array.from(catalogo.querySelectorAll('.catalog-pagination button'))
      .map((boton) => boton.getAttribute('aria-label'));
    expect(opciones).toEqual([
      'Página anterior', 'Página 1', 'Página 5', 'Página 6', 'Página 7', 'Página 11', 'Página siguiente',
    ]);
    expect(catalogo.querySelectorAll('.pagination-gap').length).toBe(2);

    catalogo.querySelector<HTMLButtonElement>('[aria-label="Página 11"]')?.click();
    fixture.detectChanges();
    expect(leerProductos()).toEqual(['Perfume 81']);
  });

  it('ordena antes de paginar y conserva el orden al filtrar y limpiar', () => {
    prepararProductos(14, {
      1: 110000,
      2: 110000,
      5: 120000,
      10: 80000,
      13: 95000,
      14: 500000,
    });
    const ventas: Partial<Record<number, number>> = { 1: 50, 2: 5, 5: 10, 10: 10, 13: 20, 14: 100 };
    const ordenOriginal = [2, 1, 3, 4, 10, 5, 6, 7, 8, 9, 11, 12, 13, 14];
    productos = ordenOriginal.map((id) => ({ ...productos[id - 1], ventas: ventas[id] ?? 0 }));
    montarCatalogo();

    const selector = catalogo.querySelector<HTMLSelectElement>('#orden-catalogo')!;
    const seleccionarOrden = (orden: string): void => {
      selector.value = orden;
      selector.dispatchEvent(new Event('change', { bubbles: true }));
      fixture.detectChanges();
    };

    expect(selector.value).toBe('mas-vendidos');
    expect(leerProductos().slice(0, 6)).toEqual([
      'Perfume 14',
      'Perfume 1',
      'Perfume 13',
      'Perfume 10',
      'Perfume 5',
      'Perfume 2',
    ]);

    catalogo.querySelector<HTMLButtonElement>('.pagination-next')?.click();
    fixture.detectChanges();
    expect(leerContador()).toBe('14 Productos');
    expect(leerProductos()).toEqual([
      'Perfume 6', 'Perfume 7', 'Perfume 8', 'Perfume 9', 'Perfume 11', 'Perfume 12',
    ]);

    seleccionarOrden('precio-asc');
    expect(leerContador()).toBe('14 Productos');
    expect(leerProductos().slice(0, 2)).toEqual(['Perfume 10', 'Perfume 13']);
    expect(leerProductos().slice(-2)).toEqual(['Perfume 8', 'Perfume 9']);

    seleccionarOrden('precio-desc');
    expect(leerProductos().slice(0, 4)).toEqual([
      'Perfume 14',
      'Perfume 5',
      'Perfume 2',
      'Perfume 1',
    ]);

    seleccionarFiltro('Mujer');
    expect(selector.value).toBe('precio-desc');
    expect(leerContador()).toBe('2 Productos');
    expect(leerProductos()).toEqual(['Perfume 5', 'Perfume 10']);

    seleccionarOrden('precio-asc');
    expect(leerContador()).toBe('2 Productos');
    expect(leerProductos()).toEqual(['Perfume 10', 'Perfume 5']);

    catalogo.querySelector<HTMLButtonElement>('.clear-btn')?.click();
    fixture.detectChanges();
    expect(selector.value).toBe('precio-asc');
    expect(leerContador()).toBe('14 Productos');
    expect(leerProductos().slice(0, 2)).toEqual(['Perfume 10', 'Perfume 13']);

    seleccionarOrden('mas-vendidos');
    expect(leerProductos()[0]).toBe('Perfume 14');
    expect(productos.map((producto) => producto.id)).toEqual(ordenOriginal);
  });

  it('reinicia la página al filtrar y restaura todo el catálogo al limpiar', () => {
    crearCatalogo(14);
    fixture.componentInstance.irAPagina(2);
    fixture.detectChanges();

    seleccionarFiltro('Mujer');

    expect(fixture.componentInstance.pagina).toBe(1);
    expect(leerContador()).toBe('2 Productos');
    expect(leerProductos()).toEqual(['Perfume 5', 'Perfume 10']);

    seleccionarFiltro('Creed');

    expect(leerContador()).toBe('0 Productos');
    expect(leerProductos()).toEqual([]);
    expect(catalogo.querySelector('.catalog-pagination')).toBeNull();

    catalogo.querySelector<HTMLButtonElement>('.clear-btn')?.click();
    fixture.detectChanges();

    expect(fixture.componentInstance.pagina).toBe(1);
    expect(leerContador()).toBe('14 Productos');
    expect(leerProductos()[0]).toBe('Perfume 1');
  });

  it('conserva el rango aplicado al cambiar otros filtros con un precio inválido', async () => {
    crearCatalogo(14, { 3: 160000, 5: 130000, 11: 140000, 13: 220000 });
    await fixture.whenStable();

    const minimo = catalogo.querySelector<HTMLInputElement>('#precio-minimo')!;
    const maximo = catalogo.querySelector<HTMLInputElement>('#precio-maximo')!;

    minimo.value = '$ 130.000';
    minimo.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();
    expect(leerContador()).toBe('14 Productos');

    minimo.dispatchEvent(new FocusEvent('blur'));
    await fixture.whenStable();
    fixture.detectChanges();
    expect(leerProductos()).toEqual(['Perfume 3', 'Perfume 5', 'Perfume 11', 'Perfume 13']);

    catalogo.querySelector<HTMLElement>('.filters-header')?.click();
    fixture.detectChanges();
    maximo.focus();
    maximo.value = '200000';
    maximo.dispatchEvent(new Event('input', { bubbles: true }));
    maximo.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    await fixture.whenStable();
    fixture.detectChanges();
    expect(leerProductos()).toEqual(['Perfume 3', 'Perfume 5', 'Perfume 11']);
    expect(leerContador()).toBe('3 Productos');

    maximo.value = '120000';
    maximo.dispatchEvent(new Event('input', { bubbles: true }));
    maximo.dispatchEvent(new FocusEvent('blur'));
    await fixture.whenStable();
    fixture.detectChanges();

    expect(maximo.value).toContain('120');
    expect(maximo.getAttribute('aria-invalid')).toBe('true');
    expect(catalogo.querySelector('#precio-rango-error')?.textContent).toContain(
      'mayor o igual al mínimo',
    );
    expect(catalogo.querySelector('#precio-rango-vigente')?.textContent).toContain(
      'último rango válido',
    );

    seleccionarFiltro('Hombre');
    expect(leerProductos()).toEqual(['Perfume 3', 'Perfume 11']);
    expect(leerContador()).toBe('2 Productos');

    seleccionarFiltro('Creed');
    expect(leerProductos()).toEqual(['Perfume 3']);
    expect(leerContador()).toBe('1 Producto');

    maximo.value = '150.000';
    maximo.dispatchEvent(new Event('input', { bubbles: true }));
    maximo.dispatchEvent(new FocusEvent('blur'));
    await fixture.whenStable();
    fixture.detectChanges();
    expect(catalogo.querySelector('#precio-rango-error')).toBeNull();
    expect(leerProductos()).toEqual([]);
    expect(leerContador()).toBe('0 Productos');

    catalogo.querySelector<HTMLButtonElement>('[aria-label="Quitar filtro de precio"]')?.click();
    fixture.detectChanges();
    await fixture.whenStable();
    expect(leerProductos()).toEqual(['Perfume 3']);
    expect(minimo.value).toBe('$ 75.000');
    expect(maximo.value).toBe('$ 500.000');
    expect(buscarFiltro('Creed')?.checked).toBeTrue();
    expect(buscarFiltro('Hombre')?.checked).toBeTrue();

    catalogo.querySelector<HTMLButtonElement>('.clear-btn')?.click();
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(catalogo.querySelector('#precio-rango-error')).toBeNull();
    expect(maximo.getAttribute('aria-invalid')).toBeNull();
    expect(minimo.value).toBe('$ 75.000');
    expect(maximo.value).toBe('$ 500.000');
    expect(leerContador()).toBe('14 Productos');
  });

  const colecciones = [
    {
      nombre: 'Caballero',
      categoria: 'Hombre',
      otraCategoria: 'Mujer',
      esperados: ['Perfume 1', 'Perfume 2', 'Perfume 3', 'Perfume 4', 'Perfume 6'],
      contador: '5 Productos',
    },
    {
      nombre: 'Dama',
      categoria: 'Mujer',
      otraCategoria: 'Hombre',
      esperados: ['Perfume 5'],
      contador: '1 Producto',
    },
    {
      nombre: 'Unisex',
      categoria: 'Unisex',
      otraCategoria: 'Hombre',
      esperados: ['Perfume 7'],
      contador: '1 Producto',
    },
  ];

  for (const coleccion of colecciones) {
    it(`abre la colección de ${coleccion.nombre} desde el inicio y preselecciona su categoría`, async () => {
      prepararProductos(7);
      productos[6].categorias = ['Unisex'];
      const router = TestBed.inject(Router);
      const harness = await RouterTestingHarness.create('/');
      const enlace = harness.routeNativeElement?.querySelector<HTMLAnchorElement>(
        `a[aria-label="Ver colección de ${coleccion.nombre}"]`,
      );
      const ruta = `/catalogo?categoria=${coleccion.categoria}`;

      expect(enlace?.getAttribute('href')).toContain(ruta);
      enlace?.click();
      await harness.fixture.whenStable();
      harness.detectChanges();

      expect(router.url).toBe(ruta);
      catalogo = harness.routeNativeElement!;
      expect(buscarFiltro(coleccion.categoria)?.checked).toBe(true);
      expect(buscarFiltro(coleccion.otraCategoria)?.checked).toBe(false);
      expect(leerProductos()).toEqual(coleccion.esperados);
      expect(leerContador()).toBe(coleccion.contador);
    });
  }

  it('aplica la categoría de la URL directa y actualiza al cambiar los parámetros', async () => {
    prepararProductos(6);
    const harness = await RouterTestingHarness.create('/catalogo?categoria=Mujer');
    catalogo = harness.routeNativeElement!;

    expect(buscarFiltro('Mujer')?.checked).toBe(true);
    expect(buscarFiltro('Hombre')?.checked).toBe(false);
    expect(leerProductos()).toEqual(['Perfume 5']);

    await harness.navigateByUrl('/catalogo?categoria=Hombre', Catalogo);
    catalogo = harness.routeNativeElement!;
    expect(buscarFiltro('Mujer')?.checked).toBe(false);
    expect(buscarFiltro('Hombre')?.checked).toBe(true);
    expect(leerContador()).toBe('5 Productos');

    for (const parametro of ['?categoria=', '?categoria=desconocida', '']) {
      await harness.navigateByUrl('/catalogo?categoria=Hombre', Catalogo);
      await harness.navigateByUrl(`/catalogo${parametro}`, Catalogo);
      catalogo = harness.routeNativeElement!;

      expect(buscarFiltro('Hombre')?.checked).toBe(false);
      expect(buscarFiltro('Mujer')?.checked).toBe(false);
      expect(leerContador()).toBe('6 Productos');
    }
  });

  it('quita la categoría de la URL al limpiar y conserva los otros parámetros', async () => {
    prepararProductos(6);
    const router = TestBed.inject(Router);
    const harness = await RouterTestingHarness.create('/catalogo?categoria=Mujer&origen=inicio');
    catalogo = harness.routeNativeElement!;
    expect(leerProductos()).toEqual(['Perfume 5']);

    catalogo.querySelector<HTMLButtonElement>('.clear-btn')?.click();
    await harness.fixture.whenStable();
    harness.detectChanges();

    expect(router.url).toBe('/catalogo?origen=inicio');
    expect(buscarFiltro('Mujer')?.checked).toBe(false);
    expect(leerContador()).toBe('6 Productos');
  });

  it('abre una ocasión desde inicio, combina etiquetas y permite quitarla conservando otros filtros', async () => {
    prepararProductos(5, { 1: 100000 });
    productos[0].detalle = { ocasiones: ['Citas'] };
    productos[1].detalle = { ocasiones: ['Citas de noche'] };
    productos[2].detalle = { ocasiones: ['Oficina'] };
    const router = TestBed.inject(Router);
    const harness = await RouterTestingHarness.create('/');

    const enlace = harness.routeNativeElement?.querySelector<HTMLAnchorElement>(
      'a[href="/catalogo?ocasion=citas"]',
    );
    expect(enlace).toBeTruthy();
    enlace?.click();
    await harness.fixture.whenStable();
    harness.detectChanges();

    expect(router.url).toBe('/catalogo?ocasion=citas');
    catalogo = harness.routeNativeElement!;
    expect(buscarFiltro('Citas')?.checked).toBeTrue();
    expect(leerProductos()).toEqual(['Perfume 1', 'Perfume 2']);

    buscarFiltro('Oficina')?.click();
    await harness.fixture.whenStable();
    harness.detectChanges();
    expect(router.parseUrl(router.url).queryParamMap.getAll('ocasion')).toEqual(['citas', 'oficina']);
    expect(leerProductos()).toEqual(['Perfume 1', 'Perfume 2', 'Perfume 3']);

    buscarFiltro('Creed')?.click();
    catalogo.querySelector<HTMLButtonElement>('[aria-label="Quitar filtro de ocasión: Citas"]')?.click();
    await harness.fixture.whenStable();
    harness.detectChanges();
    expect(router.url).toBe('/catalogo?ocasion=oficina');
    expect(buscarFiltro('Citas')?.checked).toBeFalse();
    expect(buscarFiltro('Oficina')?.checked).toBeTrue();
    expect(buscarFiltro('Creed')?.checked).toBeTrue();
    expect(leerProductos()).toEqual(['Perfume 3']);

    catalogo.querySelector<HTMLButtonElement>('.clear-btn')?.click();
    await harness.fixture.whenStable();
    harness.detectChanges();
    expect(router.url).toBe('/catalogo');
    expect(leerContador()).toBe('5 Productos');
  });

  it('agrupa notas por perfil y permite combinarlo con ocasiones y quitarlo por separado', async () => {
    prepararProductos(5, { 1: 100000 });
    productos[0].detalle = { perfilesOlfativos: ['Cítrico'], ocasiones: ['Citas'] };
    productos[1].detalle = { perfilesOlfativos: ['Bergamota especiada'], ocasiones: ['Citas de noche'] };
    productos[2].detalle = { perfilesOlfativos: ['Bergamota'], ocasiones: ['Oficina'] };
    productos[3].detalle = { perfilesOlfativos: ['Floral'], ocasiones: ['Citas'] };

    const router = TestBed.inject(Router);
    const harness = await RouterTestingHarness.create('/');
    const enlace = harness.routeNativeElement?.querySelector<HTMLAnchorElement>(
      'a[href="/catalogo?perfil=citricos"]',
    );
    expect(enlace).toBeTruthy();
    enlace?.click();
    await harness.fixture.whenStable();
    harness.detectChanges();

    expect(router.url).toBe('/catalogo?perfil=citricos');
    catalogo = harness.routeNativeElement!;
    expect(buscarFiltro('Cítricos')?.checked).toBeTrue();
    expect(leerProductos()).toEqual(['Perfume 1', 'Perfume 2', 'Perfume 3']);

    buscarFiltro('Citas')?.click();
    await harness.fixture.whenStable();
    harness.detectChanges();
    expect(leerProductos()).toEqual(['Perfume 1', 'Perfume 2']);

    buscarFiltro('Florales')?.click();
    await harness.fixture.whenStable();
    harness.detectChanges();
    expect(router.parseUrl(router.url).queryParamMap.getAll('perfil')).toEqual(['citricos', 'florales']);
    expect(leerProductos()).toEqual(['Perfume 1', 'Perfume 2', 'Perfume 4']);

    catalogo.querySelector<HTMLButtonElement>('[aria-label="Quitar filtro de perfil: Cítricos"]')?.click();
    await harness.fixture.whenStable();
    harness.detectChanges();
    expect(router.parseUrl(router.url).queryParamMap.getAll('perfil')).toEqual(['florales']);
    expect(buscarFiltro('Citas')?.checked).toBeTrue();
    expect(buscarFiltro('Cítricos')?.checked).toBeFalse();
    expect(leerProductos()).toEqual(['Perfume 4']);
  });
});
