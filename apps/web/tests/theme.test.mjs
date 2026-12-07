// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import { expect, test } from "vitest";
import vm from "node:vm";
import { expireShadowingCookies } from "../lib/shared-cookies.ts";
import { themeBootstrap, themeCookie, themeFromCookies } from "../lib/theme.ts";

test("the theme comes from its cookie and nothing else", () => {
  expect(themeFromCookies("progmasoft_theme=dark")).toBe("dark");
  expect(themeFromCookies("a=1; progmasoft_theme=light; b=2")).toBe("light");
  expect(themeFromCookies("progmasoft_theme=blue")).toBe(undefined);
  expect(themeFromCookies("my_progmasoft_theme=dark")).toBe(undefined);
  expect(themeFromCookies("")).toBe(undefined);
});

test("the theme cookie is shared by the Progmasoft hosts and secure over HTTPS", () => {
  expect(themeCookie("dark", "product.progmasoft.com", true)).toBe(
    "progmasoft_theme=dark; Path=/; Max-Age=31536000; SameSite=Lax; Domain=.progmasoft.com; Secure",
  );
  expect(themeCookie("light", "progmasoft.com", false)).toBe(
    "progmasoft_theme=light; Path=/; Max-Age=31536000; SameSite=Lax; Domain=.progmasoft.com",
  );
  expect(themeCookie("light", "localhost", false)).toBe(
    "progmasoft_theme=light; Path=/; Max-Age=31536000; SameSite=Lax",
  );
  expect(themeCookie("dark", "notprogmasoft.com", true)).toBe(
    "progmasoft_theme=dark; Path=/; Max-Age=31536000; SameSite=Lax; Secure",
  );
});

/** Runs the bootstrap in a page with the given cookie, localStorage and address. */
function boot({
  cookie = "",
  stored = null,
  host = "account.progmasoft.com",
  protocol = "https:",
}) {
  const written = [];
  const root = { dataset: {}, style: {} };
  const document = {
    documentElement: root,
    get cookie() {
      return cookie;
    },
    set cookie(value) {
      written.push(value);
    },
  };
  const removed = [];
  const localStorage = {
    getItem: (name) => (name === "progmasoft_theme" ? stored : null),
    removeItem: (name) => {
      removed.push(name);
    },
  };
  vm.runInNewContext(themeBootstrap, {
    document,
    localStorage,
    location: { hostname: host, protocol },
  });
  return { theme: root.dataset.theme, scheme: root.style.colorScheme, written, removed };
}

test("the page starts in the theme of the cookie", () => {
  expect(boot({ cookie: "x=1; progmasoft_theme=dark" })).toStrictEqual({
    theme: "dark",
    scheme: "dark",
    written: [],
    removed: [],
  });
});

test("a choice of an earlier version moves from localStorage into the shared cookie and removes the stale entry", () => {
  const result = boot({ stored: "dark" });
  expect(result.theme).toBe("dark");
  expect(result.written).toStrictEqual([
    themeCookie("dark", "account.progmasoft.com", true),
  ]);
  expect(result.removed).toStrictEqual(["progmasoft_theme"]);
  expect(
    boot({ stored: "light", host: "localhost", protocol: "http:" }).written,
  ).toStrictEqual([themeCookie("light", "localhost", false)]);
});

test("the cookie wins over localStorage, cleans stale localStorage, and light is the default", () => {
  const withStale = boot({ cookie: "progmasoft_theme=light", stored: "dark" });
  expect(withStale.theme).toBe("light");
  expect(withStale.removed).toStrictEqual(["progmasoft_theme"]);
  expect(boot({}).theme).toBe("light");
  expect(boot({ stored: "blue" }).theme).toBe("light");
});

test("a host cookie that shadows a shared one is expired", () => {
  expect(
    expireShadowingCookies(
      "progmasoft_locale=en-US; progmasoft_locale=de-DE",
      true,
    ),
  ).toStrictEqual([
    "progmasoft_locale=; Path=/; Max-Age=0; SameSite=Lax; Secure",
  ]);
  expect(
    expireShadowingCookies(
      "progmasoft_theme=light; a=1; progmasoft_theme=dark",
      false,
    ),
  ).toStrictEqual(["progmasoft_theme=; Path=/; Max-Age=0; SameSite=Lax"]);
  expect(
    expireShadowingCookies(
      "progmasoft_locale=de-DE; progmasoft_theme=dark",
      true,
    ),
  ).toStrictEqual([]);
  expect(expireShadowingCookies("", true)).toStrictEqual([]);
});
