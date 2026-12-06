// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import type { Locale } from "./localization";
import {
  type PolicyMessages,
  type PolicyVersion,
  policyVersion,
} from "./policies";
import { deDE } from "./policies/de-DE";
import { enAU } from "./policies/en-AU";
import { enUS } from "./policies/en-US";
import { frFR } from "./policies/fr-FR";
import { ruRU } from "./policies/ru-RU";
import { deDE as deDE20261106 } from "./policies/v2026-11-06/de-DE";
import { enUS as enUS20261106 } from "./policies/v2026-11-06/en-US";
import { frFR as frFR20261106 } from "./policies/v2026-11-06/fr-FR";
import { ruRU as ruRU20261106 } from "./policies/v2026-11-06/ru-RU";

/** A version in the languages it was published in, French always among them. */
type PublishedTexts = Partial<Record<Locale, PolicyMessages>> &
  Record<"fr-FR", PolicyMessages>;

/**
 * Every published version of the policies in the languages it was published
 * in. The current version is in every published language; a version from
 * before a language was published is not translated afterwards.
 */
export const policyMessagesByVersion: {
  [V in PolicyVersion]: V extends typeof policyVersion
    ? Record<Locale, PolicyMessages>
    : PublishedTexts;
} = {
  "2026-11-06": {
    "en-US": enUS20261106,
    "de-DE": deDE20261106,
    "ru-RU": ruRU20261106,
    "fr-FR": frFR20261106,
  },
  "2026-12-05": {
    "en-US": enUS,
    "en-AU": enAU,
    "de-DE": deDE,
    "ru-RU": ruRU,
    "fr-FR": frFR,
  },
};

/** The newest version in every published language. */
export const policyMessages: Record<Locale, PolicyMessages> =
  policyMessagesByVersion[policyVersion];

/** Whether a version was published in a language. */
export function hasPolicyLanguage(
  locale: Locale,
  version: PolicyVersion = policyVersion,
): boolean {
  const texts: PublishedTexts = policyMessagesByVersion[version];
  return texts[locale] !== undefined;
}

/**
 * A version in a language. A version that was not published in the language
 * is given in French, the text that prevails over every translation.
 */
export function getPolicyMessages(
  locale: Locale,
  version: PolicyVersion = policyVersion,
): PolicyMessages {
  const texts: PublishedTexts = policyMessagesByVersion[version];
  return texts[locale] ?? texts["fr-FR"];
}
