import test from 'node:test';
import assert from 'node:assert/strict';
import { formatDay, getOpenDays, getTimeSlots } from './schedule';
import { buildWhatsAppBookingUrl } from './whatsapp';

const friday = new Date(2027, 0, 8, 14, 10);

test('slots skip past times and must finish before closing', () => {
  const today = new Date(2027, 0, 8);
  const slots = getTimeSlots(today, friday, 45);

  assert.equal(slots[0], '14:30');
  assert.equal(slots.at(-1), '18:00');
});

test('open days skip Sundays and a day that is already over', () => {
  const late = new Date(2027, 0, 8, 18, 45);
  const days = getOpenDays(late, 30);

  assert.equal(days[0]?.getDate(), 9);
  assert.equal(days[1]?.getDate(), 11);
  assert.ok(days.every((day) => day.getDay() !== 0));
});

test('booking request carries service, day, and time to WhatsApp', () => {
  const when = `${formatDay(new Date(2027, 0, 9))}, às 15:00`;
  const url = new URL(buildWhatsAppBookingUrl({ serviceId: 'srv-skin-fade', when }));
  const message = url.searchParams.get('text') ?? '';

  assert.match(message, /Degradê/);
  assert.match(message, /sábado, 9\/1, às 15:00\. Esse horário está livre\?/);
});
