// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import type { Locale } from "./localization";

/**
 * schema.org data that search engines read from the pages, as JSON-LD.
 *
 * Progmasoft is described as an `Organization`, the general type; the
 * projects as `SoftwareSourceCode`, since each is open source with a public
 * repository. A project's text comes in the language of the page.
 */

const organizationId = "https://progmasoft.com/#organization";

/** Progmasoft itself, for progmasoft.com. */
export function organizationData() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: "Progmasoft",
    url: "https://progmasoft.com/",
    logo: "https://progmasoft.com/apple-icon.png",
    email: "support@progmasoft.com",
    sameAs: [
      "https://github.com/Progmasoft",
      "https://x.com/Progmasoft",
      "https://mastodon.social/@Progmasoft",
    ],
  };
}

/** The site progmasoft.com, published by Progmasoft. */
export function websiteData(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Progmasoft",
    url: "https://progmasoft.com/",
    inLanguage: locale,
    publisher: { "@id": organizationId },
  };
}

/**
 * The URLs of the licenses of an SPDX expression: one per license it names.
 * `A AND B` and `A OR B` name two; `A WITH E` names A.
 */
export function licenseUrls(expression: string): string[] {
  return expression
    .split(/\s+(?:AND|OR)\s+/)
    .map((term) =>
      term
        .replace(/[()]/g, "")
        .split(/\s+WITH\s+/)[0]
        ?.trim(),
    )
    .filter((id): id is string => Boolean(id))
    .map((id) => `https://spdx.org/licenses/${id}.html`);
}

/**
 * The text of a JSON-LD script element. `<` is escaped so that no string in
 * the data can close the element.
 */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
