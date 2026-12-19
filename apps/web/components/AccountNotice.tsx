// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import type { Locale } from "@/lib/localization";

/**
 * The notice on account., console. and the OAuth pages: Progmasoft stopped
 * accepting new accounts on 2026-12-20; existing accounts keep working.
 */
export const accountNotice: Record<Locale, { title: string; text: string }> = {
  "fr-FR": {
    title: "Plus de nouveaux comptes",
    text: "Progmasoft n’accepte plus de nouveaux comptes. Les comptes existants, la Console et la connexion avec Progmasoft continuent de fonctionner.",
  },
  "en-US": {
    title: "No new accounts",
    text: "Progmasoft no longer accepts new accounts. Existing accounts, the Console and signing in with Progmasoft keep working.",
  },
  "de-DE": {
    title: "Keine neuen Konten",
    text: "Progmasoft nimmt keine neuen Konten mehr an. Bestehende Konten, die Console und die Anmeldung mit Progmasoft funktionieren weiter.",
  },
  "en-AU": {
    title: "No new accounts",
    text: "Progmasoft no longer accepts new accounts. Existing accounts, the Console and signing in with Progmasoft keep working.",
  },
  "ru-RU": {
    title: "Новые учётные записи не создаются",
    text: "Progmasoft больше не принимает новые учётные записи. Существующие учётные записи, Console и вход через Progmasoft продолжают работать.",
  },
};

export function AccountNotice({ locale }: { locale: Locale }) {
  const notice = accountNotice[locale];
  return (
    <aside className="account-notice" role="note">
      <strong>{notice.title}</strong> {notice.text}
    </aside>
  );
}
