import styles from "./PortfolioStack.module.css";

const tracks = [
  {
    title: "Frontend",
    tools: ["Next.js 16 (App Router)", "React 19", "TypeScript"],
    detail: "I use React components for each section. Next.js builds the page ahead of time, and TypeScript helps me catch mistakes as I code.",
  },
  {
    title: "Layout & styling",
    tools: ["HTML5", "CSS3", "CSS Modules"],
    detail: "I use semantic HTML for navigation and forms. CSS adapts the layout to different screens, and CSS Modules keep component styles separate.",
  },
  {
    title: "Wavv, my AI assistant",
    tools: ["Python (MicroPython)", "WebAssembly", "Web Workers", "Model2Vec (Potion Base 2M)"],
    detail: "Wavv runs Python in a background worker. A small AI model matches your questions to answers I wrote about my work. Your questions stay in your browser.",
  },
  {
    title: "Graphics & motion",
    tools: ["Three.js", "WebGL", "Canvas API", "SVG", "CSS keyframes"],
    detail: "Three.js and WebGL draw the neural garden. Canvas animates the surfing chicken, and CSS turns the reels on this SVG cassette.",
  },
  {
    title: "Contact & audio",
    tools: ["Formspree API", "Web Audio API", "Spotify Embed"],
    detail: "Formspree delivers messages to my inbox. I use Web Audio to give each track its own note. The Spotify player loads only when you press Play.",
  },
  {
    title: "Testing & deployment",
    tools: ["Playwright", "Git", "GitHub", "Vercel"],
    detail: "I check the site on desktop and mobile with Playwright, track changes with Git, share the code on GitHub and deploy it on Vercel.",
  },
];

function Reel() {
  return (
    <g className={styles.reel} data-reel="">
      <circle r="29" fill="var(--cream)" stroke="var(--ink)" strokeWidth="3" />
      <circle r="22" fill="none" stroke="var(--ink)" strokeWidth="2" strokeDasharray="16 7.04" />
      <circle r="16" fill="var(--ink)" />
      {[0, 60, 120, 180, 240, 300].map(angle => (
        <path key={angle} d="M-3-17h6v7h-6z" fill="var(--cream)" transform={`rotate(${angle})`} />
      ))}
    </g>
  );
}

function Cassette() {
  return (
    <svg className={styles.tape} viewBox="0 0 460 310" aria-hidden="true" fill="var(--ink)" strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <clipPath id="tape-label"><rect x="50" y="55" width="360" height="159" rx="11" /></clipPath>
      </defs>
      <g className={styles.shell}>
        <rect x="29" y="40" width="404" height="247" rx="18" stroke="var(--ink)" strokeWidth="5" />
        <rect x="28" y="31" width="404" height="247" rx="18" fill="#376561" stroke="var(--cream)" strokeWidth="3" />
        <rect x="45" y="50" width="370" height="170" rx="14" stroke="var(--ink)" strokeWidth="4" />
        <g clipPath="url(#tape-label)">
          <rect x="50" y="55" width="360" height="159" fill="var(--cream)" />
          <circle cx="358" cy="112" r="40" fill="var(--gold)" />
          <path d="M327 90h62m-70 10h78m-88 10h96" stroke="var(--cream)" strokeWidth="3" />
          <path d="M279 81q6-4 12 3 3-8 11-7m-2 16q5-3 9 2 3-6 9-5" fill="none" stroke="var(--ink)" strokeWidth="2.5" />
          <rect x="65" y="68" width="29" height="28" rx="5" />
          <text x="72" y="89" fontSize="20" fontWeight="700" fill="var(--cream)">A</text>
          <text x="107" y="93" className={styles.label}>Ronan’s mix</text>
          <path d="M66 104h195" stroke="var(--ink)" strokeWidth="2" />
          <path d="M50 116Q120 131 230 116T410 116V214H50Z" fill="var(--coral)" />
          <path d="M50 134Q120 149 230 134T410 134V214H50Z" fill="var(--gold)" />
          <path d="M50 152Q120 167 230 152T410 152V214H50Z" fill="var(--leaf)" />
          <path d="M50 170Q120 185 230 170T410 170V214H50Z" fill="var(--ground)" />
          <path d="M65 191h27m-27 6h42m247 0h40m-30-6h30" stroke="var(--cream)" strokeWidth="2" />
        </g>
        <rect x="99" y="113" width="262" height="84" rx="42" stroke="var(--cream)" strokeWidth="3" />
        <rect x="185" y="133" width="90" height="44" rx="6" fill="#437a74" />
        <path d="M185 133h25q7 22 0 44h-25Zm90 0h-13q-7 22 0 44h13Z" />
        <path d="M185 172h90" stroke="var(--coral)" strokeWidth="2" />
        <path d="M214 145v5m8-5v5m8-5v11m8-11v5m8-5v5" stroke="var(--cream)" strokeWidth="2" />
        <g transform="translate(142 155)"><Reel /></g>
        <g transform="translate(318 155)"><Reel /></g>
        <path d="M96 278l11-45q1-4 6-4h234q5 0 6 4l11 45Z" fill="var(--surface)" stroke="var(--ink)" strokeWidth="3" />
        <path d="M122 236h216M50 234h34m-34 7h34m292-7h34m-34 7h34" stroke="#79a096" strokeWidth="2" />
        <circle cx="133" cy="260" r="9" /><circle cx="327" cy="260" r="9" />
        <rect x="164" y="248" width="16" height="13" rx="3" /><rect x="280" y="248" width="16" height="13" rx="3" />
        {["42 45", "418 45", "42 264", "418 264", "230 258"].map(position => (
          <g key={position} transform={`translate(${position})`}>
            <circle r="6" fill="var(--cream)" stroke="var(--ink)" strokeWidth="2" />
            <path d="M-3 0h6M0-3v6" stroke="var(--ink)" strokeWidth="1.5" />
          </g>
        ))}
      </g>
    </svg>
  );
}

export function PortfolioStack() {
  return (
    <section id="tech-stack" className="wrap" aria-labelledby="stack-title">
      <div className={styles.stack} data-ambient="">
        <div className={styles.intro} data-scroll-reveal="copy">
          <h2 id="stack-title">This site’s tech stack.</h2>
          <p>Open a track to see how it works.</p>
          <Cassette />
          <a href="https://github.com/Wavv24/Portfolio" target="_blank" rel="noopener noreferrer">
            View source on GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className={styles.tracks} data-scroll-reveal="tracks">
          {tracks.map(({ title, tools, detail }, index) => (
            <details key={title} className={styles.track} style={{ animationDelay: `${index * 70}ms` }}>
              <summary data-note={index}>
                <span className={styles.number} aria-hidden="true">
                  0{index + 1}
                  <span className={styles.beat}><i /><i /><i /><i /><i /></span>
                </span>
                <span className={styles.trackBody}>
                  <strong>{title}</strong>
                  <span className={styles.tools}>
                    {tools.map((tool, i) => (
                      <span key={tool} style={{ animationDelay: `${i * 95}ms` }}>{tool}</span>
                    ))}
                  </span>
                </span>
                <span className={styles.plus} aria-hidden="true" />
              </summary>
              <p>{detail}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
