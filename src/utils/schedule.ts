import { SITE_CONFIG } from '../config/site';

const { weekly, slotMinutes, daysAhead } = SITE_CONFIG.schedule;

/** Próximos dias em que a barbearia abre e ainda cabe um atendimento. */
export function getOpenDays(now: Date, durationMinutes: number): Date[] {
  return Array.from(
    { length: daysAhead },
    (_, i) => new Date(now.getFullYear(), now.getMonth(), now.getDate() + i)
  ).filter((day) => getTimeSlots(day, now, durationMinutes).length > 0);
}

/** Horários que começam depois de agora e terminam antes de fechar. */
export function getTimeSlots(
  day: Date,
  now: Date,
  durationMinutes: number
): string[] {
  const slots: string[] = [];
  for (const [open, close] of weekly[day.getDay()] ?? []) {
    for (
      let start = toMinutes(open);
      start + durationMinutes <= toMinutes(close);
      start += slotMinutes
    ) {
      const at = new Date(day);
      at.setHours(0, start, 0, 0);
      if (at > now) slots.push(toTime(start));
    }
  }
  return slots;
}

export function formatDay(day: Date): string {
  const weekday = day.toLocaleDateString('pt-BR', { weekday: 'long' });
  return `${weekday}, ${day.getDate()}/${day.getMonth() + 1}`;
}

/** Dia no formato usado pela agenda: 2027-01-09. */
export function toDayKey(day: Date): string {
  const pad = (value: number) => String(value).padStart(2, '0');
  return `${day.getFullYear()}-${pad(day.getMonth() + 1)}-${pad(day.getDate())}`;
}

export function fromDayKey(key: string): Date {
  return new Date(`${key}T00:00:00`);
}

function toMinutes(time: string): number {
  const [hours = 0, minutes = 0] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

function toTime(minutes: number): string {
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
}
