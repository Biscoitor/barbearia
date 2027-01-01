import type { FC } from 'react';
import {
  House,
  MessageCircle,
  Scissors,
  ShoppingBag,
  UserRound,
  type LucideIcon,
} from 'lucide-react';
import { BOOKING } from '@/config/booking';
import type { CatalogFilter, NavSection } from '@/types/barbershop';

interface MobileDockProps {
  activeNav: NavSection;
  activeFilter: CatalogFilter;
  onNavigate: (section: NavSection) => void;
  onBookViaWhatsApp: () => void;
  onBrowseProducts: () => void;
}

interface DockItem {
  label: string;
  icon: LucideIcon;
  active: boolean;
  onClick: () => void;
}

export const MobileDock: FC<MobileDockProps> = ({
  activeNav,
  activeFilter,
  onNavigate,
  onBookViaWhatsApp,
  onBrowseProducts,
}) => {
  const items: DockItem[] = [
    {
      label: 'Início',
      icon: House,
      active: activeNav === 'inicio' || activeNav === 'sobre',
      onClick: () => onNavigate('inicio'),
    },
    {
      label: 'Serviços',
      icon: Scissors,
      active: activeNav === 'catalogo' && activeFilter !== 'produtos',
      onClick: () => onNavigate('catalogo'),
    },
    {
      label: 'Produtos',
      icon: ShoppingBag,
      active: activeNav === 'catalogo' && activeFilter === 'produtos',
      onClick: onBrowseProducts,
    },
    {
      label: 'Contato',
      icon: UserRound,
      active: activeNav === 'contato',
      onClick: () => onNavigate('contato'),
    },
  ];

  return (
    <nav
      aria-label="Atalhos de navegação"
      className="mobile-dock md:hidden"
    >
      {items.slice(0, 2).map(({ label, icon: Icon, active, onClick }) => (
        <button
          key={label}
          type="button"
          onClick={onClick}
          aria-current={active ? 'page' : undefined}
          className={`dock-item ${active ? 'is-active' : ''}`}
        >
          <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
          <span>{label}</span>
        </button>
      ))}

      <button
        type="button"
        onClick={onBookViaWhatsApp}
        className="dock-booking"
        aria-label={BOOKING.cta}
      >
        <span className="dock-booking__icon">
          <MessageCircle
            className="h-6 w-6"
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </span>
        <span>{BOOKING.short}</span>
      </button>

      {items.slice(2).map(({ label, icon: Icon, active, onClick }) => (
        <button
          key={label}
          type="button"
          onClick={onClick}
          aria-current={active ? 'page' : undefined}
          className={`dock-item ${active ? 'is-active' : ''}`}
        >
          <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
};
