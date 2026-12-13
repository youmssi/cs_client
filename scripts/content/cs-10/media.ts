import type { Locale } from '../../../lib/constants';

/** Client and technology logos: the alternative text is the name, in both languages. */
const LOGO_NAMES: Record<string, string> = {
  'Afriland_First_Bank.png': 'Afriland First Bank',
  'PKFOKAM_INSTITUTE_OF_EXCELLENCE.png': 'PKFOKAM Research Center',
  'Adaf-logo.png': 'ADAF Cameroon',
  'Yaakyi_LTD_logo.jpg': 'Yaakyi LTD',
  'Webinflu.png': 'Webinflu',
  'nextjs_Symbol.svg': 'Next.js',
  'typescript_Symbol.svg': 'TypeScript',
  'Tailwind_CSS_symbol.svg': 'Tailwind CSS',
  'shadcn_ui Symbol SVG.svg': 'shadcn/ui',
  'fullcalendar_logo.svg': 'FullCalendar',
  'spring-boot-symbol.svg': 'Spring Boot',
  'PostgreSQL_symbol.svg': 'PostgreSQL',
  'websocket_symbol.svg': 'WebSocket',
  'tanstack_symbol_baw.svg': 'TanStack',
  'zustand_symbol.svg': 'Zustand',
  'Docker_symbol.svg': 'Docker',
  'Vercel_Symbol.svg': 'Vercel',
  'render_symbol.jpeg': 'Render',
  'neon_symbol.jpeg': 'Neon',
  'Sentry_Symbol.svg': 'Sentry',
  'minio_logo.svg': 'MinIO',
  'Zod_Symbol.svg': 'Zod',
};

/** Alternative text per image, by file name, in both languages. */
export const mediaAlt: Record<string, Record<Locale, string>> = {
  ...Object.fromEntries(Object.entries(LOGO_NAMES).map(([file, name]) => [file, { fr: name, en: name }])),
  'mrvin100.png': { fr: 'Logo MRVIN100', en: 'MRVIN100 logo' },
  'horizon-icon.svg': { fr: 'Logo Acute', en: 'Acute logo' },
  'Nbah_logo.png': { fr: 'Logo Nbâh', en: 'Nbâh logo' },
  'Sany_logo-removebg.png': { fr: 'Logo Sany', en: 'Sany logo' },
  'Suku_logo-removebg.png': { fr: 'Logo Sukū', en: 'Sukū logo' },
  'nbah-admin-user-management.png': {
    fr: "Nbâh : l'administrateur gère les comptes et les rôles du personnel",
    en: 'Nbâh: the administrator manages staff accounts and roles',
  },
  'nbah-secretary-patients.png': {
    fr: 'Nbâh : le secrétariat consulte la liste des patients',
    en: 'Nbâh: the front desk views the patient list',
  },
  'nbah-calendar.png': {
    fr: 'Nbâh : agenda des rendez-vous du centre de santé',
    en: "Nbâh: the health centre's appointment calendar",
  },
  'nbah-doctor-prescriptions.png': {
    fr: 'Nbâh : le médecin rédige une ordonnance',
    en: 'Nbâh: a doctor writes a prescription',
  },
  'nbah-factures.png': {
    fr: 'Nbâh : liste des factures et de leur statut de paiement',
    en: 'Nbâh: invoices and their payment status',
  },
  'nbah-doctor-chat.png': {
    fr: 'Nbâh : messagerie interne entre médecins et personnel',
    en: 'Nbâh: internal chat between doctors and staff',
  },
  'suku-admin-courses.png': {
    fr: "Sukū : l'administration gère les cours et les enseignants",
    en: 'Sukū: the administration manages courses and teachers',
  },
  'suku-teacher-grades.png': {
    fr: "Sukū : l'enseignant saisit les notes de sa classe",
    en: 'Sukū: a teacher enters the grades of a class',
  },
  'suku-admin-grades.png': {
    fr: "Sukū : l'administration vérifie et valide les notes",
    en: 'Sukū: the administration reviews and approves grades',
  },
  'suku-admin-transcripts.png': {
    fr: 'Sukū : relevés de notes signés, prêts à être délivrés',
    en: 'Sukū: signed transcripts ready to be issued',
  },
  'suku-admin-semesters.png': {
    fr: "Sukū : calendrier des semestres de l'établissement",
    en: "Sukū: the institution's semester calendar",
  },
  'grades_on_paper.jpg': {
    fr: 'Notes tenues à la main sur des feuilles de papier',
    en: 'Grades kept by hand on paper sheets',
  },
};
