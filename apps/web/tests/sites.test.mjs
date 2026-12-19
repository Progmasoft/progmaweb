// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import { expect, test } from "vitest";
import { homeMessages } from "../lib/home-messages.ts";
import { supportedLocales } from "../lib/localization.ts";
import {
  catalogMessages,
  isProductSlug,
  productSlugs,
  products,
} from "../lib/products.ts";

function shape(value) {
  if (Array.isArray(value)) {
    return ["array", value.length];
  }
  if (typeof value !== "object" || value === null) {
    return typeof value;
  }
  return Object.fromEntries(
    Object.keys(value)
      .sort()
      .map((key) => [key, shape(value[key])]),
  );
}

test("every language has the same home and catalog text", () => {
  for (const messages of [homeMessages, catalogMessages]) {
    const english = shape(messages["en-US"]);
    for (const locale of supportedLocales) {
      expect(shape(messages[locale]), locale).toStrictEqual(english);
    }
  }
});

test("the catalog lists the projects, each with its repository", () => {
  expect([...productSlugs]).toStrictEqual(["tazel", "catch3"]);
  for (const slug of productSlugs) {
    const product = products[slug];
    if (product.site !== undefined) {
      expect(product.site, slug).toMatch(/^https:\/\//);
    }
    expect(product.source, slug).toMatch(/^https:\/\/github\.com\/Canonique\//);
    expect(product.issues, slug).toBe(`${product.source}/issues`);
    expect(product.started, slug).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(
      product.status === "released",
      `${slug}: released exactly when it has a release`,
    ).toBe(product.latestRelease !== undefined);
  }
  expect(products.catch3.site).toBe("https://catch3.uk/");
  expect(isProductSlug("viget")).toBe(false);
  expect(isProductSlug("xide")).toBe(false);
});

test("the home page has a line for every product", () => {
  for (const locale of supportedLocales) {
    for (const slug of productSlugs) {
      expect(
        homeMessages[locale].lines[slug]?.length > 0,
        `${locale}: ${slug}`,
      ).toBeTruthy();
    }
  }
});
