"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { schoolLogos, type School } from "@/lib/profile";
import type { SchoolLogoController } from "./school-logo-scene";

export function SchoolLogo3D({ school }: { school: School }) {
  const logo = schoolLogos[school];
  const container = useRef<HTMLDivElement>(null);
  const scene = useRef<SchoolLogoController | null>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const host = container.current;
    if (!host || !("IntersectionObserver" in window)) return;
    let cancelled = false;
    const observer = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting || cancelled) return;
      observer.disconnect();
      try {
        const { createSchoolLogoScene } = await import("./school-logo-scene");
        if (cancelled) return;
        const controller = await createSchoolLogoScene(host, school);
        if (cancelled) { controller.dispose(); return; }
        scene.current = controller;
        setReady(true);
      } catch {
        // The school seal remains visible without WebGL.
        if (!cancelled) setReady(false);
      }
    }, { rootMargin: "480px" });
    observer.observe(host);
    return () => {
      cancelled = true;
      observer.disconnect();
      scene.current?.dispose();
      scene.current = null;
    };
  }, [school]);

  const handleMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (drag.current) {
      scene.current?.drag((event.clientX - drag.current.x) * 0.022, (event.clientY - drag.current.y) * 0.015);
      drag.current = { x: event.clientX, y: event.clientY };
      return;
    }
    if (!ready || event.pointerType === "touch") return;
    const box = event.currentTarget.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const x = ((event.clientX - box.left) / box.width) * 2 - 1;
    const y = ((event.clientY - box.top) / box.height) * 2 - 1;
    scene.current?.hover(Math.max(-1, Math.min(1, x)), Math.max(-1, Math.min(1, y)));
  };

  const endDrag = () => {
    if (!drag.current) return;
    drag.current = null;
    scene.current?.endDrag();
  };

  return (
    <div
      className="school-logo"
      data-school={school}
      role="group"
      aria-label={ready ? `Interactive 3D ${logo.name} logo` : undefined}
      aria-describedby={ready ? `${school}-logo-help` : undefined}
      tabIndex={ready ? 0 : -1}
      aria-keyshortcuts={ready ? "ArrowLeft ArrowRight ArrowUp ArrowDown Home" : undefined}
      onKeyDown={event => {
        const direction: Record<string, [number, number]> = {
          ArrowLeft: [-0.35, 0],
          ArrowRight: [0.35, 0],
          ArrowUp: [0, -0.18],
          ArrowDown: [0, 0.18],
        };
        if (direction[event.key]) { event.preventDefault(); scene.current?.turn(...direction[event.key]); }
        if (event.key === "Home") { event.preventDefault(); scene.current?.reset(); }
      }}
      onPointerDown={event => {
        if (!ready || !event.isPrimary || event.button !== 0) return;
        drag.current = { x: event.clientX, y: event.clientY };
        event.currentTarget.setPointerCapture(event.pointerId);
        scene.current?.startDrag();
      }}
      onPointerMove={handleMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onLostPointerCapture={endDrag}
      onPointerLeave={() => { if (!drag.current) scene.current?.hover(0, 0); }}
      onDoubleClick={() => scene.current?.reset()}
    >
      <div className="school-logo-canvas" ref={container} />
      {ready ? (
        <span id={`${school}-logo-help`} className="sr-only">
          Drag to spin the emblem, or use the arrow keys. Double-click or press Home to reset.
        </span>
      ) : (
        <span className="school-logo-print">
          <Image src={logo.src} width={116} height={116} alt={`${logo.name} logo`} unoptimized />
        </span>
      )}
    </div>
  );
}
