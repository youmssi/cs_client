import type { Localized, Seo } from './types';

/** Corrections to the story text: [current text, corrected text]. Already-corrected text is left alone. */
export const storyFixes: Localized<[string, string][]> = {
  fr: [
    ['surpayent pour leur développeurs', 'surpaient leurs développeurs'],
    [
      '40% de chaque contrat leur revient directement publié publiquement, non négociable. Une rémunération de premier ordre au Cameroun,',
      '40 % de chaque contrat leur revient directement : une règle publique et non négociable. Une rémunération de premier ordre sur leur marché,',
    ],
  ],
  en: [
    ['African enterprise realities.**.', 'African enterprise realities.**'],
    ['one conviction : ', 'one conviction: '],
    ['Top-tier compensation in Cameroon,', 'Top-tier pay in their home market,'],
    ['a clear scope,\n sprint cadence', 'a clear scope, sprint cadence'],
    ['-  **30–50%**', '- **30–50%**'],
  ],
};

export const storySeo: Localized<Seo> = {
  fr: {
    meta_title: 'Notre histoire',
    meta_description:
      "Pourquoi nous avons construit MRVIN100 : une infrastructure d'ingénierie pour les entreprises africaines, qui les relie à des ingénieurs de classe mondiale sur leur propre continent.",
    keywords:
      'histoire MRVIN100, plateforme ingénierie africaine, développement entreprise Afrique, à propos de MRVIN100, infrastructure ingénierie Afrique, modèle premium local',
  },
  en: {
    meta_title: 'Our story',
    meta_description:
      'Why we built MRVIN100: engineering infrastructure for African enterprises, connecting institutions with world-class engineers on their own continent.',
    keywords:
      'MRVIN100 story, African engineering platform, enterprise development Africa, about MRVIN100, engineering infrastructure Africa, Premium Local model',
  },
};
