// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import type { Locale } from "./localization.ts";

export interface LicenseUiMessages {
  eyebrow: string;
  catalogTitle: string;
  catalogDescription: string;
  comparisonHeading: string;
  independentNotice: string;
  allLicenses: string;
  stats: {
    licenses: string;
    languages: string;
    formats: string;
  };
  spdxLabel: string;
  latestVersion: string;
  repository: string;
  textLicenseLabel: string;
  canonicalLanguageNote: string;
  translationBanner: string;
  yes: string;
  no: string;
  comprehensive: string;
  unconditional: string;
  none: string;
  matrix: {
    license: string;
    commercial: string;
    closedSource: string;
    modify: string;
    redistribute: string;
    preserveCopyright: string;
    preserveLicense: string;
    patentClause: string;
    patentRetaliation: string;
    warrantyDisclaimer: string;
    stateChanges: string;
    nonEndorsement: string;
  };
  tabs: {
    overview: string;
    text: string;
    guide: string;
    faq: string;
    compatibility: string;
    adopt: string;
  };
  compatibility: {
    criteriaHeading: string;
    matrixHeading: string;
    licenseCol: string;
    categoryCol: string;
    outboundCol: string;
    reasonCol: string;
  };
  actions: {
    copySpdx: string;
    copyText: string;
    copied: string;
    readText: string;
    downloads: string;
    checksums: string;
    englishCanonical: string;
    frenchOfficial: string;
  };
  guideNotice: string;
  adopt: {
    heading: string;
    intro: string;
    yearLabel: string;
    holderLabel: string;
    holderPlaceholder: string;
    licenseFileHeading: string;
    spdxHeadersHeading: string;
    manifestsHeading: string;
    ndNote: string;
  };
  notFoundTitle: string;
  notFoundBody: string;
  backToCatalog: string;
  tracks: {
    openSourceHeading: string;
    openSourceIntro: string;
    sourceAvailableHeading: string;
    sourceAvailableIntro: string;
    notOpenSourceBanner: string;
  };
}

const enUs: LicenseUiMessages = {
  eyebrow: "PMP Licenses",
  catalogTitle: "PMP Licenses",
  catalogDescription:
    "Progmasoft Public Licenses (PMP Licenses) — organized into two distinct tracks: Permissive / Open Source licenses and Source-Available / Restricted licenses. Canonical text is en-US with an official fr-FR translation.",
  comparisonHeading: "Side-by-side comparison",
  independentNotice:
    "Progmasoft publishes these licenses for general public adoption. Progmasoft's own products are not required to use them and choose their licenses independently.",
  allLicenses: "All licenses",
  stats: {
    licenses: "Published licenses",
    languages: "Text languages",
    formats: "Download formats",
  },
  spdxLabel: "SPDX",
  latestVersion: "Latest version",
  repository: "Repository",
  textLicenseLabel: "License of text",
  canonicalLanguageNote:
    "Canonical legal text is English (en-US). French (fr-FR) is provided as an official informative translation.",
  translationBanner:
    "Official French (fr-FR) translation for convenience only. The English (en-US) version is the sole canonical and legally binding text.",
  yes: "Yes",
  no: "No",
  comprehensive: "Comprehensive",
  unconditional: "Unconditional",
  none: "None",
  matrix: {
    license: "License",
    commercial: "Commercial use",
    closedSource: "Closed-source use",
    modify: "Modification",
    redistribute: "Redistribution",
    preserveCopyright: "Preserve copyright",
    preserveLicense: "Preserve license text",
    patentClause: "Patent clause",
    patentRetaliation: "Patent retaliation",
    warrantyDisclaimer: "Warranty disclaimer",
    stateChanges: "State changes",
    nonEndorsement: "Non-endorsement",
  },
  tabs: {
    overview: "Overview",
    text: "License text",
    guide: "Guide",
    faq: "FAQ",
    compatibility: "Compatibility",
    adopt: "Adopt",
  },
  compatibility: {
    criteriaHeading: "Category definitions",
    matrixHeading: "License-by-license breakdown",
    licenseCol: "License",
    categoryCol: "Category",
    outboundCol: "Outbound",
    reasonCol: "Rationale",
  },
  actions: {
    copySpdx: "Copy SPDX header",
    copyText: "Copy license text",
    copied: "Copied",
    readText: "Read license text",
    downloads: "Download formats",
    checksums: "SHA-256 checksums",
    englishCanonical: "English (en-US · Canonical)",
    frenchOfficial: "Français (fr-FR · Official translation)",
  },
  guideNotice:
    "Informative summary only — not legal advice. Refer to the canonical English (en-US) license text for legally binding terms.",
  adopt: {
    heading: "Adopt in your project",
    intro:
      "Add this license to your repository by placing the unmodified license text in LICENSE (or LICENSES/ for REUSE) with your year and copyright holder filled in, then declare the SPDX identifier in source files and package manifests.",
    yearLabel: "Copyright year",
    holderLabel: "Copyright holder",
    holderPlaceholder: "Your Name or Organization",
    licenseFileHeading: "1. LICENSE file",
    spdxHeadersHeading: "2. Source file SPDX headers",
    manifestsHeading: "3. Package manifests",
    ndNote:
      "Under CC-BY-ND-4.0, only the <YEAR> and <COPYRIGHT HOLDER> placeholders may be replaced; the license clauses themselves must remain unmodified.",
  },
  notFoundTitle: "License page not found",
  notFoundBody:
    "No published Progmasoft license or version matches this address.",
  backToCatalog: "Back to PMP Licenses",
  tracks: {
    openSourceHeading: "Permissive & Open Source Track",
    openSourceIntro:
      "Unrestricted permissive and public-domain-equivalent licenses allowing commercial use, modification, and redistribution.",
    sourceAvailableHeading: "Source-Available & Restricted Track",
    sourceAvailableIntro:
      "Not OSI-approved Open Source licenses. Derived from PMP-BsSL 1.1 with explicit No-Derivatives (ND) and/or Non-Commercial (NC) restrictions and a separate written licensing path.",
    notOpenSourceBanner:
      "Source-Available / Restricted Public License — Not an OSI-approved Open Source license.",
  },
};

