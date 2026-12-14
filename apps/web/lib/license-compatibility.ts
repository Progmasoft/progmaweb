// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import type { LicenseSlug } from "./licenses.ts";
import type { Locale } from "./localization.ts";

export type CompatibilityCategoryCode = "A" | "B" | "R" | "X";

export interface CompatibilityCategoryDefinition {
  code: CompatibilityCategoryCode;
  title: string;
  criteria: string;
  rule: string;
}

export interface CompatibilityEntry {
  license: string;
  spdx: string;
  category: CompatibilityCategoryCode;
  outbound: string;
  reason: string;
}

export interface LicenseCompatibilityGuide {
  intro: string;
  relicensingNote: string;
  categories: readonly CompatibilityCategoryDefinition[];
  entries: readonly CompatibilityEntry[];
}

const bsslEn: LicenseCompatibilityGuide = {
  intro:
    "Each PMP License defines its own compatibility categories based on its exact clauses. For PMP-BsSL 1.0, compatibility is governed by its notice-preservation requirement (§3), comprehensive patent grant with defensive patent retaliation (§4), non-endorsement (§5), and sublicensing limits (§2(b)).",
  relicensingNote:
    "All rights not expressly granted remain with the copyright holder. Combining or sublicensing PMP-BsSL 1.0 code into a larger work must preserve the surviving notices, disclaimers, non-endorsement, and patent bounds; replacing PMP-BsSL 1.0 outright (true relicensing) requires the copyright holder's permission.",
  categories: [
    {
      code: "A",
      title: "Category A — Direct Compatibility",
      criteria:
        "Permissive or public-domain licenses (and proprietary/closed-source works) that impose no copyleft and do not conflict with PMP-BsSL 1.0 §2(b), §3, §4, or §5.",
      rule: "May be combined directly in source or binary form while keeping the project under PMP-BsSL 1.0. Any third-party notice obligations remain on their respective components.",
    },
    {
      code: "B",
      title: "Category B — Boundary-Scoped Weak Copyleft",
      criteria:
        "File-, module-, or library-scoped weak-copyleft licenses whose source-sharing duty stays confined to the third-party component and does not conflict with PMP-BsSL 1.0 §4(b).",
      rule: "May be used as separated dependencies when file/module/linking boundaries and source availability for the Category B component are maintained. The rest of the project stays under PMP-BsSL 1.0.",
    },
    {
      code: "R",
      title: "Category R — Outbound Combination Only",
      criteria:
        "Strong-copyleft licenses whose terms permit PMP-BsSL 1.0's patent retaliation (§4(b)), notices, and disclaimers, but require the entire combined work to be distributed under the target license.",
      rule: "Cannot be pulled into a project that must remain under PMP-BsSL 1.0. Conversely, PMP-BsSL 1.0 code may be combined into a project under these licenses while keeping PMP-BsSL 1.0's surviving terms intact; true relicensing still requires the copyright holder's permission.",
    },
    {
      code: "X",
      title: "Category X — Incompatible",
      criteria:
        "Licenses with a direct clause conflict against PMP-BsSL 1.0 (such as prohibiting §4(b) patent retaliation) or non-open-source licenses restricting commercial use or modification.",
      rule: "Cannot be combined with PMP-BsSL 1.0 in either direction without a separate license from the copyright holder.",
    },
  ],
  entries: [
    {
      license: "MIT / BSD-2-Clause / BSD-3-Clause / ISC / 0BSD",
      spdx: "MIT, BSD-2-Clause, BSD-3-Clause, ISC, 0BSD",
      category: "A",
      outbound: "Direct",
      reason:
        "Permissive licenses with no copyleft and no conflict with PMP-BsSL 1.0's copyright notice, patent grant, or non-endorsement clauses.",
    },
    {
      license: "Apache License 2.0",
      spdx: "Apache-2.0",
      category: "A",
      outbound: "Direct",
      reason:
        "Permissive license with a matching defensive patent grant and retaliation structure; preserves notices and disclaimers cleanly alongside PMP-BsSL 1.0.",
    },
    {
      license: "CC0 1.0 / Unlicense",
      spdx: "CC0-1.0, Unlicense",
      category: "A",
      outbound: "Direct",
      reason:
        "Public-domain dedications imposing no conditions on combination. Note that CC0-1.0 does not include a patent license of its own.",
    },
    {
      license: "PMP-BsSL 1.0 / PMP-SBsSL 1.0 / PMP-NRL 1.0",
      spdx: "LicenseRef-PMP-*",
      category: "A",
      outbound: "Direct",
      reason:
        "All three permissive PMP Licenses combine directly; each component retains its own terms unless the copyright holder grants a different license (except PMP-NRL 1.0, which imposes no conditions).",
    },
    {
      license: "Proprietary / Closed-Source",
      spdx: "Proprietary",
      category: "A",
      outbound: "Direct",
      reason:
        "PMP-BsSL 1.0 §2(a) explicitly permits commercial and closed-source distribution as long as §3 notices, §4 patent limits, §5 non-endorsement, and §6 disclaimers are preserved.",
    },
    {
      license: "Mozilla Public License 2.0",
      spdx: "MPL-2.0",
      category: "B",
      outbound: "Larger work",
      reason:
        "File-level weak copyleft: modifications to MPL-2.0 files must remain under MPL-2.0, while separate PMP-BsSL 1.0 files in the larger work remain under PMP-BsSL 1.0.",
    },
    {
      license: "Eclipse Public License 2.0",
      spdx: "EPL-2.0",
      category: "B",
      outbound: "Separate module",
      reason:
        "Module-level weak copyleft: modifications to EPL-2.0 modules remain under EPL-2.0 with source available, while independent PMP-BsSL 1.0 modules remain under PMP-BsSL 1.0.",
    },
    {
      license: "Common Development and Distribution License 1.1",
      spdx: "CDDL-1.1",
      category: "B",
      outbound: "Larger work",
      reason:
        "File-level weak copyleft: modifications to CDDL-1.1 files remain under CDDL-1.1, while separate PMP-BsSL 1.0 files in a combined executable or package remain under PMP-BsSL 1.0.",
    },
    {
      license: "GNU LGPL 3.0",
      spdx: "LGPL-3.0-only, LGPL-3.0-or-later",
      category: "B",
      outbound: "Library boundary",
      reason:
        "Library-level weak copyleft that allows PMP-BsSL 1.0's patent retaliation; usable when dynamic linking or relinkable object form and LGPL source disclosure are preserved.",
    },
    {
      license: "GNU GPL 2.0 or later",
      spdx: "GPL-2.0-or-later",
      category: "R",
      outbound: "Via GPLv3",
      reason:
        "Strong copyleft: cannot be included into a PMP-BsSL 1.0 project, but PMP-BsSL 1.0 code may be combined into a GPL-2.0-or-later project by electing GPL-3.0 for the combined work.",
    },
    {
      license: "GNU GPL 3.0 / AGPL 3.0",
      spdx: "GPL-3.0-only, GPL-3.0-or-later, AGPL-3.0-only, AGPL-3.0-or-later",
      category: "R",
      outbound: "Combined work",
      reason:
        "Strong/network copyleft: pulling them into a PMP-BsSL 1.0 project turns the whole work into GPL/AGPL. Outbound combination of PMP-BsSL 1.0 code into GPLv3/AGPLv3 works is allowed because their terms accommodate §4(b) patent retaliation and §3/§5/§6 notices.",
    },
    {
      license: "GNU GPL 2.0 only / LGPL 2.1 only",
      spdx: "GPL-2.0-only, LGPL-2.1-only",
      category: "X",
      outbound: "Incompatible",
      reason:
        "Direct clause conflict: PMP-BsSL 1.0 §4(b) patent retaliation and §2(b) sublicensing limits cannot be removed without the copyright holder's permission, and GPL-2.0-only / LGPL-2.1-only forbid additional restrictions beyond their own terms.",
    },
    {
      license: "Non-Commercial / No-Derivatives / Source-Available",
      spdx: "CC-BY-NC-*, CC-BY-ND-*, SSPL-1.0",
      category: "X",
      outbound: "Incompatible",
      reason:
        "Impose commercial, modification, or field-of-use restrictions that directly contradict the permissive freedoms of PMP-BsSL 1.0.",
    },
  ],
};

