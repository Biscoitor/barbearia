import type { FC } from 'react';
import type { ServiceCategory } from '@/types/barbershop';
import { HeroSection } from '@/sections/HeroSection';
import { CategoryRailSection } from '@/sections/CategoryRailSection';
import { ServicesSection } from '@/sections/ServicesSection';
import { GallerySection } from '@/sections/GallerySection';
import { SignatureComboSection } from '@/sections/SignatureComboSection';
import { FeaturedProductsSection } from '@/sections/FeaturedProductsSection';
import { AboutSection } from '@/sections/AboutSection';
import { VisitInfoSection } from '@/sections/VisitInfoSection';

interface HomeViewProps {
  onBookViaWhatsApp: () => void;
  onBrowseServices: () => void;
  onBrowseProducts: () => void;
  onSelectCategory: (category: ServiceCategory) => void;
  onBookServiceViaWhatsApp: (serviceId: string) => void;
  onAddToCart: (productId: string) => void;
  onOpenAboutModal: () => void;
}

export const HomeView: FC<HomeViewProps> = ({
  onBookViaWhatsApp,
  onBrowseServices,
  onBrowseProducts,
  onSelectCategory,
  onBookServiceViaWhatsApp,
  onAddToCart,
  onOpenAboutModal,
}) => {
  return (
    <>
      <HeroSection
        onBookViaWhatsApp={onBookViaWhatsApp}
        onBrowseServices={onBrowseServices}
      />
      <CategoryRailSection onSelectCategory={onSelectCategory} />
      <ServicesSection
        onSelectCategory={onSelectCategory}
        onBrowseAll={onBrowseServices}
      />
      <GallerySection />
      <SignatureComboSection
        onBookServiceViaWhatsApp={onBookServiceViaWhatsApp}
      />
      <FeaturedProductsSection
        onAddToCart={onAddToCart}
        onViewAll={onBrowseProducts}
      />
      <AboutSection onOpenAboutModal={onOpenAboutModal} />
      <VisitInfoSection onBookViaWhatsApp={onBookViaWhatsApp} />
    </>
  );
};
