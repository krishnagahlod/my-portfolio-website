"use client";

import Image from "next/image";
import { useLenis } from "lenis/react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useRef, useState, type PointerEvent } from "react";
import { golashApps, projects, type GolashApp } from "@/content";
import { PageLink } from "./Curtain";
import { CursorBadge, useCursorBadge } from "./Marks";
import Tour from "./Tour";
import { IN_OUT, Lines } from "./motion";

const deepOf = (slug: string) => projects.find((p) => p.slug === slug)?.deep;

function Shot({ app }: { app: GolashApp }) {
  const alt = `${app.name} cover`;
  const sizes = "(max-width: 768px) 100vw, 56vw";
  const video = app.film ?? app.tour;
  return video ? <Tour src={video} poster={app.shot} alt={alt} sizes={sizes} film={app.film ? { ground: app.color, name: app.name } : undefined} /> : <Image src={app.shot} alt={alt} fill sizes={sizes} className="object-cover object-top" />;
}

function Details({ app }: { app: GolashApp }) {
  return (
    <>
      <p className="t-big font-medium">{app.tagline}</p>
      <p className="t-body mt-3 max-w-[44ch] text-dim">{app.what}</p>
      {app.stats && (
        <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4">
          {app.stats.map((s) => (
            <div key={s.label}>
              <dd className="t-huge tabular-nums" style={{ color: app.color }}>
                {s.value}
              </dd>
              <dt className="t-small mt-1 text-dim">{s.label}</dt>
            </div>
          ))}
        </dl>
      )}
      <p className="t-small mt-6 flex flex-wrap gap-x-7 gap-y-2">
        {app.caseStudy && (
          <PageLink href={`/work/${app.caseStudy}`} colour={deepOf(app.caseStudy)} className="link">
            Read the case study
          </PageLink>
        )}
        <a href={app.url} target="_blank" rel="noopener noreferrer" className="link">
          Open {app.name}
        </a>
      </p>
    </>
  );
}

/** A line under an app's name that fills while scrolling passes through that app's share of the section. */
function StepLine({ progress, index, total, color }: { progress: MotionValue<number>; index: number; total: number; color: string }) {
  const scaleX = useTransform(progress, [index / total, (index + 1) / total], [0, 1]);
  return <motion.span aria-hidden className="absolute bottom-0 left-0 h-[2px] w-full origin-left max-md:hidden" style={{ scaleX, background: color }} />;
}

const wide = () => window.matchMedia("(min-width: 768px)").matches;

