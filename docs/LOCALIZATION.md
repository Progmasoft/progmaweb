<!-- SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com> -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# Localization

Every page of Progmaweb is published in the languages below, in the order the language menu lists them. All of them
live in `apps/web/lib/localization.ts`.

| Locale | Language |
| --- | --- |
| `fr-FR` | French |
| `en-US` | English (United States) |
| `de-DE` | German |
| `en-AU` | English (Australia) |
| `ru-RU` | Russian |

`pt-BR`, `ko-KR` and `zu-ZA` follow, one language per change; the order of the menu is then `fr-FR`, `en-US`,
`pt-BR`, `de-DE`, `ko-KR`, `zu-ZA`, `en-AU`, `ru-RU`.

en-AU is written in Australian spelling (`-ise`, `licence` as the noun) and otherwise says what en-US says.

Hebrew (`he-IL`) was published until 2026-11-18 and is retired. A link that still asks for it with `?lang=he-IL` is
redirected for good (308) to the address without the parameter, and the cookie is set to `fr-FR`, the fallback. A browser that
prefers Hebrew gets the fallback.

A page has one URL in every language. There are no language-specific paths and no `hreflang` alternatives, because a
language is a preference of the visitor, not a second address of the page.

## How a page picks its language

For each request the server decides in this order (`apps/web/lib/locale.server.ts`):

1. **The visitor's choice.** A valid `progmasoft_locale` cookie always wins.
2. **The browser.** Without that cookie the browser's first preference decides: the range of the `Accept-Language`
   header with the highest quality, the order of the header breaking ties. If that range is a published locale, such as
   `en-AU`, the page is in it. Otherwise, if its primary language is published, the page is in that language, so
   `de-AT` selects German and `en-GB` American English. If not, the page is in the fallback, even when a published
   language comes later in the header.
3. **The fallback.** A browser whose first preference is not published, or that sends no `Accept-Language` at all, gets
   `fr-FR`.

Examples of the negotiation:

| `Accept-Language` | Page language |
| --- | --- |
| `fr-CA,fr;q=0.9,en;q=0.8` | French |
| `de-AT,de;q=0.9` | German |
| `en-AU,en;q=0.9` | Australian English |
| `en-GB,en;q=0.9` | American English |
| `tr-TR,tr;q=0.9,de;q=0.5` | French, the fallback: the first preference, Turkish, is not published |
| `tr-TR,tr;q=0.9,en-US;q=0.8` | French, for the same reason |
| `tr-TR,tr;q=0.9` | French, the fallback |
| `en;q=0.3,ru;q=0.9` | Russian; quality decides, not position |
| absent | French, the fallback |

The header comes from the browser and is not trusted: only its first 1024 characters are read, and a malformed or
zero quality never selects a language.

## How a visitor changes the language

The language menu in the header calls the server action `selectLocale` (`apps/web/lib/locale.actions.ts`). The action
stores the cookie, and Next.js renders the current route again and applies the result in place. Nothing is reloaded:
scroll position, theme and form input stay as they are.

A link can carry the same choice as `?lang=<locale>`. The proxy stores the cookie and redirects to the URL without the
parameter, so a preference never becomes a second indexed address. The menu falls back to this link when the action
cannot reach the server.

A value that is not a published locale is ignored in both paths.

## The language cookie

| Attribute | Value |
| --- | --- |
| Name | `progmasoft_locale` |
| Domain | `.progmasoft.com` on production hosts, so the choice follows the visitor to the other Progmasoft hosts; host-only elsewhere |
| Lifetime | one year |
| Flags | `HttpOnly`, `SameSite=Lax`, and `Secure` over TLS |

Both paths write the cookie through `localeCookieOptions`. Two writers with different attributes would leave two
cookies behind, one shadowing the other.

## Message tree

`messages` holds one tree per locale with identical shape. Pages and components read it through
`getMessages(locale)`; there is no lookup by string key and no fallback from one language to another, so a missing
message is a type error or a failing test rather than an English sentence on a German page.

The tests in `apps/web/tests/localization.test.mjs` enforce that

- every locale has exactly the keys and array lengths of `en-US`, with no empty string;
- every locale has a name in its own language for the menu;
- negotiation and cookie attributes behave as described above.

## Adding a language

1. Add the locale to `supportedLocales`, its own name to `localeNames`, and its primary language to
   `localeByLanguage`.
2. Every published language is written left to right. A language written right to left needs rules for the direction
   of its text first.
3. Add a complete message tree. Copy the `en-US` tree and translate every string; keep product names and technical
   identifiers such as `BUILD.kts` unchanged.
4. Extend the tests: the list of published locales and a negotiation case for the new language.
5. Run `pnpm check`, `pnpm test`, `pnpm lint` and `pnpm build`, then read every page in the new language in a
   browser, in both themes and at a narrow width.

Have a native speaker read the text before it is published. The French text has not had that review yet; see
[Known limitations](LIMITATIONS.md).

## Policies in a language added later

The current version of the Privacy Policy and the Security Policy exists in every published language. A version
published before a language was added is not translated afterwards: in that language its page shows the French text,
which prevails over every translation, and says so above it (`hasPolicyLanguage` and `getPolicyMessages` in
`apps/web/lib/policy-messages.ts`).
