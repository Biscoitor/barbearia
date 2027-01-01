import { useState, type FC } from 'react';
import { MessageCircle } from 'lucide-react';
import { MASTER_BARBERS, SERVICES } from '@/data/barbershop';
import { formatBRL } from '@/utils/shopLogic';
import { formatDay, getOpenDays, getTimeSlots } from '@/utils/schedule';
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
  const [dayKey, setDayKey] = useState<number | null>(null);
  const [time, setTime] = useState('');

  const duration =
    SERVICES.find((service) => service.id === serviceId)?.durationMinutes ?? 0;
  const days = getOpenDays(now, duration);
  const day = days.find((item) => item.getTime() === dayKey) ?? days[0];
  const slots = day ? getTimeSlots(day, now, duration) : [];
  // Trocar o serviço ou o dia pode tirar o horário escolhido da lista.
  const selectedTime = slots.includes(time) ? time : '';

  const handleSubmit = () => {
    if (!day || !selectedTime) return;
    window.open(
      buildWhatsAppBookingUrl({
        serviceId,
        barberId: barberId || undefined,
        when: `${formatDay(day)}, às ${selectedTime}`,
      }),
      '_blank',
      'noopener,noreferrer'
    );
    onClose();
  };

  return (
    <ModalShell isOpen onClose={onClose} title="PEDIR HORÁRIO">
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
          <div className="horizontal-rail flex gap-2 overflow-x-auto pb-1">
            {days.map((item) => (
              <button
                key={item.getTime()}
                type="button"
                aria-pressed={item === day}
                aria-label={formatDay(item)}
                onClick={() => setDayKey(item.getTime())}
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

        <div>
          <Button
            onClick={handleSubmit}
            disabled={!selectedTime}
            className="w-full px-4"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            {day && selectedTime
              ? `Pedir ${day.getDate()}/${day.getMonth() + 1} às ${selectedTime}`
              : 'Escolha um horário'}
          </Button>
          <p className="mt-3 text-center text-[13px] leading-relaxed text-[#A0A0A0]">
            O horário só fica marcado depois que a barbearia confirmar pelo
            WhatsApp.
          </p>
        </div>
      </div>
    </ModalShell>
  );
};
