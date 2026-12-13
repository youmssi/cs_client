import type { Locale } from '../../../lib/constants';

/** Labels shown under each product's hero, per language. */
export const complianceTags: Record<string, Record<Locale, string[]>> = {
  nbah: {
    fr: ['Conforme OHADA', 'Souveraineté des données', 'Fuseaux WAT/CET', 'RGPD pris en compte'],
    en: ['OHADA Compliant', 'Data Sovereignty', 'WAT/CET Timezone', 'GDPR Aware'],
  },
  suku: {
    fr: [
      'Dossiers résistants à la falsification',
      'Relevés signés',
      "Piste d'audit",
      'Souveraineté des données',
      'RGPD pris en compte',
    ],
    en: ['Tamper-Resistant Records', 'Signed Transcripts', 'Audit Trail', 'Data Sovereignty', 'GDPR Aware'],
  },
};
