// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import { expect, test } from "vitest";
import { llmsText } from "../lib/llms.ts";
import { productSlugs, products } from "../lib/products.ts";
import {
  jsonLd,
  licenseUrls,
  organizationData,
  websiteData,
} from "../lib/structured-data.ts";

test("an SPDX expression gives one URL per license it names", () => {
  expect(licenseUrls("MIT")).toStrictEqual([
    "https://spdx.org/licenses/MIT.html",
  ]);
  expect(licenseUrls("BSL-1.0 AND LGPL-3.0-or-later")).toStrictEqual([
    "https://spdx.org/licenses/BSL-1.0.html",
    "https://spdx.org/licenses/LGPL-3.0-or-later.html",
  ]);
  expect(licenseUrls("(MIT OR Apache-2.0)")).toStrictEqual([
    "https://spdx.org/licenses/MIT.html",
    "https://spdx.org/licenses/Apache-2.0.html",
  ]);
  expect(
    licenseUrls("GPL-2.0-only WITH Classpath-exception-2.0"),
  ).toStrictEqual(["https://spdx.org/licenses/GPL-2.0-only.html"]);
});

test("the organization and the site point at each other", () => {
  expect(websiteData("en-US").publisher["@id"]).toBe(organizationData()["@id"]);
  expect(organizationData()["@type"]).toBe("Organization");
  expect(organizationData().sameAs).toStrictEqual([
    "https://github.com/Progmasoft",
    "https://x.com/Progmasoft",
    "https://mastodon.social/@Progmasoft",
  ]);
});

test("JSON-LD text cannot close its script element", () => {
  const text = jsonLd({ name: "</script><script>alert(1)</script>" });
  expect(!text.includes("</script>")).toBeTruthy();
  expect(JSON.parse(text)).toStrictEqual({
    name: "</script><script>alert(1)</script>",
  });
});

test("llms.txt names every project at its new home and no former project", () => {
  const text = llmsText();
  expect(text).toMatch(/^# Progmasoft\n\n> /);
  const hosts = (text.match(/https?:\/\/[^\s)>]+/g) ?? []).map(
    (address) => new URL(address).hostname,
  );
  expect(hosts).toContain("github.com");
  expect(hosts).not.toContain("product.progmasoft.com");
  for (const slug of productSlugs) {
    expect(text.includes(products[slug].source), slug).toBeTruthy();
    expect(
      products[slug].source.startsWith("https://github.com/Canonique/"),
    ).toBeTruthy();
  }
  expect(text.includes("new accounts are no longer")).toBeTruthy();
  for (const word of [/\bTala\b/, /\bXide\b/, /\bTalac\b/, /\bX#/]) {
    expect(!word.test(text), String(word)).toBeTruthy();
  }
});
