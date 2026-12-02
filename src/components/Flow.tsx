"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/content";

const DWELL = 5; // seconds each step holds while the diagram plays itself

type Step = Project["how"][number];

/** Shares of a whole, such as scoring weights: the bar grows segment by segment when its step opens. */
function Parts({ parts, on, deep }: { parts: NonNullable<Step["parts"]>; on: boolean; deep: string }) {
  return (
    <div className="mt-6 max-w-[60ch]">
      <div aria-hidden className="flex h-3 gap-px">
        {parts.map((p, k) => (
          <span key={p.label} style={{ width: on ? `${p.value}%` : "0%", background: deep, opacity: 1 - k * 0.13, transition: `width 0.8s var(--ease) ${0.2 + k * 0.08}s` }} />
        ))}
      </div>
      <ul className="t-small mt-3 flex flex-wrap gap-x-5 gap-y-1 tabular-nums">
        {parts.map((p) => (
          <li key={p.label}>
            <span className="font-medium">{p.value}%</span> {p.label}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Stages that follow one another (joined by arrows), or a plain set of things: they appear one by one when their step opens. */
function Chain({ chain, on, deep, linked = true }: { chain: string[]; on: boolean; deep: string; linked?: boolean }) {
  return (
    <ol className="t-small mt-6 flex flex-wrap items-center gap-x-2 gap-y-2 font-medium">
      {chain.map((c, k) => (
        <li key={c} className="flex items-center gap-2" style={{ opacity: on ? 1 : 0, transition: `opacity 0.5s ${0.2 + k * 0.14}s` }}>
          {linked && k > 0 && (
            <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke={deep} strokeWidth="1.8">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          )}
          <span className="px-3 py-2" style={{ boxShadow: `inset 0 0 0 1.5px ${deep}`, color: deep }}>
            {c}
          </span>
        </li>
      ))}
    </ol>
  );
}

/**
 * How a project works, as a line of steps that plays itself once while it is on screen.
 * The line between two steps fills while the earlier one is being read; picking a step stops the playback.
 */
export default function Flow({ steps, deep }: { steps: Step[]; deep: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.6 });
  const reduce = useReducedMotion();
  const n = steps.length;
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const playing = auto && inView && !reduce && active < n - 1;

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setActive((a) => a + 1), DWELL * 1000);
    return () => clearTimeout(t);
  }, [playing, active]);

  const pick = (i: number) => {
    setAuto(false);
    setActive(i);
  };

  return (
    <div ref={ref}>
      <div className="relative">
        {/* The line runs from the first step to the last, behind the numbered squares */}
        <div aria-hidden className="absolute left-5 top-5 h-px bg-black/15" style={{ width: `${((n - 1) / n) * 100}%` }}>
          <motion.div
            className="-mt-px h-[3px] origin-left"
            style={{ background: deep }}
            initial={false}
            animate={{ scaleX: (active + (playing ? 1 : 0)) / (n - 1) }}
            transition={playing ? { duration: DWELL, ease: "linear" } : { duration: 0.5 }}
          />
        </div>
        <ol className="relative grid" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
          {steps.map((s, i) => (
            <li key={s.title}>
              <button type="button" aria-pressed={i === active} aria-label={`Step ${i + 1}: ${s.title}`} onClick={() => pick(i)} className="block w-full pr-4 text-left">
                <span
                  className="t-small grid h-10 w-10 place-items-center font-medium tabular-nums transition-colors duration-500"
                  style={i <= active ? { background: deep, color: "var(--color-paper)" } : { background: "var(--color-paper)", boxShadow: "inset 0 0 0 1.5px rgb(0 0 0 / 0.28)" }}
                >
                  {i + 1}
                </span>
                <span className="t-small mt-3 block font-medium transition-opacity duration-500 max-md:hidden" style={{ opacity: i === active ? 1 : 0.45 }}>
                  {s.title}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      {/* Every step sits in the same cell, so the section keeps the height of its longest step and nothing below it moves */}
      <div className="mt-[clamp(2rem,4vw,3.5rem)] grid">
        {steps.map((s, i) => (
          <div
            key={s.title}
            aria-hidden={i !== active}
            className="col-start-1 row-start-1 grid content-start gap-x-8 gap-y-3 transition-[opacity,transform] duration-500 md:grid-cols-12"
            style={{ opacity: i === active ? 1 : 0, transform: i === active ? "none" : "translateY(0.75rem)", pointerEvents: i === active ? "auto" : "none" }}
          >
            <p className="t-huge tabular-nums md:col-span-2" style={{ color: deep }}>
              0{i + 1}
            </p>
            <div className="md:col-span-10">
              <h3 className="t-big font-medium">{s.title}</h3>
              <p className="t-lead mt-3 max-w-[60ch] text-mute">{s.text}</p>
              {s.parts && <Parts parts={s.parts} on={i === active} deep={deep} />}
              {s.chain && <Chain chain={s.chain} on={i === active} deep={deep} />}
              {s.list && <Chain chain={s.list} on={i === active} deep={deep} linked={false} />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
