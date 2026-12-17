import { afterNextRender, Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { distinctUntilChanged, map } from 'rxjs';

import { Banner } from '../../features/catalogo/banner/banner';
import { Filters } from '../../features/catalogo/filters/filters';
import { ProductDetails } from '../../features/catalogo/product-details/product-details';
import { Toolbar } from '../../features/catalogo/toolbar/toolbar';
import { ProductList } from '../../features/catalogo/product-list/product-list';

import { Filtros, PRECIO_MAX_CATALOGO, PRECIO_MIN_CATALOGO } from '../../models/filtros.interface';
import { OrdenCatalogo } from '../../models/orden-catalogo.type';
import { Producto } from '../../models/producto.interface';
import { ProductoService } from '../../services/producto.service';

type FiltrosCatalogo = Omit<Filtros, 'precio'> & { precio?: Filtros['precio'] };

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [Banner, Filters, Toolbar, ProductList, ProductDetails],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.css',
})
export class Catalogo {
  private readonly ruta = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly tamanoPagina = 8;
  private readonly productos = inject(ProductoService).getProductos();
  private paginaActual = 1;
  private categoriaColeccion: string | null = null;

  orden: OrdenCatalogo = 'mas-vendidos';
  busqueda = '';
  filtrosActivos: FiltrosCatalogo | null = null;
  private productosFiltrados = this.ordenarProductos(this.productos);
  productosPagina = this.productosFiltrados.slice(0, this.tamanoPagina);
  readonly productoSeleccionado = signal<Producto | null>(null);

  constructor() {
    this.ruta.queryParamMap
      .pipe(
        map(parametros => {
          const categoria = parametros.get('categoria');
          return categoria === 'Hombre' || categoria === 'Mujer' ? categoria : null;
        }),
        distinctUntilChanged(),
        takeUntilDestroyed()
      )
      .subscribe(categoria => this.cambiarColeccion(categoria));

    if (this.categoriaColeccion !== null) {
      afterNextRender({
        write: () => window.scrollTo({ top: 0, behavior: 'instant' }),
      });
    }
  }

  get pagina(): number {
    return this.paginaActual;
  }

  get total(): number {
    return this.productosFiltrados.length;
  }

  get cantidadFiltrosActivos(): number {
    if (!this.filtrosActivos) {
      return 0;
    }

    const { categorias, marcas, precio } = this.filtrosActivos;
    const rangoModificado =
      precio && (precio.minimo !== PRECIO_MIN_CATALOGO || precio.maximo !== PRECIO_MAX_CATALOGO);
    return categorias.length + marcas.length + (rangoModificado ? 1 : 0);
  }

  get totalPaginas(): number {
    return Math.ceil(this.total / this.tamanoPagina);
  }

  get mensajeSinProductos(): string | undefined {
    const consulta = this.busqueda.trim();
    return consulta
      ? `No encontramos productos para “${consulta}”.`
      : undefined;
  }

  get opcionesPaginacion(): (number | 'salto-inicial' | 'salto-final')[] {
    const total = this.totalPaginas;
    if (total <= 5) {
      return Array.from({ length: total }, (_, indice) => indice + 1);
    }

    const primeraIntermedia = Math.max(2, Math.min(this.pagina - 1, total - 3));
    const ultimaIntermedia = primeraIntermedia + 2;
    const opciones: (number | 'salto-inicial' | 'salto-final')[] = [1];
    if (primeraIntermedia > 2) {
      opciones.push('salto-inicial');
    }
    opciones.push(primeraIntermedia, primeraIntermedia + 1, ultimaIntermedia);
    if (ultimaIntermedia < total - 1) {
      opciones.push('salto-final');
    }
    opciones.push(total);
    return opciones;
  }

  aplicarFiltros(filtros: FiltrosCatalogo | null): void {
    this.filtrosActivos = filtros;
    const coincidencias = filtros ? this.filtrarProductos(filtros) : this.productos;
    const palabras = this.normalizarBusqueda(this.busqueda).match(/\S+/g);
    const resultados = palabras
      ? coincidencias.filter((producto) => this.coincideBusqueda(producto, palabras))
      : coincidencias;
    this.productosFiltrados = this.ordenarProductos(resultados);
    this.paginaActual = 1;
    this.actualizarProductosPagina();
  }

