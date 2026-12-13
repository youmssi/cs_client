import type { Localized, Seo } from './types';

/**
 * Legal identity and data-protection clause, copied verbatim from the company
 * reference (sections 2.1, D13 and D14). Do not reword them here.
 */
const LEGAL_BLOCK: Localized<string> = {
  fr: 'Le site est édité par MRVIN100 SARLU, société à responsabilité limitée unipersonnelle au capital de 2 000 000 GNF, immatriculée au Registre du commerce et du crédit mobilier de Conakry sous le numéro GN.TCC.2026.B.14483, NIF 814824199. Siège social : Kaporo Rails, commune de Ratoma, Conakry, République de Guinée. Bureau en Allemagne : Spandauer Damm 142, 14050 Berlin. Contact : contact@mrvin100.de.',
  en: 'This site is published by MRVIN100 SARLU, a single-member limited liability company with share capital of GNF 2,000,000, registered with the Conakry Trade and Personal Property Credit Register under number GN.TCC.2026.B.14483, tax ID 814824199. Registered office: Kaporo Rails, Ratoma, Conakry, Republic of Guinea. Office in Germany: Spandauer Damm 142, 14050 Berlin. Contact: contact@mrvin100.de.',
};

const DATA_CLAUSE: Localized<string> = {
  fr: "Vos données sont hébergées chez des prestataires situés dans l'Union européenne et aux États-Unis, qui ne les traitent que sur nos instructions. Où que vous résidiez, MRVIN100 SARLU vous garantit les mêmes droits que ceux prévus par le Règlement général sur la protection des données : accès, rectification, effacement, portabilité et opposition. Écrivez à contact@mrvin100.de ; nous répondons sous 30 jours.",
  en: 'Your data is hosted with providers located in the European Union and the United States, who process it only on our instructions. Wherever you live, MRVIN100 SARLU gives you the same rights as those set out in the General Data Protection Regulation: access, correction, deletion, portability and objection. Write to contact@mrvin100.de; we reply within 30 days.',
};

