import { useState, type FC, type FormEvent } from 'react';
import {
  ArrowLeft,
  Clock,
  Mail,
  MessageCircle,
  MapPin,
  Phone,
} from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import type { ContactValidationErrors } from '@/types/barbershop';
import {
  hasValidationErrors,
  validateContactForm,
} from '@/utils/shopLogic';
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
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [preparedEmail, setPreparedEmail] = useState<string | null>(null);
  const whatsappUrl = buildWhatsAppBookingUrl();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm({ name, email, message });
    setErrors(validation);

    if (hasValidationErrors(validation)) {
      return;
    }

    const subject = encodeURIComponent(`Contato pelo site - ${name.trim()}`);
    const body = encodeURIComponent(
      `Nome: ${name.trim()}\nE-mail: ${email.trim()}\n\n${message.trim()}`
    );
    setPreparedEmail(
      `mailto:${SITE_CONFIG.contact.email}?subject=${subject}&body=${body}`
    );
  };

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
            CONTATO E AGENDAMENTOS
          </h1>
          <div
            className="mt-3 h-[3px] w-[72px] rounded-full bg-[#B83B3E]"
            aria-hidden="true"
          />
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
          <div className="flex flex-col gap-8">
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
                    <p className="text-[#EEEEEE] font-medium tabular-nums">
                      {SITE_CONFIG.contact.phone}
                    </p>
                    <p className="text-[14px] text-[#9A9A9A]">
                      {SITE_CONFIG.contact.email}
                    </p>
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
                    AGENDAR UM HORÁRIO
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
                {SITE_CONFIG.brandName}. Por lá, vocês combinam o serviço e o
                melhor horário.
              </p>
              <Button
                variant="primary"
                onClick={onBookViaWhatsApp}
                className="mt-5 w-full"
              >
                Agendar pelo WhatsApp
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="catalog-card h-fit rounded-2xl border border-white/10 bg-[#151515] p-6 md:p-8">
            <h2 className="font-heading font-bold uppercase text-[24px] text-[#EEEEEE]">
              ENVIE UMA MENSAGEM
            </h2>
            <div
              className="mt-3 mb-6 h-[3px] w-[48px] rounded-full bg-[#B83B3E]"
              aria-hidden="true"
            />

            {preparedEmail ? (
              <div
                role="status"
                className="rounded-xl border border-white/10 bg-[#0E0E0E] p-6"
              >
                <div className="flex items-start gap-3">
                  <Mail
                    className="w-6 h-6 text-[#B5B5B5] shrink-0 mt-0.5"
                    strokeWidth={1.75}
                  />
                  <div>
                    <h3 className="font-heading font-bold uppercase text-[20px] text-[#EEEEEE]">
                      MENSAGEM NÃO ENVIADA
                    </h3>
                    <p className="mt-2 text-[15px] text-[#B5B5B5]">
                      Este site não envia mensagens. Abra o aplicativo de
                      e-mail para revisar e enviar a mensagem; ela só será
                      enviada depois que você confirmar por lá.
                    </p>
                    <a
                      href={preparedEmail}
                      className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-[2px] bg-[#841F22] px-5 text-[15px] font-bold text-[#EEEEEE] hover:bg-[#A52A2D] transition-colors"
                    >
                      Abrir aplicativo de e-mail
                    </a>
                    <Button
                      variant="secondary"
                      compact
                      onClick={() => setPreparedEmail(null)}
                      className="mt-3 sm:ml-3"
                    >
                      Voltar ao formulário
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[14px] font-medium text-[#EEEEEE] mb-2"
                  >
                    Nome
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                      if (errors.name) {
                        setErrors((prev) => ({ ...prev, name: undefined }));
                      }
                    }}
                    placeholder="Seu nome completo"
                    className={`bronx-input ${errors.name ? 'bronx-input--error' : ''}`}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={
                      errors.name ? 'contact-name-error' : undefined
                    }
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      aria-live="polite"
                      className="mt-1.5 text-[13px] text-[#D94A4A]"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[14px] font-medium text-[#EEEEEE] mb-2"
                  >
                    E-mail
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (errors.email) {
                        setErrors((prev) => ({ ...prev, email: undefined }));
                      }
                    }}
                    placeholder="voce@exemplo.com"
                    className={`bronx-input ${errors.email ? 'bronx-input--error' : ''}`}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? 'contact-email-error' : undefined
                    }
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      aria-live="polite"
                      className="mt-1.5 text-[13px] text-[#D94A4A]"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[14px] font-medium text-[#EEEEEE] mb-2"
                  >
                    Mensagem
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(event) => {
                      setMessage(event.target.value);
                      if (errors.message) {
                        setErrors((prev) => ({ ...prev, message: undefined }));
                      }
                    }}
                    placeholder="Como podemos ajudar?"
                    className={`bronx-input min-h-[120px] resize-y ${
                      errors.message ? 'bronx-input--error' : ''
                    }`}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? 'contact-message-error' : undefined
                    }
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      aria-live="polite"
                      className="mt-1.5 text-[13px] text-[#D94A4A]"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <Button type="submit" variant="primary" className="w-full">
                  Preparar e-mail
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
