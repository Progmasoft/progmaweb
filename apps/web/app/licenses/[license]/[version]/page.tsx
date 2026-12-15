// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { LicenseNav } from "@/components/LicenseNav";
import { LicenseTextViewer } from "@/components/LicenseTextViewer";
import { SiteHeader } from "@/components/SiteHeader";
import { getLicenseUiMessages } from "@/lib/license-messages";
import {
  isLicenseSlug,
  isLicenseVersion,
  licenseCopyFor,
  licenseVersion,
  licenses,
} from "@/lib/licenses";
import { getLocale } from "@/lib/locale.server";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ license: string; version: string }>;
}): Promise<Metadata> {
  const { license, version } = await params;
  if (!isLicenseSlug(license) || !isLicenseVersion(license, version)) {
    return {};
  }
  const locale = await getLocale();
  const def = licenses[license];
  const ver = licenseVersion(license, version);
  const copy = licenseCopyFor(def, locale);
  return {
    title: `${def.shortName} ${ver.id}`,
    description: copy.summary,
    alternates: { canonical: ver.canonicalUrl },
  };
}

export default async function LicenseVersionPage({
  params,
}: {
  params: Promise<{ license: string; version: string }>;
}) {
  const { license, version } = await params;
  if (!isLicenseSlug(license) || !isLicenseVersion(license, version)) {
    notFound();
  }
  const locale = await getLocale();
  const ui = getLicenseUiMessages(locale);
  const def = licenses[license];
  const ver = licenseVersion(license, version);

  return (
    <div className="pm-page pm-catalog pm-licenses">
      <SiteHeader locale={locale} />
      <main>
        <section className="pm-hero">
          <div className="pm-shell pm-product-hero">
            <p className="eyebrow">{ui.eyebrow}</p>
            <h1 className="pm-serif">
              {def.shortName} {ver.id}
            </h1>
            <p className="pm-lede">
              {def.fullName} · <code>{ver.spdx}</code>
              {ver.spdxOrLater ? (
                <>
                  {" "}
                  · <code>{ver.spdxOrLater}</code>
                </>
              ) : null}
            </p>
            <LicenseNav
              slug={def.slug}
              version={ver.id}
              active="text"
              ui={ui}
            />
          </div>
        </section>

        <section className="pm-section">
          <div className="pm-shell">
            {def.track === "source-available" ? (
              <p className="pm-license-notice" role="note">
                {ui.tracks.notOpenSourceBanner}
              </p>
            ) : null}
            <div className="pm-license-panel">
              <LicenseTextViewer
                slug={def.slug}
                version={ver.id}
                spdx={ver.spdx}
                texts={ver.texts}
                checksums={ver.checksums}
                defaultTextLocale={locale === "fr-FR" ? "fr-fr" : "en-us"}
                ui={ui}
              />
            </div>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </div>
  );
}
