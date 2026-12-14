// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

"use client";

import { useState } from "react";
import type { LicenseUiMessages } from "@/lib/license-messages";

export function LicenseAdoptHelper({
  spdx,
  spdxOrLater,
  canonicalText,
  ui,
}: {
  spdx: string;
  spdxOrLater?: string;
  canonicalText: string;
  ui: LicenseUiMessages;
}) {
  const [year, setYear] = useState("2026");
  const [holder, setHolder] = useState(ui.adopt.holderPlaceholder);
  const [spdxMode, setSpdxMode] = useState<"only" | "or-later">("only");
  const [copied, setCopied] = useState<string | null>(null);

  const hasCopyrightPlaceholders =
    canonicalText.includes("<YEAR>") &&
    canonicalText.includes("<COPYRIGHT HOLDER>");
  const safeYear = year.trim() || "2026";
  const safeHolder = holder.trim() || ui.adopt.holderPlaceholder;
  const activeSpdx =
    spdxMode === "or-later" && spdxOrLater ? spdxOrLater : spdx;

  const filledLicense = hasCopyrightPlaceholders
    ? canonicalText
        .replace("<YEAR>", safeYear)
        .replace("<COPYRIGHT HOLDER>", safeHolder)
    : canonicalText;

  const spdxHeaders = hasCopyrightPlaceholders
    ? [
        `// SPDX-FileCopyrightText: ${safeYear} ${safeHolder}`,
        `// SPDX-License-Identifier: ${activeSpdx}`,
        "",
        `# SPDX-FileCopyrightText: ${safeYear} ${safeHolder}`,
        `# SPDX-License-Identifier: ${activeSpdx}`,
      ].join("\n")
    : [
        `// SPDX-License-Identifier: ${activeSpdx}`,
        "",
        `# SPDX-License-Identifier: ${activeSpdx}`,
      ].join("\n");

  const manifests = [
    `// MODULE.csx (Tazel)\nLicense = "${activeSpdx}",`,
    `<!-- .csproj (.NET) -->\n<PackageLicenseExpression>${activeSpdx}</PackageLicenseExpression>`,
    `// package.json (Node.js)\n"license": "${activeSpdx}"`,
    `# Cargo.toml (Rust)\nlicense = "${activeSpdx}"`,
  ].join("\n\n");

  async function copy(key: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      window.setTimeout(() => setCopied(null), 1800);
    } catch {
      // Clipboard may be unavailable.
    }
  }

  return (
    <div className="pm-license-adopt">
      <p className="pm-license-notice" role="note">
        {ui.adopt.ndNote}
      </p>

      {hasCopyrightPlaceholders ? (
        <div className="pm-license-form">
          <label className="pm-license-field">
            <span>{ui.adopt.yearLabel}</span>
            <input
              type="text"
              value={year}
              onChange={(event) => {
                setYear(event.target.value);
              }}
              maxLength={32}
            />
          </label>
          <label className="pm-license-field">
            <span>{ui.adopt.holderLabel}</span>
            <input
              type="text"
              value={holder}
              onChange={(event) => {
                setHolder(event.target.value);
              }}
              maxLength={120}
            />
          </label>
        </div>
      ) : null}

      {spdxOrLater ? (
        <div className="pm-license-lang-switch" role="group">
          <button
            type="button"
            className={
              spdxMode === "only"
                ? "pm-license-btn pm-license-btn-active"
                : "pm-license-btn"
            }
            onClick={() => {
              setSpdxMode("only");
            }}
          >
            <code>{spdx}</code>
          </button>
          <button
            type="button"
            className={
              spdxMode === "or-later"
                ? "pm-license-btn pm-license-btn-active"
                : "pm-license-btn"
            }
            onClick={() => {
              setSpdxMode("or-later");
            }}
          >
            <code>{spdxOrLater}</code>
          </button>
        </div>
      ) : null}

      <section className="pm-license-block">
        <div className="pm-license-block-head">
          <h2>{ui.adopt.licenseFileHeading}</h2>
          <button
            type="button"
            className="pm-license-btn"
            onClick={() => copy("license", filledLicense)}
          >
            {copied === "license" ? ui.actions.copied : ui.actions.copyText}
          </button>
        </div>
        <pre className="pm-license-pre" lang="en-US">
          <code>{filledLicense}</code>
        </pre>
      </section>

      <section className="pm-license-block">
        <div className="pm-license-block-head">
          <h2>{ui.adopt.spdxHeadersHeading}</h2>
          <button
            type="button"
            className="pm-license-btn"
            onClick={() => copy("headers", spdxHeaders)}
          >
            {copied === "headers" ? ui.actions.copied : ui.actions.copySpdx}
          </button>
        </div>
        <pre className="pm-license-pre pm-license-pre-compact">
          <code>{spdxHeaders}</code>
        </pre>
      </section>

      <section className="pm-license-block">
        <h2>{ui.adopt.manifestsHeading}</h2>
        <pre className="pm-license-pre pm-license-pre-compact">
          <code>{manifests}</code>
        </pre>
      </section>
    </div>
  );
}
