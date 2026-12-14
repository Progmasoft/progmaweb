// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { LicenseAdoptHelper } from "@/components/LicenseAdoptHelper";
import { LicenseNav } from "@/components/LicenseNav";
import { SiteHeader } from "@/components/SiteHeader";
import { getLicenseUiMessages } from "@/lib/license-messages";
import {
  isLicenseSection,
  isLicenseSlug,
  isLicenseVersion,
  licenseCopyFor,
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
  const ver = def.versions[version];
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
  const ver = def.versions[version];
  const copy = licenseCopyFor(def, locale);

  return (
    <div className="pm-page">
      <SiteHeader locale={locale} />
      <main>
        <section className="pm-hero">
          <div className="pm-shell pm-product-hero">
            <LicenseNav
              slug={def.slug}
              version={ver.id}
              active={section}
              ui={ui}
            />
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
          </div>
        </section>

        <section className="pm-shell pm-license-section">
          {section === "guide" ? (
            <div className="pm-license-prose">
              <p className="pm-license-notice" role="note">
                {ui.guideNotice}
              </p>
              {copy.guide.map((block) => (
                <article key={block.heading} className="pm-license-block">
                  <h2>{block.heading}</h2>
                  <p>{block.body}</p>
                </article>
              ))}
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
                    <dt>{item.question}</dt>
                    <dd>{item.answer}</dd>
                  </div>
                ))}
              </dl>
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
        </section>
      </main>
      <Footer locale={locale} />
    </div>
  );
}
