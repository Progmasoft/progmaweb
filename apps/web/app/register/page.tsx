// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import type { Metadata } from "next";
import Link from "next/link";
import { AccountShell } from "@/components/AccountShell";
import { accountNotice } from "@/components/AccountNotice";
import { getLocale } from "@/lib/locale.server";
import { getMessages } from "@/lib/localization";

export async function generateMetadata(): Promise<Metadata> {
  const { metadata } = getMessages(await getLocale());
  return {
    title: metadata.registerTitle,
    robots: { index: false, follow: false },
  };
}

/**
 * Progmasoft stopped accepting new accounts on 2026-12-20: the page keeps its
 * address, for old links and for Google sign-ins of unknown accounts, and says
 * so instead of offering a form. The notice above it says the same.
 */
export default async function RegisterPage() {
  const locale = await getLocale();
  const { account, navigation } = getMessages(locale);
  return (
    <AccountShell
      eyebrow={account.registerEyebrow}
      title={accountNotice[locale].title}
      description={accountNotice[locale].text}
      locale={locale}
    >
      <div className="auth-form">
        <Link className="button auth-submit" href="/login">
          {navigation.signIn}
        </Link>
      </div>
    </AccountShell>
  );
}
