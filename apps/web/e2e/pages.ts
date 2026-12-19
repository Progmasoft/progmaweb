// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

/** The public pages the layout tests open, one per kind of page on each host. */
export const layoutPages = [
  "progmasoft.com/",
  "progmasoft.com/privacy",
  "progmasoft.com/security",
  "progmasoft.com/privacy/2026-11-06",
  "progmasoft.com/privacy/2026-12-05",
  "progmasoft.com/legal",
  "account.progmasoft.com/",
  "account.progmasoft.com/login",
  "account.progmasoft.com/register",
  "console.progmasoft.com/",
  "news.progmasoft.com/",
  "news.progmasoft.com/tazel-0-2-0-shares-results-through-a-remote-cache",
] as const;

/** Every host name of the pages above. */
export const layoutHosts = [
  ...new Set(layoutPages.map((page) => page.slice(0, page.indexOf("/")))),
];
