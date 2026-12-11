"use client";

import type { CSSProperties, ReactNode } from "react";
import { Marks } from "./Marks";

function Caption({ children }: { children: ReactNode }) {
  return <p className="t-small opacity-80">{children}</p>;
}

/** Tarashio: the users it has reached, and two things the engine guarantees. */
function TrainingFigure() {
  return (
    <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
      <div>
        <p className="t-mega tabular-nums">200+</p>
        <p className="t-small mt-3 max-w-[22ch] opacity-70">users on the app, with more onboarding every week</p>
      </div>
      <div className="grid gap-7">
        <div>
          <Caption>46 automated tests check each build against the spec</Caption>
          <div className="mt-4">
            <Marks total={46} on={46} cols={23} size={8} gap={4} label="46 automated tests" />
          </div>
        </div>
        <div>
          <Caption>A person&apos;s daily capacity grows from 3 task slots to 6</Caption>
          <div className="mt-4">
            <Marks total={6} on={3} cols={6} size={24} gap={8} shape="square" label="3 of 6 task slots filled" />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Gnaan U: the four tools as one pipeline, and what the mapper did with a real batch. */
function PipelineFigure() {
  const steps = [
    { name: "Find", note: "12 stages, 4 quality gates" },
    { name: "Evaluate", note: "A 7-question rubric" },
    { name: "Map", note: "To textbook topics" },
    { name: "Illustrate", note: "5 image models compared" },
  ];
  return (
    <div>
      <Caption>Four tools, one pipeline from source material to classroom</Caption>
      <ol className="relative mt-6 grid grid-cols-4 gap-x-4">
        <li aria-hidden className="absolute left-0 right-[12%] top-[5px] h-px bg-current/25" />
        {steps.map((s) => (
          <li key={s.name} className="relative">
            <span aria-hidden className="block h-[11px] w-[11px] rounded-full bg-current" />
            <p className="t-lead mt-3 font-medium">{s.name}</p>
            <p className="t-small mt-1 opacity-80">{s.note}</p>
          </li>
        ))}
      </ol>
      <div className="mt-9">
        <Caption>51 of 69 methods mapped to topics automatically, at 88 to 92% precision. The rest went to review or were declined.</Caption>
        <div className="mt-4">
          <Marks total={69} on={51} cols={23} size={8} gap={4} label="51 of 69 methods mapped automatically" />
        </div>
      </div>
    </div>
  );
}

/** Accenture: the evaluation result as counted scenarios, and the agent layout as a diagram. */
function AgentsFigure() {
  const nodes = Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    return { x: Math.round(130 + Math.cos(a) * 108), y: Math.round(80 + Math.sin(a) * 64) };
  });
  return (
    <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
      <div>
        <Caption>Scenarios where every test case passed, out of 16</Caption>
        <div className="mt-5 grid gap-6">
          {[
            { label: "Before", on: 5, pct: "31%" },
            { label: "After", on: 10, pct: "63%" },
          ].map((row) => (
            <div key={row.label}>
              <div className="flex items-baseline justify-between">
                <span className="t-small">{row.label}</span>
                <span className="t-huge tabular-nums">{row.pct}</span>
              </div>
              <div className="mt-3">
                <Marks total={16} on={row.on} cols={16} size={12} gap={5} label={`${row.on} of 16 scenarios passed cleanly ${row.label.toLowerCase()}`} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div>
        <Caption>10 specialist agents behind one flat router</Caption>
        <svg viewBox="0 0 260 160" className="mt-3 w-full" role="img" aria-label="A router connected directly to ten agents">
          {nodes.map((n, i) => (
            <line key={i} x1="130" y1="80" x2={n.x} y2={n.y} pathLength={1} className="draw" stroke="currentColor" strokeWidth="1" style={{ "--i": i } as CSSProperties} />
          ))}
          {nodes.map((n, i) => (
            <circle key={i} cx={n.x} cy={n.y} r="6" fill="var(--ground)" stroke="currentColor" strokeWidth="1.5" />
          ))}
          <circle cx="130" cy="80" r="14" fill="currentColor" />
        </svg>
        <p className="t-small mt-2">
          <span className="t-big font-medium tabular-nums">0.4 s</span> to hand a conversation to the right agent
        </p>
      </div>
    </div>
  );
}

/** EdMe: the screens designed, and the exam categories the roadmap grew into. */
function ScreensFigure() {
  return (
    <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
      <div>
        <Caption>12 screens designed for the learner flow</Caption>
        <div className="mt-5">
          <Marks total={12} on={12} cols={6} size={34} gap={10} shape="phone" label="Twelve phone screens" />
        </div>
      </div>
      <div>
        <Caption>A roadmap from 1 exam category to 3</Caption>
        <ul className="t-lead mt-5 flex flex-wrap gap-2 font-medium">
          <li className="bg-[var(--accent)] px-4 py-2 text-[color:var(--ground)]">UPSC</li>
          <li className="px-4 py-2 shadow-[inset_0_0_0_1.5px_currentColor]">JEE</li>
          <li className="px-4 py-2 shadow-[inset_0_0_0_1.5px_currentColor]">NEET</li>
        </ul>
        <p className="t-small mt-7">
          <span className="t-huge block tabular-nums">5,000+</span>
          <span className="mt-2 block opacity-70">active learners on the app and website</span>
        </p>
      </div>
    </div>
  );
}

/** Hinduja Group: the benchmark as a grid, and the technology shortlist as a count. */
function BenchmarkFigure() {
  return (
    <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
      <div>
        <Caption>8 conglomerates benchmarked on 10+ sustainability KPIs</Caption>
        <div className="mt-5" style={{ "--stagger": "9ms" } as CSSProperties}>
          <Marks total={80} on={80} cols={10} size={14} gap={8} label="A grid of 8 conglomerates by 10 KPIs" />
        </div>
      </div>
      <div>
        <Caption>15+ low-carbon technologies assessed, 8 shortlisted</Caption>
        <div className="mt-5">
          <Marks total={15} on={8} cols={15} size={12} gap={5} label="8 of 15 technologies shortlisted" />
        </div>
        <p className="t-lead mt-8 max-w-[24ch] font-medium">Letter of Recommendation from the Chief Sustainability Officer of the $40B+ group</p>
      </div>
    </div>
  );
}

/** The picture that belongs to each role, by company. */
export const figures: Record<string, ReactNode> = {
  Tarashio: <TrainingFigure />,
  "Gnaan U": <PipelineFigure />,
  Accenture: <AgentsFigure />,
  EdMe: <ScreensFigure />,
  "Hinduja Group": <BenchmarkFigure />,
};
