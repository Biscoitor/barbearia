import { useState, type FC } from 'react';
import { ABOUT_MEDIA } from '@/assets/images';
import { SITE_CONFIG } from '@/config/site';
import { Button } from '@/components/ui/Button';
import { useScrollReveal } from '@/hooks/useScrollReveal';

interface AboutSectionProps {
  onOpenAboutModal: () => void;
}

export const AboutSection: FC<AboutSectionProps> = ({ onOpenAboutModal }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const imageRef = useScrollReveal<HTMLDivElement>();
  const contentRef = useScrollReveal<HTMLDivElement>();

  return (
    <section
      id="sobre"
      aria-labelledby="about-heading"
      className="scroll-mt-28 bg-[#080808] py-10 md:py-16"
    >
      <div className="bronx-container">
        <div className="grid grid-cols-1 md:grid-cols-[1.45fr_1fr] lg:grid-cols-[1.7fr_1fr] gap-8 lg:gap-12 items-center">
          <div
            ref={imageRef}
            data-scroll-reveal="pending"
            data-reveal-direction="left"
            className="group aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#171717]"
          >
            {!imgFailed ? (
              <img
                src={ABOUT_MEDIA.src}
                alt={ABOUT_MEDIA.alt}
                loading="lazy"
                decoding="async"
                onError={() => setImgFailed(true)}
                className="photo group-hover:scale-[1.025]"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-[#171717] font-heading uppercase text-[32px] tracking-[0.2em] text-[#EEEEEE]">
                {SITE_CONFIG.shortName}
              </div>
            )}
          </div>

          <div ref={contentRef} data-scroll-reveal="pending" className="flex flex-col items-start">
            <h2
              id="about-heading"
              className="section-heading text-[32px] md:text-[44px]"
            >
              SOBRE A MARCA
            </h2>

            <div
              className="mt-4 mb-6 h-[3px] w-[84px] rounded-full bg-[#B83B3E]"
              aria-hidden="true"
            />

            <p className="text-[16px] md:text-[18px] leading-[1.6] text-[#B5B5B5]">
              {SITE_CONFIG.brandName} é um espaço dedicado a cortes, barba e
              cuidados pessoais. Conheça os serviços, a equipe e o ambiente da
              barbearia.
            </p>

            <div className="mt-8 w-full sm:w-auto">
              <Button
                variant="primary"
                onClick={onOpenAboutModal}
                className="w-full sm:w-auto min-w-[180px]"
              >
                Saiba mais
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
