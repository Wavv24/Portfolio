import { WaveTouch } from "./WaveTouch";

// Join two identical periods in one path to avoid hairlines between SVG fills.
// Each crest and trough has a horizontal tangent, including the loop point.
function Swell({ layer, start, points }: { layer: string; start: number; points: [number, number][] }) {
  let curve = `M0 ${start}`;
  let x = 0, y = start;
  for (const offset of [0, 1000]) {
    for (const [position, height] of points) {
      const next = position + offset;
      const reach = (next - x) * .45;
      curve += ` C${x + reach} ${y} ${next - reach} ${height} ${next} ${height}`;
      x = next;
      y = height;
    }
  }
  return (
    <svg className={`swell ${layer}`} viewBox="0 0 2000 120" preserveAspectRatio="none" fill="currentColor" aria-hidden="true">
      <path d={`${curve} V121 H0 Z`} />
      <path d={curve} fill="none" stroke="var(--crest, none)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function Tides({ accent = false, interactive = false }: { accent?: boolean; interactive?: boolean }) {
  return (
    <div className={accent ? "tides accent-tides" : "tides"} aria-hidden={interactive ? undefined : true}>
      <Swell layer="far" start={23} points={[[210,7],[448,34],[702,10],[1000,23]]} />
      <Swell layer="mid" start={42} points={[[274,61],[525,28],[785,51],[1000,42]]} />
      <Swell layer="near" start={78} points={[[293,41],[605,89],[817,54],[1000,78]]} />
      <Swell layer="shore" start={99} points={[[244,78],[476,108],[776,69],[1000,99]]} />
      {interactive && <WaveTouch />}
    </div>
  );
}

export function PalmCrown() {
  return (
    <g className="palm-crown">
      <path d="M0 1C-32-9-61 4-85 37Q-63 22-49 21L-39 13L-42 20L-26 15L-23 10L-22 14Q-11 8 0 1Z" />
      <path d="M0 2Q-33 7-43 64L-30 45L-28 33L-26 39L-17 29L-16 18L-13 24Z" />
      <path d="M1 2Q-18-40-78-26L-55-21L-44-24L-49-19L-34-15L-27-18L-29-13Q-16-10 1 2Z" />
      <path d="M0 1Q-23-27-2-56L-5-34L-10-30L-5-31L-5-18L-8-14L-4-15Z" />
      <path d="M0 1Q12-44 66-44Q47-35 43-29L33-29L38-26L24-16L16-16L19-12Z" />
      <path d="M0 1Q40-23 86 19L55 10L45 2L47 9L36 7L27 0L29 6Z" />
      <path d="M0 1Q47 0 47 55L36 38L34 28L31 33L24 24L22 16L20 21Z" />
      <path d="M0 1Q17 15 8 45L4 30L5 23L2 25Z" />
      <circle cx="-2" cy="4" r="5" /><circle cx="5" cy="5" r="4" />
    </g>
  );
}

export function Island() {
  return (
    <svg className="island" viewBox="0 0 460 200" fill="currentColor" aria-hidden="true">
      <g fill="var(--distant-palm)">
        <path d="M384 122Q380 64 404 41Q384 76 395 122Z" />
        <g transform="translate(402 44) scale(.64) rotate(17)"><PalmCrown /></g>
      </g>
      <path d="M258 149Q252 83 181 59Q236 87 238 153Z" />
      <g transform="translate(182 59) rotate(-13)"><PalmCrown /></g>
      <path d="M258 145Q272 90 310 78Q281 94 271 145Z" />
      <g transform="translate(310 78) scale(-.67 .67) rotate(-8)"><PalmCrown /></g>
      <path d="M0 200Q72 153 127 159Q185 160 207 146L186 133L217 140L209 125L230 141Q279 126 305 132Q326 110 351 117L331 103L359 110L361 98L377 111Q423 93 460 97V200Z" />
    </svg>
  );
}

export function Horizon() {
  return (
    <svg className="sunset" viewBox="0 0 520 240" fill="none" aria-hidden="true">
      <g className="moon">
        <circle cx="260" cy="72" r="71" fill="#9cdefb" opacity=".06" />
        <circle cx="260" cy="72" r="60" fill="#a9e3ff" opacity=".12" />
        <circle cx="260" cy="72" r="51" fill="#d5edee" />
        <circle cx="256" cy="68" r="46" fill="#fff6d8" />
        <g fill="#e9dcbd" opacity=".67">
          <circle cx="227" cy="65" r="7" /><circle cx="237" cy="49" r="4" />
          <circle cx="239" cy="68" r="2" /><circle cx="275" cy="94" r="8" />
          <circle cx="263" cy="101" r="3" /><circle cx="282" cy="84" r="3" />
        </g>
        <path stroke="#98dbef" opacity=".52" strokeWidth="2" strokeLinecap="round" d="M124 92h55m-15 6h62m-27 6h33m68-21h45m-29 6h82m17 0h22" />
      </g>
      <g className="night-stars" fill="#e4f7ff">
        <path d="m109 30 1.5 6 5.5 2-5.5 1.5-1.5 6.5-1.6-6.5L102 38l5.4-2ZM364 16l1.5 5 4.5 1.5-4.5 1.5-1.5 5-1.5-5-4.5-1.5 4.5-1.5Zm76 33 1 4 4 1-4 1-1 4-1-4-4-1 4-1Z" />
        <path d="M29 76h.2m41-59h.4m79 46h.2m18-42h.4m154 27h.4m93-27h.2m77 44h.4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      <g className="day-sky">
        <g className="sun">
          <path fill="#f38b72" d="M171 85a94 94 0 0 1 178 0Z" />
          <path fill="#f69d67" d="M169.5 90h181a94 94 0 0 1 3 16h-187a94 94 0 0 1 3-16Z" />
          <path fill="#f5b65e" d="M166 111h188v13H166Z" />
          <path fill="#f5ce72" d="M167 130h186l-9 34H176Z" />
          <path stroke="#edba69" strokeWidth="2.5" strokeLinecap="round" d="m146 77-14-5m34-28-22-18m58-16 6 11m104 0 6-11m35 35 20-17m2 49 16-6" />
        </g>
        <g className="flock" stroke="var(--cream)" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
          <path className="gulls" d="M41 44q14-3 24 7 5-14 23-16M93 63q9-2 16 6 7-10 17-9M10 80q10-3 17 4 5-10 14-11" />
        </g>
        <path stroke="#578d84" strokeWidth="2" strokeLinecap="round" d="M66 103h56m-19-6h46m219-3h51m-13 6h60m-5-28h34" />
      </g>
    </svg>
  );
}

export function Moonlight() {
  return (
    <svg className="moonlight" viewBox="0 0 260 100" preserveAspectRatio="none" fill="none" strokeLinecap="round" aria-hidden="true">
      <g stroke="#b5f3ff" strokeWidth="2" opacity=".68">
        <path d="M70 7h26m15 0h49m9 0h22M52 19h64m39 0h33m10 0h10M68 38h39m45 0h28m23 0h20M18 60h29m12 0h31m75 0h34M97 85h24m46 0h34" />
        <path d="M106 13h75M61 26h22m24 0h73m13 0h14M21 46h50m69 0h43m5 0h20M48 69h31m9 0h50m68 0h24M55 93h26m40 0h25" />
      </g>
      <g stroke="#fff7db" strokeWidth="3">
        <path d="M95 4h68M86 16h31m6 0h16M104 23h54M78 35h19m11 0h39M122 54h43M90 65h26M115 78h22" />
        <path d="M112 9h49M126 29h42M98 42h68m15 0h8M85 50h37M133 62h20M54 73h23m66 0h31" />
      </g>
    </svg>
  );
}

export function Shoreline() {
  return (
    <div className="coast" id="coast" data-ambient="">
      <div className="sky" aria-hidden="true"><Horizon /></div>
      <Tides interactive />
      <Island />
      <Moonlight />
      <svg className="sun-path" viewBox="0 0 180 72" stroke="#ffd28c" strokeLinecap="round" fill="none" aria-hidden="true">
        <path strokeWidth="3" d="M12 5h27m6 0h79m12 0h13M57 18h83m7 0h17M41 33h42m6 0h20" />
        <path strokeWidth="2" d="M22 12h52m25 0h27M22 25h15m13 0h49M80 41h43m-77 9h39m4 0h10M78 62h25" />
      </svg>
    </div>
  );
}

export function Offbeat() {
  return <span className="offbeat" aria-hidden="true">{Array.from({ length: 13 }, (_, i) => <i key={i} />)}</span>;
}

export function Rhythm() {
  return (
    <svg className="rhythm" width="160" height="18" viewBox="0 0 160 18" aria-hidden="true" fill="none" strokeWidth="3" strokeLinecap="round">
      {["var(--coral)", "var(--gold)", "var(--leaf)"].map((color, index) => (
        <path key={color} stroke={color} d={`M2 ${5 + index * 4} Q20 ${-1 + index * 4} 40 ${5 + index * 4} T80 ${5 + index * 4}T120 ${5 + index * 4}T158 ${5 + index * 4}`} pathLength="1" />
      ))}
    </svg>
  );
}

export function Vinyl() {
  return (
    <svg className="vinyl" width="48" height="48" viewBox="0 0 80 80" aria-hidden="true">
      <circle cx="40" cy="40" r="39" fill="#091e22" stroke="#6e9284" strokeWidth="1.5" />
      {[22, 26, 30, 34].map(r => <circle key={r} cx="40" cy="40" r={r} stroke="#355659" fill="none" />)}
      <path d="M10 20A36 36 0 0 1 28 6L34 21Q26 23 23 29ZM70 60A36 36 0 0 1 52 74L46 59Q54 57 57 51Z" fill="#f4e3bc" opacity=".28" />
      <circle cx="40" cy="40" r="17" fill="var(--gold)" />
      <path fill="var(--coral)" d="M24 34a17 17 0 0 1 32 0Z" />
      <path fill="var(--leaf)" d="M24 46a17 17 0 0 0 32 0Z" />
      <circle cx="40" cy="40" r="3.4" fill="var(--ground)" />
    </svg>
  );
}

export function Notes() {
  return (
    <svg className="notes" viewBox="0 0 100 100" aria-hidden="true">
      <path fill="#23745d" d="M11 51v19a7 5 0 1 0 4 5V59q12 8 10 1Z" />
      <path fill="#c8523c" d="M32 17v25a7 5 0 1 0 4 5V25l21-4v15a7 5 0 1 0 4 5V11Z" />
      <path fill="#b87b18" d="M76 52v18a7 5 0 1 0 4 5V60q11 7 9 1Z" />
    </svg>
  );
}
