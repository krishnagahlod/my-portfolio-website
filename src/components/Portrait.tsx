"use client";

import { animate, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent } from "react";

// The photo background is baked to the page grey (#eaeaea), so the lens edge disappears into the page. A new file name skips the image cache.
const SRC = "/img/portrait-v2.webp";
const lens = (inner: string, outer: string) => `radial-gradient(circle var(--r) at var(--mx) var(--my), ${inner} 52%, ${outer} 100%)`;

/**
 * The portrait is printed as halftone dots. Pointing at it opens the photograph underneath, in a circle that grows from the pointer until it covers the whole figure.
 * A click or tap keeps the photograph open and another returns to the dots, so phones and keyboards get the full reveal too.
 * The dots are drawn once; the reveal is two CSS masks driven by three variables, so it costs nothing to animate.
 */
export default function Portrait({ peekAfter }: { peekAfter: number }) {
  const wrap = useRef<HTMLButtonElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const spring = { stiffness: 150, damping: 22, mass: 0.5 };
  // One-off spring animations rather than useSpring: they end, so the page goes idle once the reveal has finished.
  const r = useMotionValue(0);
  const to = (v: number) => animate(r, v, { type: "spring", stiffness: 55, damping: 17, restDelta: 0.5 }); // slow enough to read as a dissolve
  const [pinned, setPinned] = useState(false);
  const pinnedRef = useRef(false);
  const mx = useSpring(0, spring);
  const my = useSpring(0, spring);
  const rPx = useTransform(r, (v) => `${Math.max(v, 0.01)}px`);
  const mxPx = useTransform(mx, (v) => `${v}px`);
  const myPx = useTransform(my, (v) => `${v}px`);

  useEffect(() => {
    const el = wrap.current;
    const c = canvas.current;
    if (!el || !c) return;
    const img = new window.Image();
    const draw = () => {
      if (!img.complete || !img.naturalWidth) return;
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return; // the element is leaving the page
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = w * dpr;
      c.height = h * dpr;
      const cell = Math.max(3, w / 150); // fine enough that the face reads as a face
      const rowH = cell * 0.866; // staggered rows pack the dots like a printed screen
      const cols = Math.ceil(w / cell);
      const rows = Math.ceil(h / rowH);
      const off = document.createElement("canvas");
      off.width = cols;
      off.height = rows;
      const octx = off.getContext("2d", { willReadFrequently: true });
      const ctx = c.getContext("2d");
      if (!octx || !ctx) return;
      octx.imageSmoothingQuality = "high";
      octx.drawImage(img, 0, 0, cols, rows);
      const px = octx.getImageData(0, 0, cols, rows).data;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#000";
      ctx.beginPath();
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const v = px[(y * cols + x) * 4];
          if (v >= 231) continue; // the grey background
          // Light skin and the shirt keep a small dot, so hands read as hands instead of white cut-outs.
          const dark = Math.max(1 - v / 234, 0.16);
          const rad = Math.pow(dark, 1.05) * cell * 0.64; // a softer curve keeps skin light and the suit solid
          const cx = x * cell + (y % 2 ? cell : cell / 2);
          const cy = y * rowH + rowH / 2;
          ctx.moveTo(cx + rad, cy);
          ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        }
      }
      ctx.fill();
    };
    img.onload = draw;
    img.src = SRC;
    const ro = new ResizeObserver(draw);
    ro.observe(el);

    // Open the lens over the face once, so the interaction is discoverable.
    const open = setTimeout(() => {
      mx.jump(el.clientWidth * 0.5);
      my.jump(el.clientHeight * 0.24);
      to(el.clientWidth * 0.3);
    }, peekAfter * 1000);
    const close = setTimeout(() => !pinnedRef.current && to(0), peekAfter * 1000 + 1500);
    return () => {
      ro.disconnect();
      clearTimeout(open);
      clearTimeout(close);
    };
  }, [mx, my, r, peekAfter]);

  // Open from a point. The radius reaches the farthest corner, over 0.52 because the mask is solid only to 52% of its radius.
  const openAt = (x: number, y: number, w: number, h: number) => {
    mx.jump(x);
    my.jump(y);
    to(Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) / 0.52);
  };
  const enter = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse") return; // touch opens on tap instead
    const rect = e.currentTarget.getBoundingClientRect();
    openAt(e.clientX - rect.left, e.clientY - rect.top, rect.width, rect.height);
  };
  const leave = () => {
    if (!pinnedRef.current) to(0);
  };
  const toggle = (e: MouseEvent<HTMLButtonElement>) => {
    const next = !pinnedRef.current;
    pinnedRef.current = next;
    setPinned(next);
    if (!next) return to(0);
    const rect = e.currentTarget.getBoundingClientRect();
    // A keyboard press has no pointer position, so it opens from the face.
    const keyboard = e.detail === 0;
    openAt(keyboard ? rect.width * 0.5 : e.clientX - rect.left, keyboard ? rect.height * 0.24 : e.clientY - rect.top, rect.width, rect.height);
  };

  return (
    <motion.button
      ref={wrap}
      type="button"
      aria-pressed={pinned}
      aria-label={pinned ? "Show the portrait as dots" : "Show the full photograph"}
      className="relative block h-full w-full cursor-pointer touch-pan-y"
      style={{ "--r": rPx, "--mx": mxPx, "--my": myPx } as unknown as CSSProperties}
      onPointerEnter={enter}
      onPointerLeave={leave}
      onClick={toggle}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={SRC}
        fetchPriority="high"
        alt="Krishna Gahlod"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ maskImage: lens("#000", "transparent"), WebkitMaskImage: lens("#000", "transparent") }}
      />
      <canvas
        ref={canvas}
        aria-hidden
        className="absolute inset-0 h-full w-full"
        style={{ maskImage: lens("transparent", "#000"), WebkitMaskImage: lens("transparent", "#000") }}
      />
    </motion.button>
  );
}
