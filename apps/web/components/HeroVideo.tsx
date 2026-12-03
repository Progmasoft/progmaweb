// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

"use client";

import { useEffect, useRef } from "react";

/**
 * A product's hero clip: silent, played once, then held on its last frame,
 * which is also its poster. Visitors who ask for less motion, and those
 * without JavaScript, see only that still frame.
 *
 * @param name The name of the clip's files under public/media/.
 */
export function HeroVideo({ name }: { name: string }) {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const element = video.current;
    if (
      !element ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    // A browser that refuses to play keeps showing the poster.
    element.play().catch(() => undefined);
  }, []);

  return (
    <figure className="pm-hero-media" aria-hidden="true">
      <video
        ref={video}
        muted
        playsInline
        preload="metadata"
        poster={`/media/${name}-poster.webp`}
        tabIndex={-1}
      >
        <source
          src={`/media/${name}.webm`}
          type='video/webm; codecs="av01.0.08M.10"'
        />
        <source src={`/media/${name}.mp4`} type="video/mp4" />
      </video>
    </figure>
  );
}