const bsslFr: LicenseCompatibilityGuide = {
  intro:
    "Chaque licence PMP définit ses propres catégories de compatibilité selon ses clauses exactes. Pour PMP-BsSL 1.0, la compatibilité dépend de la conservation des mentions (§3), de la licence de brevet avec réciprocité défensive (§4), de la non-approbation (§5) et des limites de sous-licence (§2(b)).",
  relicensingNote:
    "Tous les droits non expressément accordés restent réservés au titulaire du droit d'auteur. L'intégration ou la sous-licence de code PMP-BsSL 1.0 dans une œuvre plus large doit conserver les mentions, exclusions, la non-approbation et les limites de brevet ; un changement complet de licence (re-licensing) nécessite l'autorisation du titulaire du droit d'auteur.",
  categories: [
    {
      code: "A",
      title: "Catégorie A — Compatibilité directe",
      criteria:
        "Licences permissives ou du domaine public (et logiciels propriétaires) sans copyleft ni conflit avec PMP-BsSL 1.0 §2(b), §3, §4 ou §5.",
      rule: "Peuvent être combinées directement en code source ou binaire tout en gardant le projet sous PMP-BsSL 1.0. Les mentions tierces restent conservées pour leurs composants respectifs.",
    },
    {
      code: "B",
      title: "Catégorie B — Copyleft faible délimité",
      criteria:
        "Licences à copyleft faible par fichier, module ou bibliothèque dont l'obligation de source reste confinée au composant tiers sans conflit avec PMP-BsSL 1.0 §4(b).",
      rule: "Utilisables comme dépendances séparées en respectant les limites de fichier/module/liaison et la mise à disposition du code source du composant de catégorie B.",
    },
    {
      code: "R",
      title: "Catégorie R — Combinaison sortante uniquement",
      criteria:
        "Licences à copyleft fort qui acceptent la réciprocité brevet (§4(b)), les mentions et les exclusions de PMP-BsSL 1.0, mais soumettent l'ensemble de l'œuvre combinée à la licence cible.",
      rule: "Ne peuvent pas être intégrées dans un projet qui doit rester sous PMP-BsSL 1.0. En sens inverse, le code PMP-BsSL 1.0 peut être combiné dans un projet sous ces licences en conservant ses clauses impératives ; un changement complet de licence exige toujours l'accord du titulaire.",
    },
    {
      code: "X",
      title: "Catégorie X — Incompatible",
      criteria:
        "Licences en conflit direct de clauses avec PMP-BsSL 1.0 (notamment l'interdiction de la réciprocité brevet §4(b)) ou licences restreignant l'usage commercial ou la modification.",
      rule: "Ne peuvent être combinées avec PMP-BsSL 1.0 dans aucun sens sans autorisation distincte du titulaire du droit d'auteur.",
    },
  ],
  entries: [
    {
      license: "MIT / BSD-2-Clause / BSD-3-Clause / ISC / 0BSD",
      spdx: "MIT, BSD-2-Clause, BSD-3-Clause, ISC, 0BSD",
      category: "A",
      outbound: "Directe",
      reason:
        "Licences permissives sans copyleft ni conflit avec les mentions, brevets ou la non-approbation de PMP-BsSL 1.0.",
    },
    {
      license: "Apache License 2.0",
      spdx: "Apache-2.0",
      category: "A",
      outbound: "Directe",
      reason:
        "Licence permissive dotée d'une structure équivalente de concession et réciprocité brevet ; se combine proprement avec PMP-BsSL 1.0.",
    },
    {
      license: "CC0 1.0 / Unlicense",
      spdx: "CC0-1.0, Unlicense",
      category: "A",
      outbound: "Directe",
      reason:
        "Versements au domaine public sans condition de combinaison. Note : CC0-1.0 n'accorde pas de licence de brevet.",
    },
    {
      license: "PMP-BsSL 1.0 / PMP-SBsSL 1.0 / PMP-NRL 1.0",
      spdx: "LicenseRef-PMP-*",
      category: "A",
      outbound: "Directe",
      reason:
        "Les trois licences PMP permissives se combinent directement ; chaque composant conserve ses propres conditions (PMP-NRL 1.0 n'en impose aucune).",
    },
    {
      license: "Propriétaire / Code fermé",
      spdx: "Proprietary",
      category: "A",
      outbound: "Directe",
      reason:
        "PMP-BsSL 1.0 §2(a) autorise explicitement la distribution commerciale et fermée tant que les mentions (§3), limites brevet (§4), la non-approbation (§5) et les exclusions (§6) sont conservées.",
    },
    {
      license: "Mozilla Public License 2.0",
      spdx: "MPL-2.0",
      category: "B",
      outbound: "Œuvre plus large",
      reason:
        "Copyleft faible au niveau fichier : les modifications des fichiers MPL-2.0 restent sous MPL-2.0 tandis que les fichiers PMP-BsSL 1.0 séparés restent sous PMP-BsSL 1.0.",
    },
    {
      license: "Eclipse Public License 2.0",
      spdx: "EPL-2.0",
      category: "B",
      outbound: "Module séparé",
      reason:
        "Copyleft faible au niveau module : les modifications des modules EPL-2.0 restent sous EPL-2.0 avec source disponible, tandis que les modules PMP-BsSL 1.0 indépendants restent sous PMP-BsSL 1.0.",
    },
    {
      license: "Common Development and Distribution License 1.1",
      spdx: "CDDL-1.1",
      category: "B",
      outbound: "Œuvre plus large",
      reason:
        "Copyleft faible au niveau fichier : les modifications des fichiers CDDL-1.1 restent sous CDDL-1.1 tandis que les fichiers PMP-BsSL 1.0 séparés conservent leur licence.",
    },
    {
      license: "GNU LGPL 3.0",
      spdx: "LGPL-3.0-only, LGPL-3.0-or-later",
      category: "B",
      outbound: "Limite bibliothèque",
      reason:
        "Copyleft faible au niveau bibliothèque compatible avec la réciprocité brevet de PMP-BsSL 1.0, sous réserve de liaison dynamique ou d'objets re-liables et de fourniture du code source LGPL.",
    },
    {
      license: "GNU GPL 2.0 ou ultérieure",
      spdx: "GPL-2.0-or-later",
      category: "R",
      outbound: "Via GPLv3",
      reason:
        "Copyleft fort : non intégrable dans un projet PMP-BsSL 1.0, mais le code PMP-BsSL 1.0 peut être combiné dans un projet GPL-2.0-or-later en choisissant GPL-3.0 pour l'ensemble.",
    },
    {
      license: "GNU GPL 3.0 / AGPL 3.0",
      spdx: "GPL-3.0-only, GPL-3.0-or-later, AGPL-3.0-only, AGPL-3.0-or-later",
      category: "R",
      outbound: "Œuvre combinée",
      reason:
        "Copyleft fort / réseau : leur intégration place tout le projet sous GPL/AGPL. En sens sortant, le code PMP-BsSL 1.0 est combinable dans un projet GPLv3/AGPLv3 tout en conservant ses mentions et la réciprocité brevet §4(b).",
    },
    {
      license: "GNU GPL 2.0 uniquement / LGPL 2.1 uniquement",
      spdx: "GPL-2.0-only, LGPL-2.1-only",
      category: "X",
      outbound: "Incompatible",
      reason:
        "Conflit direct de clauses : la réciprocité brevet §4(b) et les limites §2(b) de PMP-BsSL 1.0 ne peuvent être retirées sans l'accord du titulaire, alors que GPL-2.0-only et LGPL-2.1-only interdisent toute restriction supplémentaire.",
    },
    {
      license: "Non commercial / Pas de modification / Source-Available",
      spdx: "CC-BY-NC-*, CC-BY-ND-*, SSPL-1.0",
      category: "X",
      outbound: "Incompatible",
      reason:
        "Imposent des restrictions commerciales, de modification ou de domaine d'usage contraires aux libertés permissives de PMP-BsSL 1.0.",
    },
  ],
};

