// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";
import { accentStyle } from "@/lib/brand-colours";
import { getLicenseUiMessages } from "@/lib/license-messages";
import {
  latestLicenseVersion,
  licenseCopyFor,
  licenseFormats,
  licenseSlugs,
  licenses,
  openSourceLicenseSlugs,
  sourceAvailableLicenseSlugs,
} from "@/lib/licenses";
import { getLocale } from "@/lib/locale.server";

export async function generateMetadata(): Promise<Metadata> {
  const ui = getLicenseUiMessages(await getLocale());
  return {
    title: ui.catalogTitle,
    description: ui.catalogDescription,
    alternates: { canonical: "https://license.progmasoft.com/" },
  };
}

export default async function LicensesCatalogPage() {
  const locale = await getLocale();
  const ui = getLicenseUiMessages(locale);
  const yesNo = (flag: boolean) => (flag ? ui.yes : ui.no);
  const patentLabel = (kind: "comprehensive" | "unconditional" | "none") =>
    kind === "comprehensive"
      ? ui.comprehensive
      : kind === "unconditional"
        ? ui.unconditional
        : ui.none;

  const stats: [string, number][] = [
    [ui.stats.licenses, licenseSlugs.length],
    [ui.stats.languages, 2],
    [ui.stats.formats, licenseFormats.length],
  ];

  return (
    <div className="pm-page pm-catalog pm-licenses">
      <SiteHeader locale={locale} />
      <main>
        <section className="pm-hero">
          <div className="pm-shell pm-product-hero">
            <p className="eyebrow">{ui.eyebrow}</p>
            <h1 className="pm-serif">{ui.catalogTitle}</h1>
            <p className="pm-lede">{ui.catalogDescription}</p>
          </div>
        </section>

        <section className="pm-section">
          <div className="pm-shell pm-index">
            <dl className="pm-stats">
              {stats.map(([label, value]) => (
                <div key={label}>
                  <dd>{value}</dd>
                  <dt>{label}</dt>
                </div>
              ))}
            </dl>

            <section className="pm-group">
              <h2 className="pm-serif">{ui.tracks.openSourceHeading}</h2>
              <p className="pm-lede">{ui.tracks.openSourceIntro}</p>
              <div className="pm-product-grid">
                {openSourceLicenseSlugs.map((slug) => {
                  const def = licenses[slug];
                  const latest = latestLicenseVersion(def);
                  const copy = licenseCopyFor(def, locale);
                  return (
                    <article key={slug} className="pm-product-card">
                      <span
                        className="pm-product-field pm-live-accent"
                        style={accentStyle(def.accent)}
                        aria-hidden="true"
                      />
                      <div className="pm-product-body">
                        <div className="pm-license-spdx-row">
                          <code className="pm-license-spdx">{latest.spdx}</code>
                          {latest.spdxOrLater ? (
                            <code className="pm-license-spdx">
                              {latest.spdxOrLater}
                            </code>
                          ) : null}
                        </div>
                        <h3 className="pm-serif">
                          <a className="pm-product-link" href={`/${slug}`}>
                            {def.shortName} {def.latestVersion}
                          </a>
                        </h3>
                        <p className="pm-license-fullname">{def.fullName}</p>
                        <p>{copy.summary}</p>
                        <div className="pm-license-card-actions">
                          <a
                            className="pm-license-chip pm-license-chip-primary"
                            href={`/${slug}/${def.latestVersion}`}
                          >
                            {ui.actions.readText}
                          </a>
                          <a
                            className="pm-license-chip"
                            href={`/${slug}/${def.latestVersion}/guide`}
                          >
                            {ui.tabs.guide}
                          </a>
                          <a
                            className="pm-license-chip"
                            href={`/${slug}/${def.latestVersion}/compatibility`}
                          >
                            {ui.tabs.compatibility}
                          </a>
                          <a
                            className="pm-license-chip"
                            href={`/${slug}/${def.latestVersion}/adopt`}
                          >
                            {ui.tabs.adopt}
                          </a>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            <section className="pm-group">
              <h2 className="pm-serif">{ui.tracks.sourceAvailableHeading}</h2>
              <p className="pm-license-notice" role="note">
                {ui.tracks.sourceAvailableIntro}
              </p>
              <div className="pm-product-grid">
                {sourceAvailableLicenseSlugs.map((slug) => {
                  const def = licenses[slug];
                  const latest = latestLicenseVersion(def);
                  const copy = licenseCopyFor(def, locale);
                  return (
                    <article key={slug} className="pm-product-card">
                      <span
                        className="pm-product-field pm-live-accent"
                        style={accentStyle(def.accent)}
                        aria-hidden="true"
                      />
                      <div className="pm-product-body">
                        <div className="pm-license-spdx-row">
                          <code className="pm-license-spdx">{latest.spdx}</code>
                          {latest.spdxOrLater ? (
                            <code className="pm-license-spdx">
                              {latest.spdxOrLater}
                            </code>
                          ) : null}
                        </div>
                        <h3 className="pm-serif">
                          <a className="pm-product-link" href={`/${slug}`}>
                            {def.shortName} {def.latestVersion}
                          </a>
                        </h3>
                        <p className="pm-license-fullname">{def.fullName}</p>
                        <p>{copy.summary}</p>
                        <div className="pm-license-card-actions">
                          <a
                            className="pm-license-chip pm-license-chip-primary"
                            href={`/${slug}/${def.latestVersion}`}
                          >
                            {ui.actions.readText}
                          </a>
                          <a
                            className="pm-license-chip"
                            href={`/${slug}/${def.latestVersion}/guide`}
                          >
                            {ui.tabs.guide}
                          </a>
                          <a
                            className="pm-license-chip"
                            href={`/${slug}/${def.latestVersion}/compatibility`}
                          >
                            {ui.tabs.compatibility}
                          </a>
                          <a
                            className="pm-license-chip"
                            href={`/${slug}/${def.latestVersion}/adopt`}
                          >
                            {ui.tabs.adopt}
                          </a>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            <section className="pm-group">
              <h2 className="pm-serif">{ui.comparisonHeading}</h2>
              <div className="pm-license-table-wrap">
                <table className="pm-license-table pm-license-table-compact">
                  <thead>
                    <tr>
                      <th>{ui.matrix.license}</th>
                      <th>{ui.matrix.commercial}</th>
                      <th>{ui.matrix.modify}</th>
                      <th>{ui.matrix.redistribute}</th>
                      <th>{ui.matrix.preserveCopyright}</th>
                      <th>{ui.matrix.preserveLicense}</th>
                      <th>{ui.matrix.patentClause}</th>
                      <th>{ui.matrix.patentRetaliation}</th>
                      <th>{ui.matrix.nonEndorsement}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {licenseSlugs.map((slug) => {
                      const def = licenses[slug];
                      const m = def.matrix;
                      return (
                        <tr key={slug}>
                          <td>
                            <a href={`/${slug}`}>
                              <strong>{def.shortName}</strong>
                            </a>
                          </td>
                          <td>{yesNo(m.commercial)}</td>
                          <td>{yesNo(m.modify)}</td>
                          <td>{yesNo(m.redistribute)}</td>
                          <td>{yesNo(m.preserveCopyright)}</td>
                          <td>{yesNo(m.preserveLicense)}</td>
                          <td>{patentLabel(m.patentClause)}</td>
                          <td>{yesNo(m.patentRetaliation)}</td>
                          <td>{yesNo(m.nonEndorsement)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>

            <p className="pm-license-notice" role="note">
              {ui.independentNotice}
            </p>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </div>
  );
}
