// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

/**
 * The visitor's answer to the analytics prompt, and where analytics may run.
 *
 * Google Analytics 4 runs through the Google Tag Manager container below, and
 * only after the visitor accepted: before an answer, and after a refusal,
 * nothing is loaded from Google and nothing is sent to it. The answer is a
 * cookie of the registrable domain, as the theme and the language are, so one
 * answer holds on every host of Progmasoft. It is kept for six months, after
 * which the prompt asks again, as CNIL recommends.
 *
 * The container can run any script its owner publishes in it, so it is never
 * loaded on the hosts where people sign in or manage their account and
 * applications: only on the public content hosts.
 */

export type Consent = "granted" | "denied";

export const consentCookieName = "progmasoft_consent";

/** Six months, in seconds. */
export const consentMaxAge = 60 * 60 * 24 * 182;

/** The Google Tag Manager container that holds the GA4 tag. */
export const tagManagerContainer = "GTM-M7NT5HJC";

/** The hosts Google Analytics may run on: the public content of the site. */
const analyticsHosts = new Set([
  "progmasoft.com",
  "product.progmasoft.com",
  "news.progmasoft.com",
  "blog.progmasoft.com",
]);

/** Whether Google Analytics may run on a host, once the visitor accepted. */
export function analyticsAllowed(host: string): boolean {
  return analyticsHosts.has(host);
}

/** The answer in a Cookie header, if there is one. */
export function consentFromCookies(cookieHeader: string): Consent | undefined {
  for (const part of cookieHeader.split(";")) {
    const [name, value] = part.trim().split("=", 2);
    if (name === consentCookieName && (value === "granted" || value === "denied")) {
      return value;
    }
  }
  return undefined;
}

/**
 * The Set-Cookie text of an answer for `document.cookie`: for the registrable
 * domain on a Progmasoft host and for the host itself elsewhere, and Secure
 * over HTTPS.
 */
export function consentCookie(
  consent: Consent,
  host: string,
  secure: boolean,
): string {
  const shared = host === "progmasoft.com" || host.endsWith(".progmasoft.com");
  return [
    `${consentCookieName}=${consent}`,
    "Path=/",
    `Max-Age=${consentMaxAge}`,
    "SameSite=Lax",
    ...(shared ? ["Domain=.progmasoft.com"] : []),
    ...(secure ? ["Secure"] : []),
  ].join("; ");
}

/**
 * The cookies Google Analytics sets, which a refusal after an acceptance
 * removes: `_ga` and `_ga_<container of the property>`.
 */
export function analyticsCookieNames(cookieHeader: string): string[] {
  return cookieHeader
    .split(";")
    .map((part) => part.trim().split("=", 1)[0] ?? "")
    .filter((name) => name === "_ga" || name.startsWith("_ga_"));
}

/** The origins the CSP of an analytics host admits for Google Analytics. */
export const analyticsScriptOrigins = ["https://www.googletagmanager.com"];

export const analyticsConnectOrigins = [
  "https://*.google-analytics.com",
  "https://*.analytics.google.com",
  "https://www.googletagmanager.com",
];

export const analyticsImageOrigins = [
  "https://*.google-analytics.com",
  "https://www.googletagmanager.com",
];