export const terms: Localized<string> = {
  fr: `# Conditions générales

Dernière mise à jour : décembre 2026

## 1. Éditeur

${LEGAL_BLOCK.fr}

## 2. Services

MRVIN100 SARLU fournit des services d'infrastructure d'ingénierie aux entreprises, notamment :

- la mise à disposition d'équipes d'ingénierie dédiées, accompagnées d'un Success Delivery Manager (SDM) ;
- des logiciels de production (Nbâh, Sany, Sukū) ;
- du conseil informatique et de l'architecture logicielle.

Le périmètre, les livrables, les délais et les prix de chaque mission sont définis dans un contrat de service entre MRVIN100 SARLU et le client.

## 3. Engagement de service

En faisant appel à MRVIN100 SARLU, le client s'engage à :

- fournir des exigences de projet exactes et des retours dans les délais ;
- payer selon l'échéancier prévu au contrat de service ;
- traiter comme confidentiels l'identité des ingénieurs et les tarifs contractuels.

## 4. Prix et paiement

Les prix sont fixés en dollars américains. Les paiements sont traités par Dexpay : mobile money lorsqu'il est disponible, carte Visa ou Mastercard ailleurs. Le montant prélevé, en GNF, XAF ou XOF, est indiqué au client avant le paiement.

## 5. Garantie de remplacement

La garantie de remplacement d'un ingénieur sous 72 heures est contractuelle et s'applique à toutes les missions d'équipe dédiée. Le remplacement est lancé à la demande du client et réalisé sous 72 heures, sans interruption du calendrier des sprints.

## 6. Propriété intellectuelle

Le code et les livrables produits dans le cadre d'un contrat de service appartiennent au client dès le paiement complet de la période concernée. MRVIN100 SARLU ne conserve aucun droit de propriété intellectuelle sur le code propre au client.

Les produits de MRVIN100 SARLU (Nbâh, Sany, Sukū) restent sa propriété intellectuelle.

## 7. Confidentialité

Les deux parties traitent comme confidentiels la rémunération des ingénieurs, les informations commerciales du client et les spécifications de projet échangées pendant la mission.

## 8. Limitation de responsabilité

La responsabilité totale de MRVIN100 SARLU au titre d'un contrat de service est limitée au montant des honoraires payés pour la période de mission concernée.

## 9. Droit applicable

Les présentes conditions sont régies par le droit de la République de Guinée.

## 10. Contact

Pour toute question sur ces conditions : contact@mrvin100.de.
`,
  en: `# Terms of service

Last updated: December 2026

## 1. Publisher

${LEGAL_BLOCK.en}

## 2. Services

MRVIN100 SARLU provides engineering infrastructure services to businesses, including:

- dedicated engineering teams, supported by a Success Delivery Manager (SDM);
- production software (Nbâh, Sany, Sukū);
- IT consulting and software architecture.

The scope, deliverables, timelines and prices of each engagement are set out in a service agreement between MRVIN100 SARLU and the client.

## 3. Service engagement

By engaging MRVIN100 SARLU, the client agrees to:

- provide accurate project requirements and timely feedback;
- pay according to the schedule set out in the service agreement;
- treat engineer identities and contract rates as confidential.

## 4. Prices and payment

Prices are set in US dollars. Payments are processed by Dexpay: mobile money where available, Visa or Mastercard elsewhere. The amount charged, in GNF, XAF or XOF, is shown to the client before payment.

## 5. Replacement guarantee

The 72-hour engineer replacement guarantee is contractual and applies to all dedicated team engagements. Replacement starts at the client's request and is completed within 72 hours, without interrupting the sprint schedule.

## 6. Intellectual property

Code and deliverables produced under a service agreement belong to the client once the relevant period is paid in full. MRVIN100 SARLU keeps no intellectual property rights to client-specific code.

MRVIN100 SARLU's own products (Nbâh, Sany, Sukū) remain its intellectual property.

## 7. Confidentiality

Both parties treat as confidential engineer compensation, the client's business information and the project specifications shared during the engagement.

## 8. Limitation of liability

MRVIN100 SARLU's total liability under a service agreement is limited to the fees paid for the relevant engagement period.

## 9. Governing law

These terms are governed by the law of the Republic of Guinea.

## 10. Contact

For questions about these terms: contact@mrvin100.de.
`,
};