const frFr: LicenseUiMessages = {
  eyebrow: "PMP Licenses",
  catalogTitle: "PMP Licenses — Licences publiques Progmasoft",
  catalogDescription:
    "Licences publiques Progmasoft (PMP Licenses), organisées en deux volets distincts : licences permissives / Open Source et licences Source-Available / restreintes. Le texte canonique est en anglais (en-US) avec une traduction officielle en français (fr-FR).",
  comparisonHeading: "Comparaison côte à côte",
  independentNotice:
    "Progmasoft publie ces licences pour une adoption publique libre. Les produits de Progmasoft ne sont pas tenus de les utiliser et choisissent leur licence indépendamment.",
  allLicenses: "Toutes les licences",
  stats: {
    licenses: "Licences publiées",
    languages: "Langues de texte",
    formats: "Formats de fichier",
  },
  spdxLabel: "SPDX",
  latestVersion: "Dernière version",
  repository: "Dépôt",
  textLicenseLabel: "Licence du texte",
  canonicalLanguageNote:
    "Le texte juridique canonique est en anglais (en-US). Le français (fr-FR) est fourni à titre de traduction officielle informative.",
  translationBanner:
    "Traduction officielle en français (fr-FR) fournie à titre informatif uniquement. La version anglaise (en-US) est le seul texte canonique et juridiquement contraignant.",
  yes: "Oui",
  no: "Non",
  comprehensive: "Complète",
  unconditional: "Inconditionnelle",
  none: "Aucune",
  matrix: {
    license: "Licence",
    commercial: "Usage commercial",
    closedSource: "Code fermé",
    modify: "Modification",
    redistribute: "Redistribution",
    preserveCopyright: "Conserver le droit d'auteur",
    preserveLicense: "Conserver le texte de licence",
    patentClause: "Clause de brevet",
    patentRetaliation: "Réciprocité brevet",
    warrantyDisclaimer: "Exclusion de garantie",
    stateChanges: "Indiquer les modifications",
    nonEndorsement: "Non-approbation",
  },
  tabs: {
    overview: "Aperçu",
    text: "Texte de la licence",
    guide: "Guide",
    faq: "FAQ",
    compatibility: "Compatibilité",
    adopt: "Adopter",
  },
  compatibility: {
    criteriaHeading: "Critères des catégories",
    matrixHeading: "Analyse détaillée par licence",
    licenseCol: "Licence",
    categoryCol: "Catégorie",
    outboundCol: "Sens sortant",
    reasonCol: "Justification",
  },
  actions: {
    copySpdx: "Copier l'en-tête SPDX",
    copyText: "Copier le texte",
    copied: "Copié",
    readText: "Lire le texte",
    downloads: "Formats téléchargeables",
    checksums: "Empreintes SHA-256",
    englishCanonical: "English (en-US · Canonique)",
    frenchOfficial: "Français (fr-FR · Traduction officielle)",
  },
  guideNotice:
    "Résumé informatif uniquement — ne constitue pas un avis juridique. Référez-vous au texte canonique en anglais (en-US) pour les termes juridiquement contraignants.",
  adopt: {
    heading: "Adopter dans votre projet",
    intro:
      "Ajoutez cette licence à votre dépôt en plaçant le texte inchangé dans LICENSE (ou LICENSES/ pour REUSE) avec votre année et le titulaire des droits, puis déclarez l'identifiant SPDX dans vos fichiers sources et manifestes.",
    yearLabel: "Année",
    holderLabel: "Titulaire des droits d'auteur",
    holderPlaceholder: "Votre nom ou organisation",
    licenseFileHeading: "1. Fichier LICENSE",
    spdxHeadersHeading: "2. En-têtes SPDX des fichiers sources",
    manifestsHeading: "3. Manifestes de paquets",
    ndNote:
      "Sous CC-BY-ND-4.0, seuls les champs <YEAR>/<ANNÉE> et <COPYRIGHT HOLDER>/<TITULAIRE DES DROITS D'AUTEUR> peuvent être remplacés ; les clauses elles-mêmes doivent rester intactes.",
  },
  notFoundTitle: "Page de licence introuvable",
  notFoundBody:
    "Aucune licence publique ou version publiée par Progmasoft ne correspond à cette adresse.",
  backToCatalog: "Retour aux licences publiques Progmasoft",
  tracks: {
    openSourceHeading: "Volet Permissif & Open Source",
    openSourceIntro:
      "Licences permissives et équivalentes au domaine public autorisant l'usage commercial, la modification et la redistribution.",
    sourceAvailableHeading: "Volet Source-Available & Restreint",
    sourceAvailableIntro:
      "Ne sont pas des licences Open Source approuvées par l'OSI. Dérivées de PMP-BsSL 1.1 avec restrictions explicites sans œuvres dérivées (ND) et/ou non commerciales (NC) et voie de licence écrite distincte.",
    notOpenSourceBanner:
      "Licence publique restreinte (Source-Available) — N'est pas une licence Open Source approuvée par l'OSI.",
  },
};

