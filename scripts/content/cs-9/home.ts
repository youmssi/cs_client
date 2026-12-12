import type { Locale } from '../../../lib/constants';
import type { Json, Localized, Seo } from './types';

/** Ids that differ between databases, read from the current content. */
export interface HomeRefs {
  logos: number[];
  faqs: number[];
}

function cta(text: string, url: string, variant: 'default' | 'outline' = 'default'): Json {
  return { text, url, target: '_self', variant };
}

interface Plan {
  name: string;
  description: string;
  features: string[];
}

const PLAN_PRICES = [
  { monthly_price: '1500', annual_price: '2400', card_theme: 'light' },
  { monthly_price: '3000', annual_price: '5600', card_theme: 'dark' },
  { monthly_price: '4500', annual_price: '8000', card_theme: 'light' },
] as const;

const text = {
  fr: {
    hero: {
      heading: 'Recrutez des développeurs de classe mondiale en Afrique',
      sub_heading:
        "Des équipes d'ingénierie dédiées qui comprennent votre marché, vos opérations et votre fuseau horaire. Une livraison de classe mondiale, sans les compromis de l'offshore.",
      ctas: [cta('Voir nos tarifs', '#pricing'), cta('Réserver un appel découverte', '#contact', 'outline')],
    },
    references: {
      badge: 'Ils nous ont fait confiance',
      heading: 'Ils ont fait confiance à nos talents.',
      sub_heading:
        "Les ingénieurs de notre réseau ont livré pour des institutions de premier plan, en Afrique et au-delà.",
    },
    howItWorks: {
      badge: 'Comment ça marche',
      heading: 'Du besoin à la livraison en 4 étapes',
      sub_heading: 'Un processus structuré pour les entreprises : moins de friction, des livraisons à temps.',
      items: [
        ['Décrivez votre besoin', 'Partagez votre projet, votre stack et votre calendrier. Nous qualifions votre demande sous 72 heures.'],
        ['Nous composons votre équipe', 'Nous sélectionnons le bon profil dans notre réseau vérifié de développeurs basés en Afrique.'],
        ['Votre SDM prend le relais', 'Votre Success Delivery Manager gère la coordination quotidienne, les sprints et les rapports d’avancement.'],
        ['Livrez en confiance', 'Rapports hebdomadaires, démos toutes les deux semaines et garantie de remplacement sous 72 heures sur chaque contrat.'],
      ],
    },
    why: {
      badge: 'Pourquoi MRVIN100',
      heading: 'Pourquoi choisir MRVIN100 ?',
      sub_heading: 'Une qualité mondiale, des tarifs africains et une éthique transparente pour vos équipes à distance.',
      cards: [
        ['wallet', 'Des tarifs 30 à 50 % sous l’offshore', 'Un ingénieur dédié et un SDM à partir de 1 500 $ par mois, 30 à 50 % moins cher que l’offshore classique, sans rogner sur la qualité.'],
        ['badge-check', 'Une qualité vérifiée', 'Sélection en cinq étapes, relecture du code et garantie de remplacement sous 72 heures. Des ingénieurs africains à l’expérience internationale.'],
        ['map-pin', 'Des talents africains', 'Des développeurs basés en Afrique : proximité culturelle, valeur créée sur le continent et des équipes qui restent.'],
        ['hand-coins', 'La règle des 40 %', '40 % de ce que vous payez revient directement au développeur. Une rémunération juste pour attirer et garder les meilleurs.'],
        ['user-check', 'Un SDM dédié', 'Votre Success Delivery Manager suit le projet chaque jour : un seul interlocuteur, des rapports clairs, des résultats livrés.'],
        ['clock', 'Les mêmes horaires', "L'Afrique de l'Ouest et centrale travaille aux heures de l'Europe (WAT/CET) : réunions en direct, pas de passation de nuit."],
      ],
    },
    pricing: {
      badge: 'Formules et tarifs',
      heading: 'Des tarifs simples et transparents',
      sub_heading: 'Développeur dédié + Success Delivery Manager + garantie de remplacement sous 72 heures. Aucun frais caché.',
      monthlyToggle: 'Mi-temps',
      yearlyToggle: 'Plein temps',
      plans: [
        {
          name: 'Starter',
          description: '1 développeur dédié (Junior ou Middle) + SDM. Idéal pour les startups et les MVP.',
          features: [
            'Développeur Junior ou Middle dédié',
            'Success Delivery Manager inclus',
            "Rapports d'avancement hebdomadaires",
            'Garantie de remplacement sous 72 h',
            'Sprints agiles de 2 semaines',
            'Accès Discord, GitHub et Google Meet',
            'Même fuseau horaire (CET/WAT)',
          ],
        },
        {
          name: 'Populaire',
          description: '1 Middle + 2 Juniors + SDM dédié. Le meilleur rapport qualité-prix pour les équipes produit en croissance.',
          features: [
            '1 développeur Middle + 2 Juniors',
            'Success Delivery Manager dédié',
            '25 % de remise par rapport aux tarifs individuels',
            'Démos aux parties prenantes toutes les deux semaines',
            'Rétrospectives de sprint et optimisation',
            'Tout ce que comprend Starter',
            'Escalade prioritaire des incidents',
          ],
        },
        {
          name: 'Premium',
          description: 'Équipes senior ou spécialisées sur mesure + supervision du CEO. Pour les projets complexes des grandes entreprises.',
          features: [
            'Équipe senior et spécialisée sur mesure',
            'Revue stratégique mensuelle avec le CEO',
            'Conseil en architecture',
            'Support prioritaire (réponse sous 4 h)',
            'CI/CD et infrastructure sur mesure',
            'Tout ce que comprend Populaire',
            'Environnements de projet dédiés',
          ],
        },
      ] satisfies Plan[],
    },
    customBudget: {
      heading: 'Vous avez un budget précis ?',
      sub_heading: "Partagez votre projet et vos contraintes. Nous composons l'équipe adaptée, sans engagement.",
      trust_signals: 'Sans engagement\nRéponse sous 72 h\nTout budget étudié',
      cta_text: 'Soumettre votre projet et votre budget',
    },
    faq: {
      heading: 'Questions fréquentes',
      sub_heading: 'Tout ce que vous devez savoir avant de commencer.',
    },
    finalCta: {
      heading: "Prêts à construire avec l'excellence africaine ?",
      sub_heading:
        'Réservez un appel découverte gratuit de 30 minutes. Sans engagement, sans pression : une conversation sur vos besoins en ingénierie.',
      ctas: [cta('Réserver un appel gratuit', '#contact')],
    },
  },
  en: {
    hero: {
      heading: 'Hire world-class developers in Africa',
      sub_heading:
        'Dedicated engineering teams that understand your market, your operations and your timezone. World-class delivery without the offshore compromise.',
      ctas: [cta('Explore our rates', '#pricing'), cta('Book a discovery call', '#contact', 'outline')],
    },
    references: {
      badge: 'Trusted by',
      heading: 'They trusted our talent.',
      sub_heading: 'The engineers in our network have delivered for leading institutions across Africa and beyond.',
    },
    howItWorks: {
      badge: 'How it works',
      heading: 'From brief to delivery in 4 steps',
      sub_heading: 'A structured process for enterprise teams: less friction, delivery on time.',
      items: [
        ['Tell us your needs', 'Share your project, stack and timeline. We qualify your request within 72 hours.'],
        ['We match your team', 'We select the right developer profile from our vetted network of Africa-based engineers.'],
        ['Your SDM takes over', 'Your Success Delivery Manager handles daily coordination, sprints and progress reports.'],
        ['Deliver with confidence', 'Weekly reports, bi-weekly demos and a 72-hour replacement guarantee on every contract.'],
      ],
    },
    why: {
      badge: 'Why MRVIN100',
      heading: 'Why choose MRVIN100?',
      sub_heading: 'World-class quality, African rates and transparent ethics for your remote teams.',
      cards: [
        ['wallet', 'Rates 30–50% below offshore', 'A dedicated engineer and an SDM from $1,500 a month, 30–50% below the classic offshore model, without cutting quality.'],
        ['badge-check', 'Quality you can check', 'A five-step selection, code reviews and a 72-hour replacement guarantee. African engineers with international experience.'],
        ['map-pin', 'African talent', 'Developers based in Africa: cultural closeness, value created on the continent, and teams that stay.'],
        ['hand-coins', 'The 40% rule', '40% of what you pay goes directly to the developer. Fair pay attracts and keeps the best engineers.'],
        ['user-check', 'A dedicated SDM', 'Your Success Delivery Manager follows the project every day: one contact, clear reports, results delivered.'],
        ['clock', 'The same working hours', 'West and Central Africa work European hours (WAT/CET): live meetings, no overnight handover.'],
      ],
    },
    pricing: {
      badge: 'Plans & pricing',
      heading: 'Simple, transparent pricing',
      sub_heading: 'Dedicated developer + Success Delivery Manager + 72-hour replacement guarantee. No hidden fees.',
      monthlyToggle: 'Part-time',
      yearlyToggle: 'Full-time',
      plans: [
        {
          name: 'Starter',
          description: '1 dedicated developer (Junior or Middle) + SDM. Perfect for startups and MVPs.',
          features: [
            'Dedicated Junior or Middle developer',
            'Success Delivery Manager included',
            'Weekly progress reports',
            '72-hour replacement guarantee',
            'Agile sprints (2-week cycles)',
            'Discord, GitHub and Google Meet access',
            'Same timezone (CET/WAT)',
          ],
        },
        {
          name: 'Popular',
          description: '1 Middle + 2 Juniors + dedicated SDM. Best value for growing product teams.',
          features: [
            '1 Middle + 2 Junior developers',
            'Dedicated Success Delivery Manager',
            '25% discount vs individual rates',
            'Bi-weekly stakeholder demos',
            'Sprint retrospectives and optimisation',
            'Everything in Starter',
            'Priority issue escalation',
          ],
        },
        {
          name: 'Premium',
          description: 'Custom senior or niche teams + CEO oversight. For complex enterprise projects.',
          features: [
            'Custom senior and niche team',
            'Monthly strategic review with the CEO',
            'Architecture consulting',
            'Priority support (4-hour response)',
            'Custom CI/CD and infrastructure',
            'Everything in Popular',
            'Dedicated project environments',
          ],
        },
      ] satisfies Plan[],
    },
    customBudget: {
      heading: 'Have a specific budget?',
      sub_heading: 'Share your project and constraints. We design the right team for you, with no commitment.',
      trust_signals: 'No commitment\nResponse within 72 hours\nAny budget considered',
      cta_text: 'Submit your project and budget',
    },
    faq: {
      heading: 'Frequently asked questions',
      sub_heading: 'Everything you need to know before getting started.',
    },
    finalCta: {
      heading: 'Ready to build with African excellence?',
      sub_heading:
        'Book a free 30-minute discovery call. No commitment, no pressure: a conversation about your engineering needs.',
      ctas: [cta('Book a free call', '#contact')],
    },
  },
};