const sbsslEn: LicenseCompatibilityGuide = {
  intro:
    "For PMP-SBsSL 1.0, there is no copyright-notice preservation requirement and no patent retaliation clause — only non-endorsement (§2) and warranty/liability disclaimers (§4). As a result, PMP-SBsSL 1.0 has no patent-retaliation conflict with GPL-2.0-only or LGPL-2.1-only.",
  relicensingNote:
    "Copyright ownership remains with the copyright holder. Downstream users may combine or sublicense PMP-SBsSL 1.0 code into compatible works while respecting non-endorsement and warranty disclaimers; replacing PMP-SBsSL 1.0 outright (true relicensing) requires the copyright holder's permission.",
  categories: [
    {
      code: "A",
      title: "Category A — Direct Compatibility",
      criteria:
        "Permissive or public-domain licenses (and proprietary/closed-source works) with no copyleft.",
      rule: "May be combined directly while keeping your own code under PMP-SBsSL 1.0. Any third-party notice obligations (such as MIT or Apache-2.0 notices) still apply to those third-party components.",
    },
    {
      code: "B",
      title: "Category B — Boundary-Scoped Weak Copyleft",
      criteria:
        "File-, module-, or library-scoped weak-copyleft licenses, including LGPL-2.1-only (no patent-retaliation conflict in PMP-SBsSL 1.0).",
      rule: "May be used as separated dependencies when file/module/linking boundaries and source disclosure for the Category B component are maintained.",
    },
    {
      code: "R",
      title: "Category R — Outbound Combination Only",
      criteria:
        "Strong-copyleft licenses (including GPL-2.0-only, GPL-3.0, and AGPL-3.0) that require the entire combined work to be distributed under the target license.",
      rule: "Cannot be pulled into a project that must remain under PMP-SBsSL 1.0. Outbound combination of PMP-SBsSL 1.0 code into projects under these licenses is permitted while respecting non-endorsement and disclaimers; true relicensing still requires the copyright holder's permission.",
    },
    {
      code: "X",
      title: "Category X — Incompatible",
      criteria:
        "Non-open-source licenses that restrict commercial use, modification, or field of use.",
      rule: "Cannot be combined into a permissive PMP-SBsSL 1.0 project.",
    },
  ],
  entries: [
    {
      license: "MIT / BSD-2-Clause / BSD-3-Clause / ISC / 0BSD",
      spdx: "MIT, BSD-2-Clause, BSD-3-Clause, ISC, 0BSD",
      category: "A",
      outbound: "Direct",
      reason:
        "Permissive licenses with no copyleft. Third-party copyright/license notices remain required for the third-party components themselves.",
    },
    {
      license: "Apache License 2.0",
      spdx: "Apache-2.0",
      category: "A",
      outbound: "Direct",
      reason:
        "Permissive license compatible with PMP-SBsSL 1.0. Its NOTICE and patent terms remain attached to the Apache-2.0 component in any combined distribution.",
    },
    {
      license: "CC0 1.0 / Unlicense",
      spdx: "CC0-1.0, Unlicense",
      category: "A",
      outbound: "Direct",
      reason:
        "Public-domain dedications with no conditions on combination.",
    },
    {
      license: "PMP-BsSL 1.0 / PMP-SBsSL 1.0 / PMP-NRL 1.0",
      spdx: "LicenseRef-PMP-*",
      category: "A",
      outbound: "Direct",
      reason:
        "All PMP Licenses combine directly; when incorporating PMP-BsSL 1.0 code, its notice and patent clauses continue to apply to that component.",
    },
    {
      license: "Proprietary / Closed-Source",
      spdx: "Proprietary",
      category: "A",
      outbound: "Direct",
      reason:
        "Explicitly permitted by PMP-SBsSL 1.0 without preserving copyright or license notices, subject only to non-endorsement and warranty disclaimers.",
    },
    {
      license: "Mozilla Public License 2.0",
      spdx: "MPL-2.0",
      category: "B",
      outbound: "Larger work",
      reason:
        "File-level weak copyleft: MPL-2.0 files stay under MPL-2.0 while separate PMP-SBsSL 1.0 files remain under PMP-SBsSL 1.0.",
    },
    {
      license: "Eclipse Public License 2.0",
      spdx: "EPL-2.0",
      category: "B",
      outbound: "Separate module",
      reason:
        "Module-level weak copyleft: EPL-2.0 modules stay under EPL-2.0 with source available while separate PMP-SBsSL 1.0 modules stay permissive.",
    },
    {
      license: "Common Development and Distribution License 1.1",
      spdx: "CDDL-1.1",
      category: "B",
      outbound: "Larger work",
      reason:
        "File-level weak copyleft: CDDL-1.1 files stay under CDDL-1.1 while separate PMP-SBsSL 1.0 files remain under PMP-SBsSL 1.0.",
    },
    {
      license: "GNU LGPL 2.1 only / LGPL 3.0",
      spdx: "LGPL-2.1-only, LGPL-2.1-or-later, LGPL-3.0-only, LGPL-3.0-or-later",
      category: "B",
      outbound: "Library boundary",
      reason:
        "Because PMP-SBsSL 1.0 has no patent retaliation clause, both LGPL-2.1-only and LGPL-3.0 work as library-scoped Category B dependencies when linking and source obligations are respected.",
    },
    {
      license: "GNU GPL 2.0 only / GPL 2.0 or later",
      spdx: "GPL-2.0-only, GPL-2.0-or-later",
      category: "R",
      outbound: "Combined work",
      reason:
        "Strong copyleft: cannot be pulled into a PMP-SBsSL 1.0 project, but PMP-SBsSL 1.0 code has no patent retaliation or notice conflict and may be combined outbound into GPL-2.0-only or GPL-2.0-or-later works.",
    },
    {
      license: "GNU GPL 3.0 / AGPL 3.0",
      spdx: "GPL-3.0-only, GPL-3.0-or-later, AGPL-3.0-only, AGPL-3.0-or-later",
      category: "R",
      outbound: "Combined work",
      reason:
        "Strong/network copyleft: pulling them in places the entire work under GPL/AGPL, whereas outbound combination of PMP-SBsSL 1.0 code into GPLv3/AGPLv3 projects is permitted.",
    },
    {
      license: "Non-Commercial / No-Derivatives / Source-Available",
      spdx: "CC-BY-NC-*, CC-BY-ND-*, SSPL-1.0",
      category: "X",
      outbound: "Incompatible",
      reason:
        "Restrict commercial use, modification, or field of use, conflicting with the permissive terms of PMP-SBsSL 1.0.",
    },
  ],
};

