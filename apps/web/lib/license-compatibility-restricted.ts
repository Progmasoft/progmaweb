// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import type {
  CompatibilityCategoryDefinition,
  CompatibilityEntry,
  LicenseCompatibilityGuide,
} from "./license-compatibility.ts";

const restrictedCategoriesEn: readonly CompatibilityCategoryDefinition[] = [
  {
    code: "A",
    title: "Category A — Directly compatible inbound dependencies",
    criteria:
      "Permissive third-party licenses that impose no copyleft or anti-restriction terms and can be bundled into a project distributed under this Source-Available license.",
    rule: "Allowed directly while preserving required third-party notices.",
  },
  {
    code: "B",
    title: "Category B — Conditional / boundary-isolated dependencies",
    criteria:
      "Weak copyleft licenses (file- or module-scoped) whose source-sharing obligations remain isolated to the third-party component without extending to the larger work.",
    rule: "Allowed only in unmodified form at a clean file/module boundary while fulfilling the dependency's own source-availability terms.",
  },
  {
    code: "R",
    title: "Category R — Separate written license required",
    criteria:
      "Outbound relicensing or commercial/modified redistribution beyond this license's restrictions requires explicit written permission from the copyright holder.",
    rule: "Not permitted under the public license text alone; requires a separate written agreement with the Licensor.",
  },
  {
    code: "X",
    title: "Category X — Incompatible",
    criteria:
      "Strong copyleft licenses (GPL, AGPL) that prohibit adding further restrictions such as No-Derivatives or Non-Commercial clauses to the combined work.",
    rule: "Cannot be combined with this Source-Available license.",
  },
];

const restrictedCategoriesFr: readonly CompatibilityCategoryDefinition[] = [
  {
    code: "A",
    title: "Catégorie A — Dépendances entrantes directement compatibles",
    criteria:
      "Licences tierces permissives n'imposant ni copyleft ni clause interdisant des restrictions supplémentaires, intégrables dans un projet distribué sous cette licence Source-Available.",
    rule: "Autorisées directement en conservant les mentions tierces requises.",
  },
  {
    code: "B",
    title: "Catégorie B — Dépendances conditionnelles / isolées",
    criteria:
      "Licences copyleft faibles (à portée fichier ou module) dont les obligations de mise à disposition du code restent isolées au composant tiers.",
    rule: "Autorisées uniquement sous forme non modifiée à une frontière propre en respectant les conditions propres de la dépendance.",
  },
  {
    code: "R",
    title: "Catégorie R — Licence écrite distincte requise",
    criteria:
      "Toute relicence sortante ou exploitation commerciale/modifiée au-delà des restrictions de la présente licence exige une autorisation écrite explicite du titulaire.",
    rule: "Non autorisé par le seul texte public ; nécessite un accord écrit distinct avec le Concédant.",
  },
  {
    code: "X",
    title: "Catégorie X — Incompatible",
    criteria:
      "Licences copyleft fortes (GPL, AGPL) qui interdisent d'ajouter des restrictions supplémentaires telles que l'absence d'œuvres dérivées ou la restriction non commerciale.",
    rule: "Ne peut pas être combiné avec cette licence Source-Available.",
  },
];

