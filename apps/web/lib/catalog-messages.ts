// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import type { Locale } from "./localization";

type Slug = "tazel" | "catch3";
type Category = "build" | "testing";

interface ProductText {
  tagline: string;
  description: string;
  features: string[];
}

/** The text of product.progmasoft.com in one language. */
export interface CatalogMessages {
  metadataTitle: string;
  metadataDescription: string;
  eyebrow: string;
  title: string;
  description: string;
  site: string;
  source: string;
  issues: string;
  /** The heading of what a released project does. */
  features: string;
  /** The heading of what a project in development is being built to do. */
  featuresPlanned: string;
  back: string;
  stats: {
    projects: string;
    released: string;
    development: string;
    languages: string;
  };
  search: {
    label: string;
    placeholder: string;
    category: string;
    language: string;
    status: string;
    any: string;
    submit: string;
    reset: string;
    /** `{count}` is the number of projects found. */
    results: string;
    none: string;
  };
  views: {
    all: string;
    categories: string;
    languages: string;
    releases: string;
    label: string;
  };
  table: {
    name: string;
    category: string;
    language: string;
    status: string;
    release: string;
  };
  facts: {
    status: string;
    category: string;
    language: string;
    license: string;
    release: string;
    started: string;
    none: string;
  };
  statuses: { released: string; development: string };
  categories: Record<Category, string>;
  categoriesTitle: string;
  categoriesDescription: string;
  languagesTitle: string;
  languagesDescription: string;
  releasesTitle: string;
  releasesDescription: string;
  latestReleases: string;
  noReleases: string;
  products: Record<Slug, ProductText>;
}

