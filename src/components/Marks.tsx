"use client";

import { motion, useInView, useSpring, type MotionValue } from "motion/react";
import { useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";

/** Sets data-in once its content scrolls into view, which starts the CSS mark and line animations. */
export function InView({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  return (
    <div ref={ref} data-in={inView} className={className}>
      {children}
    </div>
  );
}

/** A count drawn as marks: `on` of `total` are filled. */
export function Marks({
  total,
  on,
  cols,
  size = 10,
  gap = 6,
  shape,
  label,
}: {
  total: number;
  on: number;
  cols: number;
  size?: number;
  gap?: number;
  shape?: "square" | "phone";
  label: string;
}) {
  return (
    <div role="img" aria-label={label} className="marks" data-shape={shape} style={{ "--cols": cols, "--s": `${size}px`, "--gap": `${gap}px` } as CSSProperties}>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className="mark" data-on={i < on ? "" : undefined} style={{ "--i": i } as CSSProperties} />
      ))}
    </div>
  );
}

/** A round label that follows the pointer inside the element the bindings are spread on. */
export function useCursorBadge() {
  // Tight springs: the label keeps up with the pointer instead of drifting behind it.
  const x = useSpring(0, { stiffness: 600, damping: 40, mass: 0.3 });
  const y = useSpring(0, { stiffness: 600, damping: 40, mass: 0.3 });
  const [on, setOn] = useState(false);
  const bind = {
    onPointerMove: (e: PointerEvent<HTMLElement>) => {
      const r = e.currentTarget.getBoundingClientRect();
      x.set(e.clientX - r.left);
      y.set(e.clientY - r.top);
    },
    onPointerEnter: () => setOn(true),
    onPointerLeave: () => setOn(false),
  };
  return { x, y, on, bind };
}

export function CursorBadge({ x, y, on, children }: { x: MotionValue<number>; y: MotionValue<number>; on: boolean; children: ReactNode }) {
  return (
    <motion.div aria-hidden className="cursor-badge pointer-events-none absolute left-0 top-0 z-30" style={{ x, y }}>
      {/* A small glass label beside the pointer, so it never covers the work under it */}
      <motion.div
        className="ml-4 mt-4 flex items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-black/55 py-2 pl-4 pr-3 text-[13px] font-medium tracking-tight text-white shadow-[0_8px_30px_rgba(0,0,0,0.25)] backdrop-blur-md"
        initial={false}
        animate={{ opacity: on ? 1 : 0, y: on ? 0 : 6, filter: on ? "blur(0px)" : "blur(4px)" }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
        <span aria-hidden className="text-white/70">
          ↗
        </span>
      </motion.div>
    </motion.div>
  );
}
