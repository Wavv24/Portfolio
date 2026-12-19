"use client";

import { useMemo, useRef, useState, type KeyboardEvent } from "react";
import { dateAt, githubProfile, type Calendar } from "@/lib/github-calendar";
import { WaveTouch } from "./WaveTouch";
import styles from "./ContributionChart.module.css";

const dateLabel = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", month: "short", day: "numeric", year: "numeric" });
const month = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", month: "short" });
const contributions = (count: number) => `${count.toLocaleString("en-US")} contribution${count === 1 ? "" : "s"}`;

function weeksOf(calendar: Calendar) {
  const weeks = [];
  for (let day = 0; day < calendar.counts.length; day += 7) {
    const date = dateAt(calendar.start, day);
    const counts = calendar.counts.slice(day, day + 7);
    weeks.push({
      day, counts,
      month: date.getUTCDate() <= 7 ? month.format(date) : "",
      total: counts.reduce((sum, n) => sum + n, 0),
    });
  }
  return weeks;
}

// Water heights follow the weekly totals. Horizontal tangents keep the
// crest directly over its corresponding week.
function ActivityWave({ totals, week }: { totals: number[]; week: number }) {
  const peak = Math.max(1, ...totals);
  const y = totals.map(n => 64 - 38 * Math.sqrt(n / peak));
  const width = totals.length * 20;
  // The hull needs a full week of clearance at either edge.
  const boatWeek = Math.min(y.length - 2, Math.max(1, week));
  let line = `M0 ${y[0]} H10`;
  for (let i = 1; i < y.length; i++) {
    line += ` C${20*i} ${y[i-1]} ${20*i} ${y[i]} ${20*i+10} ${y[i]}`;
  }
  line += `H${width}`;

  return (
    <div className={styles.sea}>
      <svg aria-hidden="true" className={styles.swell} viewBox={`0 0 ${width} 84`} preserveAspectRatio="none">
        <path d={`${line} V84 H0Z`} fill="var(--wave-middle)" />
        <path d={line} stroke="var(--wave-far)" strokeWidth="2" fill="none" />
        <path className={styles.foam} d={line} stroke="var(--cream)" strokeWidth="2" fill="none" strokeLinecap="round" strokeDasharray="10 60 3 31" />
      </svg>
      <div className={styles.marker} style={{ left: `${(boatWeek + .5) / totals.length * 100}%`, top: y[boatWeek] + 2 }}>
        <svg className={styles.boat} viewBox="0 0 60 60" aria-hidden="true" stroke="var(--ground)" strokeWidth="1.6" strokeLinejoin="round">
          <path d="M30 5v45" stroke="var(--cream)" strokeWidth="2" />
          <path d="M29 4h-14l4 4-4 4h14" fill="var(--leaf)" />
          <path d="M29 10Q21 30 4 44l25-3Z" fill="var(--gold)" />
          <path d="M32 6v35l23 4Q51 27 32 6" fill="var(--coral)" />
          <path d="M34 18q8 12 11 19" stroke="var(--cream)" fill="none" />
          <path d="M2 44q29 5 56 0l-9 11H13Z" fill="var(--cream)" />
          <path d="M11 50h37" stroke="#c05d45" strokeWidth="2" />
          <path d="M2 56q6-3 12 0t12 0t12 0t12 0t9 0" stroke="#81c6ad" strokeWidth="3" fill="none" />
        </svg>
      </div>
      <WaveTouch />
    </div>
  );
}

export function ContributionChart({ calendar, saved = false }: { calendar: Calendar; saved?: boolean }) {
  const { counts, start, levels } = calendar;
  const last = counts.length - 1;
  const [active, setActive] = useState(last);
  const viewport = useRef<HTMLDivElement>(null);
  const weeks = useMemo(() => weeksOf(calendar), [calendar]);
  const labels = useMemo(() => counts.map((n, i) =>
    `${dateLabel.format(dateAt(start, i))} · ${contributions(n)}`), [counts, start]);

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const targets: Record<string, number> = {
      ArrowLeft: index - 7, ArrowRight: index + 7, ArrowUp: index - 1,
      ArrowDown: index + 1, Home: 0, End: last,
    };
    if (!(event.key in targets)) return;
    event.preventDefault();
    const next = Math.max(0, Math.min(last, targets[event.key]));
    const button = viewport.current?.querySelector<HTMLButtonElement>(`[data-day="${next}"]`);
    button?.focus({ preventScroll: true });
    button?.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" });
  }

  function page(direction: number) {
    const el = viewport.current;
    if (el) el.scrollBy({ left: direction * el.clientWidth * .85, behavior: "auto" });
  }

  return (
    <section className={styles.activity} id="github" aria-labelledby="github-title" data-ambient="" data-scroll-reveal="github">
      <div className={styles.heading}>
        <div>
          <h2 id="github-title">My year on GitHub.</h2>
          <p><strong>{contributions(counts.reduce((sum, n) => sum + n, 0))}</strong> · {counts.filter(Boolean).length} active days</p>
        </div>
        <a href={githubProfile} target="_blank" rel="noopener noreferrer">
          <span aria-hidden="true" />@NnaroTaruo <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className={styles.chart}>
        <div className={styles.weekdays} aria-hidden="true"><span>Mon</span><span>Wed</span><span>Fri</span></div>
        <div className={styles.viewport} ref={viewport} dir="rtl" tabIndex={-1}>
          <div className={styles.board} dir="ltr">
            <ActivityWave totals={weeks.map(w => w.total)} week={Math.floor(active / 7)} />
            <div className={styles.weeks} role="group" aria-label="Daily GitHub contributions. Use arrow keys to move between days and weeks.">
              {weeks.map(({ day, counts: days, month }, i) => (
                <div key={day} className={styles.week} style={{ animationDelay: `${i * 12}ms` }}>
                  <span aria-hidden="true">{i < weeks.length - 1 && month}</span>
                  {days.map((_, offset) => {
                    const index = day + offset;
                    return <button key={index} type="button" data-day={index} data-level={levels[index]}
                      tabIndex={index === active ? 0 : -1} aria-label={labels[index]}
                      onFocus={() => setActive(index)} onClick={() => setActive(index)}
                      onPointerMove={event => { if (event.pointerType === "mouse") setActive(index); }}
                      onKeyDown={event => navigate(event, index)} />;
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className={styles.caption}>
        <output aria-live="off">{labels[active]}</output>
        <div className={styles.legend} aria-hidden="true">Less{[0,1,2,3,4].map(level => <i key={level} data-level={level} />)}More</div>
        <div className={styles.paging}>
          <button type="button" onClick={() => page(-1)} aria-label="Earlier weeks">←</button>
          <button type="button" onClick={() => page(1)} aria-label="Later weeks">→</button>
        </div>
      </div>
      <p className={styles.dates}>{saved && "Saved calendar · "}{dateLabel.format(dateAt(start, 0))} – {dateLabel.format(dateAt(start, last))}</p>
    </section>
  );
}
