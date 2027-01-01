"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { person } from "@/content";
import Portrait from "./Portrait";
import { IN_OUT, Lines, OUT } from "./motion";

// The longer wait applies once per full page load, while the opening sheet (Intro) is still over the page.
let played = false;

export function MumbaiTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" }).format(new Date());
    setTime(format());
    const id = setInterval(() => setTime(format()), 30000);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums">{time ? `${time} in Mumbai` : "Mumbai"}</span>;
}

export default function Hero() {
  const [first] = useState(!played);
  useEffect(() => {
    played = true;
  }, []);
  const delay = first ? 1.15 : 0.25;

  // As the hero scrolls away, the headline and the portrait drift apart.
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const headY = useTransform(scrollYProgress, [0, 1], ["0%", "-22%"]);
  const portraitY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

  return (
    <section data-section="Top" ref={ref} className="wrap relative flex min-h-[100svh] flex-col justify-end overflow-hidden pt-28">

      {/* The figure stands on the rule above the meta row */}
      <motion.div
        className="absolute right-[var(--pad)] aspect-[1000/1190] max-md:top-20 max-md:w-[62vw] md:bottom-[5.25rem] md:h-[min(76svh,48vw)]"
        style={{ y: portraitY }}
        // On a full page load the portrait is in the page from the first paint, under the opening sheet, so it is not held back by scripts.
        // It only wipes in on a return to the home page from another page.
        initial={first ? false : { clipPath: "inset(100% 0 0 0)" }}
        animate={{ clipPath: "inset(0% 0 0 0)" }}
        transition={{ duration: 1.3, ease: IN_OUT, delay: delay + 0.05 }}
      >
        <Portrait peekAfter={delay + 1.5} />
      </motion.div>

      {/* On phones the figure sits above the headline, so this keeps its room */}
      <div aria-hidden className="h-[calc(74vw-1rem)] shrink-0 md:hidden" />

      {/* Difference blending keeps the headline readable where it crosses the figure */}
      <motion.h1 className="t-mega pointer-events-none relative z-10 text-white mix-blend-difference" style={{ y: headY }}>
        <Lines onView={false} delay={delay} lines={["Krishna Gahlod", "builds AI products", "and ships them."]} />
      </motion.h1>

      {/* The short introduction: top left on wide screens, under the headline on phones */}
      <motion.div
        className="relative z-10 mt-6 md:order-first md:mb-auto md:mt-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: OUT, delay: delay + 0.45 }}
      >
        <p className="t-lead max-w-[40ch]">{person.intro}</p>
        {/* The two things a recruiter came for, before any scrolling */}
        <p className="mt-6 flex flex-wrap gap-3 text-[0.95rem] font-medium">
          <a href={person.resume} target="_blank" rel="noopener" className="bg-black px-5 py-3 text-paper transition-opacity duration-300 hover:opacity-75">
            Résumé (PDF)
          </a>
          <a href={"mailto:" + person.email} className="px-5 py-3 shadow-[inset_0_0_0_1.5px_currentColor] transition-colors duration-300 hover:bg-black hover:text-paper">
            Email me
          </a>
          {/* Phones have no room for this in the menu */}
          <a href={person.booking} target="_blank" rel="noopener noreferrer" className="px-5 py-3 shadow-[inset_0_0_0_1.5px_currentColor] md:hidden">
            Book a call
          </a>
        </p>
      </motion.div>

      <motion.div
        className="rule t-small relative z-10 mt-9 grid grid-cols-2 gap-x-6 gap-y-3 bg-paper pb-7 pt-5 md:grid-cols-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: OUT, delay: delay + 0.55 }}
      >
        <p className="flex items-start gap-2.5">
          <span aria-hidden className="live-dot mt-[0.45em] shrink-0" />
          <a href="#roles" className="link">
            {person.seeking}
          </a>
        </p>
        <p>{person.ideal}</p>
        <p>
          Founder of Golash, CTO at Tarashio
          <br />
          Chemical Engineering, IIT Bombay, class of 2027
        </p>
        <p className="md:text-right">
          <a href="#golash" className="link">
            Scroll to the work
          </a>
        </p>
      </motion.div>
    </section>
  );
}
