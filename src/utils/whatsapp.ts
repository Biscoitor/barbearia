import { MASTER_BARBERS, SERVICES } from '../data/barbershop';
import { SITE_CONFIG } from '../config/site';
import { formatBRL } from './shopLogic';

interface WhatsAppBookingOptions {
  serviceId?: string;
  barberId?: string;
}

export function buildWhatsAppBookingUrl({
  serviceId,
  barberId,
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
  const request = appointmentDetails || 'um horário';
  const message =
    `Olá! Vim pelo site da ${SITE_CONFIG.brandName} e gostaria de agendar ${request}. ` +
    'Pode me informar os horários disponíveis?';

  return `https://wa.me/${SITE_CONFIG.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}
