import { moreResumes, roles } from "@/content";
import { PageLink } from "./Curtain";
import { Lines } from "./motion";

/** The two roles I would like most, each with its strongest evidence and the résumé written for it, then the résumés for other roles. */
export default function Roles() {
  return (
    <section data-section="Hiring" id="roles" className="wrap py-[clamp(5rem,11vw,10rem)]">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <h2 className="t-mega">
          <Lines lines={["Hiring for one", "of these?"]} />
        </h2>
        <p className="t-lead max-w-[32ch] text-mute">The two roles I would like most, with the evidence for each. I am open to others as well.</p>
      </div>

      <div className="mt-[clamp(2.5rem,6vw,5rem)] grid gap-[clamp(1rem,2vw,2rem)] lg:grid-cols-2">
        {roles.map((role) => (
          <article key={role.title} className="flex flex-col gap-10 bg-black p-[clamp(1.25rem,2.4vw,2.5rem)] text-paper">
            <div>
              <h3 className="t-huge">{role.title}</h3>
              <p className="t-lead mt-5 max-w-[40ch] text-dim">{role.fit}</p>
              <p className="t-small mt-4 max-w-[52ch] text-dim">{role.also}</p>
            </div>
            <ul>
              {role.proof.map((p) => (
                <li key={p.n} className="rule grid grid-cols-12 items-baseline gap-x-6 gap-y-1 py-4">
                  <p className="t-big col-span-12 font-medium tabular-nums sm:col-span-4">{p.n}</p>
                  <p className="t-body col-span-12 text-dim sm:col-span-8">{p.text}</p>
                </li>
              ))}
            </ul>
            <PageLink href={"/for/" + role.slug} className="t-lead flex items-center justify-between gap-6 border border-paper/30 px-[clamp(1rem,1.6vw,1.5rem)] py-[clamp(1rem,1.4vw,1.3rem)] font-medium transition-colors duration-300 hover:bg-paper hover:text-ink">
              <span>What the role asks for, and my proof</span>
              <span aria-hidden>→</span>
            </PageLink>
            <p className="t-body mt-auto text-dim">{role.resume.leads}</p>
            <a
              href={role.resume.file}
              target="_blank"
              rel="noopener"
              className="-mt-5 flex items-center justify-between gap-6 bg-paper px-[clamp(1rem,1.6vw,1.5rem)] py-[clamp(1rem,1.4vw,1.3rem)] font-medium text-ink transition-colors duration-300 hover:bg-white"
            >
              <span className="t-lead">Read the {role.resume.name}</span>
              <span className="t-small">PDF</span>
            </a>
          </article>
        ))}
      </div>

      <p className="t-lead mt-[clamp(1.5rem,3vw,2.5rem)] text-mute">Hiring for something else? There is a résumé for that too.</p>
      <ul className="mt-4 grid gap-x-[clamp(1rem,2vw,2rem)] gap-y-6 lg:grid-cols-2">
        {moreResumes.map((r) => (
          <li key={r.file} className="rule pt-4">
            <a href={r.file} target="_blank" rel="noopener" className="link t-lead font-medium">
              {r.name} (PDF)
            </a>
            <p className="t-body mt-2 max-w-[52ch] text-mute">{r.leads}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
