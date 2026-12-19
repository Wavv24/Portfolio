"use client";

import { useState } from "react";
import { Offbeat, Vinyl } from "./Island";

export function MusicControl() {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const toggle = () => {
    setLoaded(false);
    setOpen(!open);
  };
  return <div className="music-control" data-ambient="">
    <button type="button" className="music-toggle" aria-label="Music / Counterfeit Love" aria-expanded={open} aria-controls="music-panel" onClick={toggle}>
      <Vinyl />
      <span>Counterfeit Love<small>Rebelution</small></span>
      <Offbeat />
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className={open ? "chevron open" : "chevron"}><path d="m3 6 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
    </button>
    {open && <div id="music-panel" className="music-panel">
      {loaded ? <iframe src="https://open.spotify.com/embed/track/4SKsXuBZQXNH870Zp6TvYI?theme=0" title="Play Counterfeit Love by Rebelution on Spotify" allow="encrypted-media; fullscreen; picture-in-picture" loading="lazy" /> : <button type="button" className="button primary" onClick={() => setLoaded(true)}>Play · Counterfeit Love</button>}
      <a href="https://open.spotify.com/track/4SKsXuBZQXNH870Zp6TvYI" target="_blank" rel="noopener noreferrer">Open in Spotify</a>
    </div>}
  </div>;
}
