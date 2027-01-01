import { SITE_CONFIG } from './site';

const WALK_IN = SITE_CONFIG.serviceMode === 'ordem-de-chegada';

/** Textos dos botões conforme a forma de atendimento escolhida em site.ts. */
export const BOOKING = WALK_IN
  ? {
      cta: 'Chamar no WhatsApp',
      short: 'Chamar',
      notice: 'Atendimento por ordem de chegada',
      contactTitle: 'CONTATO',
      cardTitle: 'FALE COM A GENTE',
      cardText: 'Por lá, você tira dúvidas e pergunta como está o movimento.',
      nextStep: 'É só chegar. Se quiser, pergunte antes como está o movimento.',
    }
  : {
      cta: 'Agendar pelo WhatsApp',
      short: 'Agendar',
      notice: '',
      contactTitle: 'CONTATO E AGENDAMENTOS',
      cardTitle: 'AGENDAR UM HORÁRIO',
      cardText: 'Por lá, vocês combinam o serviço e o melhor horário.',
      nextStep: 'Escolha o serviço e o horário que combinam com você.',
    };

export function buildBookingMessage(
  details: string,
  walkIn: boolean = WALK_IN
): string {
  const intro = `Olá! Vim pelo site da ${SITE_CONFIG.brandName} e gostaria de`;
  return walkIn
    ? `${intro} ser atendido${details ? `: ${details}` : ''}. Como está o movimento agora?`
    : `${intro} agendar ${details || 'um horário'}. Pode me informar os horários disponíveis?`;
}

export const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${SITE_CONFIG.brandName}, ${SITE_CONFIG.address.streetWithDistrict}, ${SITE_CONFIG.address.cityState}`
)}`;

export const PHONE_URL = `tel:+55${SITE_CONFIG.contact.phone.replace(/\D/g, '')}`;
