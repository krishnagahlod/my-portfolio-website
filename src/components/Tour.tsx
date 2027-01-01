"use client";

import Image from "next/image";
import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

/**
 * A screenshot that turns into a looping video: a scroll-through of the live site, or the project's film.
 * The video is only fetched once it should play: while it is on screen and `play` is set.
 * A film is 16:9 and is shown whole on `ground`; with `sound` it also gets a sound button.
 */
export default function Tour({
  src,
  poster,
  alt,
  sizes,
  play = true,
  priority,
  film,
}: {
  src: string;
  poster: string;
  alt: string;
  sizes: string;
  play?: boolean;
  priority?: boolean;
  film?: { ground: string; name: string; sound?: boolean };
}) {
  const holder = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const inView = useInView(holder, { amount: 0.3 });
  const reduce = useReducedMotion();
  const [started, setStarted] = useState(false);
  const [muted, setMuted] = useState(true);
  const [asked, setAsked] = useState(false); // the visitor pressed Play, which overrides data-saver and reduced motion

  // Data-saver connections keep the still: each video is 1 to 2.5 MB. Everyone else gets the video, but only while it is on screen.
  const [allowed, setAllowed] = useState<boolean | null>(null); // null until the browser has been asked
  useEffect(() => {
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    setAllowed(!saver);
  }, []);
  const shown = (allowed === true && !reduce) || asked;
  const on = play && inView && shown;

  // Wait half a second before starting, so scrolling past a cover does not download its whole video.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (!on) {
      v.pause();
      return;
    }
    const t = setTimeout(() => v.play().catch(() => {}), asked ? 0 : 500);
    return () => clearTimeout(t);
  }, [on, asked]);

  // Only one film is heard at a time: turning one on mutes the others.
  useEffect(() => {
    const hush = (e: Event) => {
      if ((e as CustomEvent).detail !== video.current) setMuted(true);
    };
    window.addEventListener("film-sound", hush);
    return () => window.removeEventListener("film-sound", hush);
  }, []);

  const button = "t-small absolute bottom-4 right-4 bg-paper px-4 py-3 font-medium text-ink";

  return (
    <div ref={holder} className="absolute inset-0">
      <Image src={poster} alt={alt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
      {shown && (
        <video
          ref={video}
          src={src}
          muted={muted}
          loop
          playsInline
          preload="none"
          aria-hidden={!film?.sound}
          aria-label={film?.sound ? `A short film about ${film.name}` : undefined}
          tabIndex={-1}
          onPlaying={() => setStarted(true)}
          className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${film ? "object-contain" : "object-cover object-top"}`}
          style={{ opacity: started ? 1 : 0, background: film?.ground }}
        />
      )}
      {film?.sound &&
        (shown ? (
          <button
            type="button"
            className={button}
            onClick={() => {
              // Turning the sound on starts the film again, so the music is heard from its first bar.
              if (muted && video.current) video.current.currentTime = 0;
              if (muted) window.dispatchEvent(new CustomEvent("film-sound", { detail: video.current }));
              setMuted(!muted);
            }}
          >
            <span className="flex items-center gap-2">
              <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor" />
                {muted ? <path d="m16 9 6 6m0-6-6 6" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />}
              </svg>
              {muted ? "Listen with sound" : "Mute"}
            </span>
          </button>
        ) : allowed === null ? null : (
          <button type="button" className={button} onClick={() => setAsked(true)}>
            Play the film
          </button>
        ))}
    </div>
  );
}
