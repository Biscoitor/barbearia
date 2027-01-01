import { useState, type FC } from 'react';
import { ArrowRight, Clock3, MapPin, MessageCircle, Users } from 'lucide-react';
import { HERO_MEDIA } from '@/assets/images';
import { BOOKING, MAP_URL } from '@/config/booking';
import { SITE_CONFIG } from '@/config/site';
import { Button } from '@/components/ui/Button';

interface HeroSectionProps {
  onBookViaWhatsApp: () => void;
  onBrowseServices: () => void;
}

export const HeroSection: FC<HeroSectionProps> = ({
  onBookViaWhatsApp,
  onBrowseServices,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      aria-label="Apresentação principal"
      className="hero-section relative isolate overflow-hidden bg-[#080808]"
    >
      <div className="relative flex min-h-[570px] items-center sm:min-h-[610px] lg:min-h-[660px]">
        <div
          className="pointer-events-none absolute inset-0 -z-10 select-none"
          aria-hidden="true"
        >
          {!imgFailed ? (
            <img
              src={HERO_MEDIA.src}
              alt=""
              fetchPriority="high"
              decoding="async"
              onError={() => setImgFailed(true)}
              className="photo hero-image object-[72%_18%] md:object-[68%_20%]"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-[#252020] via-[#111] to-[#080808]" />
          )}
          <div className="hero-scrim absolute inset-0" />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/35"
          />
        </div>

        <div className="bronx-container relative z-10 py-10 sm:py-14 lg:py-16">
          <div className="hero-copy max-w-[600px]">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/30 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/85 backdrop-blur-sm sm:text-[12px]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F06A5B] shadow-[0_0_12px_rgba(240,106,91,0.8)]" />
              Barbearia urbana · {SITE_CONFIG.address.cityState}
            </p>

            <h1 className="font-heading text-[44px] font-bold uppercase leading-[0.91] tracking-[-0.02em] text-white [text-wrap:balance] sm:text-[58px] lg:text-[76px]">
              SEU ESTILO.
              <br />
              <span className="text-[#F06A5B]">DO SEU JEITO.</span>
            </h1>

            <p className="mt-5 max-w-[440px] text-[15px] leading-relaxed text-white/75 sm:text-[17px]">
              Cortes, barba e cuidados feitos para você em{' '}
              {SITE_CONFIG.address.cityState}.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                variant="primary"
                onClick={onBookViaWhatsApp}
                className="w-full rounded-full px-7 sm:w-auto"
              >
                {BOOKING.cta}
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </Button>
              <button
                type="button"
                onClick={onBrowseServices}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-5 text-[14px] font-semibold text-white/85 transition-colors hover:text-white"
              >
                Ver serviços e preços
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 flex flex-col gap-3 text-[14px] font-medium text-white/80 sm:mt-8">
              {BOOKING.notice && (
                <p className="flex items-center gap-2 font-semibold text-white">
                  <Users className="h-4 w-4 text-[#F06A5B]" aria-hidden="true" />
                  {BOOKING.notice}
                </p>
              )}
              <p className="flex items-center gap-2">
                <Clock3 className="h-4 w-4 text-[#F06A5B]" aria-hidden="true" />
                {SITE_CONFIG.hours.openShort}
              </p>
              <a
                href={MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 underline decoration-white/30 underline-offset-4 hover:text-white"
              >
                <MapPin className="h-4 w-4 text-[#F06A5B]" aria-hidden="true" />
                {SITE_CONFIG.address.streetWithDistrict}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
