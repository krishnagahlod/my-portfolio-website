"use client";

import { useEffect, useState } from "react";
import { moreResumes, person, roles } from "@/content";

// What a visitor may be writing about. A role also knows which résumé answers it.
const topics = [
  ...roles.map((r) => {
    // Mid-sentence the title loses its capital (but "AI" keeps both) and takes "a" or "an".
    const title = r.title.replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase());
    const article = /^[aeiou]/i.test(title) ? "an" : "a";
    return { label: `A role: ${r.title}`, subject: `${r.title} role`, opener: `I am hiring for ${article} ${title} role and would like to talk.`, resume: { name: r.resume.name, file: r.resume.file } };
  }),
  ...moreResumes.map((r) => {
    const field = r.name.replace(" résumé", "").toLowerCase();
    return { label: `A role: ${field}`, subject: `A ${field} role`, opener: `I am hiring for a ${field} role and would like to talk.`, resume: { name: r.name.toLowerCase(), file: r.file } };
  }),
  { label: "A project together", subject: "A project to work on together", opener: "I have a project in mind and would like to work on it with you.", resume: undefined },
  { label: "A question about your work", subject: "A question about your work", opener: "I saw your portfolio and have a question about one of the projects.", resume: undefined },
];

const clock = (zone?: string) => new Intl.DateTimeFormat("en-GB", { timeZone: zone, hour: "2-digit", minute: "2-digit" }).format(new Date());
// Minutes that a time zone is ahead of UTC right now.
const offset = (zone?: string) => {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: zone, timeZoneName: "longOffset" }).formatToParts(new Date());
  const m = /([+-])(\d{2}):(\d{2})/.exec(parts.find((p) => p.type === "timeZoneName")?.value ?? "");
  return m ? (m[1] === "-" ? -1 : 1) * (Number(m[2]) * 60 + Number(m[3])) : 0;
};

/** The two clocks: the visitor's and mine, with the gap between them in words. They appear once the browser has told us its time zone. */
function Clocks() {
  const [now, setNow] = useState<{ yours: string; mine: string; gap: string } | null>(null);
  useEffect(() => {
    const read = () => {
      const d = offset("Asia/Kolkata") - offset();
      const span = `${Math.floor(Math.abs(d) / 60)} h${Math.abs(d) % 60 ? ` ${Math.abs(d) % 60} min` : ""}`;
      setNow({ yours: clock(), mine: clock("Asia/Kolkata"), gap: d === 0 ? "We are in the same time zone." : `Mumbai is ${span} ${d > 0 ? "ahead of" : "behind"} you.` });
    };
    read();
    const id = setInterval(read, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="grid grid-cols-2 gap-x-8 gap-y-4">
      {[
        ["Your time", now?.yours],
        ["Mumbai", now?.mine],
      ].map(([label, time]) => (
        <div key={label} className="rule pt-4">
          <p className="t-small text-dim">{label}</p>
          <p className="t-mega mt-2 tabular-nums">{time ?? "--:--"}</p>
        </div>
      ))}
      <p className="t-lead col-span-2 text-dim" aria-live="polite">
        {now?.gap}
      </p>
    </div>
  );
}

/**
 * The contact page: say what the message is about and the email is started for you,
 * with the résumé that fits that role beside it.
 */
export default function ContactDesk() {
  const [pick, setPick] = useState(0);
  const [copied, setCopied] = useState(false);
  const topic = topics[pick];
  const body = `Hi Krishna,\n\n${topic.opener}\n\n`;
  const mailto = `mailto:${person.email}?subject=${encodeURIComponent(topic.subject)}&body=${encodeURIComponent(body)}`;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = mailto;
    }
  };

  return (
    <div className="grid gap-x-8 gap-y-14 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <h2 className="t-small text-dim">What is it about?</h2>
        <ul className="mt-4">
          {topics.map((t, i) => (
            <li key={t.label} className="rule">
              <button type="button" aria-pressed={i === pick} onClick={() => setPick(i)} className="flex w-full items-center gap-4 py-3 text-left transition-opacity duration-300" style={{ opacity: i === pick ? 1 : 0.45 }}>
                <span aria-hidden className="h-3 w-3 shrink-0" style={{ background: i === pick ? "var(--color-paper)" : "transparent", boxShadow: "inset 0 0 0 1.5px var(--color-paper)" }} />
                <span className="t-big font-medium">{t.label}</span>
              </button>
            </li>
          ))}
          <li className="rule" aria-hidden />
        </ul>
      </div>

      <div className="lg:col-span-6 lg:col-start-7">
        <h2 className="t-small text-dim">Your email, started</h2>
        {/* The draft is a sheet of paper on the black page. It changes with the choice on the left. */}
        <div className="mt-4 bg-paper p-[clamp(1.25rem,2.4vw,2.5rem)] text-ink" aria-live="polite">
          <dl className="t-body">
            <div className="grid grid-cols-12 gap-x-4 border-b border-black/15 pb-3">
              <dt className="col-span-3 text-mute sm:col-span-2">To</dt>
              <dd className="col-span-9 font-medium sm:col-span-10">{person.email}</dd>
            </div>
            <div className="grid grid-cols-12 gap-x-4 border-b border-black/15 py-3">
              <dt className="col-span-3 text-mute sm:col-span-2">Subject</dt>
              <dd className="col-span-9 font-medium sm:col-span-10">{topic.subject}</dd>
            </div>
          </dl>
          <p className="t-lead mt-5">Hi Krishna,</p>
          <p className="t-lead mt-3 min-h-[4.5em]">{topic.opener}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={mailto} className="t-lead bg-black px-5 py-3 font-medium text-paper transition-opacity duration-300 hover:opacity-80">
              Open this in my email app
            </a>
            <button type="button" onClick={copy} className="t-lead px-5 py-3 font-medium shadow-[inset_0_0_0_1.5px_#000]">
              {copied ? "Address copied" : "Copy the address"}
            </button>
          </div>
        </div>
        {topic.resume && (
          <p className="t-lead mt-5">
            <a href={topic.resume.file} target="_blank" rel="noopener" className="link font-medium">
              Read the {topic.resume.name} first (PDF)
            </a>
          </p>
        )}
      </div>

      <div className="lg:col-span-12">
        <Clocks />
        {/* Talking is often quicker than writing: the calendar opens on cal.com in a new tab */}
        <a
          href={person.booking}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 bg-paper px-[clamp(1.25rem,2.4vw,2.5rem)] py-[clamp(1rem,1.8vw,1.5rem)] text-ink transition-colors duration-300 hover:bg-white"
        >
          <span className="t-big font-medium">Book a 30 minute call</span>
          <span className="t-body text-mute">Pick a time that suits you. The calendar shows it in your time zone.</span>
        </a>
      </div>
    </div>
  );
}
