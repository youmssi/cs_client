import type { Locale } from '@/lib/constants';

export interface BookingMessages {
  title: string;
  description: string;
  loading: string;
  openInNewTab: string;
  slowHint: string;
  otherChannels: string;
  whatsapp: string;
  whatsappMessage: string;
  call: string;
  email: string;
  calendarTitle: string;
}

export const BOOKING_MESSAGES: Record<Locale, BookingMessages> = {
  fr: {
    title: 'Réserver un appel',
    description: 'Choisissez un créneau de 30 minutes. Sans engagement : une conversation sur vos besoins.',
    loading: 'Chargement du calendrier…',
    openInNewTab: 'Ouvrir le calendrier dans un nouvel onglet',
    slowHint: 'Le calendrier ne s’affiche pas ?',
    otherChannels: 'Vous préférez nous parler directement ?',
    whatsapp: 'WhatsApp',
    whatsappMessage: 'Bonjour MRVIN100, je souhaite échanger sur un projet.',
    call: 'Appeler',
    email: 'E-mail',
    calendarTitle: 'Calendrier de réservation MRVIN100',
  },
  en: {
    title: 'Book a call',
    description: 'Pick a 30-minute slot. No commitment: just a conversation about your needs.',
    loading: 'Loading the calendar…',
    openInNewTab: 'Open the calendar in a new tab',
    slowHint: 'Calendar not showing?',
    otherChannels: 'Prefer to talk to us directly?',
    whatsapp: 'WhatsApp',
    whatsappMessage: 'Hello MRVIN100, I would like to discuss a project.',
    call: 'Call',
    email: 'Email',
    calendarTitle: 'MRVIN100 booking calendar',
  },
};
