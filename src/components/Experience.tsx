"use client";

import { useLenis } from "lenis/react";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { experience } from "@/content";
import { PageLink } from "./Curtain";
import { figures } from "./Figures";
import { InView } from "./Marks";
import { Lines } from "./motion";

function Card({ index, total, progress, deep, bright, children }: { index: number; total: number; progress: MotionValue<number>; deep: string; bright: string; children: ReactNode }) {
  // Cards already in the stack shrink a little as later ones slide over them, so the pile reads as layers.
  const scale = useTransform(progress, [index / (total - 1), 1], [1, 1 - (total - 1 - index) * 0.03]);
  return (
    <div className="stack-card sticky top-[9vh] flex h-[82vh] items-center" style={{ "--ground": deep, "--accent": bright } as CSSProperties}>
      <motion.article
        // will-change keeps each card on its own layer, so the scroll-linked scale is a cheap composite instead of a repaint of the whole card.
        className="relative w-full origin-top bg-[var(--ground)] text-paper will-change-transform lg:h-[min(80vh,46rem)]"
        style={{ scale, top: `${index * 0.7}rem` }}
      >
        {children}
      </motion.article>
    </div>
  );
}

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const total = experience.length;
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(total - 1, Math.max(0, Math.round(v * (total - 1))))));

  // The index on the left jumps to a role. Each card owns 82vh of scroll and rests 9vh from the top.
  const lenis = useLenis();
  const go = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY + (i * 0.82 - 0.09) * window.innerHeight;
    if (lenis) lenis.scrollTo(y);
    else window.scrollTo({ top: y });
  };

  // On phones the cards are a list that opens one at a time, so five roles do not take six screens.
  const [open, setOpen] = useState(0);
  const toggle = (i: number, card: Element | null) => {
    setOpen((o) => (o === i ? -1 : i));
    // The card that closes above would carry this one off screen, so the page follows it.
    if (card instanceof HTMLElement && window.matchMedia("(max-width: 1023px)").matches) requestAnimationFrame(() => requestAnimationFrame(() => lenis?.scrollTo(card, { offset: -64 })));
  };

  return (
    <section data-section="Experience" id="experience" className="wrap pt-[clamp(5rem,11vw,10rem)]">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <h2 className="t-mega">
          <Lines lines={["Experience"]} />
        </h2>
        <p className="t-lead">
          <PageLink href="/experience" className="link font-medium">
            See every role and position on one timeline
          </PageLink>
        </p>
      </div>

      <div ref={ref} className="mt-[clamp(1rem,3vw,3rem)] lg:grid lg:grid-cols-12 lg:gap-x-8">
        <nav aria-label="Roles" className="max-lg:hidden lg:col-span-2">
          <ol className="sticky top-0 flex h-screen flex-col justify-center gap-1">
            {experience.map((job, i) => (
              <li key={job.company}>
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-current={i === active ? "step" : undefined}
                  className="t-small flex w-full items-center gap-3 py-2 text-left font-medium transition-opacity duration-300"
                  style={{ opacity: i === active ? 1 : 0.38 }}
                >
                  <span aria-hidden className="h-2 transition-[width] duration-500" style={{ width: i === active ? "2.25rem" : "0.5rem", background: job.deep }} />
                  {job.company}
                </button>
              </li>
            ))}
          </ol>
        </nav>

        <div className="lg:col-span-10">
          {experience.map((job, i) => (
            <Card key={job.company} index={i} total={total} progress={scrollYProgress} deep={job.deep} bright={job.bright}>
              <div className="flex h-full flex-col justify-between gap-8 p-[clamp(1.25rem,2.4vw,2.5rem)]">
                <div className="grid grow items-center gap-x-12 gap-y-8 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <p className="accent t-small">{job.when}</p>
                    <h3 className="t-huge mt-3">
                      <button
                        type="button"
                        aria-expanded={open === i}
                        onClick={(e) => toggle(i, e.currentTarget.closest("article"))}
                        className="flex w-full items-center justify-between gap-4 text-left lg:pointer-events-none"
                      >
                        {job.company}
                        <span aria-hidden className="accent t-big transition-transform duration-500 lg:hidden" style={{ rotate: open === i ? "45deg" : "0deg" }}>
                          +
                        </span>
                      </button>
                    </h3>
                    <p className="t-lead mt-4 max-w-[30ch] font-medium">{job.role}</p>
                    <p className={"t-body mt-3 max-w-[40ch] opacity-70 " + (open === i ? "reveal" : "max-lg:hidden")}>{job.summary}</p>
                    {/* What the role was done with, as small outlined chips in the card's accent colour */}
                    <ul aria-label="Worked with" className={"t-small mt-5 flex max-w-[44ch] flex-wrap gap-1.5 " + (open === i ? "reveal" : "max-lg:hidden")}>
                      {job.skills.map((s) => (
                        <li key={s} className="accent px-2.5 py-1 shadow-[inset_0_0_0_1px_currentColor]">
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <InView className={"accent lg:col-span-7 " + (open === i ? "reveal" : "max-lg:hidden")}>{figures[job.company]}</InView>
                </div>
                <ul className={"rule t-body grid gap-x-10 gap-y-2 pt-4 sm:grid-cols-2 " + (open === i ? "reveal" : "max-lg:hidden")}>
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
