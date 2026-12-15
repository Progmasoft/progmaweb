// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { LicenseNav } from "@/components/LicenseNav";
import { SiteHeader } from "@/components/SiteHeader";
import { accentStyle } from "@/lib/brand-colours";
import { getLicenseUiMessages } from "@/lib/license-messages";
import {
  isLicenseSlug,
  latestLicenseVersion,
  licenseCopyFor,
  licenseVersionIds,
  licenses,
} from "@/lib/licenses";
import { getLocale } from "@/lib/locale.server";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ license: string }>;
}): Promise<Metadata> {
  const { license } = await params;
  if (!isLicenseSlug(license)) {
    return {};
  }
  const locale = await getLocale();
  const def = licenses[license];
  const copy = licenseCopyFor(def, locale);
  return {
    title: `${def.shortName} — ${def.fullName}`,
    description: copy.summary,
    alternates: { canonical: `https://license.progmasoft.com/${def.slug}` },
  };
}

export default async function LicenseOverviewPage({
  params,
}: {
  params: Promise<{ license: string }>;
}) {
  const { license } = await params;
  if (!isLicenseSlug(license)) {
    notFound();
  }
  const locale = await getLocale();
  const ui = getLicenseUiMessages(locale);
  const def = licenses[license];
  const latest = latestLicenseVersion(def);
  const allVersions = licenseVersionIds(def);
  const copy = licenseCopyFor(def, locale);
  const m = def.matrix;
  const yesNo = (flag: boolean) => (flag ? ui.yes : ui.no);

  const facts: [string, string][] = [
    [ui.matrix.commercial, yesNo(m.commercial)],
    [ui.matrix.closedSource, yesNo(m.closedSource)],
    [ui.matrix.modify, yesNo(m.modify)],
    [ui.matrix.redistribute, yesNo(m.redistribute)],
    [ui.matrix.preserveCopyright, yesNo(m.preserveCopyright)],
    [ui.matrix.preserveLicense, yesNo(m.preserveLicense)],
    [
      ui.matrix.patentClause,
      m.patentClause === "comprehensive"
        ? ui.comprehensive
        : m.patentClause === "unconditional"
          ? ui.unconditional
          : ui.none,
    ],
    [ui.matrix.patentRetaliation, yesNo(m.patentRetaliation)],
    [ui.matrix.warrantyDisclaimer, yesNo(m.warrantyDisclaimer)],
    [ui.matrix.stateChanges, yesNo(m.stateChanges)],
    [ui.matrix.nonEndorsement, yesNo(m.nonEndorsement)],
  ];

  return (
    <div className="pm-page pm-catalog pm-licenses">
      <SiteHeader locale={locale} />
      <main>
        <section className="pm-hero">
          <div className="pm-shell pm-product-hero">
            <p className="eyebrow">{ui.eyebrow}</p>
            <h1 className="pm-serif">
              {def.shortName} {def.latestVersion}
            </h1>
            <p className="pm-lede">
              {def.fullName} — {copy.summary}
            </p>
            <LicenseNav
              slug={def.slug}
              version={def.latestVersion}
              active="overview"
              ui={ui}
            />
          </div>
        </section>

        <section className="pm-section">
          <div className="pm-shell pm-detail">
            <div className="pm-license-stack">
              {def.track === "source-available" ? (
                <p className="pm-license-notice" role="note">
                  {ui.tracks.notOpenSourceBanner}
                </p>
              ) : null}
              <p className="pm-lede">{copy.whenToChoose}</p>
              <p className="pm-license-notice" role="note">
                {ui.canonicalLanguageNote}
              </p>
              <div className="pm-license-table-wrap">
                <table className="pm-license-table">
                  <tbody>
                    {facts.map(([label, value]) => (
                      <tr key={label}>
                        <th>{label}</th>
                        <td>{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <aside className="pm-aside">
              <span
                className="pm-accent pm-live-accent"
                style={accentStyle(def.accent)}
                aria-hidden="true"
              />
              <dl className="pm-facts">
                <div>
                  <dt>{ui.spdxLabel}</dt>
                  <dd dir="ltr">
                    <code>{latest.spdx}</code>
                    {latest.spdxOrLater ? (
                      <>
                        <br />
                        <code>{latest.spdxOrLater}</code>
                      </>
                    ) : null}
                  </dd>
                </div>
                <div>
                  <dt>{ui.latestVersion}</dt>
                  <dd>
                    {allVersions.map((verId, index) => (
                      <span key={verId}>
                        {index > 0 ? " · " : null}
                        <a href={`/${def.slug}/${verId}`}>{verId}</a>
                      </span>
                    ))}{" "}
                    ({latest.releasedAt})
                  </dd>
                </div>
                <div>
                  <dt>{ui.repository}</dt>
                  <dd dir="ltr">
                    <a href={def.repoUrl} rel="noopener noreferrer">
                      {def.repoUrl.replace("https://", "")}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>{ui.textLicenseLabel}</dt>
                  <dd dir="ltr">
                    <a href={def.textLicenseUrl} rel="noopener noreferrer">
                      {def.textLicense}
                    </a>
                  </dd>
                </div>
              </dl>
              <a className="button" href={`/${def.slug}/${def.latestVersion}`}>
                {ui.actions.readText} →
              </a>
              <a
                className="button button-secondary"
                href={`/${def.slug}/${def.latestVersion}/compatibility`}
              >
                {ui.tabs.compatibility}
              </a>
              <a
                className="button button-secondary"
                href={`/${def.slug}/${def.latestVersion}/adopt`}
              >
                {ui.tabs.adopt}
              </a>
            </aside>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </div>
  );
}
