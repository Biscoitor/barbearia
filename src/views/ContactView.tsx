import type { FC } from 'react';
import {
  ArrowLeft,
  Clock,
  MessageCircle,
  MapPin,
  Phone,
} from 'lucide-react';
import { BOOKING, MAP_URL, PHONE_URL } from '@/config/booking';
import { SITE_CONFIG } from '@/config/site';
import { buildWhatsAppBookingUrl } from '@/utils/whatsapp';
import { Button } from '@/components/ui/Button';

interface ContactViewProps {
  onBookViaWhatsApp: () => void;
  onBackHome: () => void;
}

export const ContactView: FC<ContactViewProps> = ({
  onBookViaWhatsApp,
  onBackHome,
}) => {
  const whatsappUrl = buildWhatsAppBookingUrl();

  return (
    <section
      id="contato"
      aria-labelledby="contact-heading"
      className="catalog-view min-h-[70vh] bg-[#080808] py-8 md:py-14"
    >
      <div className="bronx-container">
        <div className="border-b border-white/10 pb-7">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-[14px] text-[#B5B5B5] hover:text-[#FFFFFF] transition-colors mb-4 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.75} />
            <span>Voltar ao início</span>
          </button>

          <h1
            id="contact-heading"
            className="section-heading text-[36px] md:text-[52px]"
          >
            {BOOKING.contactTitle}
          </h1>
          <div
            className="mt-3 h-[3px] w-[72px] rounded-full bg-[#B83B3E]"
            aria-hidden="true"
          />
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
            <div className="catalog-card rounded-2xl border border-white/10 bg-[#151515] p-6 md:p-8">
              <h2 className="font-heading font-bold uppercase text-[24px] text-[#EEEEEE]">
                {SITE_CONFIG.brandName}
              </h2>
              <div
                className="mt-3 mb-6 h-[3px] w-[48px] rounded-full bg-[#B83B3E]"
                aria-hidden="true"
              />

              <div className="space-y-4 text-[16px] text-[#B5B5B5]">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-5 h-5 text-[#B83B3E] shrink-0 mt-1"
                    strokeWidth={1.6}
                  />
                  <div>
                    <p className="text-[#EEEEEE] font-medium">
                      {SITE_CONFIG.address.streetWithDistrict}
                    </p>
                    <p className="text-[14px] text-[#9A9A9A]">
                      {SITE_CONFIG.address.cityState} ·{' '}
                      {SITE_CONFIG.address.zipCode}
                    </p>
                    <a
                      href={MAP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex min-h-10 items-center gap-2 font-medium text-[#F06A5B] hover:text-white"
                    >
                      Abrir no mapa
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="w-5 h-5 text-[#B83B3E] shrink-0 mt-1"
                    strokeWidth={1.6}
                  />
                  <div>
                    <p className="text-[#EEEEEE] font-medium">
                      {SITE_CONFIG.hours.open}
                    </p>
                    <p className="text-[14px] text-[#9A9A9A]">
                      {SITE_CONFIG.hours.closed}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="w-5 h-5 text-[#B83B3E] shrink-0 mt-1"
                    strokeWidth={1.6}
                  />
                  <div>
                    <a
                      href={PHONE_URL}
                      className="block text-[#EEEEEE] font-medium tabular-nums hover:text-white"
                    >
                      {SITE_CONFIG.contact.phone}
                    </a>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex min-h-10 items-center gap-2 font-medium text-[#F06A5B] hover:text-white"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Chamar no WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="catalog-card rounded-2xl border border-white/10 bg-[#151515] p-6 md:p-8">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="font-heading font-bold uppercase text-[24px] text-[#EEEEEE]">
                    {BOOKING.cardTitle}
                  </h2>
                  <div
                    className="mt-3 h-[3px] w-[48px] rounded-full bg-[#B83B3E]"
                    aria-hidden="true"
                  />
                </div>
                <MessageCircle
                  className="h-6 w-6 shrink-0 text-[#F06A5B]"
                  aria-hidden="true"
                />
              </div>

              <p className="mt-5 text-[15px] leading-relaxed text-[#B5B5B5]">
                Ao continuar, o WhatsApp abre com uma mensagem pronta para a{' '}
                {SITE_CONFIG.brandName}. {BOOKING.cardText}
              </p>
              <Button
                variant="primary"
                onClick={onBookViaWhatsApp}
                className="mt-5 w-full"
              >
                {BOOKING.cta}
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>

        </div>
      </div>
    </section>
  );
};
