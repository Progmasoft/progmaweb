// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import { expect, test } from "@playwright/test";

test("a product's hero clip and its poster are served on the catalog host", async ({
  page,
}) => {
  await page.goto("http://product.progmasoft.com/tazel");
  const video = page.locator(".pm-hero-media video");
  await expect(video).toHaveAttribute(
    "poster",
    "/media/tazel-hero-poster.webp",
  );
  const files: [string, string][] = [
    ["/media/tazel-hero-poster.webp", "image/webp"],
    ["/media/tazel-hero.webm", "video/webm"],
    ["/media/tazel-hero.mp4", "video/mp4"],
  ];
  for (const [path, type] of files) {
    // From the page, so that the request reaches the local server as the
    // browser's host rules say.
    const answer = await page.evaluate(async (address) => {
      const response = await fetch(address, {
        headers: { Range: "bytes=0-0" },
      });
      return { ok: response.ok, type: response.headers.get("content-type") };
    }, path);
    expect(answer.ok, path).toBe(true);
    expect(answer.type, path).toContain(type);
  }
});

test("a product without a clip keeps the plain hero", async ({ page }) => {
  await page.goto("http://product.progmasoft.com/catch3");
  await expect(page.locator(".pm-hero-media")).toHaveCount(0);
});

test.describe("with less motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("the hero clip stays on its poster", async ({ page }) => {
    await page.goto("http://product.progmasoft.com/tazel");
    const video = page.locator(".pm-hero-media video");
    await expect(video).toBeAttached();
    expect(
      await video.evaluate((element: HTMLVideoElement) => element.paused),
    ).toBe(true);
  });
});
