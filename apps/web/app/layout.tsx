// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import type { Metadata } from "next";
import { IBM_Plex_Sans, Source_Serif_4 } from "next/font/google";
import { headers } from "next/headers";
import type { ReactNode } from "react";
import { ConsentManager } from "@/components/ConsentManager";
import { analyticsAllowed } from "@/lib/consent";
import { getConsentMessages } from "@/lib/consent-messages";
import { nonceHeader } from "@/lib/content-security-policy";
import { getLocale } from "@/lib/locale.server";
import { getMessages, requestHost } from "@/lib/localization";
import { themeBootstrap } from "@/lib/theme";
import "./globals.css";

/** Primary sans-serif for Latin and Cyrillic body/UI copy, self-hosted by Next.js. */
const sans = IBM_Plex_Sans({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-sans",
});

/** Editorial serif for Latin and Cyrillic headlines, self-hosted by Next.js. */
const serif = Source_Serif_4({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-serif",
});

const fontVariables = `${sans.variable} ${serif.variable}`;

export const metadata: Metadata = {
  // The apex host is the only public organization canonical. The www host is a
  // transport-level redirect and account pages opt out of indexing below.
  metadataBase: new URL("https://progmasoft.com"),
  title: {
    default: "Progmasoft",
    template: "%s · Progmasoft",
  },
  description:
    "Progmasoft makes build systems, testing tools, an agentic IDE and data infrastructure for developers.",
  applicationName: "Progmasoft",
  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const locale = await getLocale();
  // The proxy gives each page a nonce; its policy admits no other inline script.
  const requestHeaders = await headers();
  const nonce = requestHeaders.get(nonceHeader) ?? undefined;
  const host = requestHost(
    requestHeaders.get("x-forwarded-host"),
    requestHeaders.get("host"),
  );
  return (
    <html
      lang={locale}
      className={fontVariables}
      // data-theme belongs to the bootstrap script (lib/theme.ts) and the theme
      // control only.
      // Rendered here, React would set it back to light whenever the server
      // re-renders the layout (a language switch), and the page would flash.
      suppressHydrationWarning
    >
      <head>
        <script
          nonce={nonce}
          dangerouslySetInnerHTML={{ __html: themeBootstrap }}
        />
      </head>
      <body>
        {children}
        {analyticsAllowed(host) ? (
          <ConsentManager
            locale={locale}
            nonce={nonce}
            messages={getConsentMessages(locale)}
            labels={getMessages(locale).navigation}
          />
        ) : null}
      </body>
    </html>
  );
}
