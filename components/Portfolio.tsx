import Image from "next/image";
import { profile } from "@/lib/profile";
import { projects } from "@/lib/projects";
import { ContactForm } from "./ContactForm";
import { AboutRecord, SoundWave } from "./AboutRecord";
import { Icon } from "./Icon";
import { Notes, Offbeat, Rhythm, Tides } from "./Island";
import { MusicControl } from "./MusicControl";
import { NeuralGarden } from "./NeuralGarden";
import { SurfScene } from "./SurfScene";
import { SchoolLogo3D } from "./SchoolLogo3D";
import { Wavv } from "./Wavv";
import { SoundEffects } from "./SoundEffects";
import { ThemeSwitch } from "./ThemeSwitch";
import { GitHubActivity } from "./GitHubActivity";

export function Header() {
  return <header id="top" className="site-header wrap">
    <a className="wordmark" href="#top" data-sound="hello"><Wavv />Ronan Antoque</a>
    <nav aria-label="Main navigation">{["Work", "About", "Toolkit", "Contact"].map(label => <a key={label} href={`#${label.toLowerCase()}`}>{label}</a>)}</nav>
    <div className="header-controls"><SoundEffects /><ThemeSwitch /></div>
  </header>;
}

export function Hero() {
  return <section className="hero wrap" aria-labelledby="hero-title" data-ambient="">
    <div className="hero-copy"><h1 id="hero-title">AI engineer.<Rhythm /></h1><p className="hero-intro">{profile.intro}</p>
      <div className="hero-actions"><a className="button primary" href="#work">View selected work</a><a className="button resume" href={profile.resume} download="Ronan_Antoque_Resume.pdf"><Icon name="download" />Download résumé</a><a className="text-action" href="#contact">Get in touch</a></div>
      <p className="location muted">Cebu, Philippines · Open to internships</p>
    </div>
    <figure className="developer-card"><Image src="/images/developer.png" width={1024} height={1024} alt="Illustrated developer working at a laptop" preload sizes="(max-width: 767px) 296px, 346px" /><Notes /><figcaption>Curious by nature. Builder by choice.</figcaption></figure>
  </section>;
}

export function Curiosity() {
  return <section className="curiosity wrap" id="garden" aria-labelledby="garden-title"><div className="garden-row"><div data-scroll-reveal="copy"><h2 id="garden-title">Rooted in<br className="desktop-break" /> curiosity.</h2><p className="muted">A living sketch of curiosity where organic forms meet connected ideas.</p></div><NeuralGarden /></div><SurfScene /><MusicControl /></section>;
}

type Project = (typeof projects)[number];

function ProjectStory({ story }: { story: NonNullable<Project["story"]> }) {
  return (
    <details className="project-story">
      <summary>Features &amp; what I learned</summary>
      <div className="story-columns">
        <div>
          <h4>Key features</h4>
          <dl>{story.features.map(feature => (
            <div key={feature.name}><dt>{feature.name}</dt><dd>{feature.text}</dd></div>
          ))}</dl>
        </div>
        <div>
          <h4>Our goal</h4>
          <p>{story.overview}</p>
          <h4>What I learned</h4>
          <ul>{story.lessons.map(lesson => <li key={lesson}>{lesson}</li>)}</ul>
        </div>
      </div>
    </details>
  );
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const { name, story } = project;
  return (
    <article className={`project project-${index}`} id={name.toLowerCase()} aria-labelledby={`project-${index}-title`} data-ambient={story ? "" : undefined}>
      <a className="project-image" href={project.image} target="_blank" rel="noopener noreferrer" aria-label={`Open ${name} ${story ? "artwork" : "screenshot"}`}>
        <Image src={project.image} width={project.width} height={project.height} alt={project.alt} loading="lazy" data-scroll-reveal="preview" sizes="(max-width: 767px) calc(100vw - 72px), 536px" />
      </a>
      <div className="project-copy">
        <h3 id={`project-${index}-title`}>{name}{story && <Offbeat />}</h3>
        {story && <p className="project-subtitle">{project.purpose}</p>}
        <p className="project-description">{project.description}</p>
        {project.role && <p className="project-role">{project.role}</p>}
        {story && <p>{story.team} · {story.institution}<br />{story.type}</p>}
        <p className="muted project-detail">{project.detail}</p>
        <p className="project-tools muted">{project.tools.split(" · ").map((tool, i, tools) => (
          <span key={tool}>{tool}{i < tools.length - 1 && " · "}</span>
        ))}</p>
        {project.links.length > 0 && <div className="project-links">
          {project.links.map(link => <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>)}
        </div>}
      </div>
      {story && <ProjectStory story={story} />}
    </article>
  );
}

