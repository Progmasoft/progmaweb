// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { messages, supportedLocales } from "../lib/localization.ts";
import {
  isPolicyVersion,
  policyAfter,
  policyInEffect,
  policyUrls,
  policyVersion,
  policyVersions,
  policyVersionWords,
} from "../lib/policies.ts";
import { enUS as enUS20261106 } from "../lib/policies/v2026-11-06/en-US.ts";
import { enUS } from "../lib/policies/en-US.ts";
import { frFR as frFR20261106 } from "../lib/policies/v2026-11-06/fr-FR.ts";
import {
  getPolicyMessages,
  hasPolicyLanguage,
  policyMessages as policies,
} from "../lib/policy-messages.ts";

test("the page and the account API name the same version", () => {
  const api = readFileSync(
    new URL("../../api/Accounts/PolicyAcceptance.cs", import.meta.url),
    "utf8",
  );
  expect(api).toMatch(new RegExp(`CurrentVersion = "${policyVersion}"`));
  expect(policyVersion).toMatch(/^\d{4}-\d{2}-\d{2}$/);
});

test("every language has both policies, part for part", () => {
  expect(Object.keys(policies).sort()).toStrictEqual(
    [...supportedLocales].sort(),
  );
  for (const locale of supportedLocales) {
    for (const kind of ["privacy", "security"]) {
      const text = policies[locale][kind];
      const english = enUS[kind];
      expect(text.sections.length, locale).toBe(english.sections.length);
      text.sections.forEach((section, index) => {
        expect(
          section.heading.length > 0,
          `${locale} ${kind} ${index}`,
        ).toBeTruthy();
        expect(
          section.paragraphs.length,
          `${locale} ${kind} ${section.heading}`,
        ).toBe(english.sections[index].paragraphs.length);
      });
    }
  }
});

test("the privacy policy does not store IP addresses and sells nothing", () => {
  const privacy = enUS.privacy.sections.map((section) =>
    section.paragraphs.join(" "),
  );
  const address = privacy.find((text) =>
    text.startsWith("We do not keep IP addresses with your account"),
  );
  expect(address).toBeTruthy();
  expect(address).toMatch(/held in memory and never written down/);
  expect(
    privacy.some((text) =>
      text.startsWith("We do not sell, rent or trade your data"),
    ),
  ).toBeTruthy();
});

test("registration names the policies in every language", () => {
  for (const locale of supportedLocales) {
    const { auth } = messages[locale];
    expect(auth.consentPrivacy.length > 0, locale).toBeTruthy();
    expect(auth.consentSecurity.length > 0, locale).toBeTruthy();
    expect(auth.consentRequired.length > 0, locale).toBeTruthy();
    expect(auth.googlePoliciesRequired.length > 0, locale).toBeTruthy();
  }
  expect(policyUrls).toStrictEqual({
    privacy: "https://progmasoft.com/privacy",
    security: "https://progmasoft.com/security",
  });
});

test("the newest version names no closed service or marketplace", () => {
  for (const locale of supportedLocales) {
    const text = JSON.stringify(policies[locale]);
    expect(text, locale).not.toMatch(/ViGet|Tazel|Agenceland|Marketplace/);
  }
  // The version of 2026-11-06 stays as it was published.
  expect(JSON.stringify(enUS20261106)).toMatch(
    /ViGet does not yet take uploads/,
  );
  expect(enUS20261106.versionDate).toBe("6 November 2026");
  expect(enUS.versionDate).toBe("5 December 2026");
});

test("a version from before a language was published is shown in French", () => {
  expect(hasPolicyLanguage("en-AU", "2026-11-06")).toBe(false);
  expect(getPolicyMessages("en-AU", "2026-11-06")).toBe(frFR20261106);
  expect(hasPolicyLanguage("en-US", "2026-11-06")).toBe(true);
  expect(getPolicyMessages("en-US", "2026-11-06")).toBe(enUS20261106);
  for (const locale of supportedLocales) {
    expect(hasPolicyLanguage(locale), locale).toBe(true);
    expect(getPolicyMessages(locale), locale).toBe(policies[locale]);
  }
});

test("the version in effect is the newest whose date has come", () => {
  expect([...policyVersions]).toStrictEqual(["2026-11-06", "2026-12-05"]);
  expect(policyVersion).toBe(policyVersions.at(-1));
  expect(policyInEffect(new Date("2026-11-21T12:00:00Z"))).toBe("2026-11-06");
  expect(policyInEffect(new Date("2026-12-04T23:59:59Z"))).toBe("2026-11-06");
  expect(policyInEffect(new Date("2026-12-05T00:00:00Z"))).toBe("2026-12-05");
  expect(policyInEffect(new Date("2030-01-01T00:00:00Z"))).toBe("2026-12-05");
  expect(policyAfter("2026-11-06")).toBe("2026-12-05");
  expect(policyAfter("2026-12-05")).toBe(undefined);
  expect(isPolicyVersion("2026-11-06")).toBeTruthy();
  expect(!isPolicyVersion("2026-11-07")).toBeTruthy();
  expect(!isPolicyVersion("latest")).toBeTruthy();
  for (const locale of supportedLocales) {
    for (const word of Object.values(policyVersionWords[locale])) {
      expect(word.length > 0, locale).toBeTruthy();
    }
  }
});

test("the newest version says what GDPR article 13 asks and what the code does", () => {
  const privacy = JSON.stringify(enUS.privacy);
  for (const words of [
    "article 6(1)(b)",
    "article 6(1)(a)",
    "article 6(1)(f)",
    "Google Analytics",
    "Hosting Dünyam",
    "Contabo GmbH",
    "Türkiye",
    "Data Privacy Framework",
    "up to 12 months",
    "14 months",
    "13 months",
    "CNIL",
    "after your death",
    "portable",
    "the French text prevails",
    "Cookie settings",
    "scroll to its end",
    "start or send a form (not what you type in it)",
    "download a file",
  ]) {
    expect(privacy, words).toContain(words);
  }
  for (const locale of supportedLocales) {
    const text = JSON.stringify(policies[locale].privacy);
    expect(text, locale).toContain("CNIL");
    expect(text, locale).toContain("Google Analytics");
    expect(text, locale).toContain("Contabo GmbH");
  }
});

test("the legal notice names the publisher's contact and every host in every language", async () => {
  const { legalMessages, legalUrl } = await import("../lib/legal-messages.ts");
  expect(legalUrl).toBe("https://progmasoft.com/legal");
  const shape = legalMessages["en-US"].sections.map(
    (section) => section.lines.length,
  );
  for (const locale of supportedLocales) {
    const legal = legalMessages[locale];
    expect(
      legal.sections.map((section) => section.lines.length),
      locale,
    ).toStrictEqual(shape);
    const text = JSON.stringify(legal);
    for (const words of [
      "support@progmasoft.com",
      "Hosting Dünyam",
      "Contabo GmbH",
      "HRB 180722",
      "Cloudflare, Inc.",
      "LCEN",
    ]) {
      expect(text, `${locale} ${words}`).toContain(words);
    }
  }
});
