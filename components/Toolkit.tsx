"use client";

import { useState } from "react";
import { Tides } from "./Island";

const tools = [
  { name: "PHP", icon: "php", description: "Server-side code for SecureVault, from account actions to the web application behind the interface.", href: "#project-0-title", link: "See SecureVault" },
  { name: "JavaScript", icon: "javascript", description: "Browser interactions and encryption with the Web Crypto API in SecureVault.", href: "#project-0-title", link: "See SecureVault" },
  { name: "Python", icon: "python", description: "I used Python to build Wavv, the assistant on this site. It understands follow-up questions and finds answers from my portfolio right in your browser.", href: "#certification", link: "See my AI certification" },
  { name: "Tailwind CSS", mark: "CSS", description: "Utility classes for styling interfaces in SecureVault and CampusMart.", href: "#work", link: "Explore the projects" },
  { name: "MySQL", mark: "SQL", description: "The database behind SecureVault, working alongside its PHP application.", href: "#project-0-title", link: "See SecureVault" },
  { name: "Figma", icon: "figma", description: "Planning layouts and turning interface ideas into designs before building." },
  { name: "Framer", icon: "framer", description: "The tool behind the first version of this portfolio.", href: "https://ronanantoque.framer.website/", link: "Visit the original portfolio" },
  { name: "GitHub", icon: "github", description: "Keeping project code in one place and sharing what I build.", href: "https://github.com/Wavv24", link: "Browse my code" },
];

function ToolMark({ tool }: { tool: typeof tools[number] }) {
  return tool.icon
    ? <span className="tool-stamp" aria-hidden="true" style={{ maskImage: `url('/images/icons/${tool.icon}.svg')` }} />
    : <span className="tool-lettermark" aria-hidden="true">{tool.mark}</span>;
}

// Two identical sets keep the surf continuous. All selection stays on the
// stationary buttons so nobody needs to catch a moving target.
function ToolSurf() {
  return (
    <div className="tool-surf" data-ambient="">
      <Tides interactive />
      {[0, 1].map(copy => (
        <div key={copy} className="tool-lineup" aria-hidden="true">
          {tools.map((tool, index) => (
            <div key={tool.name} className="tool-rider" style={{ animationDelay: `${-.8 * index}s` }}>
              <ToolMark tool={tool} />
              <svg viewBox="0 0 106 30" width="106" height="30" fill="none">
                <path d="M2 6Q14 12 40 12L87 10L81 19Q30 26 8 13Q4 11 2 6" fill="currentColor" />
                <path d="M10 12Q28 20 82 15" stroke="var(--ground)" strokeWidth="2" />
                <path d="M88 14q5-6 10-6m-6 10 11-1m-21-9 3-5" stroke="var(--cream)" strokeLinecap="round" strokeWidth="2.5" />
              </svg>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export function Toolkit() {
  const [selected, setSelected] = useState("JavaScript");
  const tool = tools.find(item => item.name === selected)!;

  return (
    <section id="toolkit" className="toolkit wrap" aria-labelledby="toolkit-title">
      <div className="toolkit-heading" data-scroll-reveal="copy">
        <h2 id="toolkit-title">My kit.<br />Still growing.</h2>
        <p className="muted">Pick a tool to see how I use it.<br /><a href="#tech-stack">Explore this site’s tech stack <span aria-hidden="true">↓</span></a></p>
      </div>
      <ToolSurf />
      <div className="toolkit-workbench" data-scroll-reveal="toolkit" data-ambient="">
        <div className="tool-rack">
          <h3 id="tool-rack-title">Tools I’ve used</h3>
          <ul className="tool-picks" aria-labelledby="tool-rack-title">
            {tools.map((item, index) => (
              <li key={item.name} style={{ animationDelay: `${index * 25}ms` }}>
                <button type="button" data-note={index} aria-pressed={selected === item.name} aria-controls="tool-note" onClick={() => setSelected(item.name)}>
                  <span>{item.name}</span>
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M4 12h15m-6-6 6 6-6 6" /></svg>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <article id="tool-note" className="tool-note" aria-labelledby="tool-note-title" aria-live="polite" aria-atomic="true">
          <div className="tool-note-sheet" key={tool.name}>
            <div className="tool-note-top">
              <h3 id="tool-note-title">{tool.name}</h3>
              <span className="tool-mark"><ToolMark tool={tool} /></span>
            </div>
            <p>{tool.description}</p>
            {tool.href && <a href={tool.href} {...(tool.href.startsWith("https:") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{tool.link}<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M4 12h15m-6-6 6 6-6 6" /></svg></a>}
          </div>
          <Tides accent />
        </article>
      </div>
      <div className="toolkit-learning">
        <h3 id="learning-title">Still learning</h3>
        <ul aria-labelledby="learning-title">{["C# and .NET", "MongoDB", "React", "TypeScript", "AI application development"].map(item => <li key={item}>{item}</li>)}</ul>
      </div>
    </section>
  );
}
