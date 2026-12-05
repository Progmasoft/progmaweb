// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import {
  analyticsConnectOrigins,
  analyticsImageOrigins,
  analyticsScriptOrigins,
} from "./consent.ts";

/** The request header that carries the nonce of a page to its layout. */
export const nonceHeader = "x-nonce";

/**
 * A fresh nonce for one response: 128 random bits in base64.
 *
 * @returns The nonce.
 */
export function createNonce(): string {
  return btoa(
    String.fromCharCode(...crypto.getRandomValues(new Uint8Array(16))),
  );
}

/**
 * The Content-Security-Policy of a page. Next marks its own inline scripts
 * with the nonce when it reads this policy from the request; the theme
 * bootstrap of the layout carries it too.
 *
 * On the hosts where Google Analytics may run (lib/consent.ts), the policy
 * also admits Google Tag Manager and the hosts GA4 reports to. Tag Manager is
 * loaded only after the visitor accepted, by a script that carries the nonce;
 * Tag Manager passes the nonce on to the GA4 script it adds. 'strict-dynamic'
 * is not used, so the hosts are listed. The account, sign-in and console hosts
 * admit none of them.
 *
 * There is no form-action: a sign-in or consent form ends in a redirect to
 * another Progmasoft host or to an OAuth client, including a loopback address,
 * and browsers apply form-action to those redirects.
 *
 * @param nonce The nonce of the response.
 * @param development Whether the development server runs, which evaluates code
 * for its hot reload.
 * @param analytics Whether Google Analytics may run on the host.
 * @returns The value of the header.
 */
export function contentSecurityPolicy(
  nonce: string,
  development: boolean,
  analytics = false,
): string {
  const scripts = [
    "'self'",
    `'nonce-${nonce}'`,
    ...(analytics ? analyticsScriptOrigins : []),
    ...(development ? ["'unsafe-eval'"] : []),
  ];
  const images = ["'self'", "data:", ...(analytics ? analyticsImageOrigins : [])];
  const connections = ["'self'", ...(analytics ? analyticsConnectOrigins : [])];
  return [
    "default-src 'self'",
    `script-src ${scripts.join(" ")}`,
    "style-src 'self' 'unsafe-inline'",
    `img-src ${images.join(" ")}`,
    "font-src 'self'",
    `connect-src ${connections.join(" ")}`,
    "object-src 'none'",
    "base-uri 'self'",
    "frame-ancestors 'none'",
  ].join("; ");
}
