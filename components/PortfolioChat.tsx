"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createAssistant, type Assistant, type Reply } from "@/lib/ask-ronan";
import { badgeQuestion, starters, tourQuestion } from "@/lib/chat-answers";
import { profile } from "@/lib/profile";
import { projects } from "@/lib/projects";
import { Tides } from "./Island";
import { Wavv } from "./Wavv";
import styles from "./PortfolioChat.module.css";

type Turn = { question: string; reply?: Reply };

export function PortfolioChat() {
  const dock = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const scrollArea = useRef<HTMLDivElement>(null);
  const assistant = useRef<Assistant | null>(null);
  const [turns, setTurns] = useState<Turn[]>([]);
  const latest = turns.at(-1);
  const pending = !!latest && !latest.reply;
  const suggestions = latest
    ? (latest.reply?.answer.suggestions ?? starters).filter(item => item !== latest.question)
    : [tourQuestion, badgeQuestion, starters[0], starters[1]];

  useEffect(() => () => assistant.current?.dispose(), []);

  // Keep the composer above the on-screen keyboard, including when iOS pans.
  useEffect(() => {
    const viewport = window.visualViewport;
    const container = dock.current;
    if (!expanded || !viewport || !container) return;
    const fit = () => {
      const inset = Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop);
      container.style.setProperty("--visible-height", viewport.height + "px");
      container.style.setProperty("--keyboard", inset + "px");
      container.toggleAttribute("data-compact", viewport.height < 510);
    };
    fit();
    viewport.addEventListener("resize", fit);
    viewport.addEventListener("scroll", fit);
    return () => {
      viewport.removeEventListener("resize", fit);
      viewport.removeEventListener("scroll", fit);
      container.style.removeProperty("--visible-height");
      container.style.removeProperty("--keyboard");
      container.removeAttribute("data-compact");
    };
  }, [expanded]);

  useEffect(() => {
    const area = scrollArea.current;
    if (!expanded || !area) return;
    const lastTurn = area.querySelector('[role="log"]')?.lastElementChild;
    // Let the browser clamp short turns to the bottom. Keep the start of long
    // replies visible on small screens even when all suggestions won't fit.
    area.scrollTop = lastTurn
      ? area.scrollTop + lastTurn.getBoundingClientRect().top - area.getBoundingClientRect().top - 12
      : 0;
  }, [turns, expanded]);

  async function ask(text: string) {
    const question = text.trim();
    if (pending || !question || !assistant.current) return;
    const history = turns.slice(-19);
    setTurns([...history, { question }]);
    if (window.matchMedia("(pointer: fine)").matches) input.current?.focus();
    const reply = await assistant.current.ask(question, latest?.reply?.context ?? "");
    setTurns([...history, { question, reply }]);
  }

  return (
    <div className={styles.dock} ref={dock}>
      <button type="button" className={styles.trigger} popoverTarget="ronan-chat" aria-haspopup="dialog" data-sound={expanded ? "tap" : "hello"}
        aria-expanded={expanded} aria-controls="ronan-chat" aria-label={expanded ? "Minimize chat" : "Ask Wavv"}>
        <Wavv className={styles.wavv} />
        <span><b>Ask </b>Wavv</span>
        <svg className={styles.collapse} aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m5 9 7 7 7-7"/></svg>
      </button>
      <div
        id="ronan-chat"
        role="dialog"
        popover="auto"
        ref={dialog}
        className={styles.dialog}
        aria-labelledby="chat-title"
        aria-describedby="chat-intro"
        onToggle={event => {
          const open = event.newState === "open";
          setExpanded(open);
          if (!open) return;
          assistant.current ??= createAssistant();
          if (window.matchMedia("(pointer: fine)").matches) input.current?.focus({ preventScroll: true });
        }}
      >
        <div className={styles.panel}>
          <div className={styles.heading}>
            <Tides accent />
            <h2 id="chat-title">Wavv <span>Ronan’s AI guide</span></h2>
            <button type="button" aria-label="Close chat" data-sound="tap" popoverTarget="ronan-chat" popoverTargetAction="hide">
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="m5 5 14 14M19 5 5 19" /></svg>
            </button>
          </div>
          <div className={styles.conversation} ref={scrollArea}>
            <div className={styles.welcome}>
              <Wavv surfing className={styles.wavv} />
              <p id="chat-intro"><strong>Kumusta! I’m Wavv.</strong>Ask me about Ronan’s work, skills, or studies. I use only his portfolio.</p>
            </div>
            <div role="log" aria-label="Chat history" aria-live="polite" aria-relevant="additions text">
              {turns.map(({ question, reply }, index) => {
                const link = reply?.answer.link;
                const visual = reply?.answer.visual;
                const preview = typeof visual === "number" ? projects[visual] : null;
                return (
                  <div className={styles.turn} key={index + question}>
                    <p className={styles.question}><span className="sr-only">You asked </span>{question}</p>
                    {reply ? (
                      <div className={styles.answer}>
                        <div className={styles.speaker}><Wavv className={styles.wavv} /> Wavv</div>
                        <p>{reply.answer.text}</p>
                        {reply.answer.comparison?.map(id => {
                          const project = projects[id];
                          return (
                            <button key={project.name} className={styles.compare} type="button" disabled={pending} onClick={() => ask(project.name)}>
                              <Image src={project.image} width={project.width} height={project.height} sizes="84px" alt="" />
                              <span>
                                <strong>{project.name}</strong>
                                {project.purpose}<br />
                                {project.tools.split(" · ").slice(0, 2).join(" · ")}
                              </span>
                              <span aria-hidden="true">→</span>
                            </button>
                          );
                        })}
                        {link && <a
                          className={visual !== undefined ? styles.preview : undefined}
                          href={link.href}
                          {...(link.href.startsWith("https:") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          download={link.href.endsWith(".pdf") ? "Ronan_Antoque_Resume.pdf" : undefined}
                          onClick={() => { if (link.href.startsWith("#")) dialog.current?.hidePopover(); }}
                        >
                          {visual === "badge" && <span className={styles.badge}><Image src={profile.credential.image} width={552} height={276} unoptimized alt="" /></span>}
                          {preview && <Image src={preview.image} width={preview.width} height={preview.height} sizes="100px" alt="" />}
                          <span>{link.label}<span aria-hidden="true"> ↗</span></span>
                        </a>}
                      </div>
                    ) : <p className={styles.thinking}><span aria-hidden="true"><i /><i /><i /></span>Wavv is checking the portfolio…</p>}
                  </div>
                );
              })}
            </div>
            {!pending && suggestions.length > 0 && <div className={styles.suggestions}>
              {suggestions.map(question => (
                <button type="button" key={question} onClick={() => ask(question)}>
                  {question}<span aria-hidden="true">→</span>
                </button>
              ))}
            </div>}
          </div>
          <form className={styles.composer} aria-label="Ask the portfolio assistant" onSubmit={event => {
            event.preventDefault();
            const field = input.current;
            if (field && !pending && field.value.trim()) {
              void ask(field.value);
              field.value = "";
            }
          }}>
            <div>
              <input ref={input} type="text" maxLength={280} aria-label="Question about Ronan" autoComplete="off" placeholder="Ask Wavv about Ronan…" enterKeyHint="send" />
              <button type="submit" disabled={pending} aria-label="Send question">
                <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 21V4m-8 8 8-8 8 8" /></svg>
              </button>
            </div>
            <div className={styles.note}>
              <span>{latest?.reply?.basic ? "Basic mode. Try the suggestions." : "Questions stay in this tab."}</span>
              {latest && <button type="button" disabled={pending} onClick={() => { setTurns([]); input.current?.focus(); }}>Clear chat</button>}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