export const catalogMessages: Record<Locale, CatalogMessages> = {
  "en-US": {
    metadataTitle: "Products",
    metadataDescription:
      "The projects of Progmasoft: Tazel and Catch3, by category, language and status.",
    eyebrow: "Progmasoft projects",
    title: "Products",
    description:
      "Every project of Progmasoft, with what it is, the language it is written in, where it stands and where it lives. Search them, or browse by category, by language or by release.",
    site: "Visit the site",
    source: "Source code",
    issues: "Issues",
    features: "What it does",
    featuresPlanned: "What it is being built to do",
    back: "All projects",
    stats: {
      projects: "Projects",
      released: "Released",
      development: "In development",
      languages: "Languages",
    },
    search: {
      label: "Search the projects",
      placeholder: "Name or keyword",
      category: "Category",
      language: "Language",
      status: "Status",
      any: "Any",
      submit: "Search",
      reset: "Clear",
      results: "{count} project(s)",
      none: "No project matches this search.",
    },
    views: {
      label: "Browse",
      all: "All projects",
      categories: "By category",
      languages: "By language",
      releases: "Releases",
    },
    table: {
      name: "Project",
      category: "Category",
      language: "Language",
      status: "Status",
      release: "Latest release",
    },
    facts: {
      status: "Status",
      category: "Category",
      language: "Language",
      license: "License",
      release: "Latest release",
      started: "Started",
      none: "None yet",
    },
    statuses: { released: "Released", development: "In development" },
    categories: {
      build: "Build system",
      testing: "Testing",
    },
    categoriesTitle: "Projects by category",
    categoriesDescription: "What each project is for.",
    languagesTitle: "Projects by language",
    languagesDescription: "The language each project is written in.",
    releasesTitle: "Releases",
    releasesDescription:
      "The latest release of every project that has one, newest first.",
    latestReleases: "Latest releases",
    noReleases: "No releases yet.",
    products: {
      tazel: {
        tagline: "Builds C, C++, Objective-C, Objective-C++ and Zig.",
        description:
          "Tazel reads a module from MODULE.csx and one BUILD.csx per package, compiles each translation unit on its own and builds again only what changed.",
        features: [
          "C# project files, MODULE.csx and BUILD.csx, with labels such as //app:greeter",
          "Clang, GCC and zig from the machine, or toolchains declared as in Bazel",
          "Incremental per action, by the content of every input",
          "Tests, coverage, and custom commands in a MicroVM sandbox",
        ],
      },
      catch3: {
        tagline: "C++ testing beyond assertions.",
        description:
          "Catch3 keeps Catch2 compatibility and adds a runner of its own, property tests, mocks, snapshots and structured results.",
        features: [
          "Catch2-compatible tests",
          "Property, stateful and metamorphic tests with shrinking",
          "Text snapshots and JUnit-style XML results",
          "Its own runner with parallel workers, retries, history and per-test coverage, and mocks",
        ],
      },
    },
  },
  "en-AU": {
    metadataTitle: "Products",
    metadataDescription:
      "The projects of Progmasoft: Tazel and Catch3, by category, language and status.",
    eyebrow: "Progmasoft projects",
    title: "Products",
    description:
      "Every project of Progmasoft, with what it is, the language it is written in, where it stands and where it lives. Search them, or browse by category, by language or by release.",
    site: "Visit the site",
    source: "Source code",
    issues: "Issues",
    features: "What it does",
    featuresPlanned: "What it is being built to do",
    back: "All projects",
    stats: {
      projects: "Projects",
      released: "Released",
      development: "In development",
      languages: "Languages",
    },
    search: {
      label: "Search the projects",
      placeholder: "Name or keyword",
      category: "Category",
      language: "Language",
      status: "Status",
      any: "Any",
      submit: "Search",
      reset: "Clear",
      results: "{count} project(s)",
      none: "No project matches this search.",
    },
    views: {
      label: "Browse",
      all: "All projects",
      categories: "By category",
      languages: "By language",
      releases: "Releases",
    },
    table: {
      name: "Project",
      category: "Category",
      language: "Language",
      status: "Status",
      release: "Latest release",
    },
    facts: {
      status: "Status",
      category: "Category",
      language: "Language",
      license: "Licence",
      release: "Latest release",
      started: "Started",
      none: "None yet",
    },
    statuses: { released: "Released", development: "In development" },
    categories: {
      build: "Build system",
      testing: "Testing",
    },
    categoriesTitle: "Projects by category",
    categoriesDescription: "What each project is for.",
    languagesTitle: "Projects by language",
    languagesDescription: "The language each project is written in.",
    releasesTitle: "Releases",
    releasesDescription:
      "The latest release of every project that has one, newest first.",
    latestReleases: "Latest releases",
    noReleases: "No releases yet.",
    products: {
      tazel: {
        tagline: "Builds C, C++, Objective-C, Objective-C++ and Zig.",
        description:
          "Tazel reads a module from MODULE.csx and one BUILD.csx per package, compiles each translation unit on its own and builds again only what changed.",
        features: [
          "C# project files, MODULE.csx and BUILD.csx, with labels such as //app:greeter",
          "Clang, GCC and zig from the machine, or toolchains declared as in Bazel",
          "Incremental per action, by the content of every input",
          "Tests, coverage, and custom commands in a MicroVM sandbox",
        ],
      },
      catch3: {
        tagline: "C++ testing beyond assertions.",
        description:
          "Catch3 keeps Catch2 compatibility and adds a runner of its own, property tests, mocks, snapshots and structured results.",
        features: [
          "Catch2-compatible tests",
          "Property, stateful and metamorphic tests with shrinking",
          "Text snapshots and JUnit-style XML results",
          "Its own runner with parallel workers, retries, history and per-test coverage, and mocks",
        ],
      },
    },
  },
  "de-DE": {
    metadataTitle: "Produkte",
    metadataDescription:
      "Die Projekte von Progmasoft: Tazel und Catch3, nach Kategorie, Sprache und Stand.",
    eyebrow: "Progmasoft-Projekte",
    title: "Produkte",
    description:
      "Alle Projekte von Progmasoft: was sie sind, in welcher Sprache sie geschrieben sind, wie weit sie sind und wo sie zu Hause sind. Durchsuchen Sie sie oder blättern Sie nach Kategorie, Sprache oder Release.",
    site: "Zur Website",
    source: "Quellcode",
    issues: "Issues",
    features: "Was es kann",
    featuresPlanned: "Wofür es entwickelt wird",
    back: "Alle Projekte",
    stats: {
      projects: "Projekte",
      released: "Veröffentlicht",
      development: "In Entwicklung",
      languages: "Sprachen",
    },
    search: {
      label: "Projekte durchsuchen",
      placeholder: "Name oder Stichwort",
      category: "Kategorie",
      language: "Sprache",
      status: "Stand",
      any: "Alle",
      submit: "Suchen",
      reset: "Zurücksetzen",
      results: "{count} Projekt(e)",
      none: "Kein Projekt passt zu dieser Suche.",
    },
    views: {
      label: "Blättern",
      all: "Alle Projekte",
      categories: "Nach Kategorie",
      languages: "Nach Sprache",
      releases: "Releases",
    },
    table: {
      name: "Projekt",
      category: "Kategorie",
      language: "Sprache",
      status: "Stand",
      release: "Neuestes Release",
    },
    facts: {
      status: "Stand",
      category: "Kategorie",
      language: "Sprache",
      license: "Lizenz",
      release: "Neuestes Release",
      started: "Begonnen",
      none: "Noch keines",
    },
    statuses: { released: "Veröffentlicht", development: "In Entwicklung" },
    categories: {
      build: "Build-System",
      testing: "Testen",
    },
    categoriesTitle: "Projekte nach Kategorie",
    categoriesDescription: "Wofür jedes Projekt da ist.",
    languagesTitle: "Projekte nach Sprache",
    languagesDescription: "Die Sprache, in der jedes Projekt geschrieben ist.",
    releasesTitle: "Releases",
    releasesDescription:
      "Das neueste Release jedes Projekts, das eines hat, das neueste zuerst.",
    latestReleases: "Neueste Releases",
    noReleases: "Noch keine Releases.",
    products: {
      tazel: {
        tagline: "Baut C, C++, Objective-C, Objective-C++ und Zig.",
        description:
          "Tazel liest ein Modul aus MODULE.csx und einer BUILD.csx je Paket, übersetzt jede Übersetzungseinheit für sich und baut nur neu, was sich geändert hat.",
        features: [
          "Projektdateien in C#, MODULE.csx und BUILD.csx, mit Labels wie //app:greeter",
          "Clang, GCC und zig vom Rechner oder Toolchains wie in Bazel",
          "Inkrementell je Aktion, nach dem Inhalt jeder Eingabe",
          "Tests, Coverage und eigene Befehle in einer MicroVM-Sandbox",
        ],
      },
      catch3: {
        tagline: "C++-Tests jenseits von Assertions.",
        description:
          "Catch3 bleibt Catch2-kompatibel und ergänzt einen eigenen Runner, eigenschaftsbasierte Tests, Mocks, Snapshots und strukturierte Ergebnisse.",
        features: [
          "Catch2-kompatible Tests",
          "Eigenschafts-, zustandsbehaftete und metamorphe Tests mit Verkleinerung",
          "Text-Snapshots und XML-Ergebnisse im JUnit-Stil",
          "Ein eigener Runner mit parallelen Workern, Wiederholungen, Historie und Abdeckung pro Test, dazu Mocks",
        ],
      },
    },
  },
  "ru-RU": {
    metadataTitle: "Продукты",
    metadataDescription:
      "Проекты Progmasoft: Tazel и Catch3 — по категориям, языкам и состоянию.",
    eyebrow: "Проекты Progmasoft",
    title: "Продукты",
    description:
      "Все проекты Progmasoft: что они собой представляют, на каком языке написаны, в каком они состоянии и где находятся. Ищите их или просматривайте по категории, языку или выпуску.",
    site: "Перейти на сайт",
    source: "Исходный код",
    issues: "Задачи",
    features: "Что он умеет",
    featuresPlanned: "Для чего он разрабатывается",
    back: "Все проекты",
    stats: {
      projects: "Проекты",
      released: "Выпущены",
      development: "В разработке",
      languages: "Языки",
    },
    search: {
      label: "Поиск по проектам",
      placeholder: "Название или ключевое слово",
      category: "Категория",
      language: "Язык",
      status: "Состояние",
      any: "Любое",
      submit: "Найти",
      reset: "Сбросить",
      results: "Найдено проектов: {count}",
      none: "Ни один проект не подходит под этот поиск.",
    },
    views: {
      label: "Просмотр",
      all: "Все проекты",
      categories: "По категориям",
      languages: "По языкам",
      releases: "Выпуски",
    },
    table: {
      name: "Проект",
      category: "Категория",
      language: "Язык",
      status: "Состояние",
      release: "Последний выпуск",
    },
    facts: {
      status: "Состояние",
      category: "Категория",
      language: "Язык",
      license: "Лицензия",
      release: "Последний выпуск",
      started: "Начат",
      none: "Пока нет",
    },
    statuses: { released: "Выпущен", development: "В разработке" },
    categories: {
      build: "Система сборки",
      testing: "Тестирование",
    },
    categoriesTitle: "Проекты по категориям",
    categoriesDescription: "Для чего нужен каждый проект.",
    languagesTitle: "Проекты по языкам",
    languagesDescription: "Язык, на котором написан каждый проект.",
    releasesTitle: "Выпуски",
    releasesDescription:
      "Последний выпуск каждого проекта, у которого он есть, начиная с самого нового.",
    latestReleases: "Последние выпуски",
    noReleases: "Выпусков пока нет.",
    products: {
      tazel: {
        tagline: "Собирает C, C++, Objective-C, Objective-C++ и Zig.",
        description:
          "Tazel читает модуль из MODULE.csx и по одному BUILD.csx на пакет, компилирует каждую единицу трансляции отдельно и пересобирает только то, что изменилось.",
        features: [
          "Файлы проекта на C#, MODULE.csx и BUILD.csx, с метками вида //app:greeter",
          "Clang, GCC и zig с машины или наборы инструментов, как в Bazel",
          "Инкрементальная сборка по действиям, по содержимому каждого входа",
          "Тесты, покрытие и свои команды в песочнице MicroVM",
        ],
      },
      catch3: {
        tagline: "Тестирование C++ за пределами утверждений.",
        description:
          "Catch3 сохраняет совместимость с Catch2 и добавляет собственный запускатель, тесты свойств, моки, снимки и структурированные результаты.",
        features: [
          "Тесты, совместимые с Catch2",
          "Тесты свойств, с состоянием и метаморфные, с упрощением",
          "Текстовые снимки и результаты в XML в стиле JUnit",
          "Свой запускатель с параллельными процессами, повторами, историей и покрытием по тестам, а также моки",
        ],
      },
    },
  },
  "fr-FR": {
    metadataTitle: "Produits",
    metadataDescription:
      "Les projets de Progmasoft : Tazel et Catch3, par catégorie, langage et état.",
    eyebrow: "Projets de Progmasoft",
    title: "Produits",
    description:
      "Chaque projet de Progmasoft, avec ce qu’il est, le langage dans lequel il est écrit, où il en est et où il se trouve. Recherchez-les, ou parcourez-les par catégorie, par langage ou par version.",
    site: "Visiter le site",
    source: "Code source",
    issues: "Tickets",
    features: "Ce qu’il fait",
    featuresPlanned: "Ce qu’il est conçu pour faire",
    back: "Tous les projets",
    stats: {
      projects: "Projets",
      released: "Publiés",
      development: "En développement",
      languages: "Langages",
    },
    search: {
      label: "Rechercher dans les projets",
      placeholder: "Nom ou mot-clé",
      category: "Catégorie",
      language: "Langage",
      status: "État",
      any: "Tous",
      submit: "Rechercher",
      reset: "Effacer",
      results: "{count} projet(s)",
      none: "Aucun projet ne correspond à cette recherche.",
    },
    views: {
      label: "Parcourir",
      all: "Tous les projets",
      categories: "Par catégorie",
      languages: "Par langage",
      releases: "Versions",
    },
    table: {
      name: "Projet",
      category: "Catégorie",
      language: "Langage",
      status: "État",
      release: "Dernière version",
    },
    facts: {
      status: "État",
      category: "Catégorie",
      language: "Langage",
      license: "Licence",
      release: "Dernière version",
      started: "Commencé",
      none: "Aucune pour l’instant",
    },
    statuses: { released: "Publié", development: "En développement" },
    categories: {
      build: "Système de build",
      testing: "Tests",
    },
    categoriesTitle: "Projets par catégorie",
    categoriesDescription: "À quoi sert chaque projet.",
    languagesTitle: "Projets par langage",
    languagesDescription: "Le langage dans lequel chaque projet est écrit.",
    releasesTitle: "Versions",
    releasesDescription:
      "La dernière version de chaque projet qui en a une, de la plus récente à la plus ancienne.",
    latestReleases: "Dernières versions",
    noReleases: "Aucune version pour l’instant.",
    products: {
      tazel: {
        tagline: "Compile C, C++, Objective-C, Objective-C++ et Zig.",
        description:
          "Tazel lit un module depuis MODULE.csx et un BUILD.csx par paquet, compile chaque unité de traduction séparément et ne recompile que ce qui a changé.",
        features: [
          "Des fichiers de projet en C#, MODULE.csx et BUILD.csx, avec des étiquettes comme //app:greeter",
          "Clang, GCC et zig de la machine, ou des chaînes d’outils déclarées comme dans Bazel",
          "Incrémental par action, selon le contenu de chaque entrée",
          "Tests, couverture et commandes personnalisées dans un bac à sable MicroVM",
        ],
      },
      catch3: {
        tagline: "Des tests C++ au-delà des assertions.",
        description:
          "Catch3 reste compatible avec Catch2 et ajoute son propre runner, des tests de propriétés, des mocks, des instantanés et des résultats structurés.",
        features: [
          "Des tests compatibles avec Catch2",
          "Tests de propriétés, tests à état et tests métamorphiques, avec réduction",
          "Instantanés de texte et résultats XML au format JUnit",
          "Son propre runner avec des workers parallèles, des reprises, un historique et la couverture par test, ainsi que des mocks",
        ],
      },
    },
  },
};
