// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import { describe, expect, it } from "vitest";
import { licenseCompatibilityFor } from "../lib/license-compatibility.ts";
import { getLicenseUiMessages } from "../lib/license-messages.ts";
import {
  licenseFormats,
  licenseRoute,
  licenseSitemapUrls,
  licenseSlugs,
  licenseStorageUrl,
  licenses,
} from "../lib/licenses.ts";
import { supportedLocales } from "../lib/localization.ts";

describe("licenseRoute", () => {
  it("routes root, overview, version, and section paths", () => {
    expect(licenseRoute("/")).toBe("/licenses");
    expect(licenseRoute("/pmp-bssl")).toBe("/licenses/pmp-bssl");
    expect(licenseRoute("/pmp-sbssl/")).toBe("/licenses/pmp-sbssl");
    expect(licenseRoute("/pmp-bssl/1.0")).toBe("/licenses/pmp-bssl/1.0");
    expect(licenseRoute("/pmp-bssl/1.0/guide")).toBe(
      "/licenses/pmp-bssl/1.0/guide",
    );
    expect(licenseRoute("/pmp-bssl/1.0/faq")).toBe(
      "/licenses/pmp-bssl/1.0/faq",
    );
    expect(licenseRoute("/pmp-bssl/1.0/adopt")).toBe(
      "/licenses/pmp-bssl/1.0/adopt",
    );
    expect(licenseRoute("/pmp-sbssl/1.0/adopt")).toBe(
      "/licenses/pmp-sbssl/1.0/adopt",
    );
    expect(licenseRoute("/pmp-nrl")).toBe("/licenses/pmp-nrl");
    expect(licenseRoute("/pmp-nrl/1.0")).toBe("/licenses/pmp-nrl/1.0");
    expect(licenseRoute("/pmp-nrl/1.0/adopt")).toBe(
      "/licenses/pmp-nrl/1.0/adopt",
    );
    expect(licenseRoute("/pmp-bssl/1.0/compatibility")).toBe(
      "/licenses/pmp-bssl/1.0/compatibility",
    );
    expect(licenseRoute("/pmp-nrl/1.0/compatibility")).toBe(
      "/licenses/pmp-nrl/1.0/compatibility",
    );
  });

  it("rejects unknown slugs, versions, and sections", () => {
    expect(licenseRoute("/unknown")).toBeNull();
    expect(licenseRoute("/pmp-bssl/2.0")).toBeNull();
    expect(licenseRoute("/pmp-bssl/1.0/adapt")).toBeNull();
    expect(licenseRoute("/pmp-bssl/1.0/guide/extra")).toBeNull();
  });
});

describe("licenses catalog", () => {
  it("exposes PMP-BsSL 1.0, PMP-SBsSL 1.0, and PMP-NRL 1.0 with valid checksums and storage URLs", () => {
    expect(licenseSlugs).toEqual(["pmp-bssl", "pmp-sbssl", "pmp-nrl"]);
    expect(licenses["pmp-bssl"].versions["1.0"].spdx).toBe(
      "LicenseRef-PMP-BsSL-1.0-only",
    );
    expect(licenses["pmp-bssl"].versions["1.0"].spdxOrLater).toBe(
      "LicenseRef-PMP-BsSL-1.0-or-later",
    );
    expect(licenses["pmp-sbssl"].versions["1.0"].spdx).toBe(
      "LicenseRef-PMP-SBsSL-1.0-only",
    );
    expect(licenses["pmp-sbssl"].versions["1.0"].spdxOrLater).toBe(
      "LicenseRef-PMP-SBsSL-1.0-or-later",
    );
    expect(licenses["pmp-nrl"].versions["1.0"].spdx).toBe(
      "LicenseRef-PMP-NRL-1.0",
    );
    expect(licenses["pmp-nrl"].versions["1.0"].spdxOrLater).toBeUndefined();
    for (const slug of licenseSlugs) {
      const ver = licenses[slug].versions["1.0"];
      for (const lang of ["en-us", "fr-fr"]) {
        expect(ver.texts[lang].length).toBeGreaterThan(500);
        for (const fmt of licenseFormats) {
          expect(ver.checksums[lang][fmt]).toMatch(/^[0-9a-f]{64}$/);
          expect(licenseStorageUrl(slug, "1.0", lang, fmt)).toBe(
            `https://storage.progmasoft.com/license/${lang}/${slug}/1.0/LICENSE-1.0.${fmt}`,
          );
        }
      }
    }
  });

  it("lists all canonical license pages in sitemap", () => {
    const urls = licenseSitemapUrls();
    expect(urls).toContain("https://license.progmasoft.com/");
    expect(urls).toContain("https://license.progmasoft.com/pmp-bssl");
    expect(urls).toContain("https://license.progmasoft.com/pmp-bssl/1.0/adopt");
    expect(urls).toContain("https://license.progmasoft.com/pmp-sbssl/1.0/faq");
    expect(urls).toContain("https://license.progmasoft.com/pmp-nrl");
    expect(urls).toContain("https://license.progmasoft.com/pmp-nrl/1.0/adopt");
    expect(urls).toContain(
      "https://license.progmasoft.com/pmp-bssl/1.0/compatibility",
    );
    expect(urls).toContain(
      "https://license.progmasoft.com/pmp-nrl/1.0/compatibility",
    );
    expect(urls).toHaveLength(19);
  });

  it("provides per-license compatibility categories (A/B/R/X) with no Category X entries for PMP-NRL 1.0", () => {
    for (const slug of licenseSlugs) {
      for (const locale of ["en-US", "fr-FR"]) {
        const guide = licenseCompatibilityFor(slug, locale);
        expect(guide.categories.map((c) => c.code)).toEqual(["A", "B", "R", "X"]);
        const spdxList = guide.entries.map((e) => e.spdx).join(" ");
        expect(spdxList).toContain("MPL-2.0");
        expect(spdxList).toContain("EPL-2.0");
        expect(spdxList).toContain("CDDL-1.1");
      }
    }
    const bsslEntries = licenseCompatibilityFor("pmp-bssl", "en-US").entries;
    expect(bsslEntries.some((e) => e.category === "X" && e.spdx.includes("GPL-2.0-only"))).toBe(true);
    const nrlEntries = licenseCompatibilityFor("pmp-nrl", "en-US").entries;
    expect(nrlEntries.some((e) => e.category === "X")).toBe(false);
  });

  it("provides localized UI messages for all supported locales", () => {
    for (const locale of supportedLocales) {
      const ui = getLicenseUiMessages(locale);
      expect(ui.catalogTitle.length).toBeGreaterThan(0);
      expect(ui.tabs.adopt.length).toBeGreaterThan(0);
    }
  });
});
