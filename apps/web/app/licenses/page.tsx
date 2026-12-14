// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";
import { getLicenseUiMessages } from "@/lib/license-messages";
import {
  licenseCopyFor,
  licenseSlugs,
  licenses,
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

  return (
    <div className="pm-page">
      <SiteHeader locale={locale} />
      <main>
        <section className="pm-hero">
          <div className="pm-shell pm-product-hero">
            <h1 className="pm-serif">{ui.catalogTitle}</h1>
            <p className="pm-lede">{ui.catalogDescription}</p>
            <p className="pm-license-notice">{ui.independentNotice}</p>
          </div>
        </section>

        <section className="pm-shell pm-license-section">
          <div className="pm-license-cards">
            {licenseSlugs.map((slug) => {
              const def = licenses[slug];
              const latest = def.versions[def.latestVersion];
              const copy = licenseCopyFor(def, locale);
              return (
                <article key={slug} className="pm-license-card">
                  <div className="pm-license-card-head">
                    <h2>
                      <a href={`/${slug}`}>
                        {def.shortName} {def.latestVersion}
                      </a>
                    </h2>
                    <code className="pm-license-spdx">
                      {latest.spdxOrLater
                        ? `${latest.spdx} · ${latest.spdxOrLater}`
                        : latest.spdx}
                    </code>
                  </div>
                  <p className="pm-license-fullname">{def.fullName}</p>
                  <p>{copy.summary}</p>
                  <div className="pm-license-card-links">
                    <a className="pm-license-btn pm-license-btn-active" href={`/${slug}/${def.latestVersion}`}>
                      {ui.actions.readText}
                    </a>
                    <a className="pm-license-btn" href={`/${slug}/${def.latestVersion}/guide`}>
                      {ui.tabs.guide}
                    </a>
                    <a className="pm-license-btn" href={`/${slug}/${def.latestVersion}/faq`}>
                      {ui.tabs.faq}
                    </a>
                    <a className="pm-license-btn" href={`/${slug}/${def.latestVersion}/adopt`}>
                      {ui.tabs.adopt}
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="pm-shell pm-license-section">
          <div className="pm-license-table-wrap">
            <table className="pm-license-table">
              <thead>
                <tr>
                  <th>{ui.matrix.license}</th>
                  <th>{ui.matrix.commercial}</th>
                  <th>{ui.matrix.closedSource}</th>
                  <th>{ui.matrix.preserveCopyright}</th>
                  <th>{ui.matrix.preserveLicense}</th>
                  <th>{ui.matrix.patentClause}</th>
                  <th>{ui.matrix.patentRetaliation}</th>
                  <th>{ui.matrix.stateChanges}</th>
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
                      <td>{yesNo(m.closedSource)}</td>
                      <td>{yesNo(m.preserveCopyright)}</td>
                      <td>{yesNo(m.preserveLicense)}</td>
                      <td>
                        {m.patentClause === "comprehensive"
                          ? ui.comprehensive
                          : m.patentClause === "unconditional"
                            ? ui.unconditional
                            : ui.none}
                      </td>
                      <td>{yesNo(m.patentRetaliation)}</td>
                      <td>{yesNo(m.stateChanges)}</td>
                      <td>{yesNo(m.nonEndorsement)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </div>
  );
}
