import type { FC } from 'react';
import { MessageCircle } from 'lucide-react';
import { BOOKING } from '@/config/booking';
import { SITE_CONFIG } from '@/config/site';
import { MASTER_BARBERS } from '@/data/barbershop';
import { Button } from '@/components/ui/Button';
import { ModalShell } from '@/components/ui/ModalShell';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookWithBarberViaWhatsApp: (barberId: string) => void;
}

export const AboutModal: FC<AboutModalProps> = ({
  isOpen,
  onClose,
  onBookWithBarberViaWhatsApp,
}) => {
  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      title={`A HISTÓRIA DA ${SITE_CONFIG.brandName.toUpperCase()}`}
      subtitle="Conheça a equipe, os serviços e a proposta da barbearia."
      maxWidthClass="max-w-[640px]"
    >
      <div className="space-y-6">
        <p className="text-[16px] leading-[1.65] text-[#B5B5B5]">
          {SITE_CONFIG.brandName} reúne profissionais dedicados ao cuidado
          pessoal e a serviços feitos com atenção a cada detalhe. Conheça a
          equipe e encontre o estilo que combina com você.
        </p>

        <div>
          <h3 className="font-heading font-bold uppercase text-[20px] text-[#EEEEEE] mb-4">
            NOSSA EQUIPE
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {MASTER_BARBERS.map((barber) => (
              <div
                key={barber.id}
                className="p-4 bg-[#0E0E0E] border border-[#383838] rounded-[2px] flex flex-col justify-between gap-4"
              >
                <div>
                  <p className="font-heading font-bold uppercase text-[19px] text-[#EEEEEE]">
                    {barber.name}
                  </p>
                  <p className="text-[13px] text-[#B83B3E] font-medium mt-0.5">
                    {barber.role} · {barber.experienceYears} anos
                  </p>
                  <p className="mt-2 text-[14px] leading-[1.5] text-[#B5B5B5]">
                    {barber.specialty}
                  </p>
                </div>

                <Button
                  variant="secondary"
                  compact
                  onClick={() => {
                    onClose();
                    onBookWithBarberViaWhatsApp(barber.id);
                  }}
                  aria-label={`${BOOKING.short}: ${barber.name}`}
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  {BOOKING.short} com {barber.name.split(' ')[0]}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ModalShell>
  );
};
