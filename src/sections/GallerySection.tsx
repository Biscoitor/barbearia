import type { FC } from 'react';
import { GALLERY_IMAGES } from '@/assets/images';
import { SITE_CONFIG } from '@/config/site';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export const GallerySection: FC = () => {
  const gridRef = useScrollReveal<HTMLUListElement>();

  if (GALLERY_IMAGES.length === 0) return null;

  return (
    <section aria-labelledby="gallery-heading" className="py-10 md:py-16">
      <div className="bronx-container">
        <p className="eyebrow">NOSSO TRABALHO</p>
        <h2
          id="gallery-heading"
          className="section-heading mt-1 text-[28px] md:text-[38px]"
        >
          GALERIA DE CORTES
        </h2>
        {SITE_CONFIG.demoNotice && (
          <p className="mt-2 text-[14px] text-[#A0A0A0] sm:text-[16px]">
            Fotos de exemplo. Aqui entram as fotos da sua barbearia.
          </p>
        )}
        <ul
          ref={gridRef}
          data-scroll-reveal="pending"
          className="mt-5 grid grid-cols-2 gap-3 md:mt-7 md:grid-cols-4 md:gap-4"
        >
          {GALLERY_IMAGES.map(({ src, alt, label }) => (
            <li
              key={label}
              className="group relative aspect-square overflow-hidden rounded-2xl border border-white/10 bg-[#151515]"
            >
              <img
                src={src}
                alt={alt}
                loading="lazy"
                decoding="async"
                className="photo h-full w-full"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-3 pb-3 pt-8 text-[13px] font-semibold text-white">
                {label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
