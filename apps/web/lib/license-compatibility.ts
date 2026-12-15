// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import { bsslEn, nrlEn, sbsslEn } from "./license-compatibility-en.ts";
import { bsslFr, nrlFr, sbsslFr } from "./license-compatibility-fr.ts";
import {
  ncBsslEn,
  ncBsslFr,
  ndBsslEn,
  ndBsslFr,
  ndncBsslEn,
  ndncBsslFr,
} from "./license-compatibility-restricted.ts";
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

const guides: Record<
  LicenseSlug,
  Record<"en-US" | "fr-FR", LicenseCompatibilityGuide>
> = {
  "pmp-bssl": { "en-US": bsslEn, "fr-FR": bsslFr },
  "pmp-sbssl": { "en-US": sbsslEn, "fr-FR": sbsslFr },
  "pmp-nrl": { "en-US": nrlEn, "fr-FR": nrlFr },
  "pmp-nd-bssl": { "en-US": ndBsslEn, "fr-FR": ndBsslFr },
  "pmp-nc-bssl": { "en-US": ncBsslEn, "fr-FR": ncBsslFr },
  "pmp-ndnc-bssl": { "en-US": ndncBsslEn, "fr-FR": ndncBsslFr },
};

export function licenseCompatibilityFor(
  slug: LicenseSlug,
  locale: Locale,
): LicenseCompatibilityGuide {
  return locale === "fr-FR" ? guides[slug]["fr-FR"] : guides[slug]["en-US"];
}
