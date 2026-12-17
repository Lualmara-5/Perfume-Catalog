export interface DetalleProducto {
  perfilesOlfativos?: string[];
  ocasiones?: string[];
  descripcion?: string;
}

export interface PerfumeCombo {
  marca: string;
  nombre: string;
  nombreCorto?: string;
  productoSlug?: string;
  detalle?: DetalleProducto;
}

export interface Producto {
  id: number;

  slug: string;

  codigo: string;

  nombre: string;

  categorias: string[];

  marcas: string[];

  perfumes?: PerfumeCombo[];

  precio: number;

  imagenes: string[];

  detalle?: DetalleProducto;

  ventas: number;

  nuevo: boolean;

  destacado: boolean;

  estado: 'activo' | 'agotado';

  visible: boolean;
}