const sbsslFr: LicenseCompatibilityGuide = {
  intro:
    "PMP-SBsSL 1.0 n'impose ni conservation des mentions de droit d'auteur ni réciprocité brevet — uniquement la non-approbation (§2) et les exclusions de garantie/responsabilité (§4). Elle n'a donc aucun conflit de brevet avec GPL-2.0-only ou LGPL-2.1-only.",
  relicensingNote:
    "La titularité du droit d'auteur reste au concédant. Le code PMP-SBsSL 1.0 peut être combiné ou sous-licencié dans des œuvres compatibles en respectant la non-approbation et les exclusions ; un changement complet de licence (re-licensing) nécessite l'autorisation du titulaire.",
  categories: [
    {
      code: "A",
      title: "Catégorie A — Compatibilité directe",
      criteria:
        "Licences permissives ou du domaine public (et logiciels propriétaires) sans copyleft.",
      rule: "Peuvent être combinées directement tout en gardant votre code sous PMP-SBsSL 1.0. Les obligations de mention tierces (ex. MIT, Apache-2.0) restent applicables à ces composants tiers.",
    },
    {
      code: "B",
      title: "Catégorie B — Copyleft faible délimité",
      criteria:
        "Licences à copyleft faible par fichier, module ou bibliothèque, y compris LGPL-2.1-only (aucun conflit brevet dans PMP-SBsSL 1.0).",
      rule: "Utilisables comme dépendances séparées en respectant les limites de fichier/module/liaison et la mise à disposition du code source du composant de catégorie B.",
    },
    {
      code: "R",
      title: "Catégorie R — Combinaison sortante uniquement",
      criteria:
        "Licences à copyleft fort (y compris GPL-2.0-only, GPL-3.0 et AGPL-3.0) qui soumettent l'ensemble de l'œuvre combinée à la licence cible.",
      rule: "Non intégrables dans un projet devant rester sous PMP-SBsSL 1.0. En sens sortant, le code PMP-SBsSL 1.0 peut être combiné dans ces projets en respectant la non-approbation et les exclusions ; un changement complet de licence exige l'accord du titulaire.",
    },
    {
      code: "X",
      title: "Catégorie X — Incompatible",
      criteria:
        "Licences non libres restreignant l'usage commercial, la modification ou le domaine d'usage.",
      rule: "Ne peuvent pas être combinées dans un projet permissif PMP-SBsSL 1.0.",
    },
  ],
  entries: [
    {
      license: "MIT / BSD-2-Clause / BSD-3-Clause / ISC / 0BSD",
      spdx: "MIT, BSD-2-Clause, BSD-3-Clause, ISC, 0BSD",
      category: "A",
      outbound: "Directe",
      reason:
        "Licences permissives sans copyleft. Les mentions des composants tiers restent requises pour ces composants.",
    },
    {
      license: "Apache License 2.0",
      spdx: "Apache-2.0",
      category: "A",
      outbound: "Directe",
      reason:
        "Licence permissive compatible avec PMP-SBsSL 1.0 ; son fichier NOTICE et ses clauses brevet restent attachés au composant Apache-2.0.",
    },
    {
      license: "CC0 1.0 / Unlicense",
      spdx: "CC0-1.0, Unlicense",
      category: "A",
      outbound: "Directe",
      reason:
        "Versements au domaine public sans condition de combinaison.",
    },
    {
      license: "PMP-BsSL 1.0 / PMP-SBsSL 1.0 / PMP-NRL 1.0",
      spdx: "LicenseRef-PMP-*",
      category: "A",
      outbound: "Directe",
      reason:
        "Toutes les licences PMP se combinent directement ; un composant PMP-BsSL 1.0 conserve ses propres mentions et clauses brevet.",
    },
    {
      license: "Propriétaire / Code fermé",
      spdx: "Proprietary",
      category: "A",
      outbound: "Directe",
      reason:
        "Explicitement autorisé sans conservation de mention de droit d'auteur, sous réserve de la non-approbation et des exclusions de garantie.",
    },
    {
      license: "Mozilla Public License 2.0",
      spdx: "MPL-2.0",
      category: "B",
      outbound: "Œuvre plus large",
      reason:
        "Copyleft faible au niveau fichier : les fichiers MPL-2.0 restent sous MPL-2.0 et les fichiers PMP-SBsSL 1.0 séparés conservent leur licence.",
    },
    {
      license: "Eclipse Public License 2.0",
      spdx: "EPL-2.0",
      category: "B",
      outbound: "Module séparé",
      reason:
        "Copyleft faible au niveau module : les modules EPL-2.0 restent sous EPL-2.0 avec source disponible tandis que les modules PMP-SBsSL 1.0 restent permissifs.",
    },
    {
      license: "Common Development and Distribution License 1.1",
      spdx: "CDDL-1.1",
      category: "B",
      outbound: "Œuvre plus large",
      reason:
        "Copyleft faible au niveau fichier : les fichiers CDDL-1.1 restent sous CDDL-1.1 tandis que les fichiers PMP-SBsSL 1.0 séparés restent permissifs.",
    },
    {
      license: "GNU LGPL 2.1 uniquement / LGPL 3.0",
      spdx: "LGPL-2.1-only, LGPL-2.1-or-later, LGPL-3.0-only, LGPL-3.0-or-later",
      category: "B",
      outbound: "Limite bibliothèque",
      reason:
        "Sans clause de réciprocité brevet dans PMP-SBsSL 1.0, LGPL-2.1-only et LGPL-3.0 sont toutes deux utilisables en catégorie B en respectant la liaison et la fourniture du code source.",
    },
    {
      license: "GNU GPL 2.0 uniquement / GPL 2.0 ou ultérieure",
      spdx: "GPL-2.0-only, GPL-2.0-or-later",
      category: "R",
      outbound: "Œuvre combinée",
      reason:
        "Copyleft fort : non intégrable dans un projet PMP-SBsSL 1.0, mais le code PMP-SBsSL 1.0 peut être combiné en sens sortant dans un projet GPL-2.0-only ou GPL-2.0-or-later.",
    },
    {
      license: "GNU GPL 3.0 / AGPL 3.0",
      spdx: "GPL-3.0-only, GPL-3.0-or-later, AGPL-3.0-only, AGPL-3.0-or-later",
      category: "R",
      outbound: "Œuvre combinée",
      reason:
        "Copyleft fort / réseau : leur intégration place tout le projet sous GPL/AGPL ; la combinaison sortante de code PMP-SBsSL 1.0 est autorisée.",
    },
    {
      license: "Non commercial / Pas de modification / Source-Available",
      spdx: "CC-BY-NC-*, CC-BY-ND-*, SSPL-1.0",
      category: "X",
      outbound: "Incompatible",
      reason:
        "Restreignent l'usage commercial, la modification ou le domaine d'usage, en contradiction avec PMP-SBsSL 1.0.",
    },
  ],
};

