import { useState, type FC } from 'react';
import { Minus, Plus, ShoppingCart, Trash2 } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { PRODUCTS } from '@/data/barbershop';
import type { CartItem } from '@/types/barbershop';
import { calculateCartSummary, formatBRL } from '@/utils/shopLogic';
import { Button } from '@/components/ui/Button';
import { ModalShell } from '@/components/ui/ModalShell';

interface CartModalProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onGoToCatalog: () => void;
}

export const CartModal: FC<CartModalProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onGoToCatalog,
}) => {
  const [checkoutNoticeOpen, setCheckoutNoticeOpen] = useState(false);

  const summary = calculateCartSummary(items, PRODUCTS);
  const productMap = new Map(PRODUCTS.map((p) => [p.id, p]));

  const handleClose = () => {
    setCheckoutNoticeOpen(false);
    onClose();
  };

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={handleClose}
      title={checkoutNoticeOpen ? 'AVISO SOBRE O PEDIDO' : 'CARRINHO'}
      subtitle={
        checkoutNoticeOpen
          ? 'Este site é apenas uma vitrine e não processa compras.'
          : undefined
      }
    >
      {checkoutNoticeOpen ? (
        <div role="status" className="space-y-6">
          <div className="p-5 bg-[#0E0E0E] border border-[#383838] rounded-[2px] flex items-start gap-3">
            <ShoppingCart
              className="w-6 h-6 text-[#B5B5B5] shrink-0 mt-0.5"
              strokeWidth={1.75}
            />
            <p className="text-[15px] text-[#B5B5B5]">
              Nenhum pedido foi enviado ou registrado, e os itens continuam no
              carrinho deste navegador. Para comprar, entre em contato pelo{' '}
              <a
                href={`tel:${SITE_CONFIG.contact.phone.replace(/\D/g, '')}`}
                className="text-[#EEEEEE] underline underline-offset-2"
              >
                telefone {SITE_CONFIG.contact.phone}
              </a>{' '}
              ou pelo{' '}
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="text-[#EEEEEE] underline underline-offset-2"
              >
                e-mail {SITE_CONFIG.contact.email}
              </a>
              .
            </p>
          </div>
          <Button
            variant="secondary"
            onClick={() => setCheckoutNoticeOpen(false)}
            className="w-full"
          >
            Voltar ao carrinho
          </Button>
        </div>
      ) : items.length === 0 ? (
        <div className="py-6 text-center space-y-4">
          <ShoppingCart
            className="w-9 h-9 text-[#9A9A9A] mx-auto"
            strokeWidth={1.5}
          />
          <div>
            <p className="text-[18px] text-[#EEEEEE]">Seu carrinho está vazio.</p>
            <p className="mt-1 text-[14px] text-[#9A9A9A]">
              Explore nossa linha masculina de pomadas, óleos e cuidados para
              barba.
            </p>
          </div>
          <Button
            variant="primary"
            onClick={() => {
              handleClose();
              onGoToCatalog();
            }}
          >
            Explorar produtos
          </Button>
        </div>
      ) : (
        <div className="space-y-6">
          <ul className="divide-y divide-[#383838]">
            {items.map((item) => {
              const product = productMap.get(item.productId);
              if (!product) return null;

              return (
                <li
                  key={item.productId}
                  className="py-4 first:pt-0 flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <p className="font-heading font-bold uppercase text-[18px] text-[#EEEEEE] truncate">
                      {product.name}
                    </p>
                    <p className="text-[14px] text-[#9A9A9A] tabular-nums">
                      {product.volume} · {formatBRL(product.price)}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity(product.id, -1)}
                      aria-label={`Diminuir quantidade de ${product.name}`}
                      className="w-9 h-9 inline-flex items-center justify-center bg-[#0E0E0E] border border-[#383838] hover:border-[#841F22] rounded-[2px] text-[#EEEEEE] cursor-pointer"
                    >
                      <Minus className="w-4 h-4" strokeWidth={1.75} />
                    </button>

                    <span
                      data-testid={`cart-qty-${product.id}`}
                      className="w-7 text-center font-medium tabular-nums text-[#EEEEEE]"
                    >
                      {item.quantity}
                    </span>

                    <button
                      type="button"
                      onClick={() => onUpdateQuantity(product.id, 1)}
                      aria-label={`Aumentar quantidade de ${product.name}`}
                      className="w-9 h-9 inline-flex items-center justify-center bg-[#0E0E0E] border border-[#383838] hover:border-[#841F22] rounded-[2px] text-[#EEEEEE] cursor-pointer"
                    >
                      <Plus className="w-4 h-4" strokeWidth={1.75} />
                    </button>

                    <button
                      type="button"
                      onClick={() => onRemoveItem(product.id)}
                      aria-label={`Remover ${product.name} do carrinho`}
                      className="w-9 h-9 inline-flex items-center justify-center text-[#9A9A9A] hover:text-[#D94A4A] transition-colors cursor-pointer ml-1"
                    >
                      <Trash2 className="w-4 h-4" strokeWidth={1.75} />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="pt-5 border-t border-[#383838] flex items-center justify-between">
            <span className="text-[15px] text-[#B5B5B5]">
              Subtotal ({summary.totalItems}{' '}
              {summary.totalItems === 1 ? 'item' : 'itens'})
            </span>
            <span
              data-testid="cart-subtotal"
              className="font-heading font-bold tabular-nums text-[26px] text-[#EEEEEE]"
            >
              {formatBRL(summary.subtotal)}
            </span>
          </div>

          <Button
            variant="primary"
            onClick={() => setCheckoutNoticeOpen(true)}
            className="w-full"
          >
            Como comprar
          </Button>
        </div>
      )}
    </ModalShell>
  );
};
