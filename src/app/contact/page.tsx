import type { Metadata } from "next";
import ContactDesk from "@/components/ContactDesk";
import { Lines } from "@/components/motion";
import { goodToKnow, person } from "@/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write to Krishna Gahlod about a role, a project or a question: pick what it is about and the email is started for you.",
  alternates: { canonical: "/contact" },
};

const elsewhere = [
  { label: "LinkedIn", text: "Connect with me", href: person.linkedin },
  { label: "GitHub", text: "Read the code", href: person.github },
];

export default function ContactPage() {
  return (
    <div className="wrap flex min-h-screen flex-col bg-black pb-6 pt-[clamp(6.5rem,10vw,8.5rem)] text-paper">
      <p className="t-small flex items-center gap-3">
        <span aria-hidden className="live-dot" />
        {person.seeking}. {person.ideal}.
      </p>
      <h1 className="t-mega mt-4">
        <Lines onView={false} delay={0.45} lines={["Write to me"]} />
      </h1>

      <div className="mt-[clamp(2.5rem,6vw,5rem)]">
        <ContactDesk />
      </div>

      <section className="mt-[clamp(4rem,8vw,7rem)] grid gap-x-8 gap-y-8 lg:grid-cols-12">
        <h2 className="t-huge lg:col-span-5">
          <Lines lines={["Good to know", "before you write"]} />
        </h2>
        <dl className="lg:col-span-6 lg:col-start-7">
          {goodToKnow.map((g) => (
            <div key={g.label} className="rule grid grid-cols-12 gap-x-6 gap-y-1 py-4">
              <dt className="t-small col-span-12 pt-1.5 text-dim sm:col-span-3">{g.label}</dt>
              <dd className="t-big col-span-12 sm:col-span-9">{g.text}</dd>
            </div>
          ))}
          <div className="rule" aria-hidden />
        </dl>
      </section>

      <ul className="t-lead mt-[clamp(3rem,6vw,5rem)]">
        {elsewhere.map((l) => (
          <li key={l.label} className="rule">
            <a href={l.href} target="_blank" rel="noopener noreferrer" className="group -mx-3 flex items-baseline justify-between gap-6 px-3 py-3 transition-colors duration-300 hover:bg-paper hover:text-ink">
              <span className="font-medium">{l.label}</span>
              <span className="t-body text-dim transition-colors duration-300 group-hover:text-ink">{l.text}</span>
            </a>
          </li>
        ))}
      </ul>

      <footer className="rule t-small mt-auto flex flex-wrap justify-between gap-3 pt-4 text-dim">
        <p>Krishna Gahlod, 2026</p>
        <p>IIT Bombay, Mumbai, India</p>
      </footer>
    </div>
  );
}