  cambiarOrden(orden: OrdenCatalogo): void {
    if (orden === this.orden) {
      return;
    }

    this.orden = orden;
    this.aplicarFiltros(this.filtrosActivos);
  }

  cambiarBusqueda(busqueda: string): void {
    this.busqueda = busqueda;
    this.aplicarFiltros(this.filtrosActivos);
  }

  cambiarFiltros(filtros: Filtros | null): void {
    this.aplicarFiltros(filtros);

    if (filtros === null && this.ruta.snapshot.queryParamMap.has('categoria')) {
      this.categoriaColeccion = null;
      void this.router.navigate([], {
        relativeTo: this.ruta,
        queryParams: { categoria: null },
        queryParamsHandling: 'merge',
        preserveFragment: true,
        replaceUrl: true,
      });
    }
  }

  irAPagina(pagina: number, resultados?: HTMLElement): void {
    if (!Number.isInteger(pagina) || pagina < 1 || pagina > this.totalPaginas || pagina === this.pagina) {
      return;
    }

    this.paginaActual = pagina;
    this.actualizarProductosPagina();
    resultados?.focus({ preventScroll: true });
    resultados?.scrollIntoView({ block: 'start', behavior: 'instant' });
  }

  private get indiceInicio(): number {
    return (this.paginaActual - 1) * this.tamanoPagina;
  }

  private actualizarProductosPagina(): void {
    this.productosPagina = this.productosFiltrados.slice(
      this.indiceInicio,
      this.indiceInicio + this.tamanoPagina
    );
  }

  private cambiarColeccion(categoria: string | null): void {
    const categoriaAnterior = this.categoriaColeccion;
    const filtros = this.filtrosActivos;
    this.categoriaColeccion = categoria;

    if (categoria !== null) {
      this.aplicarFiltros({ marcas: [], ...filtros, categorias: [categoria] });
    } else if (categoriaAnterior !== null && filtros?.categorias.includes(categoriaAnterior)) {
      const categorias = filtros.categorias.filter(seleccion => seleccion !== categoriaAnterior);
      const quedanFiltros = categorias.length > 0 || filtros.marcas.length > 0 || !!filtros.precio;
      this.aplicarFiltros(quedanFiltros ? { ...filtros, categorias } : null);
    }
  }

  private filtrarProductos(filtros: FiltrosCatalogo): Producto[] {
    return this.productos.filter(producto => {
      const coincideCategoria =
        filtros.categorias.length === 0 ||
        producto.categorias.some(categoria => filtros.categorias.includes(categoria));
      const coincideMarca =
        filtros.marcas.length === 0 || producto.marcas.some(marca => filtros.marcas.includes(marca));
      const coincidePrecio =
        !filtros.precio ||
        (producto.precio >= filtros.precio.minimo && producto.precio <= filtros.precio.maximo);

      return coincideCategoria && coincideMarca && coincidePrecio;
    });
  }

  private coincideBusqueda(producto: Producto, palabras: string[]): boolean {
    const integrantes = producto.perfumes?.flatMap(({ nombre, marca }) => [nombre, marca]) ?? [];
    const texto = this.normalizarBusqueda(
      [producto.nombre, ...producto.marcas, ...integrantes].join(' '),
    );
    return palabras.every((palabra) => texto.includes(palabra));
  }

  private normalizarBusqueda(texto: string): string {
    return texto.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
  }

  private ordenarProductos(productos: readonly Producto[]): Producto[] {
    const ordenados = [...productos];

    switch (this.orden) {
      case 'mas-vendidos':
        return ordenados.sort((primero, segundo) => segundo.ventas - primero.ventas);
      case 'precio-asc':
        return ordenados.sort((primero, segundo) => primero.precio - segundo.precio);
      case 'precio-desc':
        return ordenados.sort((primero, segundo) => segundo.precio - primero.precio);
    }
  }
}
