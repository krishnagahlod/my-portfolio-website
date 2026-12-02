"use client";

import { useLenis } from "lenis/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { anchor, experience, leadership, projects } from "@/content";
import { PageLink } from "./Curtain";
import { figures } from "./Figures";
import Glyph from "./Glyph";
import { InView, Marks } from "./Marks";
import { IN_OUT, Lines } from "./motion";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const START = 2025;
// shortcut: the chart ends at December 2026 and "to now" bars run to that edge; add 12 when 2027 work is listed.
const SPAN = 24;

/** Reads "May to Jul 2026", "Nov 2025 to Jan 2026" or "Sep 2026 to now" into month positions on the chart. */
function months(when: string) {
  const [from, to] = when.split(" to ");
  const live = to === "now";
  const at = (s: string, year?: number) => {
    const [m, y] = s.split(" ");
    return ((y ? Number(y) : year!) - START) * 12 + MONTHS.indexOf(m);
  };
  const end = live ? SPAN : at(to) + 1;
  return { start: at(from, live ? undefined : Number(to.split(" ")[1])), end, live };
}

type Row = { id: string; name: string; sub: string; when: string; bar: string; panel: ReactNode };

const chips = "accent px-2.5 py-1 shadow-[inset_0_0_0_1px_currentColor]";

