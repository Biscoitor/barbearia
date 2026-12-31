import { useState, type FC } from 'react';
import {
  ChevronDown,
  MapPin,
  Menu,
  Search,
  ShoppingCart,
  X,
} from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { NAV_ITEMS } from '@/data/barbershop';
import type { NavSection } from '@/types/barbershop';
import { BrandLogo } from '@/components/ui/BrandLogo';

interface HeaderProps {
  activeNav: NavSection;
  cartCount: number;
  onNavigate: (section: NavSection) => void;
  onOpenCart: () => void;
  onOpenSearch: () => void;
}

export const Header: FC<HeaderProps> = ({
  activeNav,
  cartCount,
  onNavigate,
  onOpenCart,
  onOpenSearch,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (section: NavSection) => {
    setMobileMenuOpen(false);
    onNavigate(section);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#080808]/95 backdrop-blur-sm border-b border-[#383838]/40">
      <div className="bronx-container flex h-[68px] items-center justify-between gap-4 md:h-[88px] md:gap-6">
        <div className="flex min-w-0 items-center gap-5">
          <button
            type="button"
            onClick={() => handleNavClick('inicio')}
            aria-label={`${SITE_CONFIG.brandName} — Ir para o início`}
            className="shrink-0 cursor-pointer py-1 text-left"
          >
            <BrandLogo size="header" />
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('contato')}
            className="header-location hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-left transition-colors hover:border-[#B83B3E] lg:flex"
            aria-label={`Consultar endereço: ${SITE_CONFIG.address.streetWithDistrict}, ${SITE_CONFIG.address.cityState}`}
          >
            <MapPin className="h-4 w-4 shrink-0 text-[#F06A5B]" aria-hidden="true" />
            <span className="min-w-0">
              <span className="block text-[9px] font-semibold uppercase tracking-wider text-[#9A9A9A]">
                Encontre-nos
              </span>
              <span className="block max-w-[145px] truncate text-[12px] font-medium text-white">
                {SITE_CONFIG.address.cityState}
              </span>
            </span>
            <ChevronDown className="h-3.5 w-3.5 text-[#9A9A9A]" aria-hidden="true" />
          </button>
        </div>

        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-8 lg:gap-10"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`nav-link whitespace-nowrap shrink-0 cursor-pointer bg-transparent border-0 p-0 ${
                  isActive ? 'is-active text-[#FFFFFF]' : 'text-[#EEEEEE]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={
              cartCount > 0
                ? `Abrir carrinho com ${cartCount} ${cartCount === 1 ? 'item' : 'itens'}`
                : 'Abrir carrinho'
            }
            className="relative w-11 h-11 inline-flex items-center justify-center text-[#EEEEEE] hover:text-[#FFFFFF] hover:bg-[#171717] rounded-[2px] transition-colors cursor-pointer"
          >
            <ShoppingCart className="w-[22px] h-[22px]" strokeWidth={1.5} />
            {cartCount > 0 && (
              <span
                key={cartCount}
                data-testid="cart-badge"
                className="cart-badge-pop absolute top-1 right-1 min-w-[18px] h-[18px] rounded-full bg-[#B83B3E] px-1 text-center text-[11px] font-bold leading-[18px] tabular-nums text-white"
              >
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Buscar serviços e produtos"
            className="w-11 h-11 inline-flex items-center justify-center text-[#EEEEEE] hover:text-[#FFFFFF] hover:bg-[#171717] rounded-[2px] transition-colors cursor-pointer"
          >
            <Search className="w-[22px] h-[22px]" strokeWidth={1.5} />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={
              mobileMenuOpen
                ? 'Fechar menu de navegação'
                : 'Abrir menu de navegação'
            }
            aria-expanded={mobileMenuOpen}
            className="md:hidden w-11 h-11 inline-flex items-center justify-center text-[#EEEEEE] hover:text-[#FFFFFF] hover:bg-[#171717] rounded-[2px] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" strokeWidth={1.75} />
            ) : (
              <Menu className="w-6 h-6" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      <div className="bronx-container border-t border-white/[0.06] py-1.5 md:hidden">
        <button
          type="button"
          onClick={() => handleNavClick('contato')}
          aria-label={`Consultar endereço: ${SITE_CONFIG.address.streetWithDistrict}, ${SITE_CONFIG.address.cityState}`}
          className="flex min-h-9 w-full items-center gap-2 text-left"
        >
          <MapPin className="h-4 w-4 text-[#F06A5B]" aria-hidden="true" />
          <span className="flex-1">
            <span className="block text-[9px] uppercase tracking-wider text-[#9A9A9A]">
              Encontre-nos
            </span>
            <span className="block text-[12px] leading-tight text-white">
              {SITE_CONFIG.address.cityState}
            </span>
          </span>
          <ChevronDown className="h-4 w-4 text-[#9A9A9A]" aria-hidden="true" />
        </button>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Navegação mobile"
          className="mobile-nav-enter md:hidden bg-[#171717] border-t border-[#383838]"
        >
          <div className="bronx-container py-4 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`min-h-[48px] px-4 text-left font-body font-medium text-[16px] flex items-center justify-between border-b border-[#383838]/60 last:border-b-0 cursor-pointer ${
                    isActive
                      ? 'text-[#FFFFFF] bg-[#222222]'
                      : 'text-[#EEEEEE] hover:bg-[#222222]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      className="w-6 h-[2px] bg-[#841F22]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
};
