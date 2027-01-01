import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { SITE_CONFIG } from '../config/site';
import { MASTER_BARBERS, SERVICES } from '../data/barbershop';

const code = readFileSync(
  new URL('../../google-agenda/Codigo.gs', import.meta.url),
  'utf8'
);

// Quinta, 7/1/2027, 10h no Maranhão.
const now = new Date('2027-01-07T10:00:00-03:00');

/** Executa o código do Apps Script com uma agenda em memória. */
function load() {
  const calendars = new Map<string, any[]>();
  const props = new Map<string, string>();
  const cache = new Map<string, string>();
  const calendar = (id: string) => ({
    getId: () => id,
    getEvents: (from: Date, to: Date) =>
      calendars.get(id)!.filter((e) => e.start < to && e.end > from),
    createEvent: (title: string, start: Date, end: Date) => {
      const tags = new Map<string, string>();
      const event = {
        title,
        start,
        end,
        getStartTime: () => start,
        getEndTime: () => end,
        getTag: (key: string) => tags.get(key) ?? null,
        setTag: (key: string, value: string) => tags.set(key, value),
      };
      calendars.get(id)!.push(event);
      return event;
    },
  });
  const context: any = vm.createContext({
    Date,
    console,
    CalendarApp: {
      createCalendar: (name: string) => {
        calendars.set(name, []);
        return calendar(name);
      },
      getCalendarById: (id: string) => (calendars.has(id) ? calendar(id) : null),
    },
    PropertiesService: {
      getScriptProperties: () => ({
        getProperty: (key: string) => props.get(key) ?? null,
        setProperty: (key: string, value: string) => props.set(key, value),
      }),
    },
    CacheService: {
      getScriptCache: () => ({
        get: (key: string) => cache.get(key) ?? null,
        put: (key: string, value: string) => cache.set(key, value),
      }),
    },
    LockService: {
      getScriptLock: () => ({ waitLock() {}, releaseLock() {} }),
    },
  });
  vm.runInContext(code, context);
  context.configurar();
  return { api: context, calendars };
}

const booking = {
  servico: 'srv-skin-fade',
  barbeiro: 'brb-lucas',
  dia: '2027-01-09',
  hora: '14:00',
  nome: 'João Teste',
  telefone: '(99) 90000-0001',
};

const plain = (value: unknown) => JSON.parse(JSON.stringify(value));

test('script settings match the site services, barbers, and hours', () => {
  const { api } = load();
  assert.deepEqual(
    plain(api.SERVICOS),
    Object.fromEntries(
      SERVICES.map((s) => [s.id, { nome: s.name, minutos: s.durationMinutes }])
    )
  );
  assert.deepEqual(
    plain(api.BARBEIROS),
    Object.fromEntries(MASTER_BARBERS.map((b) => [b.id, b.name]))
  );
  assert.deepEqual(plain(api.HORARIOS), plain(SITE_CONFIG.schedule.weekly));
  assert.equal(api.INTERVALO_MINUTOS, SITE_CONFIG.schedule.slotMinutes);
  assert.equal(api.DIAS_A_FRENTE, SITE_CONFIG.schedule.daysAhead);
});

test('a booking lands on the calendar and blocks overlapping times', () => {
  const { api, calendars } = load();
  assert.deepEqual(plain(api.marcar(booking, now)), { ok: true, barbeiro: 'brb-lucas' });

  const event = calendars.get('Barbearia Cobogó - Lucas Ferreira')![0];
  assert.equal(event.title, 'Degradê - João Teste');
  assert.equal(event.start.toISOString(), '2027-01-09T17:00:00.000Z');
  assert.equal(event.end - event.start, 45 * 60000);

  const free = api.horariosLivres('srv-skin-fade', 'brb-lucas', now)['2027-01-09'];
  for (const hour of ['13:30', '14:00', '14:30']) assert.ok(!free.includes(hour), hour);
  for (const hour of ['13:00', '15:00']) assert.ok(free.includes(hour), hour);

  const again = api.marcar({ ...booking, telefone: '99900000002' }, now);
  assert.equal(again.erro, 'ocupado');
});

test('no preference uses another free barber until all are busy', () => {
  const { api } = load();
  const used = [1, 2, 3, 4].map(
    (n) => api.marcar({ ...booking, barbeiro: '', telefone: `9990000000${n}` }, now).barbeiro
  );
  assert.equal(new Set(used).size, 4);
  const full = api.marcar({ ...booking, barbeiro: '', telefone: '99900000005' }, now);
  assert.equal(full.erro, 'ocupado');
});

test('an all-day event closes the day', () => {
  const { api } = load();
  api.agenda('brb-lucas').createEvent(
    'Folga',
    new Date('2027-01-09T00:00:00-03:00'),
    new Date('2027-01-10T00:00:00-03:00')
  );
  const free = api.horariosLivres('srv-skin-fade', 'brb-lucas', now);
  assert.equal(free['2027-01-09'].length, 0);
});

test('rejects bad data, past or closed times, and too many bookings', () => {
  const { api } = load();
  const error = (change: object) => api.marcar({ ...booking, ...change }, now).erro;

  assert.equal(error({ nome: ' ' }), 'dados');
  assert.equal(error({ telefone: '123' }), 'dados');
  assert.equal(error({ dia: '2027-01-07', hora: '09:00' }), 'ocupado');
  assert.equal(error({ dia: '2027-01-10' }), 'ocupado');
  assert.equal(error({ hora: '18:30' }), 'ocupado');
  assert.equal(error({ dia: '2027-03-01' }), 'ocupado');
  assert.throws(() => error({ servico: 'toString' }));

  assert.equal(error({}), undefined);
  assert.equal(error({ hora: '15:00' }), undefined);
  assert.equal(error({ hora: '16:00' }), 'limite');
});
