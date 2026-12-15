// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { LicenseAdoptHelper } from "@/components/LicenseAdoptHelper";
import { LicenseNav } from "@/components/LicenseNav";
import { SiteHeader } from "@/components/SiteHeader";
import { licenseCompatibilityFor } from "@/lib/license-compatibility";
import { getLicenseUiMessages } from "@/lib/license-messages";
import {
  isLicenseSection,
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
  params: Promise<{ license: string; version: string; section: string }>;
}): Promise<Metadata> {
  const { license, version, section } = await params;
  if (
    !isLicenseSlug(license) ||
    !isLicenseVersion(license, version) ||
    !isLicenseSection(section)
  ) {
    return {};
  }
  const locale = await getLocale();
  const ui = getLicenseUiMessages(locale);
  const def = licenses[license];
  const ver = licenseVersion(license, version);
  const copy = licenseCopyFor(def, locale);
  return {
    title: `${def.shortName} ${ver.id} · ${ui.tabs[section]}`,
    description: copy.summary,
    alternates: {
      canonical: `https://license.progmasoft.com/${def.slug}/${ver.id}/${section}`,
    },
  };
}

export default async function LicenseSectionPage({
  params,
}: {
  params: Promise<{ license: string; version: string; section: string }>;
}) {
  const { license, version, section } = await params;
  if (
    !isLicenseSlug(license) ||
    !isLicenseVersion(license, version) ||
    !isLicenseSection(section)
  ) {
    notFound();
  }
  const locale = await getLocale();
  const ui = getLicenseUiMessages(locale);
  const def = licenses[license];
  const ver = licenseVersion(license, version);
  const copy = licenseCopyFor(def, locale);
  const compat =
    section === "compatibility"
      ? licenseCompatibilityFor(def.slug, locale)
      : null;

  return (
    <div className="pm-page pm-catalog pm-licenses">
      <SiteHeader locale={locale} />
      <main>
        <section className="pm-hero">
          <div className="pm-shell pm-product-hero">
            <p className="eyebrow">{ui.eyebrow}</p>
            <h1 className="pm-serif">
              {def.shortName} {ver.id} — {ui.tabs[section]}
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
              active={section}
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
            {section === "guide" ? (
              <div className="pm-license-stack">
                <p className="pm-license-notice" role="note">
                  {ui.guideNotice}
                </p>
                <div className="pm-license-guide-grid">
                  {copy.guide.map((block) => (
                    <article key={block.heading} className="pm-license-guide-card">
                      <h2 className="pm-serif">{block.heading}</h2>
                      <p>{block.body}</p>
                    </article>
                  ))}
                </div>
              </div>
            ) : null}

            {section === "faq" ? (
              <div className="pm-license-prose">
                <p className="pm-license-notice" role="note">
                  {ui.guideNotice}
                </p>
                <dl className="pm-license-faq">
                  {copy.faq.map((item) => (
                    <div key={item.question} className="pm-license-faq-item">
                      <dt className="pm-serif">{item.question}</dt>
                      <dd>{item.answer}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}

            {section === "compatibility" && compat ? (
              <div className="pm-license-stack">
                <p className="pm-lede">{compat.intro}</p>
                <p className="pm-license-notice" role="note">
                  {compat.relicensingNote}
                </p>
                <p className="pm-license-notice" role="note">
                  {ui.guideNotice}
                </p>

                <section className="pm-group">
                  <h2 className="pm-serif">
                    {ui.compatibility.criteriaHeading}
                  </h2>
                  <div className="pm-compat-grid">
                    {compat.categories.map((cat) => (
                      <article key={cat.code} className="pm-compat-card">
                        <span
                          className={`pm-cat-badge pm-cat-${cat.code.toLowerCase()}`}
                        >
                          {cat.code}
                        </span>
                        <h3>{cat.title}</h3>
                        <p>{cat.criteria}</p>
                        <p className="pm-compat-rule">{cat.rule}</p>
                      </article>
                    ))}
                  </div>
                </section>

                <section className="pm-group">
                  <h2 className="pm-serif">
                    {ui.compatibility.matrixHeading}
                  </h2>
                  <div className="pm-license-table-wrap">
                    <table className="pm-license-table">
                      <thead>
                        <tr>
                          <th>{ui.compatibility.licenseCol}</th>
                          <th>{ui.compatibility.categoryCol}</th>
                          <th>{ui.compatibility.outboundCol}</th>
                          <th>{ui.compatibility.reasonCol}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {compat.entries.map((entry) => (
                          <tr key={entry.license}>
                            <td>
                              <strong>{entry.license}</strong>
                              <code className="pm-compat-spdx">
                                {entry.spdx}
                              </code>
                            </td>
                            <td>
                              <span
                                className={`pm-cat-badge pm-cat-${entry.category.toLowerCase()}`}
                              >
                                Category {entry.category}
                              </span>
                            </td>
                            <td>{entry.outbound}</td>
                            <td className="pm-compat-reason">{entry.reason}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              </div>
            ) : null}

            {section === "adopt" ? (
              <div className="pm-license-prose">
                <p>{ui.adopt.intro}</p>
                <LicenseAdoptHelper
                  spdx={ver.spdx}
                  spdxOrLater={ver.spdxOrLater}
                  canonicalText={ver.texts["en-us"]}
                  ui={ui}
                />
              </div>
            ) : null}
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </div>
  );
}
