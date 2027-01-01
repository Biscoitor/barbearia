import { ArrowUpRight, Clock3, Sparkles } from 'lucide-react';
import type { FC } from 'react';
import { SERVICE_CARD_IMAGES } from '@/assets/images';
import { BOOKING } from '@/config/booking';
import { SERVICES } from '@/data/barbershop';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { formatBRL } from '@/utils/shopLogic';
import { Button } from '@/components/ui/Button';

interface SignatureComboSectionProps {
  onBookServiceViaWhatsApp: (serviceId: string) => void;
}

export const SignatureComboSection: FC<SignatureComboSectionProps> = ({
  onBookServiceViaWhatsApp,
}) => {
  const combo = SERVICES.find((service) => service.id === 'srv-combo-bronx');
  const featureRef = useScrollReveal<HTMLDivElement>();

  if (!combo) return null;

  return (
    <section aria-labelledby="combo-heading" className="py-8 md:py-12">
      <div className="bronx-container">
        <div
          ref={featureRef}
          data-scroll-reveal="pending"
          data-reveal-direction="left"
          className="signature-card group relative isolate min-h-[310px] overflow-hidden rounded-[24px] border border-white/10 md:min-h-[360px]"
        >
          <img
            src={SERVICE_CARD_IMAGES.cuidados}
            alt="Ambiente de barbearia preparado para corte e barba"
            loading="lazy"
            decoding="async"
            className="photo absolute inset-0 -z-10 object-[68%_48%] transition-transform duration-700 group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#080808] via-[#080808]/85 to-[#080808]/20" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#080808]/80 via-transparent to-transparent" />

          <div className="flex min-h-[310px] flex-col items-start justify-center p-6 sm:p-9 md:min-h-[360px] md:p-12">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E15A4D]/40 bg-[#841F22]/55 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#FFD3CC] backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Combo da casa
            </span>
            <h2
              id="combo-heading"
              className="max-w-[480px] font-heading text-[36px] font-bold uppercase leading-[0.98] text-white sm:text-[44px] md:text-[54px]"
            >
              CORTE + BARBA.
              <br />
              <span className="text-[#F06A5B]">SEM PRESSA.</span>
            </h2>
            <p className="mt-3 max-w-[400px] text-[14px] leading-relaxed text-white/75 sm:text-[16px]">
              {combo.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-4">
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-white/60">
                  Valor
                </span>
                <span className="font-heading text-[26px] font-bold tabular-nums text-white">
                  {formatBRL(combo.price)}
                </span>
              </div>
              <span className="flex items-center gap-1.5 text-[13px] text-white/75">
                <Clock3 className="h-4 w-4" aria-hidden="true" />
                {combo.durationMinutes} min
              </span>
              <Button
                variant="primary"
                onClick={() => onBookServiceViaWhatsApp(combo.id)}
                className="ml-auto w-full sm:ml-0 sm:w-auto"
              >
                {BOOKING.cta}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
