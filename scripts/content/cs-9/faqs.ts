import type { Localized } from './types';

interface Faq {
  question: string;
  answer: string;
}

/**
 * One FAQ set shared by both home pages, each entry written in both locales.
 * The English question identifies an entry when the script runs again.
 */
export const faqs: Localized<Faq>[] = [
  {
    en: {
      question: 'How much does a developer cost?',
      answer:
        'Plans start at $1,500 a month for a part-time dedicated developer (80 hours). Every plan includes a Success Delivery Manager and the 72-hour replacement guarantee. The prices are on this page, with no hidden fees.',
    },
    fr: {
      question: "Combien coûte un développeur ?",
      answer:
        "Les formules commencent à 1 500 $ par mois pour un développeur dédié à mi-temps (80 heures). Chaque formule comprend un Success Delivery Manager et la garantie de remplacement sous 72 heures. Les prix sont affichés sur cette page, sans frais cachés.",
    },
  },
  {
    en: {
      question: 'In which currency are prices set, and how do I pay?',
      answer:
        'Prices are set in US dollars. Payment goes through Dexpay: mobile money where it is available (Orange Money, MTN, Wave, Moov), Visa or Mastercard elsewhere. Dexpay charges in GNF, XAF or XOF; the amount charged is stated on your invoice before you pay. There is no live conversion.',
    },
    fr: {
      question: 'Dans quelle devise sont les prix, et comment payer ?',
      answer:
        "Les prix sont fixés en dollars américains. Le paiement passe par Dexpay : mobile money là où il est disponible (Orange Money, MTN, Wave, Moov), carte Visa ou Mastercard ailleurs. Dexpay encaisse en GNF, XAF ou XOF ; le montant prélevé figure sur votre facture avant le paiement. Il n'y a pas de conversion en temps réel.",
    },
  },
  {
    en: {
      question: 'What does the Success Delivery Manager (SDM) do?',
      answer:
        'Your SDM handles the daily coordination between you and your developer: sprint planning, progress reports and issue escalation. They are your single point of contact, so there is no management overhead on your side.',
    },
    fr: {
      question: 'Que fait le Success Delivery Manager (SDM) ?',
      answer:
        "Votre SDM assure la coordination quotidienne entre vous et votre développeur : planification des sprints, rapports d'avancement et remontée des problèmes. C'est votre interlocuteur unique : aucune charge de gestion de votre côté.",
    },
  },
  {
    en: {
      question: 'How does the 72-hour replacement guarantee work?',
      answer:
        'If your developer is unavailable or not the right fit, we replace them within 72 hours at no extra cost, without stopping your sprints. We keep a bench of vetted developers ready to start.',
    },
    fr: {
      question: 'Comment fonctionne la garantie de remplacement sous 72 heures ?',
      answer:
        "Si votre développeur est indisponible ou ne convient pas, nous le remplaçons sous 72 heures sans frais supplémentaires et sans interrompre vos sprints. Nous gardons une réserve de développeurs déjà sélectionnés, prêts à démarrer.",
    },
  },
  {
    en: {
      question: 'How do you ensure quality?',
      answer:
        'Every developer goes through a five-step selection: technical tests, interviews and reference checks. Your SDM follows the work every day, code is reviewed regularly, and the 72-hour replacement guarantee applies if goals are not met.',
    },
    fr: {
      question: 'Comment garantissez-vous la qualité ?',
      answer:
        "Chaque développeur passe une sélection en cinq étapes : tests techniques, entretiens et vérification des références. Votre SDM suit le travail chaque jour, le code est relu régulièrement et la garantie de remplacement sous 72 heures s'applique si les objectifs ne sont pas atteints.",
    },
  },
  {
    en: {
      question: 'How are the developers paid?',
      answer:
        'We apply a fixed rule: 40% of what you pay goes directly to the developer. Fair pay lets us attract and keep the best engineers. The rest covers the SDM, the structure and a reasonable margin.',
    },
    fr: {
      question: 'Comment les développeurs sont-ils rémunérés ?',
      answer:
        "Nous appliquons une règle fixe : 40 % de ce que vous payez revient directement au développeur. Une rémunération juste nous permet d'attirer et de garder les meilleurs ingénieurs. Le reste couvre le SDM, la structure et une marge raisonnable.",
    },
  },
  {
    en: {
      question: 'Where are the developers based?',
      answer:
        'Our developers are based in Africa and work fully remote. West and Central Africa share the working hours of Europe (WAT/CET), so meetings happen in real time.',
    },
    fr: {
      question: 'Où sont basés les développeurs ?',
      answer:
        "Nos développeurs sont basés en Afrique et travaillent entièrement à distance. L'Afrique de l'Ouest et l'Afrique centrale partagent les horaires de travail de l'Europe (WAT/CET) : les réunions se font en temps réel.",
    },
  },
  {
    en: {
      question: 'Is there a minimum commitment?',
      answer:
        'No. Contracts renew month to month and you can stop with 30 days’ notice. We recommend at least one month to see real results. There are no setup or management fees.',
    },
    fr: {
      question: 'Y a-t-il un engagement minimum ?',
      answer:
        "Non. Les contrats se renouvellent de mois en mois et vous pouvez arrêter avec un préavis de 30 jours. Nous recommandons au moins un mois pour voir de vrais résultats. Il n'y a ni frais de mise en place ni frais de gestion.",
    },
  },
  {
    en: {
      question: 'Can I start part-time and move to full-time?',
      answer:
        'Yes. Start part-time (80 hours a month) and move to full-time (160 hours a month) at any point with one week’s notice.',
    },
    fr: {
      question: 'Puis-je commencer à mi-temps puis passer à plein temps ?',
      answer:
        "Oui. Commencez à mi-temps (80 heures par mois) et passez à plein temps (160 heures par mois) à tout moment, avec un préavis d'une semaine.",
    },
  },
  {
    en: {
      question: 'Can I try before committing?',
      answer:
        'Yes. We assess your project for free, and we can start with a short sprint to validate the collaboration. Book a call and tell us what you need.',
    },
    fr: {
      question: "Puis-je essayer avant de m'engager ?",
      answer:
        "Oui. Nous évaluons votre projet gratuitement et pouvons commencer par un court sprint pour valider la collaboration. Réservez un appel et décrivez-nous votre besoin.",
    },
  },
  {
    en: {
      question: 'Which tech stacks do your developers cover?',
      answer:
        'Modern web, mobile and back-end stacks, with the architecture and workflow practices that go with them. Tell us your needs during the discovery call and we match you with the right profile.',
    },
    fr: {
      question: 'Quelles technologies vos développeurs maîtrisent-ils ?',
      answer:
        "Les technologies web, mobile et back-end actuelles, avec les pratiques d'architecture et de travail qui vont avec. Décrivez votre besoin lors de l'appel découverte et nous vous proposons le bon profil.",
    },
  },
];
