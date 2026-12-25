// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

export { catalogMessages, type CatalogMessages } from "./catalog-messages.ts";

/**
 * Progmasoft's former projects, now at Canonique, in the order the news lists
 * them. Each has its own site.
 */
export const productSlugs = ["tazel", "catch3"] as const;
export type ProductSlug = (typeof productSlugs)[number];

export function isProductSlug(value: string): value is ProductSlug {
  return productSlugs.includes(value as ProductSlug);
}

export const productCategories = ["build", "testing"] as const;
export type ProductCategory = (typeof productCategories)[number];

export const productLanguages = ["C#", "C++"] as const;
export type ProductLanguage = (typeof productLanguages)[number];

/** `released` once a version is out; `development` before the first one. */
export const productStatuses = ["released", "development"] as const;
export type ProductStatus = (typeof productStatuses)[number];

export interface ProductRelease {
  version: string;
  /** The day it was published, as YYYY-MM-DD. */
  date: string;
  url: string;
}

export interface ProductFacts {
  name: string;
  /** The project's own site, when it has one. */
  site?: string;
  /** The public source repository. */
  source: string;
  issues: string;
  /** An SPDX license expression. */
  license: string;
  language: ProductLanguage;
  category: ProductCategory;
  status: ProductStatus;
  /** The day its repository was created, as YYYY-MM-DD. */
  started: string;
  /** The newest release, when there is one. */
  latestRelease?: ProductRelease;
  accent: "violet" | "blue" | "green" | "orange" | "teal" | "slate";
}

function github(name: string) {
  return {
    source: `https://github.com/Canonique/${name}`,
    issues: `https://github.com/Canonique/${name}/issues`,
  };
}

export const products: Record<ProductSlug, ProductFacts> = {
  tazel: {
    name: "Tazel",
    site: "https://tazel.net/",
    ...github("tazel"),
    license: "MIT",
    language: "C#",
    category: "build",
    status: "released",
    started: "2026-11-20",
    latestRelease: {
      version: "0.7.0",
      date: "2026-12-07",
      url: "https://github.com/Canonique/tazel/releases/tag/tazel-0.7.0",
    },
    accent: "orange",
  },
  catch3: {
    name: "Catch3",
    site: "https://catch3.uk/",
    ...github("catch3"),
    // Files from Catch2 keep the Boost licence; Progmasoft's own files are
    // LGPL-3.0-or-later from 0.5.0 on.
    license: "BSL-1.0 AND LGPL-3.0-or-later",
    language: "C++",
    category: "testing",
    status: "released",
    started: "2026-09-24",
    latestRelease: {
      version: "0.5.0",
      date: "2026-11-30",
      url: "https://github.com/Canonique/catch3/releases/tag/catch3-0.5.0",
    },
    accent: "green",
  },
};

/** What the catalog's search form asks for; an empty field asks for anything. */
export interface ProductFilter {
  query: string;
  category?: ProductCategory;
  language?: ProductLanguage;
  status?: ProductStatus;
}

/** The releases of every project, newest first. */
export function releases(): { slug: ProductSlug; release: ProductRelease }[] {
  return productSlugs
    .flatMap((slug) => {
      const release = products[slug].latestRelease;
      return release ? [{ slug, release }] : [];
    })
    .sort((a, b) => b.release.date.localeCompare(a.release.date));
}

/** The facts of one project of the catalog. */
export function productFacts(slug: ProductSlug): ProductFacts {
  return products[slug];
}