export const privacy: Localized<string> = {
  fr: `# Politique de confidentialité

Dernière mise à jour : décembre 2026

## 1. Responsable du traitement

MRVIN100 SARLU, Kaporo Rails, commune de Ratoma, Conakry, République de Guinée. Contact : contact@mrvin100.de.

${LEGAL_BLOCK.fr}

## 2. Données collectées

Lorsque vous nous contactez, réservez un appel ou remplissez un formulaire, nous recueillons :

- votre nom ;
- votre adresse e-mail ;
- votre numéro de téléphone ;
- le nom de votre entreprise et votre fonction ;
- le contenu de votre message et, pour un projet sur mesure, votre budget.

Le site n'utilise pas de traceur publicitaire ni d'outil de mesure d'audience. Notre hébergeur conserve les journaux techniques habituels d'un serveur web.

## 3. Utilisation des données

Vos données servent à :

- répondre à votre demande ;
- préparer et fournir nos services ;
- vous envoyer les informations sur nos services que vous avez demandées.

Nous ne vendons, ne louons et ne partageons pas vos données à des fins publicitaires.

## 4. Base légale

Nous traitons vos données :

- avec votre consentement, lorsque vous envoyez un formulaire ou réservez un appel ;
- sur la base de notre intérêt légitime, pour assurer le suivi de votre demande.

## 5. Hébergement et prestataires

${DATA_CLAUSE.fr}

Les prestataires suivants traitent des données pour notre compte :

- Vercel (États-Unis) : hébergement du site et stockage des images ;
- Neon : base de données du site ;
- Cal.com : réservation des appels ;
- Formbricks : formulaires de contact et de projet.

Si vous nous écrivez par WhatsApp, votre message est traité par WhatsApp selon ses propres conditions.

## 6. Durée de conservation

Les données de contact et de demande sont conservées 24 mois après votre dernier échange avec MRVIN100 SARLU, sauf si vous demandez leur suppression plus tôt.

## 7. Vos droits

Vous pouvez à tout moment demander l'accès à vos données, leur rectification, leur effacement ou leur portabilité, et vous opposer à leur traitement. Écrivez à contact@mrvin100.de ; nous répondons sous 30 jours.

## 8. Réclamation

Si vous estimez que vos données ont été traitées de manière illicite, vous pouvez adresser une réclamation à l'autorité de protection des données de votre pays de résidence.

## 9. Modifications

Nous pouvons mettre à jour cette politique. La version en vigueur est toujours disponible sur cette page.
`,
  en: `# Privacy policy

Last updated: December 2026

## 1. Data controller

MRVIN100 SARLU, Kaporo Rails, Ratoma, Conakry, Republic of Guinea. Contact: contact@mrvin100.de.

${LEGAL_BLOCK.en}

## 2. Data we collect

When you contact us, book a call or fill in a form, we collect:

- your name;
- your email address;
- your phone number;
- your company name and role;
- the content of your message and, for a custom project, your budget.

The site uses no advertising tracker and no audience measurement tool. Our host keeps the usual technical logs of a web server.

## 3. How we use your data

Your data is used to:

- answer your request;
- prepare and provide our services;
- send you the information about our services that you asked for.

We do not sell, rent or share your data for advertising.

## 4. Legal basis

We process your data:

- with your consent, when you send a form or book a call;
- on the basis of our legitimate interest, to follow up on your request.

## 5. Hosting and providers

${DATA_CLAUSE.en}

The following providers process data on our behalf:

- Vercel (United States): website hosting and image storage;
- Neon: the site's database;
- Cal.com: call booking;
- Formbricks: contact and project forms.

If you write to us on WhatsApp, your message is handled by WhatsApp under its own terms.

## 6. Retention

Contact and request data is kept for 24 months after your last exchange with MRVIN100 SARLU, unless you ask us to delete it sooner.

## 7. Your rights

You can ask at any time to access, correct, delete or port your data, and object to its processing. Write to contact@mrvin100.de; we reply within 30 days.

## 8. Complaints

If you believe your data has been processed unlawfully, you can lodge a complaint with the data protection authority of the country where you live.

## 9. Changes

We may update this policy. The current version is always available on this page.
`,
};

export const termsSeo: Localized<Seo> = {
  fr: {
    meta_title: 'Conditions générales',
    meta_description:
      "Conditions générales de MRVIN100 SARLU : services, paiement, garantie de remplacement, propriété intellectuelle et droit guinéen applicable.",
    keywords: 'conditions générales MRVIN100, CGV MRVIN100, MRVIN100 SARLU',
  },
  en: {
    meta_title: 'Terms of service',
    meta_description:
      "MRVIN100 SARLU's terms of service: services, payment, replacement guarantee, intellectual property and governing Guinean law.",
    keywords: 'MRVIN100 terms of service, MRVIN100 SARLU terms',
  },
};

export const privacySeo: Localized<Seo> = {
  fr: {
    meta_title: 'Politique de confidentialité',
    meta_description:
      'Comment MRVIN100 SARLU collecte, utilise et protège vos données personnelles, et comment exercer vos droits.',
    keywords: 'politique de confidentialité MRVIN100, protection des données MRVIN100',
  },
  en: {
    meta_title: 'Privacy policy',
    meta_description: 'How MRVIN100 SARLU collects, uses and protects your personal data, and how to exercise your rights.',
    keywords: 'MRVIN100 privacy policy, MRVIN100 data protection',
  },
};
