// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import type { Locale } from "./localization.ts";

/** The words of the analytics prompt and of the footer link that reopens it. */
export interface ConsentMessages {
  title: string;
  /** What is measured, by whom, and for how long. */
  text: string;
  /** Shown on the first visit, above the theme and language controls. */
  preferences: string;
  accept: string;
  reject: string;
  /** The link to the privacy policy. */
  more: string;
  /** The footer link that opens the prompt again. */
  settings: string;
}

/** The words of the prompt in one language. */
export function getConsentMessages(locale: Locale): ConsentMessages {
  return consentMessages[locale];
}

export const consentMessages: Record<Locale, ConsentMessages> = {
  "en-US": {
    title: "Cookie preferences",
    text: "With your consent, Google Analytics measures site usage (cookies kept up to 14 months, processed by Google LLC in the US). Refusing changes nothing.",
    preferences: "Theme and language",
    accept: "Accept",
    reject: "Refuse",
    more: "Privacy Policy",
    settings: "Cookie settings",
  },
  "en-AU": {
    title: "Cookie preferences",
    text: "With your consent, Google Analytics measures site usage (cookies kept up to 14 months, processed by Google LLC in the US). Refusing changes nothing.",
    preferences: "Theme and language",
    accept: "Accept",
    reject: "Refuse",
    more: "Privacy Policy",
    settings: "Cookie settings",
  },
  "de-DE": {
    title: "Cookie-Einstellungen",
    text: "Mit Ihrer Einwilligung misst Google Analytics die Nutzung (Cookies bis zu 14 Monate, Verarbeitung durch Google LLC in den USA). Ablehnen ändert nichts.",
    preferences: "Design und Sprache",
    accept: "Zustimmen",
    reject: "Ablehnen",
    more: "Datenschutzerklärung",
    settings: "Cookie-Einstellungen",
  },
  "ru-RU": {
    title: "Настройки cookie",
    text: "С вашего согласия Google Analytics измеряет посещаемость (файлы cookie до 14 месяцев, обработка Google LLC в США). Отказ ничего не меняет.",
    preferences: "Тема и язык",
    accept: "Согласиться",
    reject: "Отказаться",
    more: "Политика конфиденциальности",
    settings: "Настройки cookie",
  },
  "fr-FR": {
    title: "Paramètres des cookies",
    text: "Avec votre accord, Google Analytics mesure l’audience du site (cookies 14 mois max., traités par Google LLC aux États-Unis). Refuser ne change rien.",
    preferences: "Thème et langue",
    accept: "Accepter",
    reject: "Refuser",
    more: "Politique de confidentialité",
    settings: "Paramètres des cookies",
  },
};
