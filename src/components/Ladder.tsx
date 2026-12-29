"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import type { Project } from "@/content";

// Literal classes so Tailwind keeps them: each step stands taller than the one before, like a staircase.
const RISE = ["md:min-h-[11rem]", "md:min-h-[14rem]", "md:min-h-[17rem]", "md:min-h-[20rem]"];

/** Stages of trust as a staircase: the stage it is on today is filled, the ones it has not earned are faint. */
export default function Ladder({ ladder, deep }: { ladder: NonNullable<Project["ladder"]>; deep: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.15 });
  const calm = useReducedMotion();
  const on = seen || !!calm;

  return (
    <div ref={ref}>
      <ol className="grid gap-3 md:grid-cols-3 md:items-end">
        {ladder.steps.map((s, k) => {
          const now = k === ladder.at;
          return (
            <li
              key={s.label}
              aria-current={now ? "step" : undefined}
              className={`flex flex-col justify-between p-5 ${RISE[k] ?? ""}`}
              style={{
                background: now ? deep : "transparent",
                color: now ? "#f4f3ef" : undefined,
                border: `1px solid ${deep}`,
                opacity: on ? (k <= ladder.at ? 1 : 0.55) : 0,
                transform: on ? "none" : "translateY(1.5rem)",
                transition: `opacity 0.6s ${k * 0.18}s, transform 0.9s var(--ease) ${k * 0.18}s`,
              }}
            >
              <p className="t-small font-medium tabular-nums">{now ? "Today" : `Stage ${k + 1}`}</p>
              <div className="mt-8">
                <h3 className="t-lead font-medium">{s.label}</h3>
                <p className={`t-body mt-2 ${now ? "opacity-80" : "text-mute"}`}>{s.text}</p>
              </div>
            </li>
          );
        })}
      </ol>

      <p className="t-body mt-5 flex items-start gap-3">
        <span aria-hidden className="mt-[0.6em] h-0 w-8 shrink-0 border-t-2 border-dashed" style={{ borderColor: deep }} />
        <span>
          <span className="font-medium">Ceiling.</span> {ladder.ceiling}
        </span>
      </p>

      <dl className="mt-8 grid grid-cols-3 gap-4 sm:max-w-[36rem]">
        {ladder.record.map((r) => (
          <div key={r.label} className="flex flex-col-reverse">
            <dt className="t-small text-mute">{r.label}</dt>
            <dd className="t-big tabular-nums" style={{ color: deep }}>{r.value}</dd>
          </div>
        ))}
      </dl>
      <p className="t-small mt-3 text-mute">From its own decision log, as of {ladder.asOf}.</p>
    </div>
  );
}