const nrlEn: LicenseCompatibilityGuide = {
  intro:
    "PMP-NRL 1.0 dedicates the Software to the public domain with an unconditional copyright and patent fallback license. Because PMP-NRL 1.0 imposes zero conditions and zero non-endorsement or patent-retaliation restrictions, it has no Category X conflicts.",
  relicensingNote:
    "Unlike PMP-BsSL 1.0 and PMP-SBsSL 1.0, PMP-NRL 1.0 allows anyone to freely relicense the Software under any open-source or proprietary license without asking the author for permission.",
  categories: [
    {
      code: "A",
      title: "Category A — Direct Compatibility",
      criteria:
        "Permissive, public-domain, and proprietary/closed-source works with no copyleft.",
      rule: "Combines directly in either direction. When pulling third-party permissive components (such as MIT or Apache-2.0) into a project, those third-party components still keep their own notice requirements.",
    },
    {
      code: "B",
      title: "Category B — Boundary-Scoped Weak Copyleft",
      criteria:
        "File-, module-, or library-scoped weak-copyleft licenses (MPL-2.0, EPL-2.0, CDDL-1.1, LGPL-2.1, LGPL-3.0).",
      rule: "May be used as separated dependencies while keeping your own files under PMP-NRL 1.0, or PMP-NRL 1.0 code may be relicensed directly into a Category B module.",
    },
    {
      code: "R",
      title: "Category R — Unconditional Relicensing",
      criteria:
        "Strong-copyleft or restricted licenses where a combined distribution cannot remain unrestricted under PMP-NRL 1.0.",
      rule: "No conflict exists: anyone may relicense PMP-NRL 1.0 code under the target license without permission from the author. Only the combined work as a whole will follow the target license's terms.",
    },
    {
      code: "X",
      title: "Category X — None",
      criteria:
        "PMP-NRL 1.0 contains no clause that conflicts with any other license.",
      rule: "There are no Category X licenses for PMP-NRL 1.0.",
    },
  ],
  entries: [
    {
      license: "MIT / BSD-2-Clause / BSD-3-Clause / ISC / 0BSD",
      spdx: "MIT, BSD-2-Clause, BSD-3-Clause, ISC, 0BSD",
      category: "A",
      outbound: "Direct / Relicense",
      reason:
        "Permissive licenses combine directly. Third-party notice requirements remain on those third-party files.",
    },
    {
      license: "Apache License 2.0",
      spdx: "Apache-2.0",
      category: "A",
      outbound: "Direct / Relicense",
      reason:
        "Combines directly in both directions; Apache-2.0 NOTICE and patent terms remain on the Apache-2.0 component.",
    },
    {
      license: "CC0 1.0 / Unlicense",
      spdx: "CC0-1.0, Unlicense",
      category: "A",
      outbound: "Direct / Relicense",
      reason:
        "Public-domain dedications with no conditions; PMP-NRL 1.0 additionally provides an unconditional patent grant.",
    },
    {
      license: "PMP-BsSL 1.0 / PMP-SBsSL 1.0 / PMP-NRL 1.0",
      spdx: "LicenseRef-PMP-*",
      category: "A",
      outbound: "Direct / Relicense",
      reason:
        "PMP-NRL 1.0 code can be used directly or relicensed under PMP-BsSL 1.0 or PMP-SBsSL 1.0 with no permission needed.",
    },
    {
      license: "Proprietary / Closed-Source",
      spdx: "Proprietary",
      category: "A",
      outbound: "Direct / Relicense",
      reason:
        "Anyone may use, sell, or relicense PMP-NRL 1.0 code under any proprietary license with no attribution or notice required.",
    },
    {
      license: "Mozilla Public License 2.0",
      spdx: "MPL-2.0",
      category: "B",
      outbound: "Direct / Relicense",
      reason:
        "File-level weak copyleft: separate PMP-NRL 1.0 files stay unrestricted, or PMP-NRL 1.0 code can be relicensed directly into MPL-2.0 files.",
    },
    {
      license: "Eclipse Public License 2.0",
      spdx: "EPL-2.0",
      category: "B",
      outbound: "Direct / Relicense",
      reason:
        "Module-level weak copyleft: separate PMP-NRL 1.0 modules stay unrestricted, or PMP-NRL 1.0 code can be relicensed directly into EPL-2.0 modules.",
    },
    {
      license: "Common Development and Distribution License 1.1",
      spdx: "CDDL-1.1",
      category: "B",
      outbound: "Direct / Relicense",
      reason:
        "File-level weak copyleft: separate PMP-NRL 1.0 files stay unrestricted, or PMP-NRL 1.0 code can be relicensed directly into CDDL-1.1 files.",
    },
    {
      license: "GNU LGPL 2.1 / LGPL 3.0",
      spdx: "LGPL-2.1-only, LGPL-2.1-or-later, LGPL-3.0-only, LGPL-3.0-or-later",
      category: "B",
      outbound: "Direct / Relicense",
      reason:
        "Library-level weak copyleft: usable as separated dependencies, or PMP-NRL 1.0 code can be relicensed directly into LGPL libraries.",
    },
    {
      license: "GNU GPL 2.0 / GPL 3.0 / AGPL 3.0",
      spdx: "GPL-2.0-only, GPL-2.0-or-later, GPL-3.0-only, GPL-3.0-or-later, AGPL-3.0-only, AGPL-3.0-or-later",
      category: "R",
      outbound: "Unconditional relicense",
      reason:
        "PMP-NRL 1.0 imposes zero conditions, so PMP-NRL 1.0 code may be unconditionally relicensed under any GPL or AGPL version without asking the author. The combined work follows GPL/AGPL terms.",
    },
    {
      license: "Restricted / Non-Commercial / Source-Available",
      spdx: "CC-BY-NC-*, CC-BY-ND-*, SSPL-1.0",
      category: "R",
      outbound: "Unconditional relicense",
      reason:
        "PMP-NRL 1.0 does not prevent relicensing into restricted works; however, adding such third-party components prevents the combined work from remaining unrestricted.",
    },
  ],
};

