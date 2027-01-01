import { MASTER_BARBERS, PRODUCTS, SERVICES } from '../data/barbershop';
import { buildBookingMessage } from '../config/booking';
import { SITE_CONFIG } from '../config/site';
import type { CartItem } from '../types/barbershop';
import { formatBRL } from './shopLogic';

interface WhatsAppBookingOptions {
  serviceId?: string;
  barberId?: string;
  /** Dia e horário pedidos, já escritos por extenso. */
  when?: string;
}

export function buildWhatsAppBookingUrl({
  serviceId,
  barberId,
  when,
}: WhatsAppBookingOptions = {}): string {
  const service = serviceId
    ? SERVICES.find((item) => item.id === serviceId)
    : undefined;
  const barber = barberId
    ? MASTER_BARBERS.find((item) => item.id === barberId)
    : undefined;

  if (serviceId && !service) {
    throw new Error(`Serviço de agendamento não encontrado: ${serviceId}`);
  }

  if (barberId && !barber) {
    throw new Error(`Barbeiro de agendamento não encontrado: ${barberId}`);
  }

  const serviceDetails = service
    ? `o serviço *${service.name}* (${formatBRL(service.price)}, ${service.durationMinutes} min)`
    : '';
  const barberDetails = barber ? `com o barbeiro *${barber.name}*` : '';
  const appointmentDetails = [serviceDetails, barberDetails]
    .filter(Boolean)
    .join(' ');
  const message = buildBookingMessage(
    appointmentDetails,
    undefined,
    when
  );

  return `https://wa.me/${SITE_CONFIG.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppOrderUrl(items: CartItem[]): string {
  if (items.length === 0) {
    throw new Error('Não é possível enviar um pedido sem produtos.');
  }

  const productMap = new Map(PRODUCTS.map((product) => [product.id, product]));
  const orderLines = items.map((item) => {
    const product = productMap.get(item.productId);
    if (!product) {
      throw new Error(`Produto do pedido não encontrado: ${item.productId}`);
    }
    if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
      throw new Error(`Quantidade inválida para o produto: ${product.name}`);
    }

    const lineTotal = product.price * item.quantity;
    return `• ${product.name} (${product.volume}) — ${item.quantity} x ${formatBRL(product.price)} = ${formatBRL(lineTotal)}`;
  });

  const total = items.reduce((sum, item) => {
    const product = productMap.get(item.productId);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  const message =
    `Olá! Vim pelo site da ${SITE_CONFIG.brandName} e gostaria de fazer este pedido para retirada na barbearia:\n\n` +
    `${orderLines.join('\n')}\n\n` +
    `*Total dos produtos: ${formatBRL(total)}*\n\n` +
    'Pode confirmar a disponibilidade e combinar a retirada?';

  return `https://wa.me/${SITE_CONFIG.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}
