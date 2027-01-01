"use client";

import { animate, motion, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { IN_OUT } from "./motion";
import { person } from "@/content";

/**
 * A short opening on the first page of a visit: the name, a count to 100, then the sheet lifts off the page.
 * It is kept under two seconds and is shown once per browser tab, so nobody waits for it twice.
 * The server sends it already in place, which is why it cannot flash in after the page.
 */
export default function Intro() {
  const [state, setState] = useState<"count" | "lift" | "gone">("count");
  const count = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const path = usePathname();

  // A note for engineers who open DevTools.
  useEffect(() => {
    console.log(`%cHi, I'm Krishna. Looking under the hood? Say hello: ${person.email}\nThe source is public: ${person.github}/my-portfolio-website`, "font: 14px/1.5 sans-serif");
  }, []);

  useEffect(() => {
    let seen = true;
    try {
      seen = sessionStorage.getItem("intro") === "1";
      sessionStorage.setItem("intro", "1");
    } catch {}
    if (seen || reduce) {
      setState("gone");
      return;
    }
    const run = animate(0, 100, {
      duration: 1,
      ease: "easeInOut",
      onUpdate: (v) => {
        if (count.current) count.current.textContent = String(Math.round(v));
      },
      onComplete: () => setState("lift"),
    });
    return () => run.stop();
  }, [reduce]);

  if (state === "gone" || path === "/clients") return null;
  return (
    <motion.div
      aria-hidden
      className="intro wrap fixed inset-0 z-[95] flex flex-col justify-between bg-black py-[clamp(1.25rem,3vw,2.5rem)] text-paper"
      initial={false}
      animate={{ y: state === "lift" ? "-100%" : "0%" }}
      transition={{ duration: 0.7, ease: IN_OUT }}
      onAnimationComplete={() => state === "lift" && setState("gone")}
    >
      <span />
      <div className="flex items-end justify-between gap-6">
        <div>
          <p className="t-huge">Krishna Gahlod</p>
          <p className="t-lead mt-3 text-dim">builds AI products and ships them.</p>
        </div>
        <p className="t-mega tabular-nums">
          <span ref={count}>0</span>
        </p>
      </div>
    </motion.div>
  );
}
