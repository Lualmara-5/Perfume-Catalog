import { Producto } from '../../models/producto.interface';
import { CurrencyFormatter } from './currency-formatter';

export const WHATSAPP_PHONE = '573106091050';

export function whatsappUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

export function pedidoProductoWhatsAppUrl({ nombre, marcas, precio, codigo }: Producto): string {
  const producto = marcas.length ? `${nombre} de ${marcas.join(', ')}` : nombre;
  const precioCop = CurrencyFormatter.format(precio);

  return whatsappUrl(
    `Hola, me gustaría pedir ${producto} por ${precioCop} COP (código ${codigo}). ¿Está disponible?`
  );
}
