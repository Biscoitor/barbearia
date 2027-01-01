import { SITE_CONFIG } from '../config/site';

/** Horários livres por dia: { '2027-01-09': ['09:00', '09:30'] }. */
export type FreeTimes = Record<string, string[]>;

export interface BookingRequest {
  servico: string;
  barbeiro: string;
  dia: string;
  hora: string;
  nome: string;
  telefone: string;
}

export type BookingResult =
  | { ok: true; barbeiro: string }
  | { ok: false; erro: 'ocupado' | 'limite' | 'dados' | 'falha' };

export async function fetchFreeTimes(
  serviceId: string,
  barberId: string
): Promise<FreeTimes> {
  const query = new URLSearchParams({ servico: serviceId, barbeiro: barberId });
  const response = await fetch(`${SITE_CONFIG.calendarApiUrl}?${query}`, {
    signal: AbortSignal.timeout(15000),
  });
  const data = (await response.json()) as { ok: boolean; dias?: FreeTimes };
  if (!data.ok || !data.dias) throw new Error('Agenda indisponível');
  return data.dias;
}

export async function createBooking(
  booking: BookingRequest
): Promise<BookingResult> {
  // Sem cabeçalho de JSON: o Apps Script não responde à checagem prévia do navegador.
  const response = await fetch(SITE_CONFIG.calendarApiUrl, {
    method: 'POST',
    body: JSON.stringify(booking),
    signal: AbortSignal.timeout(25000),
  });
  return (await response.json()) as BookingResult;
}
