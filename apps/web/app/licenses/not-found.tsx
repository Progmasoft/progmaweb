// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import Link from "next/link";
import { Footer } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";
import { getLicenseUiMessages } from "@/lib/license-messages";
import { getLocale } from "@/lib/locale.server";

export default async function LicenseNotFoundPage() {
  const locale = await getLocale();
  const ui = getLicenseUiMessages(locale);
  return (
    <div className="pm-page">
      <SiteHeader locale={locale} />
      <main>
        <section className="pm-hero">
          <div className="pm-shell pm-product-hero">
            <h1 className="pm-serif">{ui.notFoundTitle}</h1>
            <p className="pm-lede">{ui.notFoundBody}</p>
            <p>
              <Link className="pm-license-btn pm-license-btn-active" href="/">
                {ui.backToCatalog}
              </Link>
            </p>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </div>
  );
}