function makeEntriesEn(restriction: string): readonly CompatibilityEntry[] {
  return [
    {
      license: "MIT / BSD-2-Clause / BSD-3-Clause / ISC / 0BSD",
      spdx: "MIT, BSD-2-Clause, BSD-3-Clause, ISC, 0BSD",
      category: "A",
      outbound: "Inbound compatible",
      reason:
        "Permissive licenses allow bundling into works with additional restrictions as long as their copyright and license notices are preserved.",
    },
    {
      license: "Apache License 2.0",
      spdx: "Apache-2.0",
      category: "A",
      outbound: "Inbound compatible",
      reason:
        "Permissive with patent grant; allows distribution inside a larger work under stricter terms while keeping Apache-2.0 notices and NOTICE file intact.",
    },
    {
      license: "Mozilla Public License 2.0",
      spdx: "MPL-2.0",
      category: "B",
      outbound: "File-level boundary",
      reason:
        "File-level weak copyleft: unmodified MPL-2.0 files may be combined in a larger work if the MPL-2.0 files remain available under MPL-2.0.",
    },
    {
      license: "Eclipse Public License 2.0",
      spdx: "EPL-2.0",
      category: "B",
      outbound: "Module-level boundary",
      reason:
        "Module-level weak copyleft: separate unmodified EPL-2.0 modules may be used alongside the project if EPL-2.0 source obligations are satisfied for those modules.",
    },
    {
      license: "CDDL 1.1",
      spdx: "CDDL-1.1",
      category: "B",
      outbound: "File-level boundary",
      reason:
        "File-level weak copyleft: separate unmodified CDDL-1.1 files may be bundled if CDDL-1.1 terms are preserved for those files.",
    },
    {
      license: "GNU GPL 2.0 / 3.0 & AGPL 3.0",
      spdx: "GPL-2.0-only, GPL-3.0-or-later, AGPL-3.0-or-later",
      category: "X",
      outbound: "Incompatible",
      reason: `Strong copyleft forbids adding further restrictions (${restriction}) to the combined work, making GPL/AGPL incompatible in both directions.`,
    },
  ];
}

function makeEntriesFr(restriction: string): readonly CompatibilityEntry[] {
  return [
    {
      license: "MIT / BSD-2-Clause / BSD-3-Clause / ISC / 0BSD",
      spdx: "MIT, BSD-2-Clause, BSD-3-Clause, ISC, 0BSD",
      category: "A",
      outbound: "Compatible en entrée",
      reason:
        "Les licences permissives autorisent l'intégration dans une œuvre assortie de restrictions supplémentaires tant que leurs mentions de droit d'auteur et de licence sont conservées.",
    },
    {
      license: "Apache License 2.0",
      spdx: "Apache-2.0",
      category: "A",
      outbound: "Compatible en entrée",
      reason:
        "Permissive avec licence de brevet ; autorise l'intégration dans une œuvre soumise à des conditions plus strictes en conservant les mentions Apache-2.0 et le fichier NOTICE.",
    },
    {
      license: "Mozilla Public License 2.0",
      spdx: "MPL-2.0",
      category: "B",
      outbound: "Frontière fichier",
      reason:
        "Copyleft faible au niveau du fichier : des fichiers MPL-2.0 non modifiés peuvent être combinés dans une œuvre plus large tant que les fichiers MPL-2.0 restent sous MPL-2.0.",
    },
    {
      license: "Eclipse Public License 2.0",
      spdx: "EPL-2.0",
      category: "B",
      outbound: "Frontière module",
      reason:
        "Copyleft faible au niveau du module : des modules EPL-2.0 distincts non modifiés peuvent être utilisés si leurs obligations de source EPL-2.0 sont respectées.",
    },
    {
      license: "CDDL 1.1",
      spdx: "CDDL-1.1",
      category: "B",
      outbound: "Frontière fichier",
      reason:
        "Copyleft faible au niveau du fichier : des fichiers CDDL-1.1 distincts non modifiés peuvent être inclus si les conditions CDDL-1.1 sont conservées pour ces fichiers.",
    },
    {
      license: "GNU GPL 2.0 / 3.0 & AGPL 3.0",
      spdx: "GPL-2.0-only, GPL-3.0-or-later, AGPL-3.0-or-later",
      category: "X",
      outbound: "Incompatible",
      reason: `Le copyleft fort interdit d'ajouter des restrictions supplémentaires (${restriction}) à l'œuvre combinée, rendant GPL/AGPL incompatibles dans les deux sens.`,
    },
  ];
}

