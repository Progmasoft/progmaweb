// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { LicenseNav } from "@/components/LicenseNav";
import { SiteHeader } from "@/components/SiteHeader";
import { getLicenseUiMessages } from "@/lib/license-messages";
import {
  isLicenseSlug,
  licenseCopyFor,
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
  const latest = def.versions[def.latestVersion];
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
    <div className="pm-page">
      <SiteHeader locale={locale} />
      <main>
        <section className="pm-hero">
          <div className="pm-shell pm-product-hero">
            <LicenseNav
              slug={def.slug}
              version={def.latestVersion}
              active="overview"
              ui={ui}
            />
            <h1 className="pm-serif">
              {def.shortName} — {def.fullName}
            </h1>
            <p className="pm-lede">{copy.summary}</p>
            <dl className="pm-license-meta">
              <div>
                <dt>{ui.spdxLabel}</dt>
                <dd>
                  <code>{latest.spdx}</code>
                  {latest.spdxOrLater ? (
                    <>
                      {" "}
                      · <code>{latest.spdxOrLater}</code>
                    </>
                  ) : null}
                </dd>
              </div>
              <div>
                <dt>{ui.latestVersion}</dt>
                <dd>
                  <a href={`/${def.slug}/${def.latestVersion}`}>
                    {def.latestVersion}
                  </a>{" "}
                  ({latest.releasedAt})
                </dd>
              </div>
              <div>
                <dt>{ui.repository}</dt>
                <dd>
                  <a href={def.repoUrl} rel="noopener noreferrer">
                    {def.repoUrl.replace("https://", "")}
                  </a>
                </dd>
              </div>
              <div>
                <dt>{ui.textLicenseLabel}</dt>
                <dd>
                  <a href={def.textLicenseUrl} rel="noopener noreferrer">
                    {def.textLicense}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="pm-shell pm-license-section">
          <p>{copy.whenToChoose}</p>
          <p className="pm-license-notice">{ui.canonicalLanguageNote}</p>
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
        </section>
      </main>
      <Footer locale={locale} />
    </div>
  );
}
