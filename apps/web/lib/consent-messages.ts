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
    title: "May we measure how this site is used?",
    text: "With your consent, Google Analytics sets its cookies and records which pages you open, how long you stay, your browser and operating system, your approximate location and the link you came from, and when you scroll to the end of a page, follow a link to another site, use a form (not what you type), play a video or download a file. Google LLC processes this data in the United States, and it is kept for 14 months. Nothing is measured if you refuse, and the site works the same.",
    preferences: "You can also choose the theme and the language now.",
    accept: "Accept",
    reject: "Refuse",
    more: "Privacy Policy",
    settings: "Cookie settings",
  },
  "en-AU": {
    title: "May we measure how this site is used?",
    text: "With your consent, Google Analytics sets its cookies and records which pages you open, how long you stay, your browser and operating system, your approximate location and the link you came from, and when you scroll to the end of a page, follow a link to another site, use a form (not what you type), play a video or download a file. Google LLC processes this data in the United States, and it is kept for 14 months. Nothing is measured if you refuse, and the site works the same.",
    preferences: "You can also choose the theme and the language now.",
    accept: "Accept",
    reject: "Refuse",
    more: "Privacy Policy",
    settings: "Cookie settings",
  },
  "de-DE": {
    title: "Dürfen wir messen, wie diese Website genutzt wird?",
    text: "Mit Ihrer Einwilligung setzt Google Analytics seine Cookies und erfasst, welche Seiten Sie öffnen, wie lange Sie bleiben, Ihren Browser und Ihr Betriebssystem, Ihren ungefähren Standort und den Link, über den Sie gekommen sind, sowie wann Sie bis zum Seitenende scrollen, einem Link zu einer anderen Website folgen, ein Formular nutzen (nicht, was Sie eingeben), ein Video abspielen oder eine Datei herunterladen. Google LLC verarbeitet diese Daten in den Vereinigten Staaten; sie werden 14 Monate aufbewahrt. Wenn Sie ablehnen, wird nichts gemessen, und die Website funktioniert genauso.",
    preferences: "Sie können jetzt auch das Design und die Sprache wählen.",
    accept: "Zustimmen",
    reject: "Ablehnen",
    more: "Datenschutzerklärung",
    settings: "Cookie-Einstellungen",
  },
  "ru-RU": {
    title: "Можно ли нам измерять, как используется этот сайт?",
    text: "С вашего согласия Google Analytics устанавливает свои файлы cookie и записывает, какие страницы вы открываете, сколько времени проводите на сайте, ваш браузер и операционную систему, ваше примерное местоположение и ссылку, по которой вы пришли, а также когда вы прокручиваете страницу до конца, переходите по ссылке на другой сайт, пользуетесь формой (без того, что вы вводите), воспроизводите видео или скачиваете файл. Google LLC обрабатывает эти данные в США; они хранятся 14 месяцев. Если вы откажетесь, ничего не измеряется, и сайт работает так же.",
    preferences: "Вы также можете сейчас выбрать тему и язык.",
    accept: "Согласиться",
    reject: "Отказаться",
    more: "Политика конфиденциальности",
    settings: "Настройки cookie",
  },
  "fr-FR": {
    title: "Pouvons-nous mesurer l’utilisation de ce site ?",
    text: "Avec votre consentement, Google Analytics dépose ses cookies et enregistre les pages que vous ouvrez, la durée de votre visite, votre navigateur et votre système d’exploitation, votre localisation approximative et le lien par lequel vous êtes arrivé, ainsi que le moment où vous faites défiler une page jusqu’en bas, suivez un lien vers un autre site, utilisez un formulaire (sans ce que vous saisissez), lisez une vidéo ou téléchargez un fichier. Google LLC traite ces données aux États-Unis ; elles sont conservées 14 mois. Si vous refusez, rien n’est mesuré et le site fonctionne de la même façon.",
    preferences:
      "Vous pouvez aussi choisir dès maintenant le thème et la langue.",
    accept: "Accepter",
    reject: "Refuser",
    more: "Politique de confidentialité",
    settings: "Paramètres des cookies",
  },
};
