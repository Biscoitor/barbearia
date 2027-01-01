import { useState, type FC } from 'react';
import { MessageCircle, Search } from 'lucide-react';
import { BOOKING } from '@/config/booking';
import { SITE_CONFIG } from '@/config/site';
import { PRODUCTS, SERVICES } from '@/data/barbershop';
import { filterCatalog, formatBRL } from '@/utils/shopLogic';
import { Button } from '@/components/ui/Button';
import { ModalShell } from '@/components/ui/ModalShell';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookViaWhatsApp: (serviceId: string) => void;
  onAddToCart: (productId: string) => void;
}

export const SearchModal: FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onBookViaWhatsApp,
  onAddToCart,
}) => {
  const [query, setQuery] = useState('');

  const { services, products } = filterCatalog(
    SERVICES,
    PRODUCTS,
    query,
    'todos'
  );
  const totalResults = services.length + products.length;

  const handleClose = () => {
    setQuery('');
    onClose();
  };

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={handleClose}
      title={`BUSCAR NA ${SITE_CONFIG.brandName.toUpperCase()}`}
      subtitle="Encontre serviços de barbearia e produtos para o cuidado diário."
      maxWidthClass="max-w-[600px]"
    >
      <div className="space-y-6">
        <div className="relative">
          <label htmlFor="bronx-search-input" className="sr-only">
            Pesquisar serviços e produtos
          </label>
          <Search
            className="w-5 h-5 text-[#9A9A9A] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            strokeWidth={1.6}
          />
          <input
            id="bronx-search-input"
            type="search"
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Digite corte, barba, pomada, óleo..."
            className="bronx-input pl-12"
          />
        </div>

        {totalResults === 0 ? (
          <div className="py-8 text-center border border-[#383838] bg-[#0E0E0E]">
            <p className="text-[16px] text-[#EEEEEE]">
              Nenhum resultado encontrado para &ldquo;{query}&rdquo;.
            </p>
            <p className="mt-1 text-[14px] text-[#9A9A9A]">
              Tente buscar por corte, barba, combo ou pomada.
            </p>
          </div>
        ) : (
          <div className="space-y-6 max-h-[50vh] overflow-y-auto pr-1">
            {services.length > 0 && (
              <div>
                <h3 className="font-heading font-bold uppercase text-[16px] tracking-wider text-[#B5B5B5] mb-3">
                  SERVIÇOS ({services.length})
                </h3>
                <ul className="divide-y divide-[#383838] border-t border-b border-[#383838]">
                  {services.map((service) => (
                    <li
                      key={service.id}
                      className="py-3.5 flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <p className="font-medium text-[16px] text-[#EEEEEE]">
                          {service.name}
                        </p>
                        <p className="text-[13px] text-[#9A9A9A] tabular-nums">
                          {service.durationMinutes} min ·{' '}
                          {formatBRL(service.price)}
                        </p>
                      </div>
                      <Button
                        variant="primary"
                        compact
                        onClick={() => {
                          handleClose();
                          onBookViaWhatsApp(service.id);
                        }}
                        aria-label={`${BOOKING.short}: ${service.name}, pelo WhatsApp`}
                      >
                        <MessageCircle
                          className="h-4 w-4"
                          aria-hidden="true"
                        />
                        WhatsApp
                      </Button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {products.length > 0 && (
              <div>
                <h3 className="font-heading font-bold uppercase text-[16px] tracking-wider text-[#B5B5B5] mb-3">
                  PRODUTOS ({products.length})
                </h3>
                <ul className="divide-y divide-[#383838] border-t border-b border-[#383838]">
                  {products.map((product) => (
                    <li
                      key={product.id}
                      className="py-3.5 flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <p className="font-medium text-[16px] text-[#EEEEEE]">
                          {product.name}
                        </p>
                        <p className="text-[13px] text-[#9A9A9A] tabular-nums">
                          {product.volume} · {formatBRL(product.price)}
                        </p>
                      </div>
                      <Button
                        variant="secondary"
                        compact
                        onClick={() => {
                          onAddToCart(product.id);
                          handleClose();
                        }}
                        aria-label={`Adicionar ${product.name} ao carrinho`}
                      >
                        Adicionar
                      </Button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </ModalShell>
  );
};
