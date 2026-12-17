import { Producto } from '../models/producto.interface';

export const PRODUCTOS: Producto[] = [
    {
    id: 1,
    slug: 'le-beau-le-parfum',
    codigo: 'P001',
    nombre: 'Le Beau Le Parfum',
    categorias: ['Hombre'],
    marcas: ['Jean Paul Gaultier'],
    perfumes: undefined,
    precio: 130000,
    imagenes: [
        'assets/images/catalogo/product-list/le-beau-le-parfum.webp'
    ],
    detalle: {
        // Familia olfativa y notas: https://www.jeanpaulgaultier.com/ww/es/p/linea-le-beau-le-parfum/le-beau-le-parfum-eau-de-parfum-intenso-000000000065180318
        perfilesOlfativos: ['Amaderado', 'Ambarado', 'Coco'],
        descripcion: 'Acorde de madera de coco con haba tonka y sándalo, realzado por un toque fresco de jengibre.',
        // Ocasiones sugeridas: https://www.fragranceclick.co.uk/jean-paul-gaultier-le-beau-75ml-le-parfum.html
        ocasiones: ['Citas', 'Salidas de noche']
    },
    ventas: 0,
    nuevo: false,
    destacado: true,
    estado: 'activo',
    visible: true
    },


    {
    id: 2,
    slug: 'yum-yum',
    codigo: 'P002',
    nombre: 'Yum Yum',
    categorias: ['Mujer'],
    marcas: ['Armaf'],
    perfumes: undefined,
    precio: 150000,
    imagenes: [
        'assets/images/catalogo/product-list/yum-yum.webp'
    ],
    detalle: {
        // Notas y ocasiones: https://armaf.com/products/yum-yum-spr
        perfilesOlfativos: ['Frutal', 'Floral', 'Dulce'],
        descripcion: 'Cereza y frutos silvestres dan paso a rosa, flores blancas y vainilla, con un fondo empolvado.',
        ocasiones: ['Planes casuales', 'Citas de noche']
    },
    ventas: 0,
    nuevo: true,
    destacado: false,
    estado: 'activo',
    visible: true
    },


    {
    id: 3,
    slug: 'millesime-imperial',
    codigo: 'P003',
    nombre: 'Millésime Impérial',
    categorias: ['Unisex'],
    marcas: ['Creed'],
    perfumes: undefined,
    precio: 110000,
    imagenes: [
        'assets/images/catalogo/product-list/millesime-imperial.webp'
    ],
    detalle: {
        // Notas y ocasiones: https://www.creedfragrances.co.uk/products/millesime-imperial
        perfilesOlfativos: ['Cítrico', 'Marino', 'Amaderado'],
        descripcion: 'Bergamota y grosella negra sobre un acorde marino salado, con un fondo de cedro y sándalo.',
        ocasiones: ['Planes de día', 'Salidas de noche']
    },
    ventas: 0,
    nuevo: true,
    destacado: false,
    estado: 'activo',
    visible: true
    },

    
    {
    id: 4,
    slug: 'combo-sauvage-le-male-acqua',
    codigo: 'P004',
    nombre: 'Sauvage • Le Male • Acqua',
    categorias: ['Hombre', 'Combo'],
    marcas: ['Dior', 'Jean Paul Gaultier', 'Giorgio Armani'],
    perfumes: [
        {
            marca: "Dior",
            nombre: "Sauvage Eau de Parfum",
            nombreCorto: 'Sauvage',
            productoSlug: 'sauvage-eau-de-parfum'
        },
        {
            marca: "Jean Paul Gaultier",
            nombre: "Le Male Le Parfum",
            nombreCorto: 'Le Male',
            productoSlug: 'le-male-le-parfum'
        },
        {
            marca: "Giorgio Armani",
            nombre: "Acqua Di Giò EDT",
            nombreCorto: 'Acqua',
            productoSlug: 'acqua-di-gio-edt'
        }
    ],
    precio: 220000,
    imagenes: [
        'assets/images/catalogo/product-list/combo-sauvage-le-male-acqua.webp'
    ],
    ventas: 0,
    nuevo: true,
    destacado: false,
    estado: 'activo',
    visible: true
    },

    {
    id: 5,
    slug: 'le-beau',
    codigo: 'P005',
    nombre: 'Le Beau',
    categorias: ['Hombre'],
    marcas: ['Jean Paul Gaultier'],
    perfumes: undefined,
    precio: 120000,
    imagenes: [
        'assets/images/catalogo/product-list/le-beau.webp'
    ],
    detalle: {
        // Notas y ocasiones de Le Beau Eau de Toilette: https://www.jeanpaulgaultier.com/fr/fr/p/gamme-le-beau/le-beau-eau-de-toilette-000000000065132208
        perfilesOlfativos: ['Amaderado', 'Aromático', 'Coco'],
        descripcion: 'La bergamota abre con frescura cítrica, seguida de madera de coco y un fondo dulce de haba tonka.',
        ocasiones: ['Día a día', 'Salidas con amigos']
    },
    ventas: 0,
    nuevo: false,
    destacado: true,
    estado: 'activo',
    visible: true
    },

    {
    id: 6,
    slug: 'le-male-le-parfum',
    codigo: 'P006',
    nombre: 'Le Male Le Parfum',
    categorias: ['Hombre'],
    marcas: ['Jean Paul Gaultier'],
    precio: 140000,
    imagenes: [
        'assets/images/catalogo/product-list/le-male-le-parfum.webp'
    ],
    detalle: {
        // Notas y ocasiones: https://www.jeanpaulgaultier.com/mx/es/p/linea-le-male/le-male-le-parfum-eau-de-parfum-intenso-000000000065156533
        perfilesOlfativos: ['Cardamomo', 'Lavanda e iris', 'Vainilla'],
        descripcion: 'El cardamomo abre paso a lavanda e iris, con un fondo cálido de vainilla.',
        ocasiones: ['Cenas elegantes', 'Citas']
    },
    ventas: 0,
    nuevo: true,
    destacado: false,
    estado: 'activo',
    visible: true
    },

    {
    id: 7,
    slug: 'acqua-di-gio-edt',
    codigo: 'P007',
    nombre: 'Acqua Di Giò EDT',
    categorias: ['Hombre'],
    marcas: ['Giorgio Armani'],
    precio: 100000,
    imagenes: [
        'assets/images/catalogo/product-list/acqua-dio-gio-EDT.webp'
    ],
    detalle: {
        // Notas: https://www.giorgioarmanibeauty-usa.com/fragrances/mens-cologne/acqua-di-gio/acqua-di-gio-eau-de-toilette/A005.html
        perfilesOlfativos: ['Notas marinas', 'Bergamota', 'Cedro'],
        descripcion: 'Notas marinas frescas con bergamota cítrica y un fondo de cedro.',
        // Ocasiones: https://southbeachperfumes.com/blogs/the-fragrance-encyclopedia-by-south-beach-perfumes/acqua-di-gio-by-giorgio-armani-notes-longevity-review-complete-guide
        ocasiones: ['Día a día', 'Oficina']
    },
    ventas: 0,
    nuevo: true,
    destacado: false,
    estado: 'activo',
    visible: true
    },

    {
    id: 8,
    slug: 'sauvage-eau-de-parfum',
    codigo: 'P008',
    nombre: 'Sauvage Eau de Parfum',
    categorias: ['Hombre'],
    marcas: ['Dior'],
    precio: 100000,
    imagenes: [
        'assets/images/catalogo/product-list/sauvage-eau-de-parfum.webp'
    ],
    detalle: {
        // Notas: https://www.dior.com/en_us/beauty/products/sauvage-eau-de-parfum-F078522009.html
        perfilesOlfativos: ['Bergamota especiada', 'Vainilla'],
        descripcion: 'Bergamota fresca y especiada sobre un fondo cálido de vainilla.',
        // Ocasiones: https://www.ulta.com/p/sauvage-eau-de-parfum-xlsImpprod17941005
        ocasiones: ['Planes de día', 'Salidas de noche']
    },
    ventas: 0,
    nuevo: true,
    destacado: false,
    estado: 'activo',
    visible: true
    },

    {
    id: 9,
    slug: 'le-male-elixir',
    codigo: 'P009',
    nombre: 'Le Male Elixir',
    categorias: ['Hombre'],
    marcas: ['Jean Paul Gaultier'],
    precio: 140000,
    imagenes: [
        'assets/images/catalogo/product-list/jean-paul-le-male-exlixir.webp'
    ],
    detalle: {
        // Notas y ocasiones: https://www.jeanpaulgaultier.com/ww/es/p/linea-le-male/le-male-elixir-parfum-000000000065189084
        perfilesOlfativos: ['Ambarado', 'Aromático', 'Amaderado'],
        descripcion: 'Menta y lavanda al inicio, seguidas de haba tonka y benjuí con un toque de miel.',
        ocasiones: ['Citas de noche', 'Fiestas']
    },
    ventas: 0,
    nuevo: true,
    destacado: false,
    estado: 'activo',
    visible: true
    }
];
