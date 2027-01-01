import test from 'node:test';
import assert from 'node:assert/strict';
import { buildBookingMessage } from '../config/booking';
import { SITE_CONFIG } from '../config/site';
import { MASTER_BARBERS, PRODUCTS, SERVICES } from '../data/barbershop';
import { formatBRL } from './shopLogic';
import { buildWhatsAppBookingUrl, buildWhatsAppOrderUrl } from './whatsapp';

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

test('walk-in mode asks about the queue instead of booking a time', () => {
  const message = buildBookingMessage('o serviço *Degradê*', true);

  assert.match(message, /Degradê/);
  assert.match(message, /Como está o movimento agora/);
  assert.doesNotMatch(message, /agendar|horários/);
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

test('product order includes quantities, line totals, subtotal, and pickup request', () => {
  const firstProduct = PRODUCTS[0];
  const secondProduct = PRODUCTS[1];
  assert.ok(firstProduct);
  assert.ok(secondProduct);

  const url = new URL(
    buildWhatsAppOrderUrl([
      { productId: firstProduct.id, quantity: 2 },
      { productId: secondProduct.id, quantity: 1 },
    ])
  );
  const message = url.searchParams.get('text') ?? '';
  const total = firstProduct.price * 2 + secondProduct.price;

  assert.equal(url.origin, 'https://wa.me');
  assert.equal(url.pathname, `/${SITE_CONFIG.contact.whatsapp}`);
  assert.ok(message.includes(firstProduct.name));
  assert.ok(message.includes(`2 x ${formatBRL(firstProduct.price)}`));
  assert.ok(message.includes(secondProduct.name));
  assert.ok(message.includes(`Total dos produtos: ${formatBRL(total)}`));
  assert.match(message, /combinar a retirada/);
});

test('product order reports missing products and invalid quantities', () => {
  const product = PRODUCTS[0];
  assert.ok(product);

  assert.throws(
    () => buildWhatsAppOrderUrl([{ productId: 'missing-product', quantity: 1 }]),
    /Produto do pedido não encontrado/
  );
  assert.throws(
    () =>
      buildWhatsAppOrderUrl([
        { productId: product.id, quantity: 0 },
      ]),
    /Quantidade inválida/
  );
});
