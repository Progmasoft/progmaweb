// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";
import { getLegalMessages, legalUrl } from "@/lib/legal-messages";
import { getLocale } from "@/lib/locale.server";
import { policyUrls } from "@/lib/policies";
import { getPolicyMessages } from "@/lib/policy-messages";

export async function generateMetadata(): Promise<Metadata> {
  const legal = getLegalMessages(await getLocale());
  return {
    title: legal.title,
    description: legal.description,
    alternates: { canonical: legalUrl },
  };
}

/** progmasoft.com/legal: who publishes the sites and who hosts them. */
export default async function Page() {
  const locale = await getLocale();
  const legal = getLegalMessages(locale);
  const policies = getPolicyMessages(locale);
  return (
    <div className="pm-page">
      <SiteHeader locale={locale} />
      <main>
        <section className="pm-hero">
          <div className="pm-shell pm-product-hero">
            <h1>{legal.title}</h1>
            <p className="pm-lede">{legal.description}</p>
          </div>
        </section>
        <section className="pm-section">
          <article className="pm-shell pm-policy">
            {legal.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </section>
            ))}
            <p className="pm-policy-see-also">
              <a href={policyUrls.privacy}>{policies.privacy.title}</a> ·{" "}
              <a href={policyUrls.security}>{policies.security.title}</a>
            </p>
          </article>
        </section>
      </main>
      <Footer locale={locale} />
    </div>
  );
}
