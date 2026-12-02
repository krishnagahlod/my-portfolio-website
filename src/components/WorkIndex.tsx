"use client";

import Image from "next/image";
import { motion, useSpring } from "motion/react";
import { useState, type CSSProperties, type PointerEvent } from "react";
import { projects } from "@/content";
import Cover from "./Cover";
import { PageLink } from "./Curtain";
import { Lines } from "./motion";

const views = ["Grid", "List"] as const;

/**
 * Every case study, two ways: a grid of covers, or a ledger of rows where the cover of the row under the pointer follows it.
 */
export default function WorkIndex() {
  const [view, setView] = useState<(typeof views)[number]>("Grid");
  const [over, setOver] = useState(-1);
  const [hot, setHot] = useState(-1); // the grid card under the pointer plays its film
  const x = useSpring(0, { stiffness: 260, damping: 30 });
  const y = useSpring(0, { stiffness: 260, damping: 30 });
  const move = (e: PointerEvent) => {
    x.set(e.clientX);
    y.set(e.clientY);
  };

  return (
    <>
      <p className="t-small text-dim">{projects.length} projects, each with a case study</p>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <h1 className="t-mega">
          <Lines onView={false} delay={0.45} lines={["All work"]} />
        </h1>
        <div role="group" aria-label="Layout" className="t-small flex gap-1 pb-2">
          {views.map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              onClick={() => setView(v)}
              className={"px-4 py-2 font-medium transition-colors duration-300 " + (view === v ? "bg-paper text-ink" : "text-dim shadow-[inset_0_0_0_1px_rgb(255_255_255/0.25)] hover:text-paper")}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      {view === "Grid" ? (
        <ul className="mt-[clamp(2.5rem,6vw,5rem)] grid gap-x-8 gap-y-[clamp(3rem,6vw,5rem)] md:grid-cols-2">
          {projects.map((p, i) => (
            <li key={p.slug} onPointerEnter={(e) => e.pointerType === "mouse" && setHot(i)} onPointerLeave={() => setHot(-1)}>
              <PageLink href={`/work/${p.slug}`} colour={p.deep} className="group block">
                <div className="relative aspect-[16/9] overflow-hidden transition-transform duration-500 group-hover:scale-[1.015]" style={{ background: p.deep }}>
                  <Cover project={p} sizes="(max-width: 768px) 100vw, 50vw" priority={i < 2} play={hot === i} />
                </div>
                <h2 className="t-big mt-5 font-medium">{p.name}</h2>
                <p className="t-small mt-2" style={{ color: p.bright }}>
                  {p.kind}, {p.when}
                </p>
                <p className="t-body mt-3 max-w-[46ch] text-dim">{p.summary}</p>
              </PageLink>
            </li>
          ))}
        </ul>
      ) : (
        <>
          <ol className="mt-[clamp(2.5rem,6vw,5rem)]" onPointerMove={move} onPointerLeave={() => setOver(-1)}>
            {projects.map((p, i) => (
              <li key={p.slug} className="rule">
                <PageLink
                  href={`/work/${p.slug}`}
                  colour={p.deep}
                  onPointerEnter={() => setOver(i)}
                  onFocus={() => setOver(-1)}
                  className="ledger-row grid grid-cols-12 items-baseline gap-x-6 gap-y-1 py-[clamp(1rem,1.8vw,1.5rem)]"
                  style={{ "--deep": p.deep, "--bright": p.bright } as CSSProperties}
                >
                  <span className="ledger-num t-small col-span-2 tabular-nums md:col-span-1">0{i + 1}</span>
                  <h2 className="col-span-10 text-[clamp(1.75rem,3.2vw,3.5rem)] font-medium leading-none tracking-[-0.04em] md:col-span-4">{p.name}</h2>
                  <span className="ledger-sub t-body col-span-10 col-start-3 md:col-span-3 md:col-start-auto">{p.kind}</span>
                  <span className="ledger-sub t-small col-span-2 max-lg:hidden">{p.stack.slice(0, 3).join(", ")}</span>
                  <span className="ledger-sub t-small col-span-10 col-start-3 md:col-span-4 md:col-start-auto md:text-right lg:col-span-2">{p.when}</span>
                </PageLink>
              </li>
            ))}
            <li className="rule" aria-hidden />
          </ol>

          {/* The cover of the row under the pointer, carried beside it. Touch screens have no pointer to follow, so they get the rows alone. */}
          <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-40 hidden w-[26vw] [@media(hover:hover)]:block" style={{ x, y }}>
            <div
              className="relative aspect-[16/9] translate-x-8 -translate-y-1/2 overflow-hidden shadow-[0_30px_60px_rgb(0_0_0/0.45)] transition-[opacity,scale] duration-300"
              style={{ opacity: over < 0 ? 0 : 1, scale: over < 0 ? 0.92 : 1 }}
            >
              {projects.map((p, i) => p.cover && <Image key={p.slug} src={p.cover} alt="" fill sizes="26vw" className="object-cover transition-opacity duration-300" style={{ opacity: i === over ? 1 : 0 }} />)}
            </div>
          </motion.div>
        </>
      )}
    </>
  );
}
