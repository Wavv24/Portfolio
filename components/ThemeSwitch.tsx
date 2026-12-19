"use client";

import { useEffect, useState } from "react";

export function ThemeSwitch() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    setDark(document.documentElement.dataset.theme === "dark");
  }, []);

  function toggle() {
    const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    setDark(theme === "dark");
    try {
      localStorage.setItem("ronan:theme", theme);
    } catch { /* Switching still works when the browser blocks storage. */ }
  }

  return (
    <button type="button" className="theme-toggle" role="switch" aria-label="Dark mode"
      aria-checked={dark} title={dark ? "Switch to light mode" : "Switch to dark mode"} onClick={toggle} data-sound="tap">
      <span aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <circle cx="12" cy="12" r="5" />
          <path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M10 2a10.2 10.2 0 1 0 12 13A9.5 9.5 0 0 1 10 2Z" />
          <path d="m17 2 1.2 3.7L22 7l-3.8 1.3L17 12l-1.3-3.7L12 7l3.7-1.3Z" />
        </svg>
      </span>
    </button>
  );
}
