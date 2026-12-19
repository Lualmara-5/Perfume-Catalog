export const PRECIO_MIN_CATALOGO = 75000;
export const PRECIO_MAX_CATALOGO = 500000;

export interface Filtros {
  categorias: string[];

  marcas: string[];

  ocasiones: string[];

  perfiles: string[];

  precio: {
    minimo: number;
    maximo: number;
  };
}
