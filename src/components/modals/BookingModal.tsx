import { useEffect, useState, type FC } from 'react';
import { CalendarCheck, LoaderCircle, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { MASTER_BARBERS, SERVICES } from '@/data/barbershop';
import {
  createBooking,
  fetchFreeTimes,
  type FreeTimes,
} from '@/utils/calendarApi';
import { formatBRL } from '@/utils/shopLogic';
import {
  formatDay,
  fromDayKey,
  getOpenDays,
  getTimeSlots,
  toDayKey,
} from '@/utils/schedule';
import { buildWhatsAppBookingUrl } from '@/utils/whatsapp';
import { Button } from '@/components/ui/Button';
import { ModalShell } from '@/components/ui/ModalShell';

interface BookingModalProps {
  initialServiceId?: string;
  initialBarberId?: string;
  onClose: () => void;
}

const chipClass = (selected: boolean) =>
  `min-h-11 shrink-0 cursor-pointer rounded-xl border px-3 text-[14px] font-semibold transition-colors ${
    selected
      ? 'border-[#B83B3E] bg-[#B83B3E] text-white'
      : 'border-white/15 bg-[#111] text-[#D0D0D0] hover:border-[#B83B3E]'
  }`;

const labelClass = 'mb-2 block text-[14px] font-semibold text-[#EEEEEE]';

export const BookingModal: FC<BookingModalProps> = ({
  initialServiceId,
  initialBarberId,
  onClose,
}) => {
  const [now] = useState(() => new Date());
  const [serviceId, setServiceId] = useState(
    initialServiceId ?? SERVICES[0]?.id ?? ''
  );
  const [barberId, setBarberId] = useState(initialBarberId ?? '');
  const [dayKey, setDayKey] = useState('');
  const [time, setTime] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notice, setNotice] = useState('');
  const [sending, setSending] = useState(false);
  const [booked, setBooked] = useState<{ when: string; barber: string } | null>(
    null
  );

  // Com a agenda do Google ligada, os horários vêm dela. Se ela falhar, o
  // pedido volta a ser pelo WhatsApp.
  const [live, setLive] = useState(Boolean(SITE_CONFIG.calendarApiUrl));
  const [freeTimes, setFreeTimes] = useState<FreeTimes | null>(null);
  const [reload, setReload] = useState(0);

  useEffect(() => {
    if (!live) return;
    let current = true;
    setFreeTimes(null);
    fetchFreeTimes(serviceId, barberId)
      .then((times) => current && setFreeTimes(times))
      .catch(() => {
        if (!current) return;
        setLive(false);
        setNotice(
          'A agenda não respondeu agora. Você pode pedir o horário pelo WhatsApp.'
        );
      });
    return () => {
      current = false;
    };
  }, [live, serviceId, barberId, reload]);

  const duration =
    SERVICES.find((service) => service.id === serviceId)?.durationMinutes ?? 0;
  const loading = live && !freeTimes;
  const days = live
    ? Object.entries(freeTimes ?? {})
        .filter(([, times]) => times.length > 0)
        .map(([key]) => fromDayKey(key))
    : getOpenDays(now, duration);
  const day = days.find((item) => toDayKey(item) === dayKey) ?? days[0];
  const slots = !day
    ? []
    : live
      ? (freeTimes?.[toDayKey(day)] ?? [])
      : getTimeSlots(day, now, duration);
  // Trocar o serviço ou o dia pode tirar o horário escolhido da lista.
  const selectedTime = slots.includes(time) ? time : '';
  const when = day && selectedTime ? `${formatDay(day)}, às ${selectedTime}` : '';

  const openWhatsApp = () => {
    window.open(
      buildWhatsAppBookingUrl({
        serviceId,
        barberId: barberId || undefined,
        when,
      }),
      '_blank',
      'noopener,noreferrer'
    );
    onClose();
  };

  const bookOnCalendar = async () => {
    if (!day || !selectedTime || sending) return;
    if (name.trim().length < 2 || !/^\d{10,11}$/.test(phone.replace(/\D/g, ''))) {
      setNotice('Preencha seu nome e o WhatsApp com DDD.');
      return;
    }
    setNotice('');
    setSending(true);
    try {
      const result = await createBooking({
        servico: serviceId,
        barbeiro: barberId,
        dia: toDayKey(day),
        hora: selectedTime,
        nome: name,
        telefone: phone,
      });
      if (result.ok) {
        const barber = MASTER_BARBERS.find((item) => item.id === result.barbeiro);
        setBooked({ when, barber: barber?.name ?? '' });
      } else if (result.erro === 'ocupado') {
        setNotice('Esse horário acabou de ser ocupado. Escolha outro.');
        setReload((count) => count + 1);
      } else if (result.erro === 'limite') {
        setLive(false);
        setNotice('Para marcar mais horários, fale com a barbearia no WhatsApp.');
      } else if (result.erro === 'dados') {
        setNotice('Confira seu nome e o WhatsApp com DDD.');
      } else {
        throw new Error(result.erro);
      }
    } catch {
      // A marcação pode ter entrado mesmo sem resposta: não prometer nem negar.
      setLive(false);
      setNotice(
        'Não deu para confirmar a marcação. Pergunte pelo WhatsApp se o horário ficou marcado.'
      );
    } finally {
      setSending(false);
    }
  };

  if (booked) {
    const service = SERVICES.find((item) => item.id === serviceId);
    return (
      <ModalShell isOpen onClose={onClose} title="HORÁRIO MARCADO">
        <div role="status" className="space-y-5 text-center">
          <CalendarCheck
            className="mx-auto h-12 w-12 text-[#F06A5B]"
            aria-hidden="true"
          />
          <div className="text-[16px] leading-relaxed text-[#D0D0D0]">
            <p className="text-[18px] font-bold text-white first-letter:uppercase">
              {booked.when}
            </p>
            <p>
              {service?.name}
              {booked.barber && ` com ${booked.barber}`}
            </p>
            <p>{SITE_CONFIG.address.streetWithDistrict}</p>
          </div>
          <p className="text-[14px] text-[#A0A0A0]">
            Precisa mudar ou cancelar? Avise a barbearia pelo WhatsApp.
          </p>
          <Button onClick={onClose} className="w-full">
            Pronto
          </Button>
        </div>
      </ModalShell>
    );
  }

  return (
    <ModalShell isOpen onClose={onClose} title={live ? 'MARCAR HORÁRIO' : 'PEDIR HORÁRIO'}>
      <div className="space-y-5">
        <div>
          <label htmlFor="booking-service" className={labelClass}>
            Serviço
          </label>
          <select
            id="booking-service"
            value={serviceId}
            onChange={(event) => setServiceId(event.target.value)}
            className="bronx-input"
          >
            {SERVICES.map((service) => (
              <option key={service.id} value={service.id}>
                {service.name} · {formatBRL(service.price)}
              </option>
            ))}
          </select>
        </div>

        {MASTER_BARBERS.length > 1 && (
          <div>
            <label htmlFor="booking-barber" className={labelClass}>
              Barbeiro
            </label>
            <select
              id="booking-barber"
              value={barberId}
              onChange={(event) => setBarberId(event.target.value)}
              className="bronx-input"
            >
              <option value="">Sem preferência</option>
              {MASTER_BARBERS.map((barber) => (
                <option key={barber.id} value={barber.id}>
                  {barber.name}
                </option>
              ))}
            </select>
          </div>
        )}

        <div role="group" aria-labelledby="booking-day-label">
          <p id="booking-day-label" className={labelClass}>
            Dia
          </p>
          {loading && (
            <p
              role="status"
              className="flex min-h-[60px] items-center gap-2 text-[14px] text-[#A0A0A0]"
            >
              <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
              Buscando horários livres...
            </p>
          )}
          {!loading && days.length === 0 && (
            <p className="text-[14px] text-[#A0A0A0]">
              Sem horários livres nos próximos dias. Tente outro barbeiro.
            </p>
          )}
          <div className="horizontal-rail flex gap-2 overflow-x-auto pb-1">
            {days.map((item) => (
              <button
                key={toDayKey(item)}
                type="button"
                aria-pressed={item === day}
                aria-label={formatDay(item)}
                onClick={() => setDayKey(toDayKey(item))}
                className={`${chipClass(item === day)} min-w-[58px] py-2`}
              >
                <span className="block text-[12px] font-medium capitalize opacity-80">
                  {item
                    .toLocaleDateString('pt-BR', { weekday: 'short' })
                    .replace('.', '')}
                </span>
                {item.getDate()}/{item.getMonth() + 1}
              </button>
            ))}
          </div>
        </div>

        <div role="group" aria-labelledby="booking-time-label">
          <p id="booking-time-label" className={labelClass}>
            Horário
          </p>
          <div className="grid max-h-[178px] grid-cols-4 gap-2 overflow-y-auto pr-1">
            {slots.map((slot) => (
              <button
                key={slot}
                type="button"
                aria-pressed={slot === selectedTime}
                onClick={() => setTime(slot)}
                className={`${chipClass(slot === selectedTime)} tabular-nums`}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>

        {live && selectedTime && (
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="booking-name" className={labelClass}>
                Seu nome
              </label>
              <input
                id="booking-name"
                autoComplete="name"
                maxLength={60}
                value={name}
                onChange={(event) => {
                  setName(event.target.value);
                  setNotice('');
                }}
                className="bronx-input"
              />
            </div>
            <div>
              <label htmlFor="booking-phone" className={labelClass}>
                Seu WhatsApp
              </label>
              <input
                id="booking-phone"
                type="tel"
                autoComplete="tel-national"
                placeholder="(99) 90000-0000"
                value={phone}
                onChange={(event) => {
                  setPhone(event.target.value);
                  setNotice('');
                }}
                className="bronx-input"
              />
            </div>
          </div>
        )}

        <div>
          {notice && (
            <p role="alert" className="mb-3 text-[14px] text-[#FFB4A8]">
              {notice}
            </p>
          )}
          <Button
            onClick={live ? bookOnCalendar : openWhatsApp}
            disabled={!selectedTime || sending}
            className="w-full px-4"
          >
            {live ? (
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            ) : (
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
            )}
            {sending
              ? 'Marcando...'
              : day && selectedTime
                ? `${live ? 'Marcar' : 'Pedir'} ${day.getDate()}/${day.getMonth() + 1} às ${selectedTime}`
                : 'Escolha um horário'}
          </Button>
          <p className="mt-3 text-center text-[13px] leading-relaxed text-[#A0A0A0]">
            {live
              ? 'Seu nome e WhatsApp vão para a agenda da barbearia e servem só para este atendimento.'
              : 'O horário só fica marcado depois que a barbearia confirmar pelo WhatsApp.'}
          </p>
        </div>
      </div>
    </ModalShell>
  );
};
