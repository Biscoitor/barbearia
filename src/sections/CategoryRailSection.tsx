import { Sparkles, Scissors, UserRound, type LucideIcon } from 'lucide-react';
import type { FC } from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import type { ServiceCategory } from '@/types/barbershop';

interface CategoryRailSectionProps {
  onSelectCategory: (category: ServiceCategory) => void;
}

const CATEGORIES: {
  id: ServiceCategory;
  label: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    id: 'cortes',
    label: 'Cortes',
    description: 'Seu próximo visual',
    icon: Scissors,
  },
  {
    id: 'barba',
    label: 'Barba',
    description: 'Acabamento preciso',
    icon: UserRound,
  },
  {
    id: 'cuidados',
    label: 'Combos',
    description: 'Corte e barba juntos',
    icon: Sparkles,
  },
];

export const CategoryRailSection: FC<CategoryRailSectionProps> = ({
  onSelectCategory,
}) => {
  const railRef = useScrollReveal<HTMLDivElement>();

  return (
    <section
      aria-labelledby="category-rail-heading"
      className="category-rail-section py-8 md:py-12"
    >
      <div className="bronx-container">
        <div className="mb-5 flex items-end justify-between gap-4 md:mb-6">
          <div>
            <p className="eyebrow">DO SEU JEITO</p>
            <h2
              id="category-rail-heading"
              className="section-heading mt-1 text-[24px] md:text-[30px]"
            >
              POR ONDE COMEÇAMOS?
            </h2>
          </div>
          <span className="hidden text-[13px] text-[#9A9A9A] sm:block">
            Escolha uma experiência
          </span>
        </div>

        <div
          ref={railRef}
          data-scroll-reveal="pending"
          role="group"
          className="horizontal-rail grid grid-cols-3 gap-3 overflow-x-auto pb-1"
          aria-label="Categorias de serviços"
        >
          {CATEGORIES.map(({ id, label, description, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => onSelectCategory(id)}
              className="category-tile group min-w-[104px] rounded-2xl border border-white/10 bg-[#151515] p-3 text-left transition-colors hover:border-[#B83B3E] sm:min-w-0 sm:p-4"
              aria-label={`Ver serviços de ${label.toLowerCase()}`}
            >
              <span className="category-icon mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#841F22]/30 text-[#F06A5B] transition-colors group-hover:bg-[#841F22] group-hover:text-white">
                <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <span className="block font-heading text-[17px] font-bold uppercase text-[#EEEEEE] sm:text-[19px]">
                {label}
              </span>
              <span className="mt-0.5 block text-[12px] leading-tight text-[#9A9A9A] sm:text-[13px]">
                {description}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
