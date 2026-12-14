import { DEFAULT_LOCALE, isLocale, type Locale } from '@/lib/constants';

/**
 * Interface labels that are part of the components, not of the CMS content.
 * Content (headings, plans, product copy) lives in Payload, per locale.
 */
export interface UiMessages {
  pageError: string;
  compare: { before: string; after: string };
  illustrations: {
    brief: {
      ariaLabel: string; title: string; projectType: string; projectTypeValue: string;
      stack: string; timeline: string; timelineOptions: [string, string, string]; submit: string; response: string;
    };
    match: {
      ariaLabel: string; title: string; count: string; available: string; onProject: string;
      match: string; replacement: string; roles: [string, string, string];
    };
    sprint: {
      ariaLabel: string; sprint: string; onTrack: string; columns: [string, string, string];
      tasks: [[string, string], [string, string], [string, string]]; standup: string; standupNote: string;
    };
    delivery: {
      ariaLabel: string; onTime: string; replacement: string; guaranteed: string; weekly: string;
      improving: string; weekPrefix: string; reportSent: string; everyMonday: string;
    };
  };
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
    map: {
      ariaLabel: string;
      inputTitle: string;
      inputText: string;
      coreText: string;
      openDetails: string;
      status: Record<string, string>;
      priceFrom: string;
      features: string;
      licence: string;
      deployment: string;
      visitSite: string;
      viewPage: string;
      bookDemo: string;
      close: string;
      newTab: string;
    };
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
    illustrations: {
      brief: {
        ariaLabel: 'Formulaire de description de projet',
        title: 'Nouveau projet',
        projectType: 'Type de projet',
        projectTypeValue: 'Application web',
        stack: 'Technologies',
        timeline: 'Calendrier',
        timelineOptions: ['1 mois', '3 mois', '6 mois et +'],
        submit: 'Envoyer le besoin',
        response: 'Réponse sous 72 h',
      },
      match: {
        ariaLabel: 'Profils de développeurs proposés',
        title: 'Profils proposés',
        count: '3 sur 12 vérifiés',
        available: 'Disponible',
        onProject: 'En mission',
        match: 'adéquation',
        replacement: 'Remplacement garanti sous 72 h',
        roles: ['Dév. full-stack', 'Ingénieur back-end', 'Ingénieur DevOps'],
      },
      sprint: {
        ariaLabel: 'Tableau de sprint suivi par le SDM',
        sprint: 'Sprint 3 — semaine 2',
        onTrack: 'Dans les temps',
        columns: ['À faire', 'En cours', 'Terminé'],
        tasks: [['Module d’authentification', 'Schéma de base v2'], ['Interface du tableau de bord', 'Pipeline CI/CD'], ['Mise en place du projet', 'Design system']],
        standup: 'Point quotidien — 9 h 00',
        standupNote: 'Rapport envoyé au client. 2 blocages levés.',
      },
      delivery: {
        ariaLabel: 'Indicateurs de livraison',
        onTime: 'Livraison à temps',
        replacement: 'Remplacement',
        guaranteed: 'garanti',
        weekly: 'Taux de livraison hebdomadaire',
        improving: '↑ En progression',
        weekPrefix: 'S',
        reportSent: 'Rapport hebdomadaire envoyé',
        everyMonday: 'Chaque lundi',
      },
    },
    pageError: "Cette page est momentanément indisponible. Merci de réessayer dans un instant.",
    compare: { before: "Avant", after: "Après" },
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
        Events: 'Événements et services',
        Productivity: 'Gestion de projet',
        Training: 'Formation des dirigeants',
        OpenSource: 'Cadre ouvert',
        Community: 'Communauté',
        Other: 'Autre',
      },
      map: {
        ariaLabel: 'Les solutions MRVIN100',
        inputTitle: 'Votre organisation',
        inputText: 'Un problème réel',
        coreText: 'Ingénierie et produits',
        openDetails: 'Voir le détail de',
        status: {
          live: 'En ligne',
          pilot: 'En pilote',
          in_development: 'En développement',
          coming_soon: 'Bientôt disponible',
        },
        priceFrom: 'Prix',
        features: 'Fonctionnalités clés',
        licence: 'Licence',
        deployment: 'Déploiement',
        visitSite: 'Visiter le site',
        viewPage: 'Voir la page',
        bookDemo: 'Réserver une démo',
        close: 'Fermer',
        newTab: "s'ouvre dans un nouvel onglet",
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
    illustrations: {
      brief: {
        ariaLabel: 'Project brief form',
        title: 'New project brief',
        projectType: 'Project type',
        projectTypeValue: 'Web application',
        stack: 'Tech stack',
        timeline: 'Timeline',
        timelineOptions: ['1 month', '3 months', '6 months+'],
        submit: 'Submit brief',
        response: 'Response within 72 hours',
      },
      match: {
        ariaLabel: 'Matched developer profiles',
        title: 'Matched profiles',
        count: '3 of 12 vetted',
        available: 'Available',
        onProject: 'On project',
        match: 'match',
        replacement: 'Replacement guaranteed within 72 hours',
        roles: ['Full-stack dev', 'Back-end engineer', 'DevOps engineer'],
      },
      sprint: {
        ariaLabel: 'Sprint board followed by the SDM',
        sprint: 'Sprint 3 — week 2',
        onTrack: 'On track',
        columns: ['To do', 'In progress', 'Done'],
        tasks: [['API auth module', 'DB schema v2'], ['Dashboard UI', 'CI/CD pipeline'], ['Project setup', 'Design system']],
        standup: 'Daily stand-up — 9:00 AM',
        standupNote: 'Progress report sent to the client. 2 blockers resolved.',
      },
      delivery: {
        ariaLabel: 'Delivery metrics',
        onTime: 'On-time delivery',
        replacement: 'Replacement',
        guaranteed: 'guaranteed',
        weekly: 'Weekly delivery rate',
        improving: '↑ Improving',
        weekPrefix: 'W',
        reportSent: 'Weekly report sent',
        everyMonday: 'Every Monday',
      },
    },
    pageError: "This page is temporarily unavailable. Please try again in a moment.",
    compare: { before: "Before", after: "After" },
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
        Events: 'Events and services',
        Productivity: 'Project management',
        Training: 'Executive education',
        OpenSource: 'Open framework',
        Community: 'Community',
        Other: 'Other',
      },
      map: {
        ariaLabel: 'MRVIN100 solutions',
        inputTitle: 'Your organisation',
        inputText: 'A real problem',
        coreText: 'Engineering and products',
        openDetails: 'See details of',
        status: {
          live: 'Live',
          pilot: 'Pilot',
          in_development: 'In development',
          coming_soon: 'Coming soon',
        },
        priceFrom: 'Price',
        features: 'Key features',
        licence: 'Licence',
        deployment: 'Deployment',
        visitSite: 'Visit the site',
        viewPage: 'View the page',
        bookDemo: 'Book a demo',
        close: 'Close',
        newTab: 'opens in a new tab',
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
