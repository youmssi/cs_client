import type { Localized, Seo } from './types';

interface ProductText {
  /** Block types of the layout, in order; the script stops if the page differs. */
  blocks: string[];
  fields: Localized<{ tagline: string; target_institution: string; geography_focus: string }>;
  seo: Localized<Seo>;
  /**
   * Layout values by path (`<block>.<field>…`). English values fix the current
   * English layout; the French layout is a copy of it (same images) with the
   * French values written over every text.
   */
  layout: Localized<Record<string, string>>;
}

const lines = (...items: string[]) => items.join('\n');

const nbah: ProductText = {
  blocks: [
    'product-hero',
    'stats-bar',
    'feature-deep-dive',
    'tech-stack',
    'use-cases',
    'pricing',
    'delivery-model',
    'product-cta-final',
  ],
  fields: {
    fr: {
      tagline: 'La gestion hospitalière pensée pour les institutions africaines.',
      target_institution: 'Hôpitaux publics et privés, de 50 à 500 lits',
      geography_focus: "Cameroun, Côte d'Ivoire, Sénégal",
    },
    en: {
      tagline: 'Hospital management built for African institutions.',
      target_institution: 'Public and private hospitals, 50–500 beds',
      geography_focus: "Cameroon, Côte d'Ivoire, Senegal",
    },
  },
  seo: {
    fr: {
      meta_title: 'Nbâh, logiciel de gestion hospitalière',
      meta_description:
        'Dossiers patients, rendez-vous, prescriptions, facturation et messagerie du personnel dans un seul système, conçu pour les hôpitaux africains. En SaaS, sur site ou en hybride.',
      keywords: 'Nbâh, logiciel de gestion hospitalière, dossier patient, gestion de clinique Afrique, facturation hôpital, prise de rendez-vous médicale',
    },
    en: {
      meta_title: 'Nbâh, hospital management software',
      meta_description:
        'Patient records, scheduling, prescriptions, billing and staff messaging in one system built for African hospitals. SaaS, on-premise or hybrid.',
      keywords: 'Nbâh, hospital management software, patient records, clinic management Africa, hospital billing, medical appointment scheduling',
    },
  },
  layout: {
    en: {
      '3.groups.1.items': lines('Spring Boot (Java)', 'PostgreSQL', 'MinIO', 'WebSocket', 'JWT'),
      '4.header_section.sub_heading': 'Each role gets the screens and actions it needs every day.',
      '5.header_section.heading': 'Plans for every size of hospital',
      '5.header_section.sub_heading': 'Prices in US dollars. Start with a pilot, then move to a full deployment.',
      '5.frequency_toggle_label_monthly': 'Monthly',
      '5.frequency_toggle_label_yearly': 'Yearly',
      '5.price_unit_monthly': 'per month',
      '5.price_unit_yearly': 'per year',
      '6.modes.1.title': 'On-premise',
      '6.header_section.heading': 'Deploy Nbâh where your data must live.',
      '6.header_section.sub_heading': 'Pick the model that matches your infrastructure and your compliance rules.',
    },
    fr: {
      '0.eyebrow': 'Système opérationnel clinique',
      '0.heading': 'Le système clinique que les hôpitaux africains ont vraiment envie d’utiliser.',
      '0.sub_heading':
        'Dossiers patients, prise de rendez-vous, prescriptions, facturation et messagerie du personnel en temps réel, dans un système de production conçu dès le départ pour les parcours cliniques africains.',
      '0.primary_cta.text': 'Réserver une démo',
      '0.secondary_cta.text': 'Voir la démo',
      '1.eyebrow': "Conçu pour l'échelle institutionnelle",
      '1.items.0.unit': 'patients/jour',
      '1.items.0.label': 'Suivis lors d’un pilote dans un seul hôpital',
      '1.items.1.unit': 'remplacement',
      '1.items.1.label': 'Garantie de continuité de l’ingénierie',
      '1.items.2.unit': 'rôles',
      '1.items.2.label': 'Parcours administrateur · médecin · secrétaire',
      '1.items.3.unit': 'disponibilité visée',
      '1.items.3.label': 'Support aux heures WAT/CET',
      '2.header_section.heading': 'Tous les parcours cliniques, dans un seul système.',
      '2.header_section.sub_heading': 'Parcourez les cartes pour voir comment chaque fonction répond à un vrai problème institutionnel.',
      '2.features.0.title': 'Tableau de bord clinique multi-rôles',
      '2.features.0.description':
        "Trois tableaux de bord par rôle (administrateur, médecin, secrétaire), chacun avec les données et les actions dont ce rôle a vraiment besoin. La double validation est intégrée à la couche de données, pas ajoutée après coup.",
      '2.features.0.bullets': lines(
        'Accès par rôle dès le premier jour',
        "Contrôle de l'administrateur sur chaque modification d'un dossier clinique",
        "Chronologie d'activité et journal d'audit",
        'Alertes en temps réel sur les rendez-vous et les prescriptions',
      ),
      '2.features.1.title': 'Des dossiers patients qui gardent un vrai historique médical',
      '2.features.1.description':
        "Allergies, consultations passées, prescriptions, notes de rendez-vous, historique de facturation : tout est rattaché à un seul dossier patient. Consultable, exportable, propriété de l'hôpital.",
      '2.features.1.bullets': lines(
        'Allergies et maladies chroniques visibles sur chaque écran',
        "Historique des visites avec piste d'audit complète",
        'Facturation et statut de paiement par patient',
        'Export PDF pour les orientations',
      ),
      '2.features.2.title': 'Prise de rendez-vous avec gestion des conflits',
      '2.features.2.description':
        "Un agenda basé sur FullCalendar qui détecte automatiquement les conflits. Quand un créneau n'est pas disponible, le système propose les alternatives les plus proches : fini les médecins réservés trois fois.",
      '2.features.2.bullets': lines(
        'Agenda par médecin et par service',
        'Détection automatique des conflits',
        'Créneaux alternatifs proposés à la volée',
        'Rappels par SMS et e-mail (prévus au 3e trimestre)',
      ),
      '2.features.3.title': 'Des prescriptions liées au médecin traitant',
      '2.features.3.description':
        "Chaque prescription est liée au médecin qui l'a émise, synchronisée avec le dossier du patient et imprimable sur l'en-tête de l'hôpital. Vous pouvez prouver qui a prescrit quoi, et quand.",
      '2.features.3.bullets': lines(
        'Signature du médecin sur chaque prescription',
        'Synchronisation automatique avec le dossier patient',
        "Impression sur l'en-tête de l'hôpital",
        'Historique des prescriptions par patient',
      ),
      '2.features.4.title': 'Un suivi des factures auquel les directeurs financiers se fient',
      '2.features.4.description':
        "Facturation par visite, statut de paiement, filtres par patient, service ou période. Conçu pour la réalité quotidienne de la finance hospitalière en Afrique : paiements partiels, remboursements d'assurance et visibilité sur la trésorerie.",
      '2.features.4.bullets': lines(
        'Filtres par statut : payé · partiel · impayé',
        'Rapports de recettes par période',
        'Historique des paiements par patient',
        'Vue des créances par ancienneté',
      ),
      '2.features.5.title': 'Messagerie du personnel en temps réel',
      '2.features.5.description':
        'Une messagerie WebSocket pour que la secrétaire signale un patient urgent au médecin de garde, dans le système qu’ils utilisent déjà. Accusés de lecture inclus.',
      '2.features.5.bullets': lines(
        "Messagerie instantanée dans l'application",
        'Accusé de lecture sur chaque message',
        'Historique des échanges par dossier',
        'Dossiers patients joints aux messages',
      ),
      '3.header_section.heading': 'Construit sur une stack que votre CTO connaît.',
      '3.header_section.sub_heading': "Des technologies modernes de niveau production, développées depuis l'Afrique et prêtes pour son échelle.",
      '3.groups.0.label': 'Front-end',
      '3.groups.1.label': 'Back-end',
      '3.groups.2.label': 'Infrastructure',
      '3.groups.2.items': lines('Docker', 'Vercel', 'Render', 'Stockage compatible S3', 'GitHub Actions'),
      '4.header_section.heading': "Un seul système. Chaque rôle de l'hôpital.",
      '4.header_section.sub_heading': 'Chaque rôle dispose des écrans et des actions dont il a besoin au quotidien.',
      '4.cases.0.persona_label': "Pour le directeur d'hôpital",
      '4.cases.0.description':
        "Une vue en temps réel de l'activité de l'hôpital (rendez-vous, occupation, recettes) sans courir après cinq tableurs différents.",
      '4.cases.0.bullets': lines(
        "L'activité du jour en un coup d'œil",
        'Rapports de recettes par médecin et par service',
        'Dossiers tenus et prêts pour les audits',
      ),
      '4.cases.1.persona_label': 'Pour le médecin',
      '4.cases.1.description':
        "Moins d'administratif, plus de médecine. Rendez-vous, historique patient et prescriptions dans une interface rapide, accessible depuis n'importe quel appareil.",
      '4.cases.1.bullets': lines(
        'Le planning du jour en premier',
        "L'historique du patient à un clic",
        "Prescriptions sur l'en-tête de l'hôpital, immédiatement",
      ),
      '4.cases.2.persona_label': 'Pour la secrétaire',
      '4.cases.2.description':
        "Planifier, enregistrer, facturer et écrire au médecin de garde sans quitter l'écran. Conçu pour la personne qui fait tourner la journée de l'hôpital.",
      '4.cases.2.bullets': lines(
        'Agenda avec détection automatique des conflits',
        'Enregistrement rapide des patients',
        "Messagerie en temps réel avec l'équipe soignante",
      ),
      '5.header_section.heading': 'Des formules pour chaque taille d’hôpital',
      '5.header_section.sub_heading': 'Prix en dollars américains. Commencez par un pilote, puis passez au déploiement complet.',
      '5.frequency_toggle_label_monthly': 'Mensuel',
      '5.frequency_toggle_label_yearly': 'Annuel',
      '5.price_unit_monthly': 'par mois',
      '5.price_unit_yearly': 'par an',
      '5.plans.0.name': 'Pilote',
      '5.plans.0.description': "Pilote sur un site pour les hôpitaux jusqu'à 50 personnes.",
      '5.plans.0.features': lines(
        '1 site hospitalier',
        "Jusqu'à 50 comptes du personnel",
        'Toutes les fonctions',
        'Support par e-mail (jour ouvré suivant)',
        'Engagement de 6 mois',
        "Atelier d'intégration inclus",
      ),
      '5.plans.1.name': 'Institution',
      '5.plans.1.description': 'Déploiement complet en production pour les hôpitaux de taille moyenne.',
      '5.plans.1.features': lines(
        '1 site hospitalier',
        "Jusqu'à 300 comptes du personnel",
        'Success Delivery Manager dédié',
        'Disponibilité garantie de 99,5 %',
        'Support prioritaire (réponse sous 4 h)',
        'Programme de formation du personnel',
        'Revues trimestrielles',
        'Générateur de rapports sur mesure',
      ),
      '5.plans.2.name': 'Enterprise',
      '5.plans.2.description': 'Multi-sites, en marque blanche ou sur site.',
      '5.plans.2.features': lines(
        'Sites et personnel illimités',
        'Déploiement sur site ou en cloud souverain',
        'Infrastructure dédiée',
        'Disponibilité garantie de 99,9 %',
        'Support prioritaire 24 h/24, 7 j/7',
        'Marque blanche possible',
        'Intégration avec vos systèmes existants',
        "SDM et équipe d'ingénierie dédiés",
      ),
      '5.plans.2.monthly_price': 'Sur devis',
      '5.plans.2.annual_price': 'Sur devis',
      '6.header_section.heading': 'Déployez Nbâh là où vos données doivent rester.',
      '6.header_section.sub_heading': 'Choisissez le modèle adapté à votre infrastructure et à vos règles de conformité.',
      '6.modes.0.badge': 'Le plus rapide',
      '6.modes.0.description': 'Hébergé par nos soins, prêt en quelques jours. Idéal pour les pilotes et les sites uniques.',
      '6.modes.1.badge': 'Le plus souverain',
      '6.modes.1.title': 'Sur site',
      '6.modes.1.description':
        "Déployé sur votre infrastructure. Les données ne quittent jamais votre institution. Conforme aux règles OHADA.",
      '6.modes.2.badge': 'Le plus flexible',
      '6.modes.2.title': 'Hybride',
      '6.modes.2.description': 'Une partie dans le cloud, une partie sur site, selon vos règles de conformité.',
      '7.eyebrow': 'Prêts à voir Nbâh dans votre hôpital ?',
      '7.heading': 'Réservez un appel découverte de 30 minutes.',
      '7.sub_heading':
        "Nous passons en revue vos parcours, identifions les gains les plus importants et préparons un plan de déploiement adapté à votre institution.",
      '7.primary_cta.text': 'Réserver un appel',
    },
  },
};

