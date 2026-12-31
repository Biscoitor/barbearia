import test from 'node:test';
import assert from 'node:assert/strict';
import { SITE_CONFIG } from '../config/site';
import { MASTER_BARBERS, SERVICES } from '../data/barbershop';
import { formatBRL } from './shopLogic';
import { buildWhatsAppBookingUrl } from './whatsapp';

test('generic booking opens WhatsApp with a prepared Portuguese message', () => {
  const url = new URL(buildWhatsAppBookingUrl());

  assert.equal(url.origin, 'https://wa.me');
  assert.equal(url.pathname, `/${SITE_CONFIG.contact.whatsapp}`);
  assert.match(url.searchParams.get('text') ?? '', /gostaria de agendar um horário/);
  assert.match(url.searchParams.get('text') ?? '', /horários disponíveis/);
});

test('service booking includes the selected service, price, and duration', () => {
  const service = SERVICES.find((item) => item.id === 'srv-combo-bronx');
  assert.ok(service);

  const url = new URL(buildWhatsAppBookingUrl({ serviceId: service.id }));
  const message = url.searchParams.get('text') ?? '';

  assert.ok(message.includes(service.name));
  assert.ok(message.includes(formatBRL(service.price)));
  assert.ok(message.includes('75 min'));
});

test('barber booking includes the selected barber', () => {
  const barber = MASTER_BARBERS[0];
  const url = new URL(buildWhatsAppBookingUrl({ barberId: barber.id }));

  assert.ok(url.searchParams.get('text')?.includes(barber.name));
});

test('unknown service identifiers are reported instead of sending a generic request', () => {
  assert.throws(
    () => buildWhatsAppBookingUrl({ serviceId: 'missing-service' }),
    /Serviço de agendamento não encontrado/
  );
});
