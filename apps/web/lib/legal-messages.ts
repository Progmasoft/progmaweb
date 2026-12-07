// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import type { Locale } from "./localization.ts";

/** One part of the legal notice: a heading and its lines. */
export interface LegalSection {
  heading: string;
  lines: string[];
}

/** The legal notice of the sites (mentions légales), in one language. */
export interface LegalMessages {
  title: string;
  description: string;
  sections: LegalSection[];
}

/** The address of the legal notice. */
export const legalUrl = "https://progmasoft.com/legal";

// The names, addresses and registrations of the hosts are copied from their
// own pages: Hosting Dünyam's contact page, Contabo's imprint and Cloudflare's
// privacy policy (2026-12-05). They stay the same in every language.
const hostingDunyam = [
  "Hosting Dünyam Bilişim Teknolojileri Ticaret Limited Şirketi",
  "Sütlüce Mah., İmrahor Cad., Haliç Park Plaza No:2/1 Kat:2 Daire:4, Beyoğlu, İstanbul, Türkiye",
];
const contabo = [
  "Contabo GmbH",
  "Welfenstrasse 22, 81541 München, Deutschland",
];
const cloudflare = [
  "Cloudflare, Inc.",
  "101 Townsend St, San Francisco, CA 94107, USA",
  "+1 650 319 8930",
];

/** The legal notice in one language. */
export function getLegalMessages(locale: Locale): LegalMessages {
  return legalMessages[locale];
}

export const legalMessages: Record<Locale, LegalMessages> = {
  "en-US": {
    title: "Legal notice",
    description: "Who publishes the Progmasoft sites and who hosts them.",
    sections: [
      {
        heading: "Publisher",
        lines: [
          "Progmasoft, a non-commercial open-source project, published by the person who runs it.",
          "Contact: support@progmasoft.com",
          "As a non-professional publisher, the publisher has given its identity to the hosting providers, as French law no. 2004-575 of 21 June 2004 (LCEN) allows.",
        ],
      },
      {
        heading: "Hosting",
        lines: [
          ...hostingDunyam,
          "Phone: 444 25 24 (from Türkiye)",
          ...contabo,
          "Commercial register: Amtsgericht München, HRB 180722; fax +49 89 216 658 62",
        ],
      },
      { heading: "Delivery network", lines: cloudflare },
      {
        heading: "Personal data",
        lines: [
          "How Progmasoft uses personal data is described in the Privacy Policy, and how it protects the sites in the Security Policy.",
        ],
      },
    ],
  },
  "en-AU": {
    title: "Legal notice",
    description: "Who publishes the Progmasoft sites and who hosts them.",
    sections: [
      {
        heading: "Publisher",
        lines: [
          "Progmasoft, a non-commercial open-source project, published by the person who runs it.",
          "Contact: support@progmasoft.com",
          "As a non-professional publisher, the publisher has given its identity to the hosting providers, as French law no. 2004-575 of 21 June 2004 (LCEN) allows.",
        ],
      },
      {
        heading: "Hosting",
        lines: [
          ...hostingDunyam,
          "Phone: 444 25 24 (from Türkiye)",
          ...contabo,
          "Commercial register: Amtsgericht München, HRB 180722; fax +49 89 216 658 62",
        ],
      },
      { heading: "Delivery network", lines: cloudflare },
      {
        heading: "Personal data",
        lines: [
          "How Progmasoft uses personal data is described in the Privacy Policy, and how it protects the sites in the Security Policy.",
        ],
      },
    ],
  },
  "de-DE": {
    title: "Impressum",
    description: "Wer die Progmasoft-Seiten herausgibt und wer sie hostet.",
    sections: [
      {
        heading: "Herausgeber",
        lines: [
          "Progmasoft, ein nicht kommerzielles Open-Source-Projekt, herausgegeben von der Person, die es betreibt.",
          "Kontakt: support@progmasoft.com",
          "Als nicht beruflicher Herausgeber hat der Herausgeber seine Identität den Hosting-Anbietern mitgeteilt, wie es das französische Gesetz Nr. 2004-575 vom 21. Juni 2004 (LCEN) erlaubt.",
        ],
      },
      {
        heading: "Hosting",
        lines: [
          ...hostingDunyam,
          "Telefon: 444 25 24 (aus der Türkei)",
          ...contabo,
          "Handelsregister: Amtsgericht München, HRB 180722; Fax +49 89 216 658 62",
        ],
      },
      { heading: "Auslieferungsnetz", lines: cloudflare },
      {
        heading: "Personenbezogene Daten",
        lines: [
          "Wie Progmasoft personenbezogene Daten verwendet, beschreibt die Datenschutzerklärung, wie es die Seiten schützt, die Sicherheitsrichtlinie.",
        ],
      },
    ],
  },
  "ru-RU": {
    title: "Правовая информация",
    description: "Кто публикует сайты Progmasoft и кто их размещает.",
    sections: [
      {
        heading: "Издатель",
        lines: [
          "Progmasoft — некоммерческий проект с открытым исходным кодом; его издаёт человек, который ведёт проект.",
          "Контакт: support@progmasoft.com",
          "Как непрофессиональный издатель, издатель сообщил свои данные хостинг-провайдерам, как это допускает французский закон № 2004-575 от 21 июня 2004 г. (LCEN).",
        ],
      },
      {
        heading: "Хостинг",
        lines: [
          ...hostingDunyam,
          "Телефон: 444 25 24 (из Турции)",
          ...contabo,
          "Торговый реестр: Amtsgericht München, HRB 180722; факс +49 89 216 658 62",
        ],
      },
      { heading: "Сеть доставки", lines: cloudflare },
      {
        heading: "Персональные данные",
        lines: [
          "Как Progmasoft использует персональные данные, описано в Политике конфиденциальности, а как он защищает сайты — в Политике безопасности.",
        ],
      },
    ],
  },
  "fr-FR": {
    title: "Mentions légales",
    description: "Qui édite les sites Progmasoft et qui les héberge.",
    sections: [
      {
        heading: "Éditeur",
        lines: [
          "Progmasoft, projet open source non commercial, publié par la personne qui le mène.",
          "Contact : support@progmasoft.com",
          "En qualité d’éditeur non professionnel, l’éditeur a communiqué son identité aux hébergeurs, comme le permet la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l’économie numérique (LCEN).",
        ],
      },
      {
        heading: "Hébergement",
        lines: [
          ...hostingDunyam,
          "Téléphone : 444 25 24 (depuis la Turquie)",
          ...contabo,
          "Registre du commerce : Amtsgericht München, HRB 180722 ; télécopie +49 89 216 658 62",
        ],
      },
      { heading: "Réseau de diffusion", lines: cloudflare },
      {
        heading: "Données personnelles",
        lines: [
          "L’utilisation des données personnelles par Progmasoft est décrite dans la Politique de confidentialité, et la protection des sites dans la Politique de sécurité.",
        ],
      },
    ],
  },
};
