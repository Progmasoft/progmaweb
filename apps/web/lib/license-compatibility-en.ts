// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import type { LicenseCompatibilityGuide } from "./license-compatibility.ts";

export const bsslEn: LicenseCompatibilityGuide = {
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

export const sbsslEn: LicenseCompatibilityGuide = {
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

export const nrlEn: LicenseCompatibilityGuide = {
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