const BENTO_ILLUSTRATIONS = [
  'smart-simple-brilliant',
  'your-work-in-sync',
  'effortless-integration',
  'numbers-that-speak',
] as const;

/** Home page layout, the same sections in both locales (story CS-9). */
export function homeLayout(locale: Locale, refs: HomeRefs): Json[] {
  const t = text[locale];
  return [
    { blockType: 'hero', ...t.hero },
    {
      blockType: 'social-proof',
      header_section: {
        badge: { text: t.references.badge, variant: 'bar' },
        heading: t.references.heading,
        sub_heading: t.references.sub_heading,
      },
      logos: refs.logos,
    },
    {
      blockType: 'bento-grid',
      header_section: {
        badge: { text: t.howItWorks.badge, variant: 'grid' },
        heading: t.howItWorks.heading,
        sub_heading: t.howItWorks.sub_heading,
      },
      items: t.howItWorks.items.map(([title, description], i) => ({
        title,
        description,
        illustration: BENTO_ILLUSTRATIONS[i],
      })),
    },
    {
      blockType: 'delivery-model',
      header_section: {
        badge: { text: t.why.badge, variant: 'dot' },
        heading: t.why.heading,
        sub_heading: t.why.sub_heading,
      },
      modes: t.why.cards.map(([icon_name, title, description]) => ({ icon_name, title, description })),
    },
    {
      blockType: 'pricing',
      header_section: {
        badge: { text: t.pricing.badge, variant: 'pricing' },
        heading: t.pricing.heading,
        sub_heading: t.pricing.sub_heading,
      },
      frequency_toggle_label_monthly: t.pricing.monthlyToggle,
      frequency_toggle_label_yearly: t.pricing.yearlyToggle,
      plans: t.pricing.plans.map((plan, i) => ({
        name: plan.name,
        description: plan.description,
        features: plan.features.join('\n'),
        ...PLAN_PRICES[i],
      })),
    },
    { blockType: 'custom-budget', ...t.customBudget, cta_url: '#custom-project' },
    { blockType: 'faq', ...t.faq, faqs: refs.faqs },
    { blockType: 'cta', ...t.finalCta },
  ];
}

export const homeSeo: Localized<Seo> = {
  fr: {
    meta_title: "L'ingénierie d'entreprise pour l'Afrique",
    meta_description:
      "Des équipes d'ingénierie de classe mondiale pour les entreprises africaines. Développeurs dédiés + SDM + garantie de remplacement sous 72 h. Même fuseau horaire.",
    keywords:
      'ingénierie entreprise Afrique, développeurs dédiés Afrique, équipes ingénierie africaines, nearshore Afrique, externalisation logicielle Afrique, développeurs africains',
  },
  en: {
    meta_title: 'Enterprise Engineering for Africa',
    meta_description:
      'World-class engineering teams aligned with African enterprise operations. Dedicated developers + SDM + 72-hour replacement guarantee. Same timezone.',
    keywords:
      'enterprise engineering Africa, dedicated developers Africa, African engineering teams, nearshore Africa development, software outsourcing Africa, African developers',
  },
};
