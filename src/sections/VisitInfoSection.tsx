import type { FC } from 'react';
import {
  ArrowUpRight,
  CalendarDays,
  Clock3,
  MessageCircle,
  MapPin,
  Phone,
} from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Button } from '@/components/ui/Button';

interface VisitInfoSectionProps {
  onBookViaWhatsApp: () => void;
}

export const VisitInfoSection: FC<VisitInfoSectionProps> = ({
  onBookViaWhatsApp,
}) => {
  const headingRef = useScrollReveal<HTMLDivElement>();
  const detailsRef = useScrollReveal<HTMLDivElement>();
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${SITE_CONFIG.brandName}, ${SITE_CONFIG.address.streetWithDistrict}, ${SITE_CONFIG.address.cityState}`
  )}`;
  const phoneUrl = `tel:+55${SITE_CONFIG.contact.phone.replace(/\D/g, '')}`;

  return (
    <section
      aria-labelledby="visit-info-heading"
      className="visit-section border-y border-white/10 bg-[#101010] py-12 md:py-16"
    >
      <div className="bronx-container">
        <div
          ref={headingRef}
          data-scroll-reveal="pending"
          className="mb-8 max-w-[620px] md:mb-10"
        >
          <p className="eyebrow">{SITE_CONFIG.address.cityState}</p>
          <h2
            id="visit-info-heading"
            className="section-heading mt-1 text-[30px] md:text-[40px]"
          >
            VISITE A BARBEARIA.
          </h2>
          <p className="mt-2 text-[14px] text-[#A0A0A0] sm:text-[16px]">
            Seu próximo visual começa com uma visita.
          </p>
        </div>

        <div
          ref={detailsRef}
          data-scroll-reveal="pending"
          className="visit-grid grid grid-cols-1 gap-8 sm:grid-cols-3 md:gap-10"
        >
          <article className="visit-card rounded-2xl border border-white/10 bg-[#171717] p-5">
            <MapPin className="mb-4 h-5 w-5 text-[#F06A5B]" aria-hidden="true" />
            <h3 className="font-heading text-[18px] font-bold uppercase text-[#EEEEEE]">
              Endereço
            </h3>
            <p className="mt-1 text-[15px] leading-[1.5] text-[#B5B5B5]">
              {SITE_CONFIG.address.streetWithDistrict}
            </p>
            <p className="text-[14px] text-[#9A9A9A]">
              {SITE_CONFIG.address.cityState} · {SITE_CONFIG.address.zipCode}
            </p>
            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-10 items-center gap-1.5 text-[13px] font-semibold text-[#F06A5B] hover:text-white"
            >
              Como chegar
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </article>

          <article className="visit-card rounded-2xl border border-white/10 bg-[#171717] p-5">
            <Clock3 className="mb-4 h-5 w-5 text-[#F06A5B]" aria-hidden="true" />
            <h3 className="font-heading text-[18px] font-bold uppercase text-[#EEEEEE]">
              Horários
            </h3>
            <p className="mt-1 text-[15px] leading-[1.5] text-[#B5B5B5]">
              {SITE_CONFIG.hours.open}
            </p>
            <p className="text-[14px] text-[#9A9A9A]">
              {SITE_CONFIG.hours.closed}
            </p>
            <a
              href={phoneUrl}
              className="mt-4 inline-flex min-h-10 items-center gap-1.5 text-[13px] font-semibold text-[#F06A5B] hover:text-white"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {SITE_CONFIG.contact.phone}
            </a>
          </article>

          <article className="visit-card rounded-2xl border border-white/10 bg-[#171717] p-5">
            <CalendarDays
              className="mb-4 h-5 w-5 text-[#F06A5B]"
              aria-hidden="true"
            />
            <h3 className="font-heading text-[18px] font-bold uppercase text-[#EEEEEE]">
              Próximo passo
            </h3>
            <p className="mt-1 text-[15px] leading-[1.5] text-[#B5B5B5]">
              Escolha o serviço e o horário que combinam com você.
            </p>
            <Button
              variant="secondary"
              compact
              onClick={onBookViaWhatsApp}
              className="mt-3 rounded-full"
            >
              Agendar pelo WhatsApp
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
            </Button>
          </article>
        </div>
      </div>
    </section>
  );
};
