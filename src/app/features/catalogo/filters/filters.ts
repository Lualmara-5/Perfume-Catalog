import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CurrencyInputDirective } from '../../../shared/directives/currency-input.directive';
import { CurrencyCopPipe } from '../../../shared/pipes/currency-cop.pipe';
import { CurrencyFormatter } from '../../../shared/utils/currency-formatter';
import { GRUPOS_OCASIONES } from '../../../data/ocasiones';
import { GRUPOS_PERFILES_OLFATIVOS } from '../../../data/perfiles-olfativos';
import { Filtros, PRECIO_MAX_CATALOGO, PRECIO_MIN_CATALOGO } from '../../../models/filtros.interface';

@Component({
  selector: 'app-filters',
  standalone: true,
  imports: [CommonModule, FormsModule, CurrencyInputDirective, CurrencyCopPipe],
  templateUrl: './filters.html',
  styleUrls: ['./filters.css', './filters-mobile.css'],
})
export class Filters {

  readonly PRECIO_MIN = PRECIO_MIN_CATALOGO;
  readonly PRECIO_MAX = PRECIO_MAX_CATALOGO;
  readonly gruposOcasiones = GRUPOS_OCASIONES;
  readonly gruposPerfiles = GRUPOS_PERFILES_OLFATIVOS;
  readonly categorias = ['Hombre', 'Mujer', 'Unisex', 'Combo'];
  readonly marcas = ['Jean Paul Gaultier', 'Giorgio Armani', 'Armaf', 'Dior', 'Creed'];

  precioBorrador: { minimo: number | null; maximo: number | null } = {
    minimo: this.PRECIO_MIN,
    maximo: this.PRECIO_MAX,
  };
  erroresPrecio: { minimo: string | null; maximo: string | null; rango: string | null } = {
    minimo: null,
    maximo: null,
    rango: null,
  };

  mostrarFiltros = false;

  @Output() filtrosChange = new EventEmitter<Filtros | null>();

  filtros: Filtros = this.crearFiltrosIniciales();

  @Input()
  set categoriasSeleccionadas(categorias: string[] | null) {
    this.filtros = { ...this.filtros, categorias: categorias ?? [] };
  }

  @Input()
  set ocasionesSeleccionadas(ocasiones: string[] | null) {
    this.filtros = { ...this.filtros, ocasiones: ocasiones ?? [] };
  }

  @Input()
  set perfilesSeleccionados(perfiles: string[] | null) {
    this.filtros = { ...this.filtros, perfiles: perfiles ?? [] };
  }

  @Input()
  set marcasSeleccionadas(marcas: string[] | null) {
    this.filtros = { ...this.filtros, marcas: marcas ?? [] };
  }

  @Input()
  set precioSeleccionado(seleccion: Filtros['precio'] | null) {
    const precio = seleccion ?? { minimo: this.PRECIO_MIN, maximo: this.PRECIO_MAX };
    if (precio.minimo === this.filtros.precio.minimo && precio.maximo === this.filtros.precio.maximo) {
      return;
    }
    this.filtros = { ...this.filtros, precio };
    this.precioBorrador = { ...precio };
    this.erroresPrecio = { minimo: null, maximo: null, rango: null };
  }

  private crearFiltrosIniciales(): Filtros {
    return {
      categorias: [],
      marcas: [],
      ocasiones: [],
      perfiles: [],
      precio: {
        minimo: this.PRECIO_MIN,
        maximo: this.PRECIO_MAX
      }
    };
  }

  /* Saber si agregamos o quitamos filtros */
  toggleCategoria(categoria: string): void {

    const categorias = this.filtros.categorias.includes(categoria)
      ? this.filtros.categorias.filter(c => c !== categoria)
      : [...this.filtros.categorias, categoria];

    this.filtros = {
      ...this.filtros,
      categorias
    };

    this.emitirFiltros();
  }

  toggleMarca(marca: string): void {

    const marcas = this.filtros.marcas.includes(marca)
      ? this.filtros.marcas.filter(m => m !== marca)
      : [...this.filtros.marcas, marca];

    this.filtros = {
      ...this.filtros,
      marcas
    };

    this.emitirFiltros();
  }

  toggleSeleccion(campo: 'ocasiones' | 'perfiles', slug: string): void {
    const actuales = this.filtros[campo];
    const seleccion = actuales.includes(slug)
      ? actuales.filter((valor) => valor !== slug)
      : [...actuales, slug];
    this.filtros = { ...this.filtros, [campo]: seleccion };
    this.emitirFiltros();
  }

  /* Emitir filtros */
  emitirFiltros(): void {
    this.filtrosChange.emit(this.filtros);
  }

  toggleFiltros(): void {
    this.mostrarFiltros = !this.mostrarFiltros;
  }

  validarPrecio(): void {
    const { minimo, maximo } = this.precioBorrador;
    const errorMinimo = this.errorDePrecio(minimo);
    const errorMaximo = this.errorDePrecio(maximo);
    this.erroresPrecio = { minimo: errorMinimo, maximo: errorMaximo, rango: null };

    if (minimo === null || maximo === null || errorMinimo || errorMaximo) {
      return;
    }

    if (maximo < minimo) {
      this.erroresPrecio.rango = 'El precio máximo debe ser mayor o igual al mínimo.';
      return;
    }

    if (minimo === this.filtros.precio.minimo && maximo === this.filtros.precio.maximo) {
      return;
    }

    this.filtros = { ...this.filtros, precio: { minimo, maximo } };
    this.emitirFiltros();
  }

  private errorDePrecio(valor: number | null): string | null {
    if (valor === null) {
      return 'Ingresa un precio.';
    }
    if (!Number.isSafeInteger(valor)) {
      return 'Ingresa un precio entero válido.';
    }
    if (valor < this.PRECIO_MIN || valor > this.PRECIO_MAX) {
      const minimo = CurrencyFormatter.format(this.PRECIO_MIN);
      const maximo = CurrencyFormatter.format(this.PRECIO_MAX);
      return `El precio debe estar entre ${minimo} y ${maximo}.`;
    }
    return null;
  }

  limpiarFiltros(): void {
    this.filtros = this.crearFiltrosIniciales();
    this.precioBorrador = { ...this.filtros.precio };
    this.erroresPrecio = { minimo: null, maximo: null, rango: null };
    this.filtrosChange.emit(null);
  }
}
