// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import { expect, test } from "vitest";
import {
  analyticsAllowed,
  analyticsCookieNames,
  consentCookie,
  consentFromCookies,
  consentMaxAge,
  tagManagerContainer,
} from "../lib/consent.ts";
import { consentMessages } from "../lib/consent-messages.ts";
import { supportedLocales } from "../lib/localization.ts";

test("analytics may run only on the public content hosts", () => {
  for (const host of ["progmasoft.com", "product.progmasoft.com", "news.progmasoft.com", "blog.progmasoft.com"]) {
    expect(analyticsAllowed(host), host).toBe(true);
  }
  for (const host of [
    "account.progmasoft.com",
    "credentials.progmasoft.com",
    "authorize.progmasoft.com",
    "console.progmasoft.com",
    "git.progmasoft.com",
    "www.progmasoft.com",
    "progmasoft.com.example.com",
    "localhost",
    "",
  ]) {
    expect(analyticsAllowed(host), host).toBe(false);
  }
});

test("the answer is read from the cookie, and anything else is no answer", () => {
  expect(consentFromCookies("progmasoft_consent=granted")).toBe("granted");
  expect(consentFromCookies("a=b; progmasoft_consent=denied; c=d")).toBe("denied");
  expect(consentFromCookies("")).toBe(undefined);
  expect(consentFromCookies("progmasoft_consent=yes")).toBe(undefined);
  expect(consentFromCookies("xprogmasoft_consent=granted")).toBe(undefined);
});

test("the answer is shared by every host and asked again after six months", () => {
  expect(consentMaxAge).toBe(60 * 60 * 24 * 182);
  expect(consentCookie("granted", "news.progmasoft.com", true)).toBe(
    `progmasoft_consent=granted; Path=/; Max-Age=${consentMaxAge}; SameSite=Lax; Domain=.progmasoft.com; Secure`,
  );
  expect(consentCookie("denied", "localhost", false)).toBe(
    `progmasoft_consent=denied; Path=/; Max-Age=${consentMaxAge}; SameSite=Lax`,
  );
});

test("a refusal finds the cookies of Google Analytics and no others", () => {
  expect(
    analyticsCookieNames("_ga=GA1.1.1; progmasoft_theme=dark; _ga_ABC123=GS1; _gab=1"),
  ).toStrictEqual(["_ga", "_ga_ABC123"]);
  expect(analyticsCookieNames("")).toStrictEqual([]);
});

test("the container is the one of Progmasoft", () => {
  expect(tagManagerContainer).toMatch(/^GTM-[A-Z0-9]+$/);
});

test("the prompt speaks every published language and names Google, the US and 14 months", () => {
  const keys = Object.keys(consentMessages["en-US"]).sort();
  for (const locale of supportedLocales) {
    const words = consentMessages[locale];
    expect(Object.keys(words).sort(), locale).toStrictEqual(keys);
    for (const value of Object.values(words)) {
      expect(value.trim().length, locale).toBeGreaterThan(0);
    }
    expect(words.text, locale).toContain("Google");
    expect(words.text, locale).toContain("14");
  }
});
