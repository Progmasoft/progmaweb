// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import type { PolicyMessages } from "../policies";

export const enUS: PolicyMessages = {
  versionLabel: "Version of",
  versionDate: "5 December 2026",
  seeAlso: "See also",
  privacy: {
    title: "Privacy Policy",
    description:
      "What Progmasoft keeps about you, why and on what basis, who else sees it, and what it never does with it.",
    sections: [
      {
        heading: "Who we are",
        paragraphs: [
          "Progmasoft is a non-commercial open-source project run by one person. It sells nothing and shows no advertising. It runs progmasoft.com, Progmasoft Account, Progmasoft Credentials, the Progmasoft Console and the Progmasoft product sites that link to this policy, and it decides what is done with the data described here. Write to support@progmasoft.com with any question about it.",
        ],
      },
      {
        heading: "What we process, why, and on what basis",
        paragraphs: [
          "Your account: your account name, your email address, and either a hash of your password or the identifier Google gives your Google identity; when the account was created; and which version of these policies you accepted and when. We need them to give you the account you asked for (GDPR article 6(1)(b), a contract). They are required to open an account: without them there is no account. We never keep your password itself.",
          "Your sessions: while you are signed in, a digest of your session token and the moment the session ends. The token itself exists only in your browser. Basis: the contract.",
          "Your applications: what you enter for an application you register in the Progmasoft Console. Basis: the contract.",
          "Audience measurement, only with your consent: on progmasoft.com, product.progmasoft.com, news.progmasoft.com and blog.progmasoft.com, and only after you accept, Google Analytics records which pages you open, including those you reach without the page reloading, how long you stay, your browser and operating system, your approximate location and the link you came from; and, as you use a page, when you scroll to its end, follow a link to another site, start or send a form (not what you type in it), play an embedded video, or download a file. It is loaded through Google Tag Manager, and Google's advertising features are switched off. It is never loaded on the sites where you sign in or manage your account or applications. Basis: your consent (article 6(1)(a)). You can withdraw it at any time with “Cookie settings” at the foot of the page; withdrawing does not make earlier measurement unlawful.",
          "Messages you send us: when you write to support@progmasoft.com, your address and what you write, so that we can answer. Basis: our legitimate interest in answering you (article 6(1)(f)).",
          "Notices of new policies: we write to account holders from noreply@progmasoft.com before a new version of these policies takes effect. Basis: our legitimate interest in keeping you informed.",
        ],
      },
      {
        heading: "Your IP address",
        paragraphs: [
          "We do not keep IP addresses with your account, with your sessions or in the access logs of our web servers. To slow down password guessing, the sign-in service counts requests per address for a few minutes, in our legitimate interest in keeping accounts safe; the count is held in memory and never written down. Google Analytics, when you accept it, does not store your IP address either: it uses it to estimate an approximate location and discards it.",
        ],
      },
      {
        heading: "We do not sell your data",
        paragraphs: [
          "We do not sell, rent or trade your data to anyone. We do not use it for advertising, we do not build a profile of you, and we make no decision about you by automated means.",
        ],
      },
      {
        heading: "Who else processes it",
        paragraphs: [
          "Hosting: our servers are rented from Hosting Dünyam Bilişim Teknolojileri Ticaret Limited Şirketi, whose server in Türkiye keeps the accounts, and from Contabo GmbH, whose server in a country of the European Union keeps our encrypted backups.",
          "Cloudflare, Inc. carries every request to our sites and protects them against attacks. To do that, it processes your IP address.",
          "Google LLC tells us the identifier and the email address of your Google identity if you sign in with Google, and nothing else of your Google account. It also runs Google Analytics, if you accepted it.",
        ],
      },
      {
        heading: "Data outside the European Union",
        paragraphs: [
          "Cloudflare and Google process data in the United States, under the EU-US Data Privacy Framework, which both have joined. The server that keeps the accounts is in Türkiye, for which the European Commission has made no adequacy decision; our backups are in the European Union.",
        ],
      },
      {
        heading: "How long we keep it",
        paragraphs: [
          "Account data is kept for as long as the account exists. Once an account is deleted, it remains in our encrypted backups for up to 12 months, and then it is gone.",
          "A session is removed once it has ended.",
          "Google Analytics keeps what it measured for 14 months; its cookies last at most 13 months. Your answer to the cookie prompt is kept for 6 months, after which we ask again.",
          "Messages to support@progmasoft.com are kept for up to 12 months after the last message of a conversation.",
        ],
      },
      {
        heading: "Cookies",
        paragraphs: [
          "Strictly necessary, and set without asking: the cookie of your session (up to 30 days); the short-lived cookies of Google sign-in and of Progmasoft Credentials; the cookies that remember your language and your theme (one year each); and the cookie that remembers your answer to the cookie prompt (6 months). None of them is used to track you.",
          "Only with your consent: the cookies of Google Analytics, _ga and _ga_ followed by the identifier of our property, for at most 13 months.",
        ],
      },
      {
        heading: "Your rights",
        paragraphs: [
          "You may ask to access the data we keep about you, to correct it, to erase it, to restrict its use, to object to its use, and to receive it in a portable form. You may withdraw your consent to audience measurement at any time. Under French law you may also give instructions about what happens to your data after your death. Write to support@progmasoft.com, from the address of your account when the request concerns an account. We answer within one month; when a request is complex we may need two more months, and we tell you so within the first month.",
          "You may also complain to the French data protection authority, the Commission nationale de l'informatique et des libertés (CNIL, www.cnil.fr), or to the authority of the country where you live.",
        ],
      },
      {
        heading: "Children",
        paragraphs: [
          "Our sites are not meant for children under 15, and we do not knowingly open accounts for them.",
        ],
      },
      {
        heading: "Languages",
        paragraphs: [
          "This policy is published in several languages. If they differ, the French text prevails.",
        ],
      },
      {
        heading: "Changes",
        paragraphs: [
          "A new version of this policy carries a new date on this page. We write to account holders at least 30 days before a new version takes effect when it reduces your rights or adds a new use of your data, and before it takes effect in every other case.",
        ],
      },
    ],
  },
  security: {
    title: "Security Policy",
    description:
      "How Progmasoft protects your account and connections, and how to report a weakness.",
    sections: [
      {
        heading: "Your account",
        paragraphs: [
          "A password has at least 12 characters and is stored only as a hash. Attempts to sign in are limited in rate.",
          "A session lasts at most 30 days and ends when you sign out. Its cookie cannot be read by scripts on the page and is sent only over HTTPS.",
        ],
      },
      {
        heading: "Connections",
        paragraphs: [
          "Every Progmasoft site is served only over HTTPS, and browsers are told to keep it that way (HSTS). Every page carries a Content Security Policy, which allows only the scripts the page itself names; on the sites where audience measurement runs, it also allows Google Tag Manager and Google Analytics, which load only after you accept them. The sites where you sign in allow no outside script.",
        ],
      },
      {
        heading: "What we ask of you",
        paragraphs: [
          "Choose a password you use nowhere else, sign in only on devices you trust, and sign out on a computer you share.",
        ],
      },
      {
        heading: "Reporting a weakness",
        paragraphs: [
          "If you find a security weakness in a Progmasoft site, product or package, write to support@progmasoft.com with what you found; https://progmasoft.com/.well-known/security.txt names the same address. Please give us time to fix it before you make it public, and do not read or change the data of other people while you test.",
          "We will not take legal action against anyone who reports a weakness to us in good faith and follows these rules. In France you may also report it to the national cybersecurity agency, ANSSI.",
        ],
      },
    ],
  },
};
