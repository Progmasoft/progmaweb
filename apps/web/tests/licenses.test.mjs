// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import { describe, expect, it } from "vitest";
import { licenseCompatibilityFor } from "../lib/license-compatibility.ts";
import { getLicenseUiMessages } from "../lib/license-messages.ts";
import {
  latestLicenseVersion,
  licenseFormats,
  licenseRoute,
  licenseSitemapUrls,
  licenseSlugs,
  licenseStorageUrl,
  licenseVersionIds,
  licenses,
  openSourceLicenseSlugs,
  sourceAvailableLicenseSlugs,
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
    expect(licenseRoute("/pmp-bssl/1.1")).toBe("/licenses/pmp-bssl/1.1");
    expect(licenseRoute("/pmp-bssl/1.1/compatibility")).toBe(
      "/licenses/pmp-bssl/1.1/compatibility",
    );
    expect(licenseRoute("/pmp-sbssl/1.1/adopt")).toBe(
      "/licenses/pmp-sbssl/1.1/adopt",
    );
    expect(licenseRoute("/pmp-nrl/1.0/compatibility")).toBe(
      "/licenses/pmp-nrl/1.0/compatibility",
    );
    expect(licenseRoute("/pmp-nd-bssl/1.1")).toBe("/licenses/pmp-nd-bssl/1.1");
    expect(licenseRoute("/pmp-nc-bssl/1.1/guide")).toBe(
      "/licenses/pmp-nc-bssl/1.1/guide",
    );
    expect(licenseRoute("/pmp-ndnc-bssl/1.1/compatibility")).toBe(
      "/licenses/pmp-ndnc-bssl/1.1/compatibility",
    );
  });

  it("rejects unknown slugs, versions, and sections", () => {
    expect(licenseRoute("/unknown")).toBeNull();
    expect(licenseRoute("/pmp-bssl/2.0")).toBeNull();
    expect(licenseRoute("/pmp-nrl/1.1")).toBeNull();
    expect(licenseRoute("/pmp-nd-bssl/1.0")).toBeNull();
    expect(licenseRoute("/pmp-nc-bssl/1.0")).toBeNull();
    expect(licenseRoute("/pmp-ndnc-bssl/1.0")).toBeNull();
    expect(licenseRoute("/pmp-bssl/1.0/adapt")).toBeNull();
    expect(licenseRoute("/pmp-bssl/1.0/guide/extra")).toBeNull();
  });
});

describe("licenses catalog", () => {
  it("exposes open-source and source-available PMP Licenses with valid checksums and storage URLs", () => {
    expect(openSourceLicenseSlugs).toEqual(["pmp-bssl", "pmp-sbssl", "pmp-nrl"]);
    expect(sourceAvailableLicenseSlugs).toEqual([
      "pmp-nd-bssl",
      "pmp-nc-bssl",
      "pmp-ndnc-bssl",
    ]);
    expect(licenseSlugs).toEqual([
      "pmp-bssl",
      "pmp-sbssl",
      "pmp-nrl",
      "pmp-nd-bssl",
      "pmp-nc-bssl",
      "pmp-ndnc-bssl",
    ]);
    expect(licenses["pmp-bssl"].latestVersion).toBe("1.1");
    expect(licenses["pmp-sbssl"].latestVersion).toBe("1.1");
    expect(licenses["pmp-nrl"].latestVersion).toBe("1.0");
    expect(licenses["pmp-nd-bssl"].latestVersion).toBe("1.1");
    expect(licenses["pmp-nc-bssl"].latestVersion).toBe("1.1");
    expect(licenses["pmp-ndnc-bssl"].latestVersion).toBe("1.1");
    expect(licenses["pmp-nd-bssl"].track).toBe("source-available");
    expect(licenses["pmp-nc-bssl"].track).toBe("source-available");
    expect(licenses["pmp-ndnc-bssl"].track).toBe("source-available");
    expect(latestLicenseVersion(licenses["pmp-bssl"]).spdx).toBe(
      "LicenseRef-PMP-BsSL-1.1-only",
    );
    expect(latestLicenseVersion(licenses["pmp-bssl"]).spdxOrLater).toBe(
      "LicenseRef-PMP-BsSL-1.1-or-later",
    );
    expect(latestLicenseVersion(licenses["pmp-sbssl"]).spdx).toBe(
      "LicenseRef-PMP-SBsSL-1.1-only",
    );
    expect(latestLicenseVersion(licenses["pmp-sbssl"]).spdxOrLater).toBe(
      "LicenseRef-PMP-SBsSL-1.1-or-later",
    );
    expect(latestLicenseVersion(licenses["pmp-nrl"]).spdx).toBe(
      "LicenseRef-PMP-NRL-1.0",
    );
    expect(latestLicenseVersion(licenses["pmp-nrl"]).spdxOrLater).toBeUndefined();
    expect(latestLicenseVersion(licenses["pmp-nd-bssl"]).spdx).toBe(
      "LicenseRef-PMP-ND-BsSL-1.1-only",
    );
    expect(latestLicenseVersion(licenses["pmp-nc-bssl"]).spdx).toBe(
      "LicenseRef-PMP-NC-BsSL-1.1-only",
    );
    expect(latestLicenseVersion(licenses["pmp-ndnc-bssl"]).spdx).toBe(
      "LicenseRef-PMP-NDNC-BsSL-1.1-only",
    );
    for (const slug of licenseSlugs) {
      for (const verId of licenseVersionIds(licenses[slug])) {
        const ver = licenses[slug].versions[verId];
        for (const lang of ["en-us", "fr-fr"]) {
          expect(ver.texts[lang].length).toBeGreaterThan(500);
          expect(ver.texts[lang]).not.toContain("SPDX-License-Identifier:");
          expect(ver.texts[lang]).not.toContain("Identifiant SPDX");
          for (const fmt of licenseFormats) {
            expect(ver.checksums[lang][fmt]).toMatch(/^[0-9a-f]{64}$/);
            expect(licenseStorageUrl(slug, verId, lang, fmt)).toBe(
              `https://storage.progmasoft.com/license/${lang}/${slug}/${verId}/LICENSE-${verId}.${fmt}`,
            );
          }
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
      "https://license.progmasoft.com/pmp-bssl/1.1/compatibility",
    );
    expect(urls).toContain(
      "https://license.progmasoft.com/pmp-nrl/1.0/compatibility",
    );
    expect(urls).toContain("https://license.progmasoft.com/pmp-nd-bssl/1.1");
    expect(urls).toContain(
      "https://license.progmasoft.com/pmp-nc-bssl/1.1/compatibility",
    );
    expect(urls).toContain(
      "https://license.progmasoft.com/pmp-ndnc-bssl/1.1/adopt",
    );
    expect(urls).toHaveLength(47);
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