export const ndBsslEn: LicenseCompatibilityGuide = {
  intro:
    "Compatibility guidance for projects distributed under PMP-ND-BsSL 1.1 (Source-Available, No-Derivatives). Linking an unmodified PMP-ND-BsSL library with a permissive or proprietary work is permitted, but strong copyleft combinations are incompatible.",
  relicensingNote:
    "Because PMP-ND-BsSL 1.1 prohibits modification and derivative works, modifying the Software or relicensing it under another license requires a separate written agreement from the copyright holder (Category R).",
  categories: restrictedCategoriesEn,
  entries: makeEntriesEn("No-Derivatives"),
};

export const ndBsslFr: LicenseCompatibilityGuide = {
  intro:
    "Guide de compatibilité pour les projets distribués sous PMP-ND-BsSL 1.1 (Source-Available, sans œuvres dérivées). La liaison d'une bibliothèque PMP-ND-BsSL non modifiée avec une œuvre permissive ou propriétaire est autorisée, mais le copyleft fort est incompatible.",
  relicensingNote:
    "Comme PMP-ND-BsSL 1.1 interdit la modification et les œuvres dérivées, modifier le Logiciel ou le placer sous une autre licence nécessite un accord écrit distinct du titulaire (Catégorie R).",
  categories: restrictedCategoriesFr,
  entries: makeEntriesFr("absence d'œuvres dérivées"),
};

export const ncBsslEn: LicenseCompatibilityGuide = {
  intro:
    "Compatibility guidance for projects distributed under PMP-NC-BsSL 1.1 (Source-Available, Non-Commercial). Inbound permissive dependencies are compatible, while strong copyleft licenses and commercial downstream use are incompatible without a separate commercial license.",
  relicensingNote:
    "Because PMP-NC-BsSL 1.1 restricts Commercial Use, any commercial distribution or relicensing under a permissive or commercial license requires a separate written commercial license from the copyright holder (Category R).",
  categories: restrictedCategoriesEn,
  entries: makeEntriesEn("Non-Commercial"),
};

export const ncBsslFr: LicenseCompatibilityGuide = {
  intro:
    "Guide de compatibilité pour les projets distribués sous PMP-NC-BsSL 1.1 (Source-Available, non commercial). Les dépendances permissives entrantes sont compatibles, tandis que le copyleft fort et l'usage commercial exigent une licence commerciale distincte.",
  relicensingNote:
    "Comme PMP-NC-BsSL 1.1 interdit l'Utilisation commerciale, toute exploitation commerciale ou relicence nécessite une licence commerciale écrite distincte du titulaire (Catégorie R).",
  categories: restrictedCategoriesFr,
  entries: makeEntriesFr("restriction non commerciale"),
};

export const ndncBsslEn: LicenseCompatibilityGuide = {
  intro:
    "Compatibility guidance for projects distributed under PMP-NDNC-BsSL 1.1 (Source-Available, No-Derivatives and Non-Commercial). Inbound permissive dependencies are compatible, while strong copyleft licenses, modifications, and commercial use are prohibited.",
  relicensingNote:
    "Because PMP-NDNC-BsSL 1.1 prohibits both Commercial Use and derivative works, either commercial exploitation or modification requires a separate written license from the copyright holder (Category R).",
  categories: restrictedCategoriesEn,
  entries: makeEntriesEn("No-Derivatives and Non-Commercial"),
};

export const ndncBsslFr: LicenseCompatibilityGuide = {
  intro:
    "Guide de compatibilité pour les projets distribués sous PMP-NDNC-BsSL 1.1 (Source-Available, sans œuvres dérivées et non commercial). Les dépendances permissives entrantes sont compatibles, tandis que le copyleft fort, les modifications et l'usage commercial sont interdits.",
  relicensingNote:
    "Comme PMP-NDNC-BsSL 1.1 interdit à la fois l'Utilisation commerciale et les œuvres dérivées, toute exploitation commerciale ou modification nécessite une licence écrite distincte du titulaire (Catégorie R).",
  categories: restrictedCategoriesFr,
  entries: makeEntriesFr("absence d'œuvres dérivées et restriction non commerciale"),
};