// Roles open on their deep colour with the figure that belongs to them.
const roles: Row[] = experience.map((job) => ({
  id: anchor(job.company),
  name: job.company,
  sub: job.role,
  when: job.when,
  bar: job.deep,
  panel: (
    <div className="bg-[var(--ground)] text-paper" style={{ "--ground": job.deep, "--accent": job.bright } as CSSProperties}>
      <div className="wrap grid gap-x-12 gap-y-8 py-[clamp(1.5rem,3.5vw,3.5rem)] lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="accent t-small">{job.when}</p>
          <h3 className="t-huge mt-3">{job.company}</h3>
          <p className="t-lead mt-4 max-w-[30ch] font-medium">{job.role}</p>
          <p className="t-body mt-3 max-w-[40ch] opacity-70">{job.summary}</p>
          <ul aria-label="Worked with" className="t-small mt-5 flex max-w-[44ch] flex-wrap gap-1.5">
            {job.skills.map((s) => (
              <li key={s} className={chips}>
                {s}
              </li>
            ))}
          </ul>
        </div>
        <InView className="accent self-center lg:col-span-7">{figures[job.company]}</InView>
        <ul className="rule t-body grid gap-x-10 gap-y-2 pt-4 sm:grid-cols-2 lg:col-span-12">
          {job.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
    </div>
  ),
}));

// Positions open on their bright colour, led by their biggest number and their symbol.
const positions: Row[] = leadership.map((role) => ({
  id: anchor(role.title),
  name: role.title,
  sub: role.where,
  when: role.when,
  bar: role.bright,
  panel: (
    <div className="tone" style={{ "--deep": role.deep, "--bright": role.bright } as CSSProperties}>
      <div className="wrap grid gap-x-12 gap-y-8 py-[clamp(1.5rem,3.5vw,3.5rem)] lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="t-small font-medium">
            {role.where}, {role.when}
          </p>
          <h3 className="mt-3 text-[clamp(1.75rem,3.2vw,3.5rem)] font-medium leading-none tracking-[-0.04em]">{role.title}</h3>
          <p className="t-body mt-4 max-w-[44ch] opacity-80">{role.text}</p>
          {role.link && (
            <PageLink href={role.link.href} colour={projects.find((p) => role.link?.href.endsWith(p.slug))?.deep} className="link t-small mt-4 inline-block font-medium">
              {role.link.label}
            </PageLink>
          )}
        </div>
        <div className="grid grid-cols-12 items-end gap-x-6 gap-y-6 lg:col-span-7">
          <div className="col-span-12 sm:col-span-8">
            <p className="text-[clamp(3.5rem,8vw,9.5rem)] font-medium leading-[0.9] tracking-[-0.05em] tabular-nums">{role.number}</p>
            <p className="t-lead mt-4 max-w-[34ch]">{role.numberLabel}</p>
          </div>
          <Glyph name={role.glyph} className="col-span-4 w-20 justify-self-end max-sm:hidden sm:w-[min(100%,9rem)]" />
          <InView className="col-span-12">
            <Marks total={role.marks.total} on={role.marks.on} cols={role.marks.cols} size={13} gap={7} shape={role.marks.square ? "square" : undefined} label={role.marks.caption} />
            <p className="t-small mt-3 opacity-80">{role.marks.caption}</p>
          </InView>
        </div>
      </div>
    </div>
  ),
}));

const groups = [
  { title: "Internships and roles", rows: roles },
  { title: "Positions of responsibility", rows: positions },
];

/**
 * Every role and position on one time line, so what ran at the same time is visible at a glance.
 * The bars draw in once, in the order the work began. A row opens in place to show the whole role.
 */
export default function Timeline() {
  // The chart starts closed, so all nine bars are seen together first. "all" opens every row for reading straight through.
  const [open, setOpen] = useState("");
  const reduce = useReducedMotion();
  const lenis = useLenis();

  // A link from the home page names the role to open, as the part of the address after the #.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!groups.some((g) => g.rows.some((r) => r.id === id))) return;
    setOpen(id);
    // The page moves to the row once the curtain has lifted.
    const row = document.getElementById(id);
    const t = setTimeout(() => (lenis && row ? lenis.scrollTo(row, { offset: -96 }) : row?.scrollIntoView()), 900);
    return () => clearTimeout(t);
  }, [lenis]);

  return (
    <section className="pb-[clamp(5rem,11vw,10rem)] pt-[clamp(6.5rem,10vw,8.5rem)]">
      <div className="wrap flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <h1 className="t-mega">
          <Lines onView={false} delay={0.45} lines={["Experience"]} />
        </h1>
        <p className="t-lead max-w-[36ch] text-mute">
          Since 2025: {roles.length} roles and {positions.length} positions of responsibility, several at the same time. Pick a row to open it, or{" "}
          <button type="button" aria-pressed={open === "all"} onClick={() => setOpen(open === "all" ? "" : "all")} className="link font-medium text-ink">
            {open === "all" ? "close them all" : "open them all"}
          </button>
          .
        </p>
      </div>

      {/* The scale: the same twelve columns as every row below, so years line up with the bars */}
      <div aria-hidden className="wrap mt-[clamp(2.5rem,6vw,5rem)] grid grid-cols-12 gap-x-6 max-md:hidden">
        <div className="t-small relative col-span-9 col-start-4 h-6 text-mute">
          <span className="absolute left-0">2025</span>
          <span className="absolute left-1/2 pl-2">2026</span>
          <span className="absolute right-0">Now</span>
        </div>
      </div>

      {groups.map((group) => (
        <div key={group.title} className="mt-[clamp(1.5rem,3vw,2.5rem)] first-of-type:mt-0">
          <h2 className="wrap t-small pb-3 font-medium">{group.title}</h2>
          <ol>
            {group.rows.map((row) => {
              const { start, end, live } = months(row.when);
              const isOpen = open === row.id || open === "all";
              const late = start / SPAN > 1 - end / SPAN; // the dates sit on whichever side of the bar has more room
              return (
                <li key={row.id} id={row.id} className="scroll-mt-24">
                  <div className="wrap">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpen(isOpen ? "" : row.id)}
                      className="tl-row rule grid w-full grid-cols-12 items-center gap-x-6 gap-y-2 py-3 text-left"
                    >
                      <span className="col-span-12 flex items-start justify-between gap-4 md:col-span-3">
                        <span>
                          <span className="t-lead block font-medium">{row.name}</span>
                          <span className="t-small block text-mute">
                            {row.sub}
                            <span className="md:hidden">, {row.when}</span>
                          </span>
                        </span>
                        <span aria-hidden className="t-lead text-mute transition-transform duration-500" style={{ rotate: isOpen ? "45deg" : "0deg" }}>
                          +
                        </span>
                      </span>
                      <span className="relative col-span-12 block h-7 md:col-span-9">
                        {/* Year lines run through the padding of each row, so they join into one line down the chart */}
                        <span aria-hidden className="absolute -inset-y-3 left-0 w-px bg-black/10" />
                        <span aria-hidden className="absolute -inset-y-3 left-1/2 w-px bg-black/10" />
                        <span aria-hidden className="absolute -inset-y-3 right-0 w-px bg-black/10" />
                        <motion.span
                          className="tl-bar absolute inset-y-0 origin-left"
                          style={{ left: `${(start / SPAN) * 100}%`, width: `${((end - start) / SPAN) * 100}%`, background: row.bar }}
                          initial={reduce ? false : { scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 0.9, ease: IN_OUT, delay: 0.55 + start * 0.045 }}
                        />
                        {live && <span aria-hidden className="live-dot absolute -right-1 top-1/2 -translate-y-1/2" />}
                        <span
                          className="t-small absolute top-1/2 -translate-y-1/2 whitespace-nowrap text-mute max-md:hidden"
                          style={late ? { right: `${(1 - start / SPAN) * 100}%`, paddingRight: "0.75rem" } : { left: `${(end / SPAN) * 100}%`, paddingLeft: "0.75rem" }}
                        >
                          {row.when}
                        </span>
                      </span>
                    </button>
                  </div>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div className="overflow-hidden" initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.6, ease: IN_OUT }}>
                        {row.panel}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ol>
        </div>
      ))}
    </section>
  );
}
