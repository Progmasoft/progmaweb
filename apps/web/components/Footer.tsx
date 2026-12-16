// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import { headers } from "next/headers";
import { Brand } from "./Brand";
import { ConsentSettingsLink } from "./ConsentManager";
import { analyticsAllowed } from "@/lib/consent";
import { getConsentMessages } from "@/lib/consent-messages";
import { getLegalMessages, legalUrl } from "@/lib/legal-messages";
import { getHomeMessages } from "@/lib/home-messages";
import { getMessages, requestHost, type Locale } from "@/lib/localization";
import { policyUrls } from "@/lib/policies";
import { getPolicyMessages } from "@/lib/policy-messages";
import { getCatalogMessages } from "@/lib/products";

export async function Footer({ locale }: { locale: Locale }) {
  const requestHeaders = await headers();
  const analytics = analyticsAllowed(
    requestHost(
      requestHeaders.get("x-forwarded-host"),
      requestHeaders.get("host"),
    ),
  );
  const { footer } = getMessages(locale);
  const policies = getPolicyMessages(locale);
  const site = getHomeMessages(locale).navigation;
  const catalog = getCatalogMessages(locale);
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <Brand />
        </div>
        <div>
          <strong>{footer.products}</strong>
          <a href="https://product.progmasoft.com/">{catalog.back}</a>
          <a href="https://license.progmasoft.com/">{site.licenses}</a>
          <a href="https://console.progmasoft.com/">{site.developers}</a>
          <a href="https://github.com/Progmasoft">{footer.openSource}</a>
        </div>
        <div>
          <strong>{footer.organization}</strong>
          <a href="mailto:support@progmasoft.com">{footer.support}</a>
          <a href="https://account.progmasoft.com/">
            {getMessages(locale).navigation.account}
          </a>
          <a href="https://github.com/Progmasoft/progmaweb">
            {footer.websiteSource}
          </a>
          <a href={policyUrls.privacy}>{policies.privacy.title}</a>
          <a href={policyUrls.security}>{policies.security.title}</a>
          <a href={legalUrl}>{getLegalMessages(locale).title}</a>
          {analytics ? (
            <ConsentSettingsLink label={getConsentMessages(locale).settings} />
          ) : null}
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>© 2026 Progmasoft</span>
        <div className="footer-bottom-links">
          <a
            href="https://x.com/Progmasoft"
            rel="noopener noreferrer"
            target="_blank"
          >
            X
          </a>
          <a
            href="https://mastodon.social/@Progmasoft"
            rel="me noopener noreferrer"
            target="_blank"
          >
            Mastodon
          </a>
          <a
            href="https://www.youtube.com/@Progmasoft"
            rel="noopener noreferrer"
            target="_blank"
          >
            YouTube
          </a>
          <a href="mailto:support@progmasoft.com">support@progmasoft.com</a>
        </div>
      </div>
    </footer>
  );
}
