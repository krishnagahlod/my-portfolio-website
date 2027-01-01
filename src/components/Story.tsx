"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { story } from "@/content";
import { PageLink } from "./Curtain";
import { Lines } from "./motion";

function Stop({ at, progress, step }: { at: number; progress: MotionValue<number>; step: (typeof story)[number] }) {
  // A stop lights up as the line reaches it.
  const scale = useTransform(progress, [at - 0.06, at + 0.02], [0, 1]);
  const opacity = useTransform(progress, [at - 0.06, at + 0.06], [0.35, 1]);
  const last = !step.colour;
  return (
    <li className="relative pb-10 pl-9 last:pb-0 lg:pb-0 lg:pl-0 lg:pt-10">
      <span aria-hidden className="absolute left-0 top-[0.35rem] h-[17px] w-[17px] rounded-full bg-paper shadow-[inset_0_0_0_1.5px_currentColor] lg:-top-2">
        {last ? <span className="live-dot absolute left-1/2 top-1/2 -ml-[0.275rem] -mt-[0.275rem] block" /> : <motion.span className="absolute inset-0 rounded-full" style={{ scale, background: step.colour }} />}
      </span>
      <motion.div style={{ opacity }}>
        <p className="text-[clamp(1.75rem,2.6vw,3rem)] font-medium leading-none tracking-[-0.04em] tabular-nums">{step.when}</p>
        <h3 className="t-lead mt-4 font-medium">{step.title}</h3>
        <p className="t-body mt-1 max-w-[30ch] text-mute">{step.text}</p>
        {step.href && (
          <PageLink href={step.href} className="link t-small mt-3 inline-block font-medium">
            {step.link}
          </PageLink>
        )}
      </motion.div>
    </li>
  );
}

/** The career in one line, drawn by scrolling: across the page on wide screens, down the side on narrow ones. */
export default function Story() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 88%", "end 62%"] });
  return (
    <section data-section="The short version" className="wrap py-[clamp(4rem,8vw,7.5rem)]">
      <h2 className="t-huge">
        <Lines lines={["The short version"]} />
      </h2>
      <div className="relative mt-[clamp(2.5rem,5vw,4.5rem)]">
        <motion.span aria-hidden className="absolute bottom-0 left-2 top-2 w-px origin-top bg-current lg:hidden" style={{ scaleY: scrollYProgress }} />
        <motion.span aria-hidden className="absolute inset-x-0 top-0 h-px origin-left bg-current max-lg:hidden" style={{ scaleX: scrollYProgress }} />
        <ol ref={ref} className="grid gap-x-6 lg:grid-cols-6">
          {story.map((step, i) => (
            <Stop key={step.when} step={step} at={i / story.length} progress={scrollYProgress} />
          ))}
        </ol>
      </div>
    </section>
  );
}
