// Las tarjetas agrupan perfiles y notas que ya figuran en detalle.perfilesOlfativos.
export const GRUPOS_PERFILES_OLFATIVOS = [
  {
    slug: 'citricos',
    nombre: 'Cítricos',
    descripcion: 'Bergamota y frescura',
    etiquetas: ['Cítrico', 'Bergamota', 'Bergamota especiada'],
  },
  {
    slug: 'amaderados',
    nombre: 'Amaderados',
    descripcion: 'Cedro y sándalo',
    etiquetas: ['Amaderado', 'Cedro'],
  },
  {
    slug: 'florales',
    nombre: 'Florales',
    descripcion: 'Rosa e iris',
    etiquetas: ['Floral', 'Lavanda e iris'],
  },
  {
    slug: 'dulces',
    nombre: 'Dulces',
    descripcion: 'Vainilla y acordes golosos',
    etiquetas: ['Dulce', 'Vainilla'],
  },
  {
    slug: 'acuaticos',
    nombre: 'Acuáticos',
    descripcion: 'Acordes marinos y salinos',
    etiquetas: ['Marino', 'Notas marinas'],
  },
  {
    slug: 'ambarados',
    nombre: 'Ambarados',
    descripcion: 'Resinas y notas cálidas',
    etiquetas: ['Ambarado'],
  },
] as const;
