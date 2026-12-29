"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/content";

type Group = NonNullable<Project["chat"]>[number];

/** A real conversation replayed in a chat window: the bot "types", my replies drop in, and the moment of the day is named beside it. */
export default function ChatReplay({ chat, deep, bright }: { chat: Group[]; deep: string; bright: string }) {
  const all = chat.flatMap((g, gi) => g.messages.map((m, mi) => ({ ...m, gi, first: mi === 0 })));
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { once: true, amount: 0.4 });
  const calm = useReducedMotion();
  const [shown, setShown] = useState(0);
  const done = shown >= all.length;
  const next = all[shown];

  // One message at a time: bot messages wait as long as a short read; my own arrive quickly.
  useEffect(() => {
    if (calm) return setShown(all.length);
    if (!seen || done) return;
    const wait = next.from === "bot" ? Math.min(900 + next.text.length * 9, 2400) : 800;
    const t = setTimeout(() => setShown((n) => n + 1), shown === 0 ? 400 : wait);
    return () => clearTimeout(t);
  }, [seen, shown, done, calm, next, all.length]);

  useEffect(() => {
    const el = box.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: calm ? "auto" : "smooth" });
  }, [shown, calm]);

  const now = done ? chat.length - 1 : (next?.gi ?? 0);

  return (
    <div className="grid gap-8 md:grid-cols-12 md:items-center">
      <ol className="order-last grid gap-4 md:order-none md:col-span-4">
        {chat.map((g, k) => (
          <li key={g.label} className="flex items-baseline gap-3 transition-opacity duration-500" style={{ opacity: k === now ? 1 : 0.4 }}>
            <span className="t-small tabular-nums" style={{ color: deep }}>0{k + 1}</span>
            <span>
              <span className="t-lead block font-medium">{g.label}</span>
              {g.note && <span className="t-small text-mute">{g.note}</span>}
            </span>
          </li>
        ))}
        <li>
          <button type="button" onClick={() => setShown(0)} disabled={!done} className="link t-small mt-2 font-medium disabled:opacity-0">
            Play again
          </button>
        </li>
      </ol>

      <div className="md:col-span-8">
        <div
          ref={box}
          role="log"
          aria-label="A day of messages with the agent"
          className="h-[34rem] overflow-y-auto overscroll-contain px-4 py-5 sm:px-8"
          style={{ background: `linear-gradient(160deg, ${bright}33, ${bright}14)`, scrollbarWidth: "none" }}
        >
          <div className="mx-auto grid max-w-[32rem] gap-2">
            {all.slice(0, shown).map((m, i) => (
              <div key={i} className="grid gap-2" style={{ animation: calm ? undefined : "chat-in 0.35s var(--ease) both" }}>
                {m.first && chat[m.gi].day && (
                  <p className="t-small mx-auto my-2 rounded-full px-3 py-0.5 text-white" style={{ background: `${deep}99` }}>
                    {chat[m.gi].day}
                  </p>
                )}
                <p
                  className={`t-body max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 shadow-sm ${m.from === "me" ? "justify-self-end rounded-br-sm" : "justify-self-start rounded-bl-sm bg-white"}`}
                  style={m.from === "me" ? { background: "#dcf8c6" } : undefined}
                >
                  {m.text.split("**").map((s, j) => (j % 2 ? <strong key={j}>{s}</strong> : s))}
                </p>
                {m.buttons && (
                  <div className="grid w-full gap-1.5 sm:max-w-[85%]">
                    {m.buttons.map((row) => (
                      <div key={row.join()} className="flex gap-1.5">
                        {row.map((b) => (
                          <span key={b} className="t-small flex-1 truncate rounded-lg px-2 py-1.5 sm:px-3 text-center font-medium text-white" style={{ background: `${deep}b3` }}>
                            {b}
                          </span>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {!done && seen && next.from === "bot" && (
              <p aria-hidden className="flex w-16 justify-center gap-1 justify-self-start rounded-2xl rounded-bl-sm bg-white px-4 py-3.5 shadow-sm">
                {[0, 1, 2].map((d) => (
                  <span key={d} className="h-1.5 w-1.5 rounded-full bg-black/40" style={{ animation: `chat-dot 1s ${d * 0.15}s infinite` }} />
                ))}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