const deDe: LicenseUiMessages = {
  ...enUs,
  catalogTitle: "Öffentliche Lizenzen von Progmasoft",
  catalogDescription:
    "Permissive Open-Source-Lizenzen von Progmasoft für den weltweiten Einsatz. Der kanonische Rechtstext ist Englisch (en-US) mit offizieller französischer Übersetzung (fr-FR).",
  independentNotice:
    "Progmasoft veröffentlicht diese Lizenzen zur allgemeinen Nutzung. Eigene Produkte von Progmasoft sind nicht verpflichtet, sie zu verwenden.",
  allLicenses: "Alle Lizenzen",
  latestVersion: "Aktuelle Version",
  repository: "Repository",
  textLicenseLabel: "Lizenz des Textes",
  yes: "Ja",
  no: "Nein",
  comprehensive: "Umfassend",
  unconditional: "Bedingungslos",
  none: "Keine",
  tabs: {
    overview: "Übersicht",
    text: "Lizenztext",
    guide: "Leitfaden",
    faq: "FAQ",
    compatibility: "Kompatibilität",
    adopt: "Übernehmen",
  },
  actions: {
    ...enUs.actions,
    copySpdx: "SPDX-Header kopieren",
    copyText: "Lizenztext kopieren",
    copied: "Kopiert",
    readText: "Lizenztext lesen",
    downloads: "Download-Formate",
    checksums: "SHA-256-Prüfsummen",
  },
  notFoundTitle: "Lizenzseite nicht gefunden",
  backToCatalog: "Zurück zu den öffentlichen Lizenzen",
};

const ruRu: LicenseUiMessages = {
  ...enUs,
  catalogTitle: "Публичные лицензии Progmasoft",
  catalogDescription:
    "Пермиссивные лицензии с открытым исходным кодом от Progmasoft для глобального использования. Канонический текст — en-US, официальный перевод — fr-FR.",
  independentNotice:
    "Progmasoft публикует эти лицензии для свободного использования. Собственные продукты Progmasoft не обязаны использовать их.",
  allLicenses: "Все лицензии",
  latestVersion: "Последняя версия",
  repository: "Репозиторий",
  textLicenseLabel: "Лицензия текста",
  yes: "Да",
  no: "Нет",
  comprehensive: "Полная",
  unconditional: "Безусловная",
  none: "Нет",
  tabs: {
    overview: "Обзор",
    text: "Текст лицензии",
    guide: "Руководство",
    faq: "FAQ",
    compatibility: "Совместимость",
    adopt: "Применить",
  },
  actions: {
    ...enUs.actions,
    copySpdx: "Копировать SPDX",
    copyText: "Копировать текст",
    copied: "Скопировано",
    readText: "Читать текст",
    downloads: "Форматы загрузки",
    checksums: "Контрольные суммы SHA-256",
  },
  notFoundTitle: "Страница лицензии не найдена",
  backToCatalog: "К каталогу лицензий Progmasoft",
};

const byLocale: Record<Locale, LicenseUiMessages> = {
  "fr-FR": frFr,
  "en-US": enUs,
  "de-DE": deDe,
  "en-AU": enUs,
  "ru-RU": ruRu,
};

export function getLicenseUiMessages(locale: Locale): LicenseUiMessages {
  return byLocale[locale];
}
