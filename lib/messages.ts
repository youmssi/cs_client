import { DEFAULT_LOCALE, isLocale, type Locale } from '@/lib/constants';

/**
 * Interface labels that are part of the components, not of the CMS content.
 * Content (headings, plans, product copy) lives in Payload, per locale.
 */
export interface UiMessages {
  pricing: {
    primaryCta: string;
    secondaryCta: string;
    /** Fallback suffixes when a pricing block leaves its units unset. */
    monthlyUnit: string;
    yearlyUnit: string;
    monthlyToggle: string;
    yearlyToggle: string;
  };
  customBudget: {
    badge: string;
    submit: string;
    stepsTitle: string;
    steps: [string, string, string];
    margin: string;
    honesty: string;
  };
  catalog: {
    explore: string;
    comingSoon: string;
    deployment: { saas: string; onPremise: string; hybrid: string };
    /** Labels of the app categories, keyed by the stored value. */
    categories: Record<string, string>;
  };
  footer: {
    links: string;
    legal: string;
  };
  feature: {
    viewScreen: string;
    screenshot: string;
    previous: string;
    next: string;
    goToScreen: string;
  };
  product: {
    learnMore: string;
    status: Record<string, string>;
  };
}

export const UI_MESSAGES: Record<Locale, UiMessages> = {
  fr: {
    pricing: {
      primaryCta: 'Réserver un appel',
      secondaryCta: 'Commencer',
      monthlyUnit: 'par mois, mi-temps (80 h)',
      yearlyUnit: 'par mois, plein temps (160 h)',
      monthlyToggle: 'Mi-temps',
      yearlyToggle: 'Plein temps',
    },
    customBudget: {
      badge: 'Modèle sur mesure',
      submit: 'Soumettre votre projet et votre budget',
      stepsTitle: 'Comment ça marche',
      steps: [
        'Vous décrivez votre projet et indiquez votre budget maximum.',
        "Notre équipe analyse le périmètre et compose l'équipe adaptée.",
        'Nous vous envoyons une proposition sur mesure sous 72 heures, sans engagement.',
      ],
      margin: 'Nous appliquons une marge minimale de 8 % sur tous les projets sur mesure.',
      honesty: 'Si votre budget ne suffit pas, nous vous le dirons honnêtement.',
    },
    catalog: {
      explore: 'Découvrir la plateforme',
      comingSoon: 'Bientôt disponible',
      deployment: { saas: 'SaaS', onPremise: 'Sur site', hybrid: 'Hybride' },
      categories: {
        Healthcare: 'Santé',
        Education: 'Éducation',
        Finance: 'Finance',
        Logistics: 'Logistique',
        HR: 'Ressources humaines',
        ERP: 'ERP',
        Government: 'Secteur public',
        Retail: 'Commerce',
        Manufacturing: 'Industrie',
        Other: 'Autre',
      },
    },
    footer: {
      links: 'Liens rapides',
      legal: 'Mentions légales',
    },
    feature: {
      viewScreen: "Voir l'écran",
      screenshot: "Capture d'écran de la fonctionnalité",
      previous: 'Précédent',
      next: 'Suivant',
      goToScreen: "Aller à l'écran",
    },
    product: {
      learnMore: 'En savoir plus',
      status: {
        alpha: 'Alpha',
        beta: 'Bêta',
        ga: 'En production',
        'coming-soon': 'Bientôt disponible',
      },
    },
  },
  en: {
    pricing: {
      primaryCta: 'Book a call',
      secondaryCta: 'Get started',
      monthlyUnit: 'per month, part-time (80 h)',
      yearlyUnit: 'per month, full-time (160 h)',
      monthlyToggle: 'Part-time',
      yearlyToggle: 'Full-time',
    },
    customBudget: {
      badge: 'Custom model',
      submit: 'Submit your project and budget',
      stepsTitle: 'How it works',
      steps: [
        'You describe your project and share your maximum budget.',
        'Our team analyses the scope and designs the right team composition.',
        'We send you a tailored proposal within 72 hours, with no obligation.',
      ],
      margin: 'We keep a minimum 8% margin on all custom projects.',
      honesty: "If your budget doesn't fit, we'll tell you honestly.",
    },
    catalog: {
      explore: 'Explore the platform',
      comingSoon: 'Coming soon',
      deployment: { saas: 'SaaS', onPremise: 'On-premise', hybrid: 'Hybrid' },
      categories: {
        Healthcare: 'Healthcare',
        Education: 'Education',
        Finance: 'Finance',
        Logistics: 'Logistics',
        HR: 'Human resources',
        ERP: 'ERP',
        Government: 'Public sector',
        Retail: 'Retail',
        Manufacturing: 'Manufacturing',
        Other: 'Other',
      },
    },
    footer: {
      links: 'Quick links',
      legal: 'Legal',
    },
    feature: {
      viewScreen: 'View the screen',
      screenshot: 'Feature screenshot',
      previous: 'Previous',
      next: 'Next',
      goToScreen: 'Go to screen',
    },
    product: {
      learnMore: 'Learn more',
      status: {
        alpha: 'Alpha',
        beta: 'Beta',
        ga: 'In production',
        'coming-soon': 'Coming soon',
      },
    },
  },
};

export function getUiMessages(locale?: string | null): UiMessages {
  return UI_MESSAGES[locale && isLocale(locale) ? locale : DEFAULT_LOCALE];
}
