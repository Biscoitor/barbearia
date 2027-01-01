import type { FC } from 'react';
import { Instagram } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { NAV_ITEMS } from '@/data/barbershop';
import type { NavSection } from '@/types/barbershop';
import { BrandLogo } from '@/components/ui/BrandLogo';

interface FooterProps {
  onNavigate: (section: NavSection) => void;
}

export const Footer: FC<FooterProps> = ({ onNavigate }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#080808] mt-8">
      <div className="bronx-container border-t border-[#383838] py-10 pb-32 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-[1.2fr_auto_1fr] gap-10 md:gap-12 items-start">
          <div>
            <button
              type="button"
              onClick={() => onNavigate('inicio')}
              aria-label={`Voltar ao início da ${SITE_CONFIG.brandName}`}
              className="text-left cursor-pointer"
            >
              <BrandLogo size="footer" />
            </button>
            <p className="mt-5 text-[14px] text-[#9A9A9A] leading-[1.6]">
              {SITE_CONFIG.address.streetWithDistrict}{' '}
              <br />
              {SITE_CONFIG.address.cityState} · {SITE_CONFIG.hours.openShort}
            </p>
          </div>

          <nav
            aria-label="Links do rodapé"
            className="flex flex-col gap-3 md:pr-14 md:border-r md:border-[#383838]"
          >
            {NAV_ITEMS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => onNavigate(link.id)}
                className="min-h-[44px] text-left text-[15px] font-medium text-[#B5B5B5] hover:text-[#FFFFFF] transition-colors py-2 cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex flex-col justify-between gap-6">
            {(SITE_CONFIG.social.vkUrl || SITE_CONFIG.social.instagramUrl) && (
              <div className="flex items-center gap-3">
                {SITE_CONFIG.social.vkUrl && (
                  <a
                    href={SITE_CONFIG.social.vkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${SITE_CONFIG.brandName} no VK`}
                    className="w-11 h-11 inline-flex items-center justify-center rounded-[2px] border border-[#383838] text-[#B5B5B5] hover:text-[#FFFFFF] hover:border-[#841F22] transition-colors"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="w-5 h-5 fill-current"
                      aria-hidden="true"
                    >
                      <path d="M13.162 18.994c.609 0 .858-.406.851-.915-.031-1.917.714-2.949 2.059-1.604 1.488 1.488 1.796 2.519 3.603 2.519h3.2c.808 0 1.126-.26 1.126-.668 0-.863-1.421-2.386-2.625-3.504-1.686-1.565-1.765-1.602-.313-3.486 1.801-2.339 4.157-5.336 2.073-5.336h-3.981c-.772 0-.828.435-1.103 1.083-.995 2.347-2.886 5.387-3.604 4.922-.751-.485-.407-2.406-.35-5.261.015-.754.011-1.271-1.141-1.539-.629-.145-1.241-.205-1.809-.205-2.273 0-3.841.953-2.95 1.119 1.571.293 1.42 3.692 1.054 5.16-.638 2.556-3.036-2.024-4.035-4.305-.241-.548-.315-.974-1.175-.974h-3.255c-.492 0-.787.16-.787.516 0 .602 2.96 6.72 5.786 9.77 2.756 2.975 5.48 2.708 7.376 2.708z" />
                    </svg>
                  </a>
                )}
                {SITE_CONFIG.social.instagramUrl && (
                  <a
                    href={SITE_CONFIG.social.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${SITE_CONFIG.brandName} no Instagram`}
                    className="w-11 h-11 inline-flex items-center justify-center rounded-[2px] border border-[#383838] text-[#B5B5B5] hover:text-[#FFFFFF] hover:border-[#841F22] transition-colors"
                  >
                    <Instagram className="w-5 h-5" strokeWidth={1.6} />
                  </a>
                )}
              </div>
            )}

            <p className="text-[13px] text-[#9A9A9A]">
              © {currentYear} {SITE_CONFIG.brandName}. Todos os direitos
              reservados.
            </p>
            {SITE_CONFIG.demoNotice && (
              <p className="text-[13px] text-[#9A9A9A]">
                {SITE_CONFIG.demoNotice}
              </p>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};
