"use client";

import { useEffect, useState } from "react";
import { Horizon, Island, Moonlight, Tides, Vinyl } from "./Island";
import { Wavv } from "./Wavv";
import { WaveTouch } from "./WaveTouch";

export function Opening() {
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const dismiss = () => setDismissed(true);
    if (reduced.matches || window.location.hash || window.scrollY) {
      dismiss();
      return;
    }
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Tab") dismiss();
    };
    const controller = new AbortController();
    const options = { signal: controller.signal, passive: true };
    reduced.addEventListener("change", dismiss, options);
    window.addEventListener("keydown", key, options);
    window.addEventListener("scroll", dismiss, options);
    window.addEventListener("hashchange", dismiss, options);
    return () => controller.abort();
  }, [dismissed]);

  if (dismissed) return null;
  return (
    <div className="portfolio-intro" onAnimationEnd={event => {
      if (event.target === event.currentTarget) setDismissed(true);
    }}>
      <div className="opening-scene" aria-hidden="true">
        <div className="opening-title">
          <p>Kumusta, I’m</p>
          <div><span>R<Vinyl />nan</span> <span>Antoque</span></div>
        </div>
        <Horizon />
        <Island />
        <Tides />
        <Moonlight />
        <div className="opening-ride">
          <svg className="wake" viewBox="0 0 180 34" fill="none" stroke="var(--cream)" strokeLinecap="round">
            <path strokeWidth="3" d="M4 18q26-6 55 0t54 0t59-1" />
            <path strokeWidth="2" d="M36 10q14-3 30 0m25 16q10 2 36-2m-13-14q14-3 29-1" />
          </svg>
          <Wavv surfing />
        </div>
      </div>
      <div className="opening-edge" aria-hidden="true"><Tides accent /></div>
      <WaveTouch />
      <button type="button" data-sound="hello" className="skip-intro" onClick={() => setDismissed(true)}>
        Skip intro <span aria-hidden="true">→</span>
      </button>
    </div>
  );
}
