import { useEffect, useRef, useState, type FC } from 'react';
import { ArrowRight, Check, Plus } from 'lucide-react';
import { PRODUCT_IMAGES } from '@/assets/images';
import { PRODUCTS } from '@/data/barbershop';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { formatBRL } from '@/utils/shopLogic';
import { Button } from '@/components/ui/Button';

interface FeaturedProductsSectionProps {
  onAddToCart: (productId: string) => void;
  onViewAll: () => void;
}

export const FeaturedProductsSection: FC<FeaturedProductsSectionProps> = ({
  onAddToCart,
  onViewAll,
}) => {
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState('');
  const addedTimerRef = useRef<number | null>(null);
  const headingRef = useScrollReveal<HTMLDivElement>();
  const productsRef = useScrollReveal<HTMLDivElement>();

  useEffect(
    () => () => {
      if (addedTimerRef.current !== null) {
        window.clearTimeout(addedTimerRef.current);
      }
    },
    []
  );

  const handleAdd = (productId: string, productName: string) => {
    onAddToCart(productId);
    setRecentlyAddedId(productId);
    setAnnouncement(`${productName} adicionado ao carrinho.`);

    if (addedTimerRef.current !== null) {
      window.clearTimeout(addedTimerRef.current);
    }

    addedTimerRef.current = window.setTimeout(() => {
      setRecentlyAddedId((current) => (current === productId ? null : current));
      addedTimerRef.current = null;
    }, 1400);
  };

  return (
    <section
      aria-labelledby="featured-products-heading"
      className="py-10 md:py-14"
    >
      <div className="bronx-container">
        <p className="sr-only" role="status" aria-live="polite">
          {announcement}
        </p>

        <div
          ref={headingRef}
          data-scroll-reveal="pending"
          className="mb-5 flex items-end justify-between gap-4 md:mb-7"
        >
          <div>
            <p className="eyebrow">ESSENCIAIS DA BARBEARIA</p>
            <h2
              id="featured-products-heading"
              className="section-heading mt-1 text-[26px] md:text-[34px]"
            >
              O CUIDADO CONTINUA EM CASA
            </h2>
          </div>
          <button
            type="button"
            onClick={onViewAll}
            className="inline-flex min-h-11 shrink-0 items-center gap-1 text-[13px] font-semibold text-[#F06A5B] transition-colors hover:text-white sm:text-[14px]"
          >
            Ver produtos
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div
          ref={productsRef}
          data-scroll-reveal="pending"
          role="group"
          className="product-rail horizontal-rail flex gap-4 overflow-x-auto pb-3"
          aria-label="Produtos em destaque"
        >
          {PRODUCTS.map((product) => {
            const isAdded = recentlyAddedId === product.id;

            return (
              <article
                key={product.id}
                className="home-product-card group w-[76vw] max-w-[280px] shrink-0 snap-start overflow-hidden rounded-2xl border border-white/10 bg-[#151515] sm:w-[260px]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#222]">
                  <img
                    src={PRODUCT_IMAGES[product.imageKey]}
                    alt={product.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="photo transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-black/65 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                    {product.volume}
                  </span>
                </div>

                <div className="p-4">
                  <h3 className="min-h-[42px] font-heading text-[18px] font-bold uppercase leading-tight text-[#EEEEEE]">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-[12px] leading-relaxed text-[#9A9A9A]">
                    {product.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="font-heading text-[23px] font-bold tabular-nums text-white">
                      {formatBRL(product.price)}
                    </span>
                    <Button
                      variant={isAdded ? 'secondary' : 'primary'}
                      compact
                      onClick={() => handleAdd(product.id, product.name)}
                      aria-label={`Adicionar ${product.name} ao carrinho`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          Adicionado
                        </>
                      ) : (
                        <>
                          <Plus className="h-4 w-4" aria-hidden="true" />
                          Adicionar
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <p className="mt-1 text-[12px] text-[#777] sm:hidden">
          Deslize para explorar os produtos
        </p>
      </div>
    </section>
  );
};