export default function Golash() {
  const [active, setActive] = useState(0);
  // Wide screens: the list and the panel hold still for a stretch of scrolling, and that stretch is shared out between the apps,
  // so everyone who scrolls past sees all five without having to click.
  const track = useRef<HTMLDivElement>(null);
  const n = golashApps.length;
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (wide()) setActive(Math.min(n - 1, Math.floor(v * n)));
  });
  const app = golashApps[active];
  const lenis = useLenis();

  // The panel leans toward the pointer while it plays the chosen app, and a click opens the app itself.
  const tiltX = useSpring(0, { stiffness: 140, damping: 18 });
  const tiltY = useSpring(0, { stiffness: 140, damping: 18 });
  const badge = useCursorBadge();
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    // A slight lean only: a strong tilt reads as a gimmick.
    tiltY.set(((e.clientX - r.left) / r.width - 0.5) * 3);
    tiltX.set(((e.clientY - r.top) / r.height - 0.5) * -2.5);
    badge.bind.onPointerMove(e);
  };
  const leave = () => {
    tiltX.set(0);
    tiltY.set(0);
    badge.bind.onPointerLeave();
  };

  // On phones the chosen app opens under its own name. The one above it closes at the same time,
  // which would carry the tapped name off screen, so the page follows it once both have settled.
  const choose = (i: number, row: HTMLElement) => {
    // On wide screens a click moves the page to that app's stretch of the scroll, and the scroll position picks the app.
    const el = track.current;
    if (wide() && el) {
      const y = el.getBoundingClientRect().top + window.scrollY + ((i + 0.5) / n) * (el.offsetHeight - window.innerHeight);
      if (lenis) lenis.scrollTo(y);
      else window.scrollTo({ top: y });
      return;
    }
    setActive(i);
    if (i !== active && window.matchMedia("(max-width: 767px)").matches) setTimeout(() => lenis?.scrollTo(row, { offset: -64 }), 560);
  };

  return (
    <section data-section="Golash" id="golash" className="wrap bg-black py-[clamp(5rem,11vw,10rem)] text-paper">
      <div className="grid gap-x-8 gap-y-8 md:grid-cols-12">
        <h2 className="t-mega md:col-span-7">
          <Lines lines={["golash"]} />
        </h2>
        <div className="md:col-span-5 md:pt-4">
          <p className="t-big">The company I am building: five apps and eleven free tools for Indian college students, now in soft launch. I design, build and run all of it.</p>
          <p className="t-small mt-6 flex flex-wrap gap-x-7 gap-y-2">
            <PageLink href="/work/golash" colour={deepOf("golash")} className="link">
              Read how Golash is built
            </PageLink>
            <a href="https://golash.in" target="_blank" rel="noopener noreferrer" className="link">
              Visit golash.in
            </a>
          </p>
        </div>
      </div>

      <div ref={track} className="mt-[clamp(3rem,7vw,6rem)] md:mt-0 md:h-[270vh]">
      <div className="md:sticky md:top-0 md:flex md:h-screen md:items-center">
      <div className="grid w-full items-start gap-x-8 gap-y-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <ul>
            {golashApps.map((a, i) => (
              <li key={a.name} className="rule relative">
                <StepLine progress={scrollYProgress} index={i} total={n} color={a.color} />
                <button
                  type="button"
                  aria-pressed={i === active}
                  onClick={(e) => choose(i, e.currentTarget)}
                  className={"flex w-full items-center gap-4 py-4 text-left transition-opacity duration-300" + (i === active ? "" : " md:opacity-[0.42]")}
                >
                  <span
                    aria-hidden
                    className="h-3.5 w-3.5 shrink-0 transition-colors duration-300"
                    style={{ background: i === active ? a.color : "transparent", boxShadow: `inset 0 0 0 1.5px ${a.color}` }}
                  />
                  <span className="min-w-0">
                    <span className="t-big block font-medium">{a.name}</span>
                    {i !== active && <span className="t-small mt-1 block text-dim md:hidden">{a.tagline}</span>}
                  </span>
                  {a.caseStudy && <span className="t-small ml-auto max-md:hidden">Case study</span>}
                  {/* Phones: a closed app still shows its cover, so all five are seen without tapping */}
                  {i !== active && (
                    <span className="relative ml-auto aspect-[16/9] w-28 shrink-0 overflow-hidden md:hidden">
                      <Image src={a.shot} alt="" fill sizes="112px" className="object-cover" />
                    </span>
                  )}
                </button>

                {/* Phones: the picture and the details open right here, under the name that was tapped */}
                <AnimatePresence initial={false}>
                  {i === active && (
                    <motion.div
                      className="overflow-hidden md:hidden"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: IN_OUT }}
                    >
                      <a
                        href={a.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${a.name} in a new tab`}
                        className="relative block aspect-[16/9] w-full overflow-hidden"
                        style={{ background: a.color }}
                      >
                        <div className="absolute inset-2">
                          <Shot app={a} />
                        </div>
                      </a>
                      <div className="pb-8 pt-6">
                        <Details app={a} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            ))}
            <li className="rule" aria-hidden />
          </ul>

          <div className="mt-8 min-h-[13rem] max-md:hidden" aria-live="polite">
            <Details app={app} />
          </div>
        </div>

        <div
          className="relative max-md:hidden md:col-span-7"
          style={{ perspective: "1400px" }}
          onPointerMove={move}
          onPointerEnter={badge.bind.onPointerEnter}
          onPointerLeave={leave}
        >
          <motion.a
            href={app.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${app.name} in a new tab`}
            className="relative block aspect-[16/9] w-full overflow-hidden"
            style={{ rotateX: tiltX, rotateY: tiltY }}
            animate={{ backgroundColor: app.color }}
            whileHover={{ scale: 1.025 }}
            transition={{ duration: 0.5, ease: IN_OUT }}
          >
            <AnimatePresence initial={false}>
              <motion.div
                key={app.name}
                className="absolute inset-[clamp(0.75rem,1.6vw,1.5rem)]"
                initial={{ clipPath: "inset(100% 0 0 0)" }}
                animate={{ clipPath: "inset(0% 0 0 0)" }}
                exit={{ opacity: 0.999 }}
                transition={{ duration: 0.7, ease: IN_OUT }}
              >
                <Shot app={app} />
              </motion.div>
            </AnimatePresence>
          </motion.a>
          <CursorBadge x={badge.x} y={badge.y} on={badge.on}>
            Open the app
          </CursorBadge>
        </div>
      </div>
      </div>
      </div>
    </section>
  );
}
