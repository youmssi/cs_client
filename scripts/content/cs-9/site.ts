import type { Localized, Seo } from './types';

export const siteSeo: Localized<Seo> = {
  fr: {
    meta_title: "L'ingénierie d'entreprise pour l'Afrique",
    meta_description:
      "Équipes d'ingénierie de classe mondiale pour les entreprises africaines. Développeurs dédiés, coordination SDM, garantie de remplacement sous 72 h. Même fuseau horaire.",
    keywords:
      'ingénierie entreprise Afrique, développeurs dédiés Afrique, équipes ingénierie africaines, nearshore Afrique, développement logiciel Afrique, développeurs africains',
  },
  en: {
    meta_title: 'Enterprise Engineering for Africa',
    meta_description:
      'World-class engineering teams for African enterprises. Dedicated developers, SDM coordination, 72-hour replacement guarantee. Same timezone, real results.',
    keywords:
      'enterprise engineering Africa, dedicated developers Africa, African engineering teams, nearshore Africa, software development Africa, African developers',
  },
};

export const footerDescription: Localized<string> = {
  fr: "Infrastructure d'ingénierie pour les entreprises africaines. Des talents d'ingénierie de classe mondiale et des systèmes opérationnels, construits pour le continent.",
  en: 'Engineering infrastructure for African enterprises. World-class engineering talent and operational systems, built for the continent.',
};

interface SocialLink {
  platform: 'linkedin' | 'facebook' | 'x' | 'github' | 'discord';
  url: string;
  label: string;
}

export const socialLinks: Localized<SocialLink[]> = {
  fr: [
    { platform: 'linkedin', url: 'https://linkedin.com/company/mrvin100', label: 'Suivez-nous sur LinkedIn' },
    { platform: 'facebook', url: 'https://www.facebook.com/mrvin100.de', label: 'Suivez-nous sur Facebook' },
    { platform: 'discord', url: 'https://discord.gg/JeJV9M6n', label: 'Rejoignez notre Discord' },
    { platform: 'github', url: 'https://github.com/youmssi', label: 'Notre GitHub' },
  ],
  en: [
    { platform: 'linkedin', url: 'https://linkedin.com/company/mrvin100', label: 'Follow us on LinkedIn' },
    { platform: 'facebook', url: 'https://www.facebook.com/mrvin100.de', label: 'Follow us on Facebook' },
    { platform: 'discord', url: 'https://discord.gg/JeJV9M6n', label: 'Join our Discord' },
    { platform: 'github', url: 'https://github.com/youmssi', label: 'Our GitHub' },
  ],
};