const nrlFr: LicenseCompatibilityGuide = {
  intro:
    "PMP-NRL 1.0 verse le Logiciel au domaine public avec une licence de substitution inconditionnelle (droit d'auteur et brevets). Ne comportant aucune condition, aucune clause de non-approbation ni réciprocité brevet, elle n'a aucun conflit de catégorie X.",
  relicensingNote:
    "Contrairement à PMP-BsSL 1.0 et PMP-SBsSL 1.0, PMP-NRL 1.0 permet à quiconque de replacer librement le Logiciel sous toute licence libre ou propriétaire sans demander l'autorisation de l'auteur.",
  categories: [
    {
      code: "A",
      title: "Catégorie A — Compatibilité directe",
      criteria:
        "Licences permissives, domaine public et logiciels propriétaires sans copyleft.",
      rule: "Combinaison directe dans les deux sens. Les composants tiers permissifs (ex. MIT, Apache-2.0) conservent leurs propres obligations de mention sur leurs fichiers.",
    },
    {
      code: "B",
      title: "Catégorie B — Copyleft faible délimité",
      criteria:
        "Licences à copyleft faible par fichier, module ou bibliothèque (MPL-2.0, EPL-2.0, CDDL-1.1, LGPL-2.1, LGPL-3.0).",
      rule: "Utilisables comme dépendances séparées tout en gardant vos fichiers sous PMP-NRL 1.0, ou le code PMP-NRL 1.0 peut être replacé directement sous la licence de catégorie B.",
    },
    {
      code: "R",
      title: "Catégorie R — Changement de licence inconditionnel",
      criteria:
        "Licences à copyleft fort ou restrictives sous lesquelles une œuvre combinée ne peut pas rester sans restriction.",
      rule: "Aucun conflit : quiconque peut replacer le code PMP-NRL 1.0 sous la licence cible sans autorisation de l'auteur. Seule l'œuvre combinée suit les conditions de la licence cible.",
    },
    {
      code: "X",
      title: "Catégorie X — Aucune",
      criteria:
        "PMP-NRL 1.0 ne contient aucune clause susceptible d'entrer en conflit avec une autre licence.",
      rule: "Il n'existe aucune licence de catégorie X pour PMP-NRL 1.0.",
    },
  ],
  entries: [
    {
      license: "MIT / BSD-2-Clause / BSD-3-Clause / ISC / 0BSD",
      spdx: "MIT, BSD-2-Clause, BSD-3-Clause, ISC, 0BSD",
      category: "A",
      outbound: "Directe / Re-licence",
      reason:
        "Combinaison directe ; les mentions exigées par ces licences tierces restent sur leurs fichiers.",
    },
    {
      license: "Apache License 2.0",
      spdx: "Apache-2.0",
      category: "A",
      outbound: "Directe / Re-licence",
      reason:
        "Combinaison directe dans les deux sens ; le fichier NOTICE et les clauses brevet restent sur le composant Apache-2.0.",
    },
    {
      license: "CC0 1.0 / Unlicense",
      spdx: "CC0-1.0, Unlicense",
      category: "A",
      outbound: "Directe / Re-licence",
      reason:
        "Versements au domaine public sans condition ; PMP-NRL 1.0 ajoute en outre une licence de brevet inconditionnelle.",
    },
    {
      license: "PMP-BsSL 1.0 / PMP-SBsSL 1.0 / PMP-NRL 1.0",
      spdx: "LicenseRef-PMP-*",
      category: "A",
      outbound: "Directe / Re-licence",
      reason:
        "Le code PMP-NRL 1.0 peut être utilisé directement ou replacé sous PMP-BsSL 1.0 ou PMP-SBsSL 1.0 sans autorisation préalable.",
    },
    {
      license: "Propriétaire / Code fermé",
      spdx: "Proprietary",
      category: "A",
      outbound: "Directe / Re-licence",
      reason:
        "Chacun peut utiliser, vendre ou replacer le code PMP-NRL 1.0 sous toute licence propriétaire sans attribution ni mention.",
    },
    {
      license: "Mozilla Public License 2.0",
      spdx: "MPL-2.0",
      category: "B",
      outbound: "Directe / Re-licence",
      reason:
        "Copyleft faible au niveau fichier : les fichiers PMP-NRL 1.0 séparés restent sans restriction, ou le code peut être replacé directement dans des fichiers MPL-2.0.",
    },
    {
      license: "Eclipse Public License 2.0",
      spdx: "EPL-2.0",
      category: "B",
      outbound: "Directe / Re-licence",
      reason:
        "Copyleft faible au niveau module : les modules PMP-NRL 1.0 séparés restent sans restriction, ou le code peut être replacé directement dans des modules EPL-2.0.",
    },
    {
      license: "Common Development and Distribution License 1.1",
      spdx: "CDDL-1.1",
      category: "B",
      outbound: "Directe / Re-licence",
      reason:
        "Copyleft faible au niveau fichier : les fichiers PMP-NRL 1.0 séparés restent sans restriction, ou le code peut être replacé directement dans des fichiers CDDL-1.1.",
    },
    {
      license: "GNU LGPL 2.1 / LGPL 3.0",
      spdx: "LGPL-2.1-only, LGPL-2.1-or-later, LGPL-3.0-only, LGPL-3.0-or-later",
      category: "B",
      outbound: "Directe / Re-licence",
      reason:
        "Copyleft faible au niveau bibliothèque : utilisables comme dépendances séparées, ou le code PMP-NRL 1.0 peut être replacé directement sous LGPL.",
    },
    {
      license: "GNU GPL 2.0 / GPL 3.0 / AGPL 3.0",
      spdx: "GPL-2.0-only, GPL-2.0-or-later, GPL-3.0-only, GPL-3.0-or-later, AGPL-3.0-only, AGPL-3.0-or-later",
      category: "R",
      outbound: "Re-licence inconditionnelle",
      reason:
        "PMP-NRL 1.0 n'impose aucune condition : le code peut être replacé sans autorisation sous toute version de GPL ou AGPL ; l'œuvre combinée suit alors les termes GPL/AGPL.",
    },
    {
      license: "Licences restrictives / Non commerciales / Source-Available",
      spdx: "CC-BY-NC-*, CC-BY-ND-*, SSPL-1.0",
      category: "R",
      outbound: "Re-licence inconditionnelle",
      reason:
        "PMP-NRL 1.0 n'interdit pas de replacer le code dans une œuvre restreinte ; en revanche, l'ajout de tels composants tiers empêche l'œuvre combinée de rester sans restriction.",
    },
  ],
};

const guides: Record<
  LicenseSlug,
  Record<"en-US" | "fr-FR", LicenseCompatibilityGuide>
> = {
  "pmp-bssl": { "en-US": bsslEn, "fr-FR": bsslFr },
  "pmp-sbssl": { "en-US": sbsslEn, "fr-FR": sbsslFr },
  "pmp-nrl": { "en-US": nrlEn, "fr-FR": nrlFr },
};

export function licenseCompatibilityFor(
  slug: LicenseSlug,
  locale: Locale,
): LicenseCompatibilityGuide {
  return locale === "fr-FR" ? guides[slug]["fr-FR"] : guides[slug]["en-US"];
}
