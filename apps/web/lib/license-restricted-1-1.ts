// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import {
  pmpNcBssl11En,
  pmpNcBssl11Fr,
  pmpNdBssl11En,
  pmpNdBssl11Fr,
  pmpNdncBssl11En,
  pmpNdncBssl11Fr,
} from "./license-restricted-texts-1-1.ts";
import type { LicenseDefinition } from "./licenses.ts";

export const restrictedLicenses: Record<
  "pmp-nd-bssl" | "pmp-nc-bssl" | "pmp-ndnc-bssl",
  LicenseDefinition
> = {
  "pmp-nd-bssl": {
    slug: "pmp-nd-bssl",
    track: "source-available",
    accent: "blue",
    shortName: "PMP-ND-BsSL",
    fullName: "Progmasoft Public No-Derivatives BSD-style Source License",
    latestVersion: "1.1",
    repoUrl: "https://github.com/Progmasoft/pmp-nd-bssl",
    textLicense: "CC-BY-ND-4.0",
    textLicenseUrl: "https://creativecommons.org/licenses/by-nd/4.0/",
    matrix: {
      commercial: true,
      closedSource: true,
      modify: false,
      redistribute: true,
      preserveCopyright: true,
      preserveLicense: true,
      patentClause: "comprehensive",
      patentRetaliation: true,
      warrantyDisclaimer: true,
      stateChanges: false,
      nonEndorsement: true,
    },
    copy: {
      "en-US": {
        summary:
          "Source-available license based on PMP-BsSL 1.1. Permits unmodified use, compilation, execution, linking, and verbatim redistribution (including commercial use), while prohibiting modification and derivative works.",
        whenToChoose:
          "Choose PMP-ND-BsSL 1.1 when you want public source visibility, verbatim redistribution (including commercial use), and an explicit patent grant, while preventing modified forks unless a separate written license is granted.",
        guide: [
          {
            heading: "Why version 1.1 is the initial release",
            body: "Version 1.1 is the initial release of PMP-ND-BsSL; its version number tracks the PMP-BsSL 1.1 base text from which it is derived. This is a Source-Available / Restricted Public License, not an OSI-approved Open Source license.",
          },
          {
            heading: "What is allowed vs. prohibited",
            body: "Recipients may compile, execute, link, bundle, sell, and redistribute unmodified copies in Source form or Object form while preserving all copyright and license notices. Modifying, patching, translating, or distributing derivative works is prohibited without a separate written license from the Licensor.",
          },
          {
            heading: "Patent grant and retaliation",
            body: "Inherits PMP-BsSL 1.1's explicit patent grant and defensive patent retaliation clause, scoped to the unmodified Software.",
          },
        ],
        faq: [
          {
            question: "Is PMP-ND-BsSL 1.1 an Open Source license?",
            answer:
              "No. Because it prohibits modifications and derivative works (violating OSD #3), it is a Source-Available / Restricted Public License.",
          },
          {
            question: "Can I compile from source or link an unmodified library?",
            answer:
              "Yes. Section 2(b) explicitly clarifies that mechanical compilation of unmodified Source form into Object form and linking or bundling the unmodified Software with another work without altering the Software itself are permitted.",
          },
          {
            question: "Can I redistribute or sell unmodified copies?",
            answer:
              "Yes. Verbatim redistribution and commercial use of unmodified copies are permitted provided all required notices are preserved.",
          },
        ],
      },
      "fr-FR": {
        summary:
          "Licence Source-Available basée sur PMP-BsSL 1.1. Autorise l'utilisation, la compilation, l'exécution, la liaison et la redistribution à l'identique (y compris commerciale), mais interdit toute modification ou œuvre dérivée.",
        whenToChoose:
          "Choisissez PMP-ND-BsSL 1.1 lorsque vous souhaitez publier le code source et autoriser la redistribution à l'identique (y compris commerciale) avec une licence de brevet explicite, tout en interdisant les forks modifiés sans licence écrite distincte.",
        guide: [
          {
            heading: "Pourquoi la version 1.1 est la première publication",
            body: "La version 1.1 est la première publication de PMP-ND-BsSL ; son numéro suit le texte de base PMP-BsSL 1.1 dont elle dérive. Il s'agit d'une licence Source-Available / restreinte, et non d'une licence Open Source approuvée par l'OSI.",
          },
          {
            heading: "Ce qui est autorisé et ce qui est interdit",
            body: "Les destinataires peuvent compiler, exécuter, lier, regrouper, vendre et redistribuer des copies non modifiées sous Forme source ou Forme objet en conservant toutes les mentions. Modifier, corriger par correctif ou distribuer des œuvres dérivées est interdit sans licence écrite distincte.",
          },
          {
            heading: "Licence de brevet et réciprocité défensive",
            body: "Reprend la licence de brevet explicite et la clause de réciprocité défensive de PMP-BsSL 1.1, appliquées au Logiciel non modifié.",
          },
        ],
        faq: [
          {
            question: "PMP-ND-BsSL 1.1 est-elle une licence Open Source ?",
            answer:
              "Non. Comme elle interdit les modifications et œuvres dérivées (contrairement à l'OSD #3), il s'agit d'une licence Source-Available / restreinte.",
          },
          {
            question: "Puis-je compiler depuis les sources ou lier une bibliothèque non modifiée ?",
            answer:
              "Oui. L'article 2(b) précise que la compilation mécanique de la Forme source non modifiée en Forme objet ainsi que la liaison ou le regroupement du Logiciel non modifié avec une autre œuvre sont autorisés.",
          },
          {
            question: "Puis-je redistribuer ou vendre des copies non modifiées ?",
            answer:
              "Oui. La redistribution à l'identique et l'utilisation commerciale de copies non modifiées sont autorisées à condition de conserver toutes les mentions requises.",
          },
        ],
      },
    },
    versions: {
      "1.1": {
        id: "1.1",
        spdx: "LicenseRef-PMP-ND-BsSL-1.1-only",
        spdxOrLater: "LicenseRef-PMP-ND-BsSL-1.1-or-later",
        releasedAt: "2026-12-15",
        canonicalUrl: "https://license.progmasoft.com/pmp-nd-bssl/1.1",
        texts: {
          "en-us": pmpNdBssl11En,
          "fr-fr": pmpNdBssl11Fr,
        },
        checksums: {
          "en-us": {
            "md": "849059f090a48d37c5f924aa86d66bf3742716fcc125d33c1205bd71fc256272",
            "odt": "605fe5db99b5e7501b41254af4838588f73b09bf4800a5a56e7782e40d115721",
            "rst": "3ed0ffbfb378bef6db4d745d9491fdb540f61173b33c386165f9ff2851b2c096",
            "tex": "039314a9e1d1e12b150aea77b11d1186da72db0027720a8b80578c8a398b4839",
            "texi": "767f984b7c9e42072bc8a924ed816dbe0750c9d6ca0218532c8cbf5ae8e04a5b",
            "txt": "79a9ec2f1756ce5e7ddb9d0d833c5d02adf3ab757f630f3219d4b1c07498926a"
},
          "fr-fr": {
            "md": "62455dd2315008f9aba42ee68e4ec65402fc7fce83b4c874ae15e19ad9001444",
            "odt": "05aa877e693227820813c3374e812c1b8d1a10da78a87d80a9ec94c833d19446",
            "rst": "27a1e5130c55b0fe5a07087d82e586ca92657f50c7dd17004193870756b2e9a1",
            "tex": "1cc8d91d66f7eeaafb0223ba5acc9337ea0edffecf9d6009bcb9a83404df2924",
            "texi": "5eebe9022ba559f744f9fb2045c011f31f88d6e28700b025e622eea76e989bc1",
            "txt": "bfb171ad6950bcbe4f820507d94f3bcad05ffec913549f7a28ced070d35fccff"
},
        },
      },
    },
  },
  "pmp-nc-bssl": {
    slug: "pmp-nc-bssl",
    track: "source-available",
    accent: "orange",
    shortName: "PMP-NC-BsSL",
    fullName: "Progmasoft Public Non-Commercial BSD-style Source License",
    latestVersion: "1.1",
    repoUrl: "https://github.com/Progmasoft/pmp-nc-bssl",
    textLicense: "CC-BY-ND-4.0",
    textLicenseUrl: "https://creativecommons.org/licenses/by-nd/4.0/",
    matrix: {
      commercial: false,
      closedSource: true,
      modify: true,
      redistribute: true,
      preserveCopyright: true,
      preserveLicense: true,
      patentClause: "comprehensive",
      patentRetaliation: true,
      warrantyDisclaimer: true,
      stateChanges: false,
      nonEndorsement: true,
    },
    copy: {
      "en-US": {
        summary:
          "Source-available license based on PMP-BsSL 1.1. Permits non-commercial use, modification, derivative works, and redistribution, while prohibiting Commercial Use without a separate commercial license.",
        whenToChoose:
          "Choose PMP-NC-BsSL 1.1 for dual-licensed software where personal, academic, and non-profit users may freely use and modify the code, while commercial entities must purchase a separate commercial license.",
        guide: [
          {
            heading: "Why version 1.1 is the initial release",
            body: "Version 1.1 is the initial release of PMP-NC-BsSL; its version number tracks the PMP-BsSL 1.1 base text from which it is derived. This is a Source-Available / Restricted Public License, not an OSI-approved Open Source license.",
          },
          {
            heading: "How Commercial Use is defined",
            body: "Commercial Use covers direct monetization (sales, SaaS, APIs), indirect monetization (ads, freemium, sponsorships, data brokerage), internal use within a for-profit business (with no revenue threshold), and paid client contracting. Safe harbors explicitly permit personal/hobbyist use, academic teaching and publicly funded research, registered non-profit charitable missions, 30-day non-production commercial evaluation, voluntary non-transactional donations, and upstream contributions.",
          },
          {
            heading: "Dual licensing",
            body: "Section 2(c) provides a clear path for commercial organizations to obtain a separate written commercial license directly from the Licensor.",
          },
        ],
        faq: [
          {
            question: "Is PMP-NC-BsSL 1.1 an Open Source license?",
            answer:
              "No. Because it restricts Commercial Use (violating OSD #1 and #6), it is a Source-Available / Restricted Public License.",
          },
          {
            question: "Can a for-profit company evaluate the software before buying a license?",
            answer:
              "Yes. Section 1 explicitly permits non-production internal evaluation or benchmarking by a commercial entity for up to 30 days solely to decide whether to obtain a commercial license.",
          },
          {
            question: "Are voluntary donations like GitHub Sponsors considered Commercial Use?",
            answer:
              "No. Voluntary, non-transactional donations where no features, access, or copies are gated behind payment are explicitly excluded from Commercial Use.",
          },
        ],
      },
      "fr-FR": {
        summary:
          "Licence Source-Available basée sur PMP-BsSL 1.1. Autorise l'utilisation non commerciale, la modification, les œuvres dérivées et la redistribution, tout en interdisant l'Utilisation commerciale sans licence commerciale distincte.",
        whenToChoose:
          "Choisissez PMP-NC-BsSL 1.1 pour les logiciels à double licence où les particuliers, universités et associations peuvent utiliser et modifier librement le code, tandis que les entreprises doivent acquérir une licence commerciale.",
        guide: [
          {
            heading: "Pourquoi la version 1.1 est la première publication",
            body: "La version 1.1 est la première publication de PMP-NC-BsSL ; son numéro suit le texte de base PMP-BsSL 1.1 dont elle dérive. Il s'agit d'une licence Source-Available / restreinte, et non d'une licence Open Source approuvée par l'OSI.",
          },
          {
            heading: "Définition de l'Utilisation commerciale",
            body: "L'Utilisation commerciale couvre la monétisation directe (vente, SaaS, API), la monétisation indirecte (publicité, freemium, courtage de données), l'usage interne dans une entreprise à but lucratif (sans seuil de chiffre d'affaires) et le conseil rémunéré. Sont explicitement autorisés : l'usage personnel, l'enseignement et la recherche publique non commerciale, les associations à but non lucratif, l'évaluation hors production pendant 30 jours, les dons volontaires sans contrepartie et les Contributions.",
          },
          {
            heading: "Double licence",
            body: "L'article 2(c) prévoit explicitement qu'une licence commerciale écrite distincte peut être obtenue auprès du Concédant.",
          },
        ],
        faq: [
          {
            question: "PMP-NC-BsSL 1.1 est-elle une licence Open Source ?",
            answer:
              "Non. Comme elle restreint l'Utilisation commerciale (contrairement aux OSD #1 et #6), il s'agit d'une licence Source-Available / restreinte.",
          },
          {
            question: "Une entreprise peut-elle évaluer le logiciel avant d'acheter une licence ?",
            answer:
              "Oui. L'article 1 autorise explicitement une évaluation interne ou des tests hors production pendant 30 jours maximum afin de décider de l'achat d'une licence commerciale.",
          },
          {
            question: "Les dons volontaires (GitHub Sponsors) constituent-ils une Utilisation commerciale ?",
            answer:
              "Non. Les dons volontaires et non transactionnels sans fonctionnalité payante sont explicitement exclus de l'Utilisation commerciale.",
          },
        ],
      },
    },
    versions: {
      "1.1": {
        id: "1.1",
        spdx: "LicenseRef-PMP-NC-BsSL-1.1-only",
        spdxOrLater: "LicenseRef-PMP-NC-BsSL-1.1-or-later",
        releasedAt: "2026-12-15",
        canonicalUrl: "https://license.progmasoft.com/pmp-nc-bssl/1.1",
        texts: {
          "en-us": pmpNcBssl11En,
          "fr-fr": pmpNcBssl11Fr,
        },
        checksums: {
          "en-us": {
            "md": "7e6613d9a299f84c441437b2b70d0adf3c593453a7752cc49d27f4c90202bf0d",
            "odt": "a582fdc194468ec3e9ff9d29afd12790f94d3f0c26ef136d8086c90a33ef925b",
            "rst": "d8813d4ae8026d6557f9669749752e1c18741033a59e12be1221f1933c05e6a4",
            "tex": "b7e20ff6c01cc87f05815c9129346ec8405bbdbea41aa2e5f3b8a0b2ff6e0708",
            "texi": "27d3c544eac029586eee22981da1ea92ec165fcd68ee3944bd1f0e569ade20ea",
            "txt": "63ff9dcf32a800a6c2c394a14fc010f5a5cab06018f54eb72ee20b0587b22edf"
},
          "fr-fr": {
            "md": "2d40e589f4e8266997c81de98b4faaa322c64271fa27e58e9a2dc2deb06ec5b2",
            "odt": "053c21c38e0a7798af7aa9dd591fab852331befdf832e8cfe6da12e49e9b3457",
            "rst": "bce295613b2baea47b7020e244a1d71203eee5bbf034dfaa9defb2284fbf0dcd",
            "tex": "f9dfc33114cd707d6913a133ec1e5ea26d0ebe57940b20b0bbb78a6299450d46",
            "texi": "5c2bf09a2d7b93783cfe1ed1afdbb0ab6996414a6a262d8cd5916e6fbcadeaa4",
            "txt": "1a754e9988f2482b137ffa3fe46e002b88d4c41f59f170608b8da85c89bd60c7"
},
        },
      },
    },
  },
  "pmp-ndnc-bssl": {
    slug: "pmp-ndnc-bssl",
    track: "source-available",
    accent: "violet",
    shortName: "PMP-NDNC-BsSL",
    fullName:
      "Progmasoft Public No-Derivatives Non-Commercial BSD-style Source License",
    latestVersion: "1.1",
    repoUrl: "https://github.com/Progmasoft/pmp-ndnc-bssl",
    textLicense: "CC-BY-ND-4.0",
    textLicenseUrl: "https://creativecommons.org/licenses/by-nd/4.0/",
    matrix: {
      commercial: false,
      closedSource: true,
      modify: false,
      redistribute: true,
      preserveCopyright: true,
      preserveLicense: true,
      patentClause: "comprehensive",
      patentRetaliation: true,
      warrantyDisclaimer: true,
      stateChanges: false,
      nonEndorsement: true,
    },
    copy: {
      "en-US": {
        summary:
          "Source-available license based on PMP-BsSL 1.1. Permits non-commercial unmodified use, compilation, execution, linking, and verbatim redistribution, while prohibiting both Commercial Use and derivative works.",
        whenToChoose:
          "Choose PMP-NDNC-BsSL 1.1 when you want public source access for personal, academic, and non-profit evaluation and verbatim redistribution, while reserving both commercial exploitation and modifications for separate written licenses.",
        guide: [
          {
            heading: "Why version 1.1 is the initial release",
            body: "Version 1.1 is the initial release of PMP-NDNC-BsSL; its version number tracks the PMP-BsSL 1.1 base text from which it is derived. This is a Source-Available / Restricted Public License, not an OSI-approved Open Source license.",
          },
          {
            heading: "Combined ND + NC terms",
            body: "Combines the No-Derivatives rules of PMP-ND-BsSL 1.1 (compilation, execution, linking, and verbatim redistribution of unmodified copies permitted; modifications barred) with the Non-Commercial definition and safe harbors of PMP-NC-BsSL 1.1.",
          },
          {
            heading: "Separate written licensing",
            body: "Section 2(c) clarifies that either Commercial Use or modification/derivative works require a separate written license from the Licensor.",
          },
        ],
        faq: [
          {
            question: "Is PMP-NDNC-BsSL 1.1 an Open Source license?",
            answer:
              "No. It prohibits both Commercial Use and derivative works, making it a Source-Available / Restricted Public License.",
          },
          {
            question: "Can I redistribute unmodified copies non-commercially?",
            answer:
              "Yes. Verbatim non-commercial redistribution in Source form or Object form is permitted when all copyright, license, and restriction notices are preserved.",
          },
          {
            question: "Can a university compile and use this software in a course?",
            answer:
              "Yes. Non-commercial teaching and publicly funded academic research using unmodified copies (including compiling from source) are explicitly permitted.",
          },
        ],
      },
      "fr-FR": {
        summary:
          "Licence Source-Available basée sur PMP-BsSL 1.1. Autorise l'utilisation non commerciale non modifiée, la compilation, l'exécution, la liaison et la redistribution à l'identique, tout en interdisant l'Utilisation commerciale et les œuvres dérivées.",
        whenToChoose:
          "Choisissez PMP-NDNC-BsSL 1.1 pour offrir un accès public au code source à des fins personnelles, académiques ou associatives avec redistribution à l'identique, tout en réservant l'usage commercial et les modifications à une licence écrite distincte.",
        guide: [
          {
            heading: "Pourquoi la version 1.1 est la première publication",
            body: "La version 1.1 est la première publication de PMP-NDNC-BsSL ; son numéro suit le texte de base PMP-BsSL 1.1 dont elle dérive. Il s'agit d'une licence Source-Available / restreinte, et non d'une licence Open Source approuvée par l'OSI.",
          },
          {
            heading: "Combinaison ND + NC",
            body: "Combine les règles d'absence d'œuvres dérivées de PMP-ND-BsSL 1.1 (compilation, exécution, liaison et redistribution à l'identique autorisées ; modifications interdites) avec la définition d'Utilisation commerciale et les exceptions de PMP-NC-BsSL 1.1.",
          },
          {
            heading: "Licence écrite distincte",
            body: "L'article 2(c) précise que toute Utilisation commerciale ainsi que toute modification ou œuvre dérivée nécessite une licence écrite distincte du Concédant.",
          },
        ],
        faq: [
          {
            question: "PMP-NDNC-BsSL 1.1 est-elle une licence Open Source ?",
            answer:
              "Non. Elle interdit à la fois l'Utilisation commerciale et les œuvres dérivées ; il s'agit d'une licence Source-Available / restreinte.",
          },
          {
            question: "Puis-je redistribuer des copies non modifiées à titre non commercial ?",
            answer:
              "Oui. La redistribution non commerciale à l'identique sous Forme source ou Forme objet est autorisée en conservant toutes les mentions requises.",
          },
          {
            question: "Une université peut-elle compiler et utiliser ce logiciel dans un cours ?",
            answer:
              "Oui. L'enseignement non commercial et la recherche publique non commerciale sur des copies non modifiées (y compris la compilation depuis les sources) sont explicitement autorisés.",
          },
        ],
      },
    },
    versions: {
      "1.1": {
        id: "1.1",
        spdx: "LicenseRef-PMP-NDNC-BsSL-1.1-only",
        spdxOrLater: "LicenseRef-PMP-NDNC-BsSL-1.1-or-later",
        releasedAt: "2026-12-15",
        canonicalUrl: "https://license.progmasoft.com/pmp-ndnc-bssl/1.1",
        texts: {
          "en-us": pmpNdncBssl11En,
          "fr-fr": pmpNdncBssl11Fr,
        },
        checksums: {
          "en-us": {
            "md": "ebf73e2222c9a920099af0bbe05b7f416ea7e06cd435fa1057e76b11b8ed7d9c",
            "odt": "170e9c4a8c47fc8064141bbcf586681915dc08f8c81092f782569d384e20db4e",
            "rst": "47eae6f5714834fee4ab1fa92e481eb6ae77029b0271f3a607aa491df5d16aae",
            "tex": "72b6253af77b6e9a39e10ac3f61e0051b104c832a8908373c379a23d9a1cd99b",
            "texi": "4162dbd029680806cb059b27bdb4c6f23b1b29738eb69e8ce936ce4fc0f2d94e",
            "txt": "3b6504db7a17bdf895cdcd61383b8010aec75ad3b66892b08f545340a7cc8810"
},
          "fr-fr": {
            "md": "02a87033dd4769d4b215a19cac8a9f61e06a5901ea30016b5e50c714046b09b2",
            "odt": "69a0b6a84951549ec2ed5723231324ceaa25027894c5ade93db1021f4fc77793",
            "rst": "0288bd418e2b7bcd4e4e7232fdaecfa4cb805503fb17a0ab9e8ba559f87cf9f0",
            "tex": "e40e4b5928f0aed66998d3af9a0cafc3153b54d03341182673cb735814c539ef",
            "texi": "c966fdc25411e61efdda89c597175cd9b79d2d6615fa45d610a96b07cbb88f1f",
            "txt": "10ce0498b519d7060921bcd6f5766511de947c58614bf97eab5901960d0d0d2a"
},
        },
      },
    },
  },
};
