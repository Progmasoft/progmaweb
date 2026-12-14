// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import Link from "next/link";
import type { LicenseUiMessages } from "@/lib/license-messages";
import type { LicenseSlug, LicenseVersionId } from "@/lib/licenses";

export type LicenseNavActive = "overview" | "text" | "guide" | "faq" | "adopt";

export function LicenseNav({
  slug,
  version,
  active,
  ui,
}: {
  slug: LicenseSlug;
  version: LicenseVersionId;
  active: LicenseNavActive;
  ui: LicenseUiMessages;
}) {
  const items: { key: LicenseNavActive; href: string; label: string }[] = [
    { key: "overview", href: `/${slug}`, label: ui.tabs.overview },
    { key: "text", href: `/${slug}/${version}`, label: ui.tabs.text },
    { key: "guide", href: `/${slug}/${version}/guide`, label: ui.tabs.guide },
    { key: "faq", href: `/${slug}/${version}/faq`, label: ui.tabs.faq },
    { key: "adopt", href: `/${slug}/${version}/adopt`, label: ui.tabs.adopt },
  ];
  return (
    <nav className="pm-license-tabs" aria-label={ui.allLicenses}>
      <Link className="pm-license-tab" href="/">
        ← {ui.allLicenses}
      </Link>
      {items.map((item) => (
        <a
          key={item.key}
          className={
            item.key === active
              ? "pm-license-tab pm-license-tab-active"
              : "pm-license-tab"
          }
          href={item.href}
          aria-current={item.key === active ? "page" : undefined}
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}
