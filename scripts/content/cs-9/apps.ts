import type { Localized, Seo } from './types';

/** Block types of the apps page, in order; the script stops if the page differs. */
export const APPS_PAGE_BLOCKS = ['hero', 'ecosystem-showcase', 'app-catalog', 'delivery-model', 'cta'];

/** Field values of the apps page layout, by path (`<block>.<field>…`). */
export const appsPageText: Localized<Record<string, string>> = {
  fr: {
    '0.ctas.1.url': '/#pricing',
    '1.industries.0.name': 'Santé',
    '1.industries.1.name': 'Éducation',
    '1.industries.2.name': 'Banque et finance',
    '1.industries.3.name': 'Logistique',
    '1.industries.4.name': 'Télécoms',
    '1.industries.5.name': 'Secteur public',
    '1.industries.6.name': 'RH et main-d’œuvre',
    '1.industries.7.name': 'Commerce',
    '1.header_section.badge.text': 'Environnements professionnels',
    '2.header_section.badge.text': 'Nos systèmes',
    '3.modes.0.badge': 'SaaS',
    '3.modes.0.title': 'Logiciel en tant que service',
    '3.modes.1.badge': 'Sur site',
    '3.modes.2.badge': 'Hybride',
    '3.header_section.badge.text': 'Déploiement',
  },
  en: {
    '1.header_section.badge.text': 'Enterprise environments',
    '2.header_section.badge.text': 'Our systems',
    '3.modes.1.badge': 'On-premise',
    '3.modes.1.title': 'On-premise deployment',
  },
};

export const appsPageSeo: Localized<Seo> = {
  fr: {
    meta_title: 'Systèmes pour les entreprises',
    meta_description:
      "Des systèmes logiciels prêts pour la production, conçus pour les institutions africaines : santé, éducation et au-delà. En SaaS, sur site ou en hybride.",
    keywords:
      'logiciels d\'entreprise Afrique, logiciel de gestion hospitalière, gestion des notes universitaires, relevés de notes, SaaS Afrique, logiciels de production',
  },
  en: {
    meta_title: 'Software systems',
    meta_description:
      'Production-ready software platforms built by MRVIN100 for African institutions: healthcare, education and beyond. SaaS, on-premise or hybrid.',
    keywords:
      'enterprise software Africa, hospital management software, university grade management, transcript platform, SaaS Africa, production software systems',
  },
};

interface AppEntry {
  /** Product page on this site, or null while the product has none. */
  external_url: string | null;
  is_saas: boolean;
  is_on_premise: boolean;
  is_hybrid: boolean;
}

/** Catalog entries by slug. Sany has no page yet: shown as coming soon. */
export const appEntries: Record<string, AppEntry> = {
  nbah: { external_url: '/apps/nbah', is_saas: true, is_on_premise: true, is_hybrid: true },
  sany: { external_url: null, is_saas: true, is_on_premise: true, is_hybrid: false },
  suku: { external_url: '/apps/suku', is_saas: true, is_on_premise: true, is_hybrid: true },
};

/** Localized catalog text by slug. */
export const appText: Record<string, Localized<{ tagline: string }>> = {
  nbah: {
    fr: { tagline: 'Gestion hospitalière complète : soins, rendez-vous, prescriptions et facturation dans un seul système' },
    en: { tagline: 'Complete hospital management: patient care, scheduling, prescriptions and billing in one system' },
  },
  sany: {
    fr: { tagline: "Plateforme d'admission et d'inscription en plusieurs étapes pour l'enseignement supérieur" },
    en: { tagline: 'Multi-step admission and registration platform for higher education institutions' },
  },
  suku: {
    fr: { tagline: 'Gestion des notes, calcul des moyennes et relevés de notes pour les universités' },
    en: { tagline: 'Grade management, GPA calculation and transcript generation for universities' },
  },
};
