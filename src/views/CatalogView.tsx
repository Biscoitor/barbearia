import { useEffect, useRef, useState, type FC } from 'react';
import {
  ArrowLeft,
  Check,
  MessageCircle,
  Package,
  Plus,
  ShoppingCart,
} from 'lucide-react';
import { BOOKING } from '@/config/booking';
import { PRODUCT_IMAGES } from '@/assets/images';
import { CATEGORY_LABELS, PRODUCTS, SERVICES } from '@/data/barbershop';
import type { CatalogFilter } from '@/types/barbershop';
import { filterCatalog, formatBRL } from '@/utils/shopLogic';
import { Button } from '@/components/ui/Button';

interface CatalogViewProps {
  activeFilter: CatalogFilter;
  onChangeFilter: (filter: CatalogFilter) => void;
  onBookViaWhatsApp: (serviceId: string) => void;
  onAddToCart: (productId: string) => void;
  onBackHome: () => void;
}

const FILTER_ORDER: CatalogFilter[] = [
  'todos',
  'cortes',
  'barba',
  'cuidados',
  'produtos',
];

export const CatalogView: FC<CatalogViewProps> = ({
  activeFilter,
  onChangeFilter,
  onBookViaWhatsApp,
  onAddToCart,
  onBackHome,
}) => {
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [cartAnnouncement, setCartAnnouncement] = useState('');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const addedTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (addedTimerRef.current !== null) {
        window.clearTimeout(addedTimerRef.current);
      }
    };
  }, []);

  const { services, products } = filterCatalog(
    SERVICES,
    PRODUCTS,
    '',
    activeFilter
  );

  const handleAdd = (productId: string, productName: string) => {
    onAddToCart(productId);
    setRecentlyAddedId(productId);
    setCartAnnouncement(`${productName} adicionado ao carrinho.`);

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
      aria-labelledby="catalog-heading"
      className="catalog-view min-h-[70vh] bg-[#080808] py-8 md:py-14"
    >
      <div className="bronx-container">
        <p
          className="sr-only"
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          {cartAnnouncement}
        </p>
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-7 md:flex-row md:items-end">
          <div>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 text-[14px] text-[#B5B5B5] hover:text-[#FFFFFF] transition-colors mb-4 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.75} />
              <span>Voltar ao início</span>
            </button>
            <h1
              id="catalog-heading"
              className="section-heading text-[36px] md:text-[52px]"
            >
              ESCOLHA SEU RITUAL
            </h1>
            <p className="mt-2 text-[14px] text-[#A0A0A0] sm:text-[16px]">
              Serviços e cuidados pensados para o seu estilo.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filtrar catálogo por categoria"
            className="horizontal-rail flex flex-nowrap items-center gap-2 overflow-x-auto"
          >
            {FILTER_ORDER.map((filterKey) => {
              const isSelected = activeFilter === filterKey;
              return (
                <button
                  key={filterKey}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onChangeFilter(filterKey)}
                  className={`min-h-11 shrink-0 rounded-full border px-4 font-body text-[14px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#B83B3E] border-[#B83B3E] text-[#FFFFFF]'
                      : 'bg-[#171717] border-white/10 text-[#B5B5B5] hover:text-[#EEEEEE] hover:border-[#B83B3E]'
                  }`}
                >
                  {CATEGORY_LABELS[filterKey]}
                </button>
              );
            })}
          </div>
        </div>

        {services.length > 0 && (
          <div className="mt-8 md:mt-10">
            <h2 className="section-heading mb-5 text-[24px] md:mb-6 md:text-[30px]">
              SERVIÇOS DE BARBEARIA
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service) => (
                <article
                  key={service.id}
                  className="catalog-card flex flex-col justify-between rounded-2xl border border-white/10 bg-[#151515] p-5 shadow-[0_4px_16px_rgba(0,0,0,0.35)] sm:p-6"
                >
                  <div>
                    <div className="flex items-center gap-2 text-[13px] text-[#9A9A9A]">
                      <span>{CATEGORY_LABELS[service.category]}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {service.durationMinutes} min
                      </span>
                    </div>

                    <h3 className="mt-2 font-heading text-[22px] font-bold uppercase leading-[1.15] text-[#EEEEEE]">
                      {service.name}
                    </h3>

                    <p className="mt-3 text-[15px] leading-[1.6] text-[#B5B5B5]">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
                    <span className="font-heading font-bold tabular-nums text-[24px] text-[#EEEEEE]">
                      {formatBRL(service.price)}
                    </span>

                    <Button
                      variant="primary"
                      compact
                      onClick={() => onBookViaWhatsApp(service.id)}
                      aria-label={`${BOOKING.short}: ${service.name}, pelo WhatsApp`}
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      WhatsApp
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {products.length > 0 && (
          <div className="mt-12">
            <h2 className="section-heading mb-5 text-[24px] md:mb-6 md:text-[30px]">
              PRODUTOS DE CUIDADO
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => {
                const isAdded = recentlyAddedId === product.id;
                const hasError = failedImages[product.id];
                return (
                  <article
                    key={product.id}
                    className="catalog-card group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#151515] shadow-[0_4px_16px_rgba(0,0,0,0.35)]"
                  >
                    <div>
                      <div className="aspect-[3/2] w-full overflow-hidden bg-[#111111]">
                        {!hasError ? (
                          <img
                            src={PRODUCT_IMAGES[product.imageKey]}
                            alt={product.imageAlt}
                            loading="lazy"
                            decoding="async"
                            onError={() =>
                              setFailedImages((prev) => ({
                                ...prev,
                                [product.id]: true,
                              }))
                            }
                            className="photo transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center bg-[#171717] text-[#9A9A9A] gap-2">
                            <Package className="w-7 h-7" strokeWidth={1.5} />
                            <span className="font-heading uppercase text-xs tracking-wider">
                              Linha da casa
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="p-5 border-t-[3px] border-[#841F22]">
                        <div className="text-[13px] text-[#9A9A9A] flex items-center gap-2">
                          <span>Linha da casa</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{product.volume}</span>
                        </div>

                        <h3 className="mt-1.5 font-heading font-bold uppercase text-[20px] leading-[1.15] text-[#EEEEEE]">
                          {product.name}
                        </h3>

                        <p className="mt-2.5 text-[14px] leading-[1.55] text-[#B5B5B5]">
                          {product.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3 border-t border-white/10 px-5 pt-4 pb-5">
                      <span className="font-heading font-bold tabular-nums text-[22px] text-[#EEEEEE]">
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
                            <Check className="w-4 h-4" strokeWidth={2} />
                            <span>Adicionado</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-4 h-4" strokeWidth={2} />
                            <span>Adicionar</span>
                          </>
                        )}
                      </Button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {services.length === 0 && products.length === 0 && (
          <div className="mt-12 rounded-2xl border border-white/10 bg-[#171717] p-10 text-center">
            <ShoppingCart
              className="w-8 h-8 text-[#9A9A9A] mx-auto mb-3"
              strokeWidth={1.5}
            />
            <p className="text-[18px] text-[#EEEEEE]">
              Nenhum item encontrado nesta categoria.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
