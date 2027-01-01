import { useEffect, useState } from 'react';
import { SITE_CONFIG } from '@/config/site';
import { PRODUCTS } from '@/data/barbershop';
import type {
  CartItem,
  CatalogFilter,
  NavSection,
  ServiceCategory,
} from '@/types/barbershop';
import {
  addToCart,
  calculateCartSummary,
  removeFromCart,
  updateCartQuantity,
} from '@/utils/shopLogic';
import { readStoredJson, writeStoredJson } from '@/utils/storage';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileDock } from '@/components/layout/MobileDock';
import { CartModal } from '@/components/modals/CartModal';
import { SearchModal } from '@/components/modals/SearchModal';
import { AboutModal } from '@/components/modals/AboutModal';
import { BookingModal } from '@/components/modals/BookingModal';
import { HomeView } from '@/views/HomeView';
import { CatalogView } from '@/views/CatalogView';
import { ContactView } from '@/views/ContactView';
import { buildWhatsAppBookingUrl } from '@/utils/whatsapp';

function resolveNavFromLocation(): NavSection {
  if (typeof window === 'undefined') {
    return 'inicio';
  }

  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (hash === 'catalogo' || hash === 'sobre' || hash === 'contato') {
    return hash;
  }

  const lastSegment = window.location.pathname
    .split('/')
    .filter(Boolean)
    .pop()
    ?.toLowerCase();

  if (
    lastSegment === 'catalogo' ||
    lastSegment === 'sobre' ||
    lastSegment === 'contato'
  ) {
    return lastSegment;
  }

  return 'inicio';
}

function syncUrlHash(section: NavSection): void {
  if (typeof window === 'undefined') {
    return;
  }

  const targetHash = section === 'inicio' ? '' : `#${section}`;
  if (window.location.hash !== targetHash) {
    const baseUrl = `${window.location.pathname}${window.location.search}`;
    window.history.pushState(null, '', `${baseUrl}${targetHash}`);
  }
}

export default function App() {
  const [activeNav, setActiveNav] = useState<NavSection>(() =>
    resolveNavFromLocation()
  );
  const [catalogFilter, setCatalogFilter] = useState<CatalogFilter>('todos');

  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    readStoredJson<CartItem[]>(SITE_CONFIG.storageKeys.cart, [])
  );
  const [cartModalOpen, setCartModalOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [booking, setBooking] = useState<{
    serviceId?: string;
    barberId?: string;
  } | null>(null);
  const [aboutModalOpen, setAboutModalOpen] = useState(false);

  useEffect(() => {
    writeStoredJson(SITE_CONFIG.storageKeys.cart, cartItems);
  }, [cartItems]);

  useEffect(() => {
    const handleLocationChange = () => {
      const nextNav = resolveNavFromLocation();
      setActiveNav(nextNav);
      if (nextNav === 'sobre') {
        window.setTimeout(() => {
          document
            .getElementById('sobre')
            ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 40);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    window.addEventListener('hashchange', handleLocationChange);
    window.addEventListener('popstate', handleLocationChange);

    if (resolveNavFromLocation() === 'sobre') {
      window.setTimeout(() => {
        document
          .getElementById('sobre')
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }

    return () => {
      window.removeEventListener('hashchange', handleLocationChange);
      window.removeEventListener('popstate', handleLocationChange);
    };
  }, []);

  const cartSummary = calculateCartSummary(cartItems, PRODUCTS);

  const handleNavigate = (section: NavSection) => {
    setActiveNav(section);
    syncUrlHash(section);

    if (section === 'sobre') {
      window.setTimeout(() => {
        document
          .getElementById('sobre')
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
      return;
    }

    if (section === 'catalogo') {
      setCatalogFilter('todos');
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectServiceCard = (category: ServiceCategory) => {
    setCatalogFilter(category);
    setActiveNav('catalogo');
    syncUrlHash('catalogo');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBrowseProducts = () => {
    setCatalogFilter('produtos');
    setActiveNav('catalogo');
    syncUrlHash('catalogo');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBook = (
    serviceId?: string,
    barberId?: string
  ) => {
    const walkIn = SITE_CONFIG.serviceMode === 'ordem-de-chegada';
    if (!walkIn && !SITE_CONFIG.bookingUrl) {
      setBooking({ serviceId, barberId });
      return;
    }
    const url =
      (!walkIn && SITE_CONFIG.bookingUrl) ||
      buildWhatsAppBookingUrl({ serviceId, barberId });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleAddToCart = (productId: string) => {
    setCartItems((prev) => addToCart(prev, productId));
  };

  const handleUpdateCartQuantity = (productId: string, delta: number) => {
    setCartItems((prev) => updateCartQuantity(prev, productId, delta));
  };

  const handleRemoveFromCart = (productId: string) => {
    setCartItems((prev) => removeFromCart(prev, productId));
  };

  const showingHome = activeNav === 'inicio' || activeNav === 'sobre';

  return (
    <div className="min-h-screen flex flex-col bg-[#080808] text-[#EEEEEE]">
      <Header
        activeNav={activeNav}
        cartCount={cartSummary.totalItems}
        onNavigate={handleNavigate}
        onOpenCart={() => setCartModalOpen(true)}
        onOpenSearch={() => setSearchModalOpen(true)}
      />

      <main key={activeNav} className="page-transition flex-1 pb-28 md:pb-0">
        {showingHome && (
          <HomeView
            onBookViaWhatsApp={() => handleBook()}
            onBrowseServices={() => handleNavigate('catalogo')}
            onBrowseProducts={handleBrowseProducts}
            onSelectCategory={handleSelectServiceCard}
            onBookServiceViaWhatsApp={(serviceId) =>
              handleBook(serviceId)
            }
            onAddToCart={handleAddToCart}
            onOpenAboutModal={() => setAboutModalOpen(true)}
          />
        )}

        {activeNav === 'catalogo' && (
          <CatalogView
            activeFilter={catalogFilter}
            onChangeFilter={setCatalogFilter}
            onBookViaWhatsApp={(serviceId) => handleBook(serviceId)}
            onAddToCart={handleAddToCart}
            onBackHome={() => handleNavigate('inicio')}
          />
        )}

        {activeNav === 'contato' && (
          <ContactView
            onBookViaWhatsApp={() => handleBook()}
            onBackHome={() => handleNavigate('inicio')}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
      <MobileDock
        activeNav={activeNav}
        activeFilter={catalogFilter}
        onNavigate={handleNavigate}
        onBookViaWhatsApp={() => handleBook()}
        onBrowseProducts={handleBrowseProducts}
      />

      <CartModal
        isOpen={cartModalOpen}
        items={cartItems}
        onClose={() => setCartModalOpen(false)}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveFromCart}
        onGoToCatalog={() => {
          handleBrowseProducts();
        }}
      />

      <SearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        onBookViaWhatsApp={(serviceId) => handleBook(serviceId)}
        onAddToCart={(productId) => {
          handleAddToCart(productId);
          setCartModalOpen(true);
        }}
      />

      {booking && (
        <BookingModal
          initialServiceId={booking.serviceId}
          initialBarberId={booking.barberId}
          onClose={() => setBooking(null)}
        />
      )}

      <AboutModal
        isOpen={aboutModalOpen}
        onClose={() => setAboutModalOpen(false)}
        onBookWithBarberViaWhatsApp={(barberId) =>
          handleBook(undefined, barberId)
        }
      />
    </div>
  );
}