export function Work() {
  return (
    <section id="work" className="work wrap" aria-labelledby="work-title">
      <div className="section-intro" data-scroll-reveal="copy">
        <h2 id="work-title">Selected work</h2>
        <p className="muted">Useful tools, thoughtful interfaces, and ideas worth exploring.</p>
      </div>
      <div className="projects">{projects.map((project, index) => <ProjectRow key={project.name} project={project} index={index} />)}</div>
      <GitHubActivity />
    </section>
  );
}

export function About() {
  const badge = profile.credential;
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div className="beach beach-top" data-ambient=""><Tides interactive /></div>
      <div className="wrap about-grid">
        <AboutRecord />
        <div className="about-copy" data-scroll-reveal="copy">
          <h2 id="about-title" data-scroll-reveal="copy">A curious mind.<br />A human approach.</h2>
          <p>I started with web development, then took on design and mobile development for my team’s capstone. Now I’m exploring how AI can automate repetitive tasks in everyday apps.</p>
          <p>I learn by building. When I’m away from the screen, I’m drawn to nature, the sea, Afrobeats, and reggae.</p>
          <a className="text-action" href="#contact">Let’s make something useful <span aria-hidden="true">↗</span></a>
        </div>
        <div className="education" id="education" role="group" aria-label="Education" data-ambient="" data-scroll-reveal="schools">
          <SoundWave />
          <div className="school">
            <SchoolLogo3D school="uc" />
            <div><h3>{profile.university}</h3><p>{profile.degree}</p><small>In progress</small></div>
          </div>
          <div className="school">
            <SchoolLogo3D school="cctc" />
            <div><h3>{profile.highSchool}</h3><p>Junior &amp; Senior High School</p><p>{profile.strand} · {profile.major}</p><small>{profile.honors}</small></div>
          </div>
        </div>
        <article id="certification" className="credential" aria-labelledby="credential-title" data-scroll-reveal="ticket" data-ambient="">
          <div className="credential-art">
            <Image src={badge.image} alt="" width={552} height={276} unoptimized />
          </div>
          <div>
            <p className="credential-issuer">{badge.issuer} certification</p>
            <h3 id="credential-title">{badge.title}</h3>
            <p className="credential-dates">
              <span>Issued <time dateTime="2026-11-18">{badge.issued}</time></span>
              <span>Valid through <time dateTime="2028-11-18">{badge.expires}</time></span>
            </p>
          </div>
          <div className="credential-stub">
            <a href={badge.href} target="_blank" rel="noopener noreferrer">Verify on Oracle <span aria-hidden="true">↗</span></a>
          </div>
        </article>
      </div>
      <div className="beach beach-bottom" data-ambient=""><Tides interactive /></div>
    </section>
  );
}

export function Contact() {
  return <section id="contact" className="contact" aria-labelledby="contact-title"><div className="wrap contact-grid"><div data-scroll-reveal="copy"><h2 id="contact-title">Have an idea?</h2><p className="contact-intro">I’m open to internships, collaborations, and conversations with fellow developers. Tell me what you’re working on.</p><ul className="social-links"><li><a href="mailto:ronanantoque0@gmail.com"><Icon name="mail" />ronanantoque0@gmail.com</a></li><li><a href="https://github.com/NnaroTaruo" target="_blank" rel="noopener noreferrer"><Icon name="github" />GitHub / NnaroTaruo</a></li><li><a href="https://www.linkedin.com/in/ronan-antoque-141a32377/" target="_blank" rel="noopener noreferrer"><Icon name="linkedin" />LinkedIn</a></li><li><a href="https://www.facebook.com/ronan.antoque" target="_blank" rel="noopener noreferrer"><Icon name="facebook" />Facebook</a></li></ul></div><ContactForm formId={process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID?.trim()} /></div></section>;
}

export function Footer() {
  return <footer className="footer" data-ambient=""><Tides interactive /><div className="wrap"><p className="footer-name" data-scroll-reveal="copy">Ronan Antoque</p><div className="footer-bottom"><p className="muted">Made with curiosity, purpose, and a little island rhythm.<br />Design and Developed by Ronan Antoque<br />© 2024 - 2026 Ronan Antoque. All rights reserved.</p><a href="#top">Back to top</a></div></div></footer>;
}
