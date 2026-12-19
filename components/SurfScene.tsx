"use client";

import { useEffect, useRef } from "react";
import { drawSurf } from "./surf-drawing";
import { WaveTouch } from "./WaveTouch";

export function SurfScene() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext("2d");
    if (!element || !context) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, phase = 0, start: number | null = null, visible = false;
    let night = document.documentElement.dataset.theme === "dark";
    const draw = () => drawSurf(context, element.clientWidth, element.clientHeight, reduced.matches ? 0 : phase, night);
    const theme = new MutationObserver(() => {
      night = document.documentElement.dataset.theme === "dark";
      draw();
    });
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      element.width = Math.round(element.clientWidth * ratio);
      element.height = Math.round(element.clientHeight * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    };
    const animate = (time: number) => {
      start ??= time - phase * 4400;
      phase = ((time - start) % 4400) / 4400;
      draw();
      frame = requestAnimationFrame(animate);
    };
    const sync = () => {
      cancelAnimationFrame(frame); frame = 0; start = null;
      if (visible && !document.hidden && !reduced.matches) frame = requestAnimationFrame(animate);
      draw();
    };
    const size = new ResizeObserver(resize);
    const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    size.observe(element); visibility.observe(element); resize();
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(frame); size.disconnect(); visibility.disconnect(); theme.disconnect();
      reduced.removeEventListener("change", sync); document.removeEventListener("visibilitychange", sync);
    };
  }, []);
  return <div id="surf" className="surf-scene"><canvas ref={canvas} role="img" aria-label="An illustrated chicken surfing an ocean wave">An illustrated chicken surfing an ocean wave.</canvas><WaveTouch /></div>;
}
