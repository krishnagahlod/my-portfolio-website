"use client";

import { useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type PointerEvent } from "react";

type Part = { text: string; top: number };

/**
 * The site's own scroll bar, in place of the browser's. Its track is cut into the sections of the page, so it is also a map:
 * pointing at a part names it, a click goes to it, and the thumb drags like any other.
 * Sections are the elements that carry data-section. Touch screens keep their own bar, and keyboards scroll as always.
 */
export default function ScrollBar() {
  const path = usePathname();
  const lenis = useLenis();
  const thumb = useRef<HTMLDivElement>(null);
  const grab = useRef<number | null>(null); // where on the thumb it was taken, while it is dragged
  const [parts, setParts] = useState<Part[]>([]);
  const [label, setLabel] = useState<{ text: string; y: number } | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    const place = () => {
      const el = thumb.current;
      if (!el) return;
      const room = root.scrollHeight - innerHeight;
      const size = Math.max(36, (innerHeight * innerHeight) / root.scrollHeight);
      el.style.height = size + "px";
      el.style.transform = `translateY(${room > 0 ? (scrollY / room) * (innerHeight - size) : 0}px)`;
      el.parentElement!.style.visibility = room > 1 ? "visible" : "hidden";
    };
    const measure = () => {
      const found = [...document.querySelectorAll<HTMLElement>("[data-section]")].map((s) => ({ text: s.dataset.section!, top: (s.getBoundingClientRect().top + scrollY) / root.scrollHeight }));
      setParts(found[0]?.top > 0.01 ? [{ text: "Top", top: 0 }, ...found] : found);
      place();
    };
    measure();
    const size = new ResizeObserver(measure);
    size.observe(document.body);
    window.addEventListener("scroll", place, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      size.disconnect();
      window.removeEventListener("scroll", place);
      window.removeEventListener("resize", measure);
    };
  }, [path]);

  const partAt = (y: number) => parts.findLast((p) => p.top * innerHeight <= y);
  const go = (top: number, immediate: boolean) => (lenis ? lenis.scrollTo(top, { immediate }) : window.scrollTo({ top }));

  const down = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.preventDefault(); // no text selection while dragging
    const box = thumb.current!.getBoundingClientRect();
    if (e.clientY >= box.top && e.clientY <= box.bottom) {
      grab.current = e.clientY - box.top;
      e.currentTarget.setPointerCapture(e.pointerId);
      return;
    }
    const height = document.documentElement.scrollHeight;
    go((partAt(e.clientY)?.top ?? e.clientY / innerHeight) * height, false);
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (grab.current !== null) {
      const room = document.documentElement.scrollHeight - innerHeight;
      go(((e.clientY - grab.current) / (innerHeight - thumb.current!.offsetHeight)) * room, true);
    }
    const part = partAt(e.clientY);
    setLabel(part ? { text: part.text, y: Math.min(innerHeight - 24, Math.max(24, e.clientY)) } : null);
  };
  const release = () => {
    grab.current = null;
  };

  return (
    <div aria-hidden className="scroller">
      <div className="scroller-bar" onPointerDown={down} onPointerMove={move} onPointerUp={release} onPointerCancel={release} onPointerLeave={() => grab.current === null && setLabel(null)}>
        {parts.map((p, i) => (
          <span key={p.text} className="scroller-part" style={{ top: `calc(${p.top * 100}% + 2px)`, height: `calc(${((parts[i + 1]?.top ?? 1) - p.top) * 100}% - 4px)` }} />
        ))}
        <div ref={thumb} className="scroller-thumb" />
      </div>
      {label && (
        <p className="scroller-label t-small" style={{ top: label.y }}>
          {label.text}
        </p>
      )}
    </div>
  );
}
