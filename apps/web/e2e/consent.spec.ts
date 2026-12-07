// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import { expect, test, type Page } from "@playwright/test";

// These tests start without an answer to the analytics prompt.
test.use({ storageState: { cookies: [], origins: [] } });

/** Every request to Google, answered empty so nothing leaves the test. */
async function watchGoogle(page: Page): Promise<string[]> {
  const requests: string[] = [];
  const google = (url: URL) =>
    ["googletagmanager.com", "google-analytics.com", "analytics.google.com"].some(
      (domain) => url.hostname === domain || url.hostname.endsWith(`.${domain}`),
    );
  await page.route(google, async (route) => {
    requests.push(route.request().url());
    await route.fulfill({ status: 200, contentType: "text/javascript", body: "" });
  });
  return requests;
}

async function answer(page: Page) {
  const cookies = await page.context().cookies("http://progmasoft.com/");
  return cookies.find((cookie) => cookie.name === "progmasoft_consent")?.value;
}

test("nothing reaches Google before the visitor answers, nor after a refusal", async ({ page }) => {
  const google = await watchGoogle(page);
  await page.goto("http://progmasoft.com/");
  const prompt = page.getByRole("dialog");
  await expect(prompt).toBeVisible();
  // The first visit offers the theme and the language as well.
  await expect(prompt.locator(".consent-preferences")).toBeVisible();
  await page.waitForTimeout(500);
  expect(google).toStrictEqual([]);

  const buttons = prompt.locator(".consent-button");
  await expect(buttons).toHaveCount(2);
  await buttons.first().click();
  await expect(prompt).toBeHidden();
  expect(await answer(page)).toBe("denied");

  await page.goto("http://product.progmasoft.com/");
  await expect(page.getByRole("dialog")).toBeHidden();
  await page.waitForTimeout(500);
  expect(google).toStrictEqual([]);
});

test("an acceptance loads the container, and the footer link takes it back", async ({ page }) => {
  const google = await watchGoogle(page);
  await page.goto("http://progmasoft.com/");
  await page.getByRole("dialog").locator(".consent-button").last().click();
  await expect.poll(() => google.some((url) => url.includes("gtm.js?id=GTM-"))).toBe(true);
  expect(await answer(page)).toBe("granted");

  // Another host shares the answer and loads the container without asking.
  google.length = 0;
  await page.goto("http://news.progmasoft.com/");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect.poll(() => google.length).toBeGreaterThan(0);

  // The footer link opens the prompt again; a refusal stops the measuring.
  await page.locator(".footer-link-button").click();
  const prompt = page.getByRole("dialog");
  await expect(prompt).toBeVisible();
  await expect(prompt.locator(".consent-preferences")).toBeHidden();
  await prompt.locator(".consent-button").first().click();
  await page.waitForLoadState("load");
  expect(await answer(page)).toBe("denied");
  google.length = 0;
  await page.goto("http://progmasoft.com/");
  await page.waitForTimeout(500);
  expect(google).toStrictEqual([]);
});

test("the hosts where people sign in never ask and never load Google", async ({ page }) => {
  const google = await watchGoogle(page);
  for (const address of ["http://account.progmasoft.com/login", "http://console.progmasoft.com/"]) {
    await page.goto(address);
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(page.locator(".footer-link-button")).toHaveCount(0);
  }
  await page.waitForTimeout(500);
  expect(google).toStrictEqual([]);
});

for (const locale of ["fr-FR", "en-US", "de-DE", "en-AU", "ru-RU"]) {
  test(`the answers fit their buttons in ${locale}`, async ({ page, context }) => {
    await context.addCookies([
      { name: "progmasoft_locale", value: locale, domain: ".progmasoft.com", path: "/" },
    ]);
    await watchGoogle(page);
    await page.goto("http://progmasoft.com/");
    const buttons = page.getByRole("dialog").locator(".consent-button");
    await expect(buttons).toHaveCount(2);
    const overflowing = await buttons.evaluateAll((elements) =>
      elements
        .map((element) => {
          const style = getComputedStyle(element);
          const inner =
            element.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
          const range = document.createRange();
          range.selectNodeContents(element);
          const text = range.getBoundingClientRect().width;
          return text > inner + 0.5 ? `${element.textContent} ${text.toFixed(1)} > ${inner.toFixed(1)}` : "";
        })
        .filter(Boolean),
    );
    expect(overflowing).toStrictEqual([]);

    const box = await page.getByRole("dialog").boundingBox();
    expect(box).not.toBeNull();
    // The compact bar must stay well under a third of the viewport height.
    const viewportHeight = page.viewportSize()?.height ?? 800;
    expect(box!.height).toBeLessThan(viewportHeight * 0.35);
  });
}

test("revoking consent in one tab immediately stops analytics in another open tab", async ({ context }) => {
  const tab1 = await context.newPage();
  const tab2 = await context.newPage();
  const google1 = await watchGoogle(tab1);
  const google2 = await watchGoogle(tab2);

  await tab1.goto("http://progmasoft.com/");
  await tab1.getByRole("dialog").locator(".consent-button").last().click();
  await expect.poll(() => google1.some((url) => url.includes("gtm.js?id=GTM-"))).toBe(true);

  await tab2.goto("http://progmasoft.com/");
  await expect.poll(() => google2.some((url) => url.includes("gtm.js?id=GTM-"))).toBe(true);

  // Revoke in tab1; tab2 receives the BroadcastChannel message and reloads without GTM.
  const tab2Reloaded = tab2.waitForEvent("load");
  await tab1.locator(".footer-link-button").click();
  await tab1.getByRole("dialog").locator(".consent-button").first().click();
  await tab2Reloaded;
  expect(await answer(tab2)).toBe("denied");
});
