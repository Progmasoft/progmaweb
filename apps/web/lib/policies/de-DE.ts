// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import type { PolicyMessages } from "../policies";

export const deDE: PolicyMessages = {
  versionLabel: "Fassung vom",
  versionDate: "5. Dezember 2026",
  seeAlso: "Siehe auch",
  privacy: {
    title: "Datenschutzerklärung",
    description:
      "Was Progmasoft über Sie speichert, warum und auf welcher Grundlage, wer es noch sieht und was es niemals damit tut.",
    sections: [
      {
        heading: "Wer wir sind",
        paragraphs: [
          "Progmasoft ist ein nicht kommerzielles Open-Source-Projekt, das von einer einzelnen Person betrieben wird. Es verkauft nichts und zeigt keine Werbung. Es betreibt progmasoft.com, Progmasoft Account, Progmasoft Credentials, die Progmasoft Console und die Progmasoft-Produktseiten, die auf diese Erklärung verweisen, und entscheidet, was mit den hier beschriebenen Daten geschieht. Schreiben Sie mit jeder Frage dazu an support@progmasoft.com.",
        ],
      },
      {
        heading: "Was wir verarbeiten, warum und auf welcher Grundlage",
        paragraphs: [
          "Ihr Konto: Ihr Kontoname, Ihre E-Mail-Adresse und entweder ein Hash Ihres Passworts oder die Kennung, die Google Ihrer Google-Identität gibt; wann das Konto angelegt wurde; und welche Fassung dieser Richtlinien Sie wann akzeptiert haben. Wir brauchen sie, um Ihnen das Konto zu geben, das Sie angefordert haben (Art. 6 Abs. 1 lit. b DSGVO, Vertrag). Sie sind für die Eröffnung eines Kontos erforderlich: Ohne sie gibt es kein Konto. Ihr Passwort selbst speichern wir nie.",
          "Ihre Sitzungen: Solange Sie angemeldet sind, ein Digest Ihres Sitzungstokens und der Zeitpunkt, an dem die Sitzung endet. Das Token selbst existiert nur in Ihrem Browser. Grundlage: der Vertrag.",
          "Ihre Anwendungen: was Sie für eine Anwendung eingeben, die Sie in der Progmasoft Console registrieren. Grundlage: der Vertrag.",
          "Reichweitenmessung, nur mit Ihrer Einwilligung: Auf progmasoft.com, product.progmasoft.com, news.progmasoft.com und blog.progmasoft.com, und erst nachdem Sie zugestimmt haben, erfasst Google Analytics, welche Seiten Sie öffnen, auch solche, die ohne Neuladen erscheinen, wie lange Sie bleiben, Ihren Browser und Ihr Betriebssystem, Ihren ungefähren Standort und den Link, über den Sie gekommen sind, sowie während Ihres Besuchs, wann Sie eine Seite bis zum Ende scrollen, einem Link zu einer anderen Website folgen, ein Formular beginnen oder absenden (nicht, was Sie eingeben), ein eingebettetes Video abspielen oder eine Datei herunterladen. Es wird über den Google Tag Manager geladen, und die Werbefunktionen von Google sind abgeschaltet. Auf den Seiten, auf denen Sie sich anmelden oder Ihr Konto und Ihre Anwendungen verwalten, wird es nie geladen. Grundlage: Ihre Einwilligung (Art. 6 Abs. 1 lit. a). Sie können sie jederzeit über „Cookie-Einstellungen“ unten auf der Seite widerrufen; der Widerruf macht die bis dahin erfolgte Messung nicht rechtswidrig.",
          "Nachrichten, die Sie uns senden: Wenn Sie an support@progmasoft.com schreiben, Ihre Adresse und was Sie schreiben, damit wir antworten können. Grundlage: unser berechtigtes Interesse, Ihnen zu antworten (Art. 6 Abs. 1 lit. f).",
          "Hinweise auf neue Richtlinien: Wir schreiben Kontoinhabern von noreply@progmasoft.com, bevor eine neue Fassung dieser Richtlinien in Kraft tritt. Grundlage: unser berechtigtes Interesse, Sie zu informieren.",
        ],
      },
      {
        heading: "Ihre IP-Adresse",
        paragraphs: [
          "Wir speichern keine IP-Adressen zu Ihrem Konto, zu Ihren Sitzungen oder in den Zugriffsprotokollen unserer Webserver. Um das Erraten von Passwörtern zu bremsen, zählt der Anmeldedienst einige Minuten lang die Anfragen je Adresse, in unserem berechtigten Interesse, Konten zu schützen; die Zählung liegt nur im Arbeitsspeicher und wird nie aufgeschrieben. Auch Google Analytics speichert Ihre IP-Adresse nicht, wenn Sie es zulassen: Es schätzt daraus einen ungefähren Standort und verwirft sie.",
        ],
      },
      {
        heading: "Wir verkaufen Ihre Daten nicht",
        paragraphs: [
          "Wir verkaufen, vermieten oder tauschen Ihre Daten mit niemandem. Wir nutzen sie nicht für Werbung, erstellen kein Profil von Ihnen und treffen keine Entscheidung über Sie mit automatisierten Mitteln.",
        ],
      },
      {
        heading: "Wer sie noch verarbeitet",
        paragraphs: [
          "Hosting: Unsere Server sind gemietet bei Hosting Dünyam Bilişim Teknolojileri Ticaret Limited Şirketi, deren Server in der Türkei die Konten speichert, und bei der Contabo GmbH, deren Server in einem Land der Europäischen Union unsere verschlüsselten Sicherungen speichert.",
          "Cloudflare, Inc. leitet jede Anfrage an unsere Seiten weiter und schützt sie vor Angriffen. Dazu verarbeitet es Ihre IP-Adresse.",
          "Google LLC teilt uns die Kennung und die E-Mail-Adresse Ihrer Google-Identität mit, wenn Sie sich mit Google anmelden, und nichts weiter von Ihrem Google-Konto. Es betreibt außerdem Google Analytics, wenn Sie es zugelassen haben.",
        ],
      },
      {
        heading: "Daten außerhalb der Europäischen Union",
        paragraphs: [
          "Cloudflare und Google verarbeiten Daten in den Vereinigten Staaten, unter dem EU-US Data Privacy Framework, dem beide beigetreten sind. Der Server, der die Konten speichert, steht in der Türkei, für die die Europäische Kommission keinen Angemessenheitsbeschluss erlassen hat; unsere Sicherungen liegen in der Europäischen Union.",
        ],
      },
      {
        heading: "Wie lange wir sie aufbewahren",
        paragraphs: [
          "Kontodaten werden aufbewahrt, solange das Konto besteht. Nach dem Löschen eines Kontos bleiben sie höchstens 12 Monate in unseren verschlüsselten Sicherungen und sind dann fort.",
          "Eine Sitzung wird entfernt, sobald sie geendet hat.",
          "Google Analytics bewahrt das Gemessene 14 Monate auf; seine Cookies gelten höchstens 13 Monate. Ihre Antwort auf die Cookie-Abfrage wird 6 Monate aufbewahrt; danach fragen wir erneut.",
          "Nachrichten an support@progmasoft.com werden höchstens 12 Monate nach der letzten Nachricht eines Austauschs aufbewahrt.",
        ],
      },
      {
        heading: "Cookies",
        paragraphs: [
          "Unbedingt erforderlich und ohne Nachfrage gesetzt: das Cookie Ihrer Sitzung (bis zu 30 Tage); die kurzlebigen Cookies der Google-Anmeldung und von Progmasoft Credentials; die Cookies, die Ihre Sprache und Ihr Design speichern (je ein Jahr); und das Cookie, das Ihre Antwort auf die Cookie-Abfrage speichert (6 Monate). Keines davon dient dazu, Sie zu verfolgen.",
          "Nur mit Ihrer Einwilligung: die Cookies von Google Analytics, _ga und _ga_ gefolgt von der Kennung unserer Property, höchstens 13 Monate.",
        ],
      },
      {
        heading: "Ihre Rechte",
        paragraphs: [
          "Sie können Auskunft über die Daten verlangen, die wir über Sie speichern, sowie ihre Berichtigung, ihre Löschung, die Einschränkung ihrer Verarbeitung und ihre Herausgabe in einem übertragbaren Format, und Sie können ihrer Verarbeitung widersprechen. Ihre Einwilligung in die Reichweitenmessung können Sie jederzeit widerrufen. Nach französischem Recht können Sie außerdem Anweisungen dazu geben, was nach Ihrem Tod mit Ihren Daten geschieht. Schreiben Sie an support@progmasoft.com, von der Adresse Ihres Kontos, wenn die Anfrage ein Konto betrifft. Wir antworten innerhalb eines Monats; bei einer komplexen Anfrage können wir zwei weitere Monate brauchen und teilen Ihnen das innerhalb des ersten Monats mit.",
          "Sie können sich auch bei der französischen Datenschutzbehörde, der Commission nationale de l’informatique et des libertés (CNIL, www.cnil.fr), oder bei der Behörde des Landes, in dem Sie leben, beschweren.",
        ],
      },
      {
        heading: "Kinder",
        paragraphs: [
          "Unsere Seiten richten sich nicht an Kinder unter 15 Jahren, und wir eröffnen wissentlich keine Konten für sie.",
        ],
      },
      {
        heading: "Sprachen",
        paragraphs: [
          "Diese Erklärung wird in mehreren Sprachen veröffentlicht. Weichen sie voneinander ab, ist der französische Text maßgeblich.",
        ],
      },
      {
        heading: "Änderungen",
        paragraphs: [
          "Eine neue Fassung dieser Erklärung trägt ein neues Datum auf dieser Seite. Wir schreiben Kontoinhabern mindestens 30 Tage bevor eine neue Fassung in Kraft tritt, wenn sie Ihre Rechte einschränkt oder eine neue Verwendung Ihrer Daten hinzufügt, und in allen anderen Fällen vor ihrem Inkrafttreten.",
        ],
      },
    ],
  },
  security: {
    title: "Sicherheitsrichtlinie",
    description:
      "Wie Progmasoft Ihr Konto und Ihre Verbindungen schützt und wie Sie eine Schwachstelle melden.",
    sections: [
      {
        heading: "Ihr Konto",
        paragraphs: [
          "Ein Passwort hat mindestens 12 Zeichen und wird nur als Hash gespeichert. Anmeldeversuche sind in ihrer Häufigkeit begrenzt.",
          "Eine Sitzung dauert höchstens 30 Tage und endet, wenn Sie sich abmelden. Ihr Cookie kann von Skripten der Seite nicht gelesen werden und wird nur über HTTPS gesendet.",
        ],
      },
      {
        heading: "Verbindungen",
        paragraphs: [
          "Jede Progmasoft-Seite wird nur über HTTPS ausgeliefert, und Browser werden angewiesen, dabei zu bleiben (HSTS). Jede Seite trägt eine Content Security Policy, die nur die Skripte zulässt, die die Seite selbst nennt; auf den Seiten mit Reichweitenmessung lässt sie außerdem Google Tag Manager und Google Analytics zu, die erst nach Ihrer Zustimmung geladen werden. Die Seiten, auf denen Sie sich anmelden, lassen kein fremdes Skript zu.",
        ],
      },
      {
        heading: "Worum wir Sie bitten",
        paragraphs: [
          "Wählen Sie ein Passwort, das Sie nirgendwo sonst verwenden, melden Sie sich nur auf Geräten an, denen Sie vertrauen, und melden Sie sich an einem gemeinsam genutzten Computer ab.",
        ],
      },
      {
        heading: "Eine Schwachstelle melden",
        paragraphs: [
          "Wenn Sie eine Sicherheitslücke in einer Progmasoft-Seite, einem Produkt oder einem Paket finden, schreiben Sie an support@progmasoft.com, was Sie gefunden haben; https://progmasoft.com/.well-known/security.txt nennt dieselbe Adresse. Bitte geben Sie uns Zeit, sie zu beheben, bevor Sie sie veröffentlichen, und lesen oder ändern Sie beim Testen keine Daten anderer Personen.",
          "Gegen niemanden, der uns eine Schwachstelle in gutem Glauben meldet und diese Regeln einhält, gehen wir rechtlich vor. In Frankreich können Sie sie auch der nationalen Behörde für Cybersicherheit, ANSSI, melden.",
        ],
      },
    ],
  },
};
