import type { Locale } from '../../../lib/constants';

type Category = 'Healthcare' | 'Education' | 'Events' | 'Productivity' | 'Training' | 'OpenSource' | 'Community';
type Status = 'live' | 'pilot' | 'in_development' | 'coming_soon';

interface SolutionText {
  name: string;
  tagline: string;
  description: string;
  price_from: string;
  licence: string;
  /** One feature per line. */
  features: string;
}

export interface Solution {
  slug: string;
  category: Category;
  status: Status;
  /** Page about the solution on this site. */
  external_url: string | null;
  /** Canonical address where the solution is deployed. */
  site_url: string | null;
  is_saas: boolean;
  is_on_premise: boolean;
  is_hybrid: boolean;
  /** File in ./logos to upload, or the file name of an image already in the library. */
  logo: { file: string; alt: Record<Locale, string> } | { existing: string };
  text: Record<Locale, SolutionText>;
}

/**
 * Every MRVIN100 solution except dedicated teams, in map order. Facts come
 * from the company reference: product register (part 3) and part 5.
 */
export const solutions: Solution[] = [
  {
    slug: 'nbah',
    category: 'Healthcare',
    status: 'live',
    external_url: '/apps/nbah',
    site_url: null,
    is_saas: true,
    is_on_premise: true,
    is_hybrid: true,
    logo: { existing: 'Nbah_logo.png' },
    text: {
      fr: {
        name: 'Nbâh',
        tagline: 'Le système opérationnel clinique des hôpitaux et cliniques',
        description:
          'Un seul système pour le travail quotidien d’une clinique ou d’un hôpital : dossiers, rendez-vous, prescriptions et facturation ne vivent plus dans des cahiers et des tableurs séparés.',
        price_from: 'À partir de 499 $ / mois',
        licence: 'Propriétaire',
        features: [
          'Tableaux de bord par rôle (administration, médecin, secrétariat) avec double validation',
          'Dossiers patients',
          'Rendez-vous avec détection des conflits',
          'Ordonnances liées au médecin prescripteur',
          'Suivi des factures',
          'Messagerie du personnel en temps réel',
        ].join('\n'),
      },
      en: {
        name: 'Nbâh',
        tagline: 'The clinical operating system for hospitals and clinics',
        description:
          'One system for the daily work of a clinic or hospital, so records, appointments, prescriptions and billing stop living in separate notebooks and spreadsheets.',
        price_from: 'From $499 / month',
        licence: 'Proprietary',
        features: [
          'Role dashboards (admin, doctor, secretary) with maker-checker validation',
          'Patient records',
          'Scheduling with conflict detection',
          'Prescriptions bound to the issuing doctor',
          'Invoice tracking',
          'Real-time staff messaging',
        ].join('\n'),
      },
    },
  },
  {
    slug: 'suku',
    category: 'Education',
    status: 'live',
    external_url: '/apps/suku',
    site_url: 'https://suku.mrvin100.de',
    is_saas: true,
    is_on_premise: true,
    is_hybrid: true,
    logo: { existing: 'Suku_logo-removebg.png' },
    text: {
      fr: {
        name: 'Sukū',
        tagline: 'Notes, moyennes et relevés de notes pour les universités',
        description:
          'La fin du relevé papier : les notes sont saisies une fois, validées, puis transformées en relevés signés à la demande.',
        price_from: 'À partir de 290 $ / mois',
        licence: 'Propriétaire',
        features: [
          'Circuit enseignant → administration → étudiant',
          'Cinq types d’évaluation et import Excel en masse',
          'Moyenne pondérée sur 20 avec mentions',
          'Relevés PDF à vos couleurs et export ZIP par lot',
          'Journal d’audit de chaque modification',
        ].join('\n'),
      },
      en: {
        name: 'Sukū',
        tagline: 'Grades, averages and transcripts for universities',
        description:
          'The end of the paper transcript: grades are entered once, validated, and turned into signed transcripts on demand.',
        price_from: 'From $290 / month',
        licence: 'Proprietary',
        features: [
          'Teacher → admin → student workflow',
          'Five evaluation types and bulk Excel import',
          'Weighted average on the 20-point scale with mentions',
          'Branded PDF transcripts and batch ZIP export',
          'Audit log on every change',
        ].join('\n'),
      },
    },
  },
  {
    slug: 'sany',
    category: 'Education',
    status: 'coming_soon',
    external_url: null,
    site_url: null,
    is_saas: true,
    is_on_premise: true,
    is_hybrid: false,
    logo: { existing: 'Sany_logo-removebg.png' },
    text: {
      fr: {
        name: 'Sany',
        tagline: 'Admissions et inscriptions en ligne pour l’enseignement supérieur',
        description:
          'Les universités reçoivent les candidatures et les inscriptions en ligne, étape par étape, sans file d’attente.',
        price_from: 'Sur devis',
        licence: 'Propriétaire',
        features: [
          'Candidature en ligne en plusieurs étapes',
          'Vérification des documents',
          'Suivi des paiements de scolarité',
          'Circuit d’approbation par le comité d’admission',
        ].join('\n'),
      },
      en: {
        name: 'Sany',
        tagline: 'Online admissions and registration for higher education',
        description:
          'Universities take applications and registrations online, step by step, without queues.',
        price_from: 'On quote',
        licence: 'Proprietary',
        features: [
          'Multi-step online applications',
          'Document verification',
          'Tuition payment tracking',
          'Admission committee approval workflow',
        ].join('\n'),
      },
    },
  },
  {
    slug: 'jiku',
    category: 'Events',
    status: 'live',
    external_url: null,
    site_url: 'https://hellojiku.com',
    is_saas: true,
    is_on_premise: false,
    is_hybrid: false,
    logo: { file: 'jiku-logo.png', alt: { fr: 'Logo Jikū', en: 'Jikū logo' } },
    text: {
      fr: {
        name: 'Jikū',
        tagline: 'Invitations, billets, réservations et files d’attente',
        description:
          'Remplace le groupe WhatsApp, le fichier Excel et la liste papier pour tous ceux qui invitent des personnes ou reçoivent des clients.',
        price_from: 'Gratuit, puis 0,09 $ par invité',
        licence: 'Propriétaire',
        features: [
          'Invitations personnelles par WhatsApp ou e-mail et cartes d’invitation à partager',
          'Un billet QR par réponse positive et contrôle des entrées hors ligne',
          'Lien et QR de réservation avec rappels WhatsApp',
          'File d’attente du jour avec message « c’est votre tour »',
          'Aucune application à installer ; Jikū ne détient jamais l’argent de vos clients',
        ].join('\n'),
      },
      en: {
        name: 'Jikū',
        tagline: 'Invitations, tickets, bookings and queues',
        description:
          'Replaces the WhatsApp group, the Excel file and the paper list for anyone who invites guests or receives customers.',
        price_from: 'Free, then $0.09 per guest',
        licence: 'Proprietary',
        features: [
          'Personal WhatsApp or email invitations and shareable invitation cards',
          'One QR ticket per “yes” and offline check-in',
          'Booking link and QR with WhatsApp reminders',
          'Day queue with “it’s your turn” messages',
          'No app to install; Jikū never holds your customers’ money',
        ].join('\n'),
      },
    },
  },
  {
    slug: 'tum',
    category: 'Productivity',
    status: 'live',
    external_url: null,
    site_url: 'https://tum.mrvin100.de',
    is_saas: true,
    is_on_premise: true,
    is_hybrid: false,
    logo: { file: 'tum-logo.svg', alt: { fr: 'Logo Tûm', en: 'Tûm logo' } },
    text: {
      fr: {
        name: 'Tûm',
        tagline: 'Gestion de projet open source, gratuite à héberger soi-même',
        description:
          'Un seul espace pour les tâches, le planning et la visibilité de l’équipe, pour toute équipe.',
        price_from: 'Gratuit ; Pro à 17 $ / mois par espace',
        licence: 'GNU AGPLv3',
        features: [
          'Diagramme de Gantt avec dépendances et chemin critique',
          'Vues Kanban, liste et calendrier',
          'Limites de travail en cours et vue de charge',
          'Tableaux de bord, sous-tâches et mentions',
        ].join('\n'),
      },
      en: {
        name: 'Tûm',
        tagline: 'Open-source project execution, free to self-host',
        description: 'One workspace for tasks, timelines and team visibility, for any team.',
        price_from: 'Free; Pro at $17 / month per workspace',
        licence: 'GNU AGPLv3',
        features: [
          'Gantt timeline with dependencies and critical path',
          'Kanban, list and calendar views',
          'WIP limits and workload view',
          'Dashboards, subtasks and mentions',
        ].join('\n'),
      },
    },
  },
  {
    slug: 'coh0rt',
    category: 'Training',
    status: 'live',
    external_url: null,
    site_url: 'https://cohort.mrvin100.de',
    is_saas: false,
    is_on_premise: false,
    is_hybrid: false,
    logo: { file: 'coh0rt-logo.svg', alt: { fr: 'Logo Coh0rt', en: 'Coh0rt logo' } },
    text: {
      fr: {
        name: 'Coh0rt',
        tagline: 'Immersion en leadership numérique pour dirigeants',
        description:
          'Donner aux dirigeants assez de compréhension de la technologie pour poser la bonne question, peser une option, repérer un risque et défendre une décision, sans devenir techniciens.',
        price_from: '15 000 000 GNF par participant (session 26B)',
        licence: 'Programme',
        features: [
          '16 semaines, en ligne et en direct, en français',
          '8 à 10 participants par cohorte',
          'Quatre phases : Comprendre, Explorer, Transformer, Diriger',
          'Un livrable chaque semaine sur un vrai problème de votre organisation',
          'Rien n’est payé avant l’admission',
        ].join('\n'),
      },
      en: {
        name: 'Coh0rt',
        tagline: 'Digital leadership immersion for executives',
        description:
          'Gives leaders enough understanding of technology to ask the right question, weigh an option, spot a risk and defend a decision, without becoming technicians.',
        price_from: 'GNF 15,000,000 per participant (cohort 26B)',
        licence: 'Programme',
        features: [
          '16 weeks, online and live, in French (English speakers welcome)',
          '8 to 10 participants per cohort',
          'Four phases: Understand, Explore, Transform, Lead',
          'One deliverable every week on a real problem from your organisation',
          'Nothing is paid before admission',
        ].join('\n'),
      },
    },
  },
  {
    slug: 'mrvin100-model',
    category: 'OpenSource',
    status: 'live',
    external_url: null,
    site_url: 'https://model.mrvin100.de',
    is_saas: false,
    is_on_premise: false,
    is_hybrid: false,
    logo: { file: 'mrvin100-model-logo.svg', alt: { fr: 'Logo MRVIN100 Model', en: 'MRVIN100 Model logo' } },
    text: {
      fr: {
        name: 'MRVIN100 Model',
        tagline: 'Les règles de notre modèle de talents, publiées et ouvertes',
        description:
          'Publier les règles du métier de talents pour que d’autres puissent les vérifier, les adopter et les améliorer.',
        price_from: 'Gratuit',
        licence: 'Ouverte',
        features: [
          'Cinq principes : rémunération locale juste, compétences par le travail, économie transparente, qualité et responsabilité, adaptation locale et gouvernance ouverte',
          'Neuf chapitres, un atlas par pays, un simulateur et un guide comparatif',
          'Objectif de rémunération : les 30 % des salaires locaux comparables les plus élevés',
        ].join('\n'),
      },
      en: {
        name: 'MRVIN100 Model',
        tagline: 'The rules of our talent model, published and open',
        description:
          'Publishes the rules behind the talent business so that others can verify, adopt and improve them.',
        price_from: 'Free',
        licence: 'Open',
        features: [
          'Five principles: fair local pay, skills grow through work, transparent economics, quality and accountability, local adaptation with open governance',
          'Nine chapters, a country atlas, a simulator and a comparison guide',
          'Pay target: the top 30% of comparable local salaries',
        ].join('\n'),
      },
    },
  },
  {
    slug: 'collective',
    category: 'Community',
    status: 'live',
    external_url: null,
    site_url: 'https://discord.gg/JeJV9M6n',
    is_saas: false,
    is_on_premise: false,
    is_hybrid: false,
    logo: { existing: 'mrvin100.png' },
    text: {
      fr: {
        name: 'MRVIN100 Collective',
        tagline: 'La communauté qui construit une technologie souveraine pour l’Afrique',
        description:
          'Développeurs, entreprises et sponsors réunis autour de MRVIN100 pour construire une technologie souveraine pour l’Afrique.',
        price_from: 'Gratuit',
        licence: 'Communauté',
        features: [
          'Contribuer aux produits open source et propriétaires',
          'Parrainer et financer la formation des talents de la région',
          'Collaborer au sein d’équipes d’ingénieurs entre pays',
        ].join('\n'),
      },
      en: {
        name: 'MRVIN100 Collective',
        tagline: 'The community building sovereign technology for Africa',
        description:
          'Developers, enterprises and sponsors gathered around MRVIN100 to build sovereign technology for Africa.',
        price_from: 'Free',
        licence: 'Community',
        features: [
          'Contribute to open-source and proprietary products',
          'Sponsor and fund the training of regional talent',
          'Collaborate with cross-border engineering squads',
        ].join('\n'),
      },
    },
  },
];

/** Header of the map section on the apps page. */
export const mapHeader: Record<Locale, { heading: string; sub_heading: string }> = {
  fr: {
    heading: 'Tout ce que MRVIN100 construit',
    sub_heading:
      'Des produits et des programmes nés de problèmes réels : santé, éducation, événements, gestion de projet et formation des dirigeants. Choisissez-en un pour voir le détail.',
  },
  en: {
    heading: 'Everything MRVIN100 builds',
    sub_heading:
      'Products and programmes born from real problems: healthcare, education, events, project management and executive education. Pick one to see the details.',
  },
};

export const appsPageSeoDescription: Record<Locale, string> = {
  fr: 'Les produits et programmes MRVIN100 : Nbâh, Sukū, Sany, Jikū, Tûm, Coh0rt, MRVIN100 Model et Collective. Santé, éducation, événements, gestion de projet et formation des dirigeants.',
  en: 'MRVIN100 products and programmes: Nbâh, Sukū, Sany, Jikū, Tûm, Coh0rt, MRVIN100 Model and Collective. Healthcare, education, events, project management and executive education.',
};
