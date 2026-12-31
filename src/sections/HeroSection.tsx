import { useState, type FC } from 'react';
import { ArrowRight, MapPin, MessageCircle, Search } from 'lucide-react';
import { HERO_MEDIA } from '@/assets/images';
import { SITE_CONFIG } from '@/config/site';
import { Button } from '@/components/ui/Button';

interface HeroSectionProps {
  onBookViaWhatsApp: () => void;
  onBrowseServices: () => void;
  onOpenSearch: () => void;
}

export const HeroSection: FC<HeroSectionProps> = ({
  onBookViaWhatsApp,
  onBrowseServices,
  onOpenSearch,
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
                Agendar pelo WhatsApp
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </Button>
              <button
                type="button"
                onClick={onBrowseServices}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-5 text-[14px] font-semibold text-white/85 transition-colors hover:text-white"
              >
                Explorar serviços
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Buscar serviços e produtos"
              className="hero-search mt-6 flex min-h-[54px] w-full max-w-[480px] items-center gap-3 rounded-full border border-white/15 bg-[#111]/75 px-4 text-left text-[13px] text-white/55 shadow-[0_8px_32px_rgba(0,0,0,0.3)] backdrop-blur-md transition-colors hover:border-[#B83B3E] hover:text-white/80 sm:mt-8 sm:px-5 sm:text-[14px]"
            >
              <Search className="h-5 w-5 shrink-0 text-[#F06A5B]" aria-hidden="true" />
              <span className="flex-1">Buscar corte, barba ou produto...</span>
              <span className="hidden rounded-full border border-white/10 px-2 py-0.5 text-[10px] sm:block">
                BUSCAR
              </span>
            </button>

            <p className="mt-4 flex items-center gap-2 text-[12px] font-medium text-white/65">
              <MapPin className="h-4 w-4 text-[#F06A5B]" aria-hidden="true" />
              {SITE_CONFIG.address.streetWithDistrict}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
