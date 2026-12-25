// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import type { Locale } from "@/lib/localization";

/**
 * The notice on account., console. and the OAuth pages: Progmasoft stopped
 * accepting new accounts on 2026-12-20; existing accounts keep working, and the
 * Console and OAuth sign-in end on 2027-08-15.
 */
export const accountNotice: Record<Locale, { title: string; text: string }> = {
  "fr-FR": {
    title: "Plus de nouveaux comptes",
    text: "Progmasoft n’accepte plus de nouveaux comptes. Les comptes existants continuent de fonctionner ; la Console et la connexion avec Progmasoft fonctionnent jusqu’au 15 août 2027.",
  },
  "en-US": {
    title: "No new accounts",
    text: "Progmasoft no longer accepts new accounts. Existing accounts keep working; the Console and signing in with Progmasoft work until August 15, 2027.",
  },
  "de-DE": {
    title: "Keine neuen Konten",
    text: "Progmasoft nimmt keine neuen Konten mehr an. Bestehende Konten funktionieren weiter; die Console und die Anmeldung mit Progmasoft funktionieren bis zum 15. August 2027.",
  },
  "en-AU": {
    title: "No new accounts",
    text: "Progmasoft no longer accepts new accounts. Existing accounts keep working; the Console and signing in with Progmasoft work until 15 August 2027.",
  },
  "ru-RU": {
    title: "Новые учётные записи не создаются",
    text: "Progmasoft больше не принимает новые учётные записи. Существующие учётные записи продолжают работать; Console и вход через Progmasoft работают до 15 августа 2027 года.",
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
