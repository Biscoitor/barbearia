import { useRef, type FC } from 'react';
import { ArrowLeft, ArrowRight, Clock3 } from 'lucide-react';
import { SERVICE_CARD_IMAGES } from '@/assets/images';
import {
  CATEGORY_LABELS,
  SERVICES,
  SERVICE_CARDS,
} from '@/data/barbershop';
import type { ServiceCategory } from '@/types/barbershop';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { formatBRL } from '@/utils/shopLogic';

interface ServicesSectionProps {
  onSelectCategory: (category: ServiceCategory) => void;
  onBrowseAll: () => void;
}

export const ServicesSection: FC<ServicesSectionProps> = ({
  onSelectCategory,
  onBrowseAll,
}) => {
  const introRef = useScrollReveal<HTMLDivElement>();
  const cardsRef = useScrollReveal<HTMLDivElement>();
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollCards = (direction: -1 | 1) => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    carousel.scrollBy({
      left: direction * carousel.clientWidth * 0.78,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
    });
  };

  return (
    <section
      aria-labelledby="services-heading"
      className="overflow-hidden py-10 md:py-16"
    >
      <div className="bronx-container">
        <div
          ref={introRef}
          data-scroll-reveal="pending"
          className="mb-5 flex items-end justify-between gap-4 md:mb-7"
        >
          <div>
            <p className="eyebrow">ESCOLHAS DA CASA</p>
            <h2
              id="services-heading"
              className="section-heading mt-1 text-[28px] md:text-[38px]"
            >
              QUAL VAI SER O SEU?
            </h2>
            <p className="mt-2 max-w-[520px] text-[14px] leading-relaxed text-[#A0A0A0] sm:text-[16px]">
              Cada detalhe pensado para o seu próximo visual.
            </p>
          </div>

          <div className="hidden shrink-0 items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={() => scrollCards(-1)}
              aria-label="Ver serviços anteriores"
              className="carousel-arrow"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollCards(1)}
              aria-label="Ver próximos serviços"
              className="carousel-arrow"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onBrowseAll}
              className="ml-2 inline-flex min-h-11 items-center gap-1 text-[13px] font-semibold text-[#F06A5B] hover:text-white"
            >
              Ver todos
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={cardsRef}
          data-scroll-reveal="pending"
          role="group"
          className="service-grid horizontal-rail flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 sm:gap-5"
          aria-label="Serviços em destaque"
        >
          {SERVICE_CARDS.map((card) => {
            const categoryServices = SERVICES.filter(
              (service) => service.category === card.category
            );

            if (categoryServices.length === 0) return null;

            const startingPrice = Math.min(
              ...categoryServices.map((service) => service.price)
            );
            const shortestDuration = Math.min(
              ...categoryServices.map((service) => service.durationMinutes)
            );
            const longestDuration = Math.max(
              ...categoryServices.map((service) => service.durationMinutes)
            );
            const durationLabel =
              shortestDuration === longestDuration
                ? `${shortestDuration} min`
                : `${shortestDuration}–${longestDuration} min`;

            return (
              <button
                key={card.id}
                type="button"
                onClick={() => onSelectCategory(card.category)}
                aria-label={`Ver ${CATEGORY_LABELS[card.category]}, a partir de ${formatBRL(startingPrice)}, duração de ${durationLabel}.`}
                className="service-card group relative w-[82vw] max-w-[340px] shrink-0 snap-start overflow-hidden rounded-[22px] border border-white/10 bg-[#151515] text-left sm:w-[320px] lg:w-[calc((100%-2.5rem)/3)] lg:max-w-none"
              >
                <div className="relative aspect-[1.25] overflow-hidden">
                  <img
                    src={SERVICE_CARD_IMAGES[card.category]}
                    alt={card.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="photo h-full w-full transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/5 to-black/15" />
                  <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur-sm">
                    {CATEGORY_LABELS[card.category]}
                  </span>
                  <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#B83B3E] text-white shadow-lg transition-transform group-hover:translate-x-1">
                    <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>

                <div className="p-4 sm:p-5">
                  <h3 className="font-heading text-[21px] font-bold uppercase leading-tight text-white sm:text-[23px]">
                    {CATEGORY_LABELS[card.category]}
                  </h3>
                  <div className="mt-3 flex items-end justify-between gap-3">
                    <div>
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#9A9A9A]">
                        A partir de
                      </span>
                      <span className="font-heading text-[23px] font-bold tabular-nums text-[#F06A5B]">
                        {formatBRL(startingPrice)}
                      </span>
                    </div>
                    <span className="mb-1 inline-flex items-center gap-1.5 text-[12px] tabular-nums text-[#B5B5B5]">
                      <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                      {durationLabel}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onBrowseAll}
          className="mt-1 inline-flex min-h-11 items-center gap-1 text-[13px] font-semibold text-[#F06A5B] hover:text-white sm:hidden"
        >
          Ver catálogo completo
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
        <p className="mt-1 text-[12px] text-[#777] sm:hidden">
          Deslize para explorar
        </p>
      </div>
    </section>
  );
};