const suku: ProductText = {
  blocks: [
    'product-hero',
    'stats-bar',
    'feature-deep-dive',
    'tech-stack',
    'use-cases',
    'compare-slider',
    'pricing',
    'delivery-model',
    'product-cta-final',
  ],
  fields: {
    fr: {
      tagline: 'Des relevés de notes à la demande. La validation des notes, de bout en bout.',
      target_institution: 'Universités africaines, de 50 à 5 000 étudiants, multi-facultés',
      geography_focus: "Cameroun, Côte d'Ivoire, Sénégal, Bénin, RDC",
    },
    en: {
      tagline: 'Transcripts on demand. Grade validation, end to end.',
      target_institution: 'African universities, 50–5,000 students, multi-faculty',
      geography_focus: "Cameroon, Côte d'Ivoire, Senegal, Benin, DRC",
    },
  },
  seo: {
    fr: {
      meta_title: 'Sukū, gestion des notes et relevés de notes',
      meta_description:
        "Saisie des notes, validation, calcul des moyennes et mentions, relevés PDF à la demande. Le système de gestion académique des universités africaines.",
      keywords: 'Sukū, gestion des notes, relevé de notes PDF, calcul de moyenne, mentions, logiciel universitaire Afrique',
    },
    en: {
      meta_title: 'Sukū, grade management and transcripts',
      meta_description:
        'Grade entry, validation, GPA and honours, on-demand PDF transcripts. The academic records system for African universities.',
      keywords: 'Sukū, grade management, PDF transcripts, GPA calculation, university software Africa, academic records',
    },
  },
  layout: {
    en: {
      '3.groups.2.label': 'PDF · Excel · Storage · Mail',
      '4.header_section.heading': 'Built for everyone at the university',
      '4.header_section.sub_heading': 'Every role gets a workflow that matches its daily work.',
      '4.cases.0.description':
        'Run validation across every faculty, publish results and produce official transcripts in batches, with the university’s branding on every page.',
      '6.header_section.heading': 'Plans for every size of university',
      '6.header_section.sub_heading': 'Prices in US dollars. Start with a pilot semester, then roll out to every faculty.',
      '6.frequency_toggle_label_monthly': 'Monthly',
      '6.frequency_toggle_label_yearly': 'Yearly',
      '6.price_unit_monthly': 'per month',
      '6.price_unit_yearly': 'per year',
      '6.plans.0.description': 'A pilot semester for one faculty.',
      '6.plans.1.description': 'Full deployment across every faculty.',
      '6.plans.2.description': 'Unlimited students, white-label or on-premise.',
      '7.modes.1.title': 'On-premise',
    },
    fr: {
      '0.eyebrow': 'Dossiers académiques et gestion des notes',
      '0.heading': 'Des relevés en quelques secondes. Des notes validées, signées, verrouillées.',
      '0.sub_heading':
        "De la saisie des notes par l'enseignant à la validation par l'administration, jusqu'au téléchargement du relevé PDF par l'étudiant : chaque étape est tracée, chaque dossier est protégé contre la falsification. Système de mentions français intégré, export Excel et ZIP par lots.",
      '0.primary_cta.text': 'Réserver une démo',
      '0.secondary_cta.text': 'Voir un exemple de relevé',
      '1.eyebrow': 'Conçu pour la façon dont les universités africaines notent vraiment',
      '1.items.0.unit': 'étudiants',
      '1.items.0.label': 'Pris en charge avec la formule Institution',
      '1.items.1.unit': "d'attente pour un relevé",
      '1.items.1.label': "Généré à la demande par l'étudiant",
      '1.items.2.unit': 'niveaux',
      '1.items.2.label': 'Parcours enseignant → administration → étudiant',
      '1.items.3.unit': 'infalsifiable',
      '1.items.3.label': 'Chaque modification de note est tracée et signée',
      '2.features.0.title': "Cinq types d'évaluation, un seul écran, zéro Excel",
      '2.features.0.description':
        "Les enseignants saisissent les notes par étudiant et par cours, classées par type d'évaluation. Chaque note est liée à un type d'évaluation, pas seulement à un score brut, ce qui rend la piste d'audit utile. Les enseignants ne voient que leurs cours ; les administrateurs gèrent tout et peuvent importer en masse depuis Excel.",
      '2.features.0.bullets': lines(
        "Tableau de notes par cours, avec le nom des étudiants et une colonne par type d'évaluation",
        'Import Excel en masse pour la saisie de fin de semestre',
        'Un enseignant ne voit pas les notes des autres (contrôlé côté serveur)',
        "E-mail automatique à l'étudiant à chaque saisie ou modification de note",
      ),
      '2.features.1.title': 'Des moyennes justes. Des mentions attribuées comme chez vous.',
      '2.features.1.description':
        'Le calcul fait la moyenne pondérée (crédits du cours × note) ÷ total des crédits, puis attribue la mention francophone standard.',
      '2.features.1.bullets': lines(
        'Mentions françaises intégrées, pas de notation générique A/B/C',
        'Seuil de validation à 10/20, la norme des universités africaines',
      ),
      '2.features.2.title': "Des PDF aux couleurs de l'université, générés côté serveur en un clic",
      '2.features.2.description':
        "iText et PDFBox produisent le relevé officiel côté serveur : logo de l'université, informations de l'établissement, tableau des cours par semestre (code, intitulé, note, crédits, mention), moyenne générale, mention et résultat.",
      '2.features.2.bullets': lines(
        'Identité visuelle multi-universités, pour les groupes d’établissements',
        'Génération par lots : N étudiants × M semestres → un seul téléchargement ZIP',
        "Envoi par e-mail du relevé PDF directement à l'étudiant",
      ),
      '2.features.3.title': "Construit autour des semestres et des crédits de l'enseignement supérieur africain",
      '2.features.3.description':
        "L'administration définit les filières, les niveaux, les semestres et les cours. Un contrôle dédié garantit la cohérence du calendrier universitaire.",
      '2.features.3.bullets': lines(
        "Format de l'année universitaire strictement appliqué",
        'Un semestre ne peut pas commencer avant sa date de création',
        'Les enseignants ne voient que leurs cours ; les administrateurs gèrent tout',
        "Pondération des évaluations par cours, modifiable depuis l'administration",
      ),
      '3.header_section.heading': 'Java enterprise et stockage compatible S3. Le tout vous appartient.',
      '3.header_section.sub_heading':
        "Une stack que les universités peuvent héberger elles-mêmes, auditer et transmettre à l'équipe suivante, sans dépendance à un fournisseur.",
      '3.groups.0.label': 'Front-end',
      '3.groups.1.label': 'Back-end',
      '3.groups.2.label': 'PDF · Excel · Stockage · E-mail',
      '3.groups.2.items': lines(
        'iText 5.5.13',
        'PDFBox 3.0.2',
        'Apache POI 5.2.3',
        'MinIO 8.5.9 (compatible S3)',
        'Spring JavaMail',
        'Recharts',
      ),
      '4.header_section.heading': "Pensé pour chaque acteur de l'université",
      '4.header_section.sub_heading': 'Chaque rôle a un parcours adapté à son quotidien.',
      '4.cases.0.persona_label': 'Pour la scolarité',
      '4.cases.0.description':
        "Pilotez la validation dans toutes les facultés, publiez les résultats et produisez les relevés officiels par lots, aux couleurs de l'université sur chaque page.",
      '4.cases.0.bullets': lines(
        'Tableau de bord multi-facultés avec le statut de validation des notes',
        'Relevés par lots : N étudiants × M semestres → ZIP',
        "Identité de l'université (logo et adresse) reprise automatiquement sur chaque relevé",
        'Import Excel en masse pour reprendre les données existantes',
      ),
      '4.cases.1.persona_label': "Pour l'enseignant",
      '4.cases.1.description':
        "Saisissez les notes de toute une classe sur un seul écran, par type d'évaluation. Choisissez le cours, le type d'évaluation, puis entrez les notes de chaque étudiant.",
      '4.cases.1.bullets': lines(
        'Tableau de saisie avec le nom des étudiants et les colonnes de notes',
        'Liste limitée aux cours que vous enseignez',
        "Choix du type d'évaluation (devoir, test, examen, bonus, travail de groupe)",
        "Envoi en validation : l'administration relit avant publication",
      ),
      '4.cases.2.persona_label': "Pour l'étudiant",
      '4.cases.2.description':
        "Téléchargez votre relevé officiel à la demande : en-tête de l'université, moyenne calculée, mention, entièrement signé. Consultez vos notes par cours dès leur validation.",
      '4.cases.2.bullets': lines(
        'Notes par semestre, en lecture seule',
        'Moyenne du semestre en cours et mention',
        "Téléchargement PDF à la demande, sans passer par l'administration",
        'Notification par e-mail à chaque nouvelle note',
      ),
      '4.cases.3.persona_label': 'Pour le doyen',
      '4.cases.3.description':
        'Des analyses inter-facultés : répartition des notes par cours, taux de réussite par semestre, répartition des mentions par programme.',
      '4.cases.3.bullets': lines(
        'Répartition des mentions par cours (de Excellent à Insuffisant)',
        "Comparaison d'une année sur l'autre",
        'Filtres par filière, niveau, semestre et enseignant',
        'Export Excel pour les conseils',
      ),
      '5.header_section.heading': 'Des relevés papier aux téléchargements immédiats.',
      '5.header_section.sub_heading':
        "Faites glisser le curseur pour voir ce qui change quand une faculté passe d'Excel et du papier à Sukū en fin de session.",
      '5.pairs.0.title': 'Les relevés de fin de session',
      '5.pairs.0.before_label': 'Excel + papier',
      '6.header_section.heading': "Des formules pour chaque taille d'université",
      '6.header_section.sub_heading': 'Prix en dollars américains. Commencez par un semestre pilote, puis étendez à toutes les facultés.',
      '6.frequency_toggle_label_monthly': 'Mensuel',
      '6.frequency_toggle_label_yearly': 'Annuel',
      '6.price_unit_monthly': 'par mois',
      '6.price_unit_yearly': 'par an',
      '6.plans.0.name': 'Pilote',
      '6.plans.0.description': 'Un semestre pilote pour une faculté.',
      '6.plans.0.features': lines(
        '1 faculté',
        "Jusqu'à 1 000 étudiants",
        'Toutes les fonctions',
        'Support par e-mail',
        'Engagement de 6 mois',
      ),
      '6.plans.1.name': 'Institution',
      '6.plans.1.description': 'Déploiement complet dans toutes les facultés.',
      '6.plans.1.features': lines(
        'Multi-facultés',
        "Jusqu'à 8 000 étudiants",
        'Modèles de relevés sur mesure',
        'SDM dédié',
        'Disponibilité garantie de 99,5 %',
        'Support prioritaire',
        "Analyses d'une année sur l'autre",
      ),
      '6.plans.2.name': 'Enterprise',
      '6.plans.2.description': 'Étudiants illimités, en marque blanche ou sur site.',
      '6.plans.2.features': lines(
        'Étudiants illimités',
        'Marque blanche',
        'Option sur site',
        'Intégration avec vos systèmes de scolarité',
        'Support 24 h/24, 7 j/7',
        "Équipe d'ingénierie dédiée",
      ),
      '6.plans.2.monthly_price': 'Sur devis',
      '6.plans.2.annual_price': 'Sur devis',
      '7.header_section.heading': 'Déployez Sukū là où votre politique de scolarité l’exige.',
      '7.header_section.sub_heading':
        "Les dossiers académiques sont sensibles. Choisissez le modèle conforme à la politique de résidence des données de votre établissement.",
      '7.modes.0.badge': 'Le plus rapide',
      '7.modes.0.description':
        'Hébergé dans des régions cloud en Europe ou en Afrique, prêt en une semaine. Idéal pour un semestre pilote ou une seule faculté.',
      '7.modes.1.badge': 'Le plus souverain',
      '7.modes.1.title': 'Sur site',
      '7.modes.1.description':
        "L'application complète sur votre campus. Toutes vos notes et tous vos relevés restent sur le réseau de l'université.",
      '7.modes.2.badge': 'Le plus flexible',
      '7.modes.2.title': 'Hybride',
      '7.modes.2.description':
        "L'application sur notre cloud, les PDF et logos dans votre stockage. Démarrage rapide, dossiers conservés sur vos serveurs.",
      '8.eyebrow': 'Prêts à en finir avec les relevés papier dans votre université ?',
      '8.heading': "Mettez fin à l'ère des relevés papier dans votre université.",
      '8.sub_heading':
        "Réservez un appel de 30 minutes. Nous vous montrons une session sur Sukū, de la saisie des notes par l'enseignant au téléchargement du PDF par l'étudiant, et préparons un pilote pour votre prochain semestre.",
      '8.primary_cta.text': 'Réserver un appel',
    },
  },
};

export const products: Record<string, ProductText> = { nbah, suku };
