// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

"use client";

import { useState } from "react";
import type { LicenseUiMessages } from "@/lib/license-messages";
import {
  type LicenseFormat,
  type LicenseSlug,
  type LicenseTextLocale,
  type LicenseVersionId,
  licenseChecksumsUrl,
  licenseFormats,
  licenseStorageUrl,
} from "@/lib/licenses";

export function LicenseTextViewer({
  slug,
  version,
  spdx,
  texts,
  checksums,
  defaultTextLocale,
  ui,
}: {
  slug: LicenseSlug;
  version: LicenseVersionId;
  spdx: string;
  texts: Record<LicenseTextLocale, string>;
  checksums: Record<LicenseTextLocale, Record<LicenseFormat, string>>;
  defaultTextLocale: LicenseTextLocale;
  ui: LicenseUiMessages;
}) {
  const [textLocale, setTextLocale] =
    useState<LicenseTextLocale>(defaultTextLocale);
  const [copied, setCopied] = useState<"spdx" | "text" | null>(null);

  const currentText = texts[textLocale];
  const currentChecksums = checksums[textLocale];

  async function copy(kind: "spdx" | "text", value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(kind);
      window.setTimeout(() => setCopied(null), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts.
    }
  }

  return (
    <div className="pm-license-viewer">
      <div className="pm-license-toolbar">
        <div className="pm-license-lang-switch" role="group">
          <button
            type="button"
            className={
              textLocale === "en-us"
                ? "pm-license-btn pm-license-btn-active"
                : "pm-license-btn"
            }
            onClick={() => setTextLocale("en-us")}
          >
            {ui.actions.englishCanonical}
          </button>
          <button
            type="button"
            className={
              textLocale === "fr-fr"
                ? "pm-license-btn pm-license-btn-active"
                : "pm-license-btn"
            }
            onClick={() => setTextLocale("fr-fr")}
          >
            {ui.actions.frenchOfficial}
          </button>
        </div>

        <div className="pm-license-copy-actions">
          <button
            type="button"
            className="pm-license-btn"
            onClick={() => copy("spdx", `SPDX-License-Identifier: ${spdx}`)}
          >
            {copied === "spdx" ? ui.actions.copied : ui.actions.copySpdx}
          </button>
          <button
            type="button"
            className="pm-license-btn"
            onClick={() => copy("text", currentText)}
          >
            {copied === "text" ? ui.actions.copied : ui.actions.copyText}
          </button>
        </div>
      </div>

      {textLocale === "fr-fr" ? (
        <p className="pm-license-notice" role="note">
          {ui.translationBanner}
        </p>
      ) : null}

      <pre className="pm-license-pre" lang={textLocale === "fr-fr" ? "fr-FR" : "en-US"}>
        <code>{currentText}</code>
      </pre>

      <section className="pm-license-downloads">
        <h2>{ui.actions.downloads}</h2>
        <ul className="pm-license-format-list">
          {licenseFormats.map((fmt) => (
            <li key={fmt}>
              <a
                className="pm-license-download-link"
                href={licenseStorageUrl(slug, version, textLocale, fmt)}
                rel="noopener noreferrer"
              >
                <code>LICENSE-{version}.{fmt}</code>
              </a>
            </li>
          ))}
          <li>
            <a
              className="pm-license-download-link"
              href={licenseChecksumsUrl(slug, version, textLocale)}
              rel="noopener noreferrer"
            >
              <code>SHA256SUMS</code>
            </a>
          </li>
        </ul>

        <details className="pm-license-checksums">
          <summary>{ui.actions.checksums}</summary>
          <pre className="pm-license-pre pm-license-pre-compact">
            <code>
              {licenseFormats
                .map(
                  (fmt) => `${currentChecksums[fmt]}  LICENSE-${version}.${fmt}`,
                )
                .join("\n")}
            </code>
          </pre>
        </details>
      </section>
    </div>
  );
}
