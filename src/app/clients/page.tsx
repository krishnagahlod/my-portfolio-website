import type { Metadata } from "next";
import { CopyEmail } from "@/components/Contact";
import Cover from "@/components/Cover";
import { Lines } from "@/components/motion";
import ScrollWords from "@/components/ScrollWords";
import Tour from "@/components/Tour";
import { person, projects, type Project } from "@/content";

// The page I send to small businesses. Nothing on the site links here, and search engines are asked not to list it.
// Replies go to the freelance mailbox, which the CRM reads.
const email = "editzbykrishna@gmail.com";
const description = "Krishna Gahlod designs and builds websites, short films and business tools for small businesses.";

export const metadata: Metadata = {
  title: { absolute: "Krishna Gahlod: websites, films and tools for small businesses" },
  description,
  robots: { index: false, follow: false },
  openGraph: {
    title: "Websites, films and tools for small businesses",
    description,
    url: "/clients",
    type: "website",
    siteName: "Krishna Gahlod",
    images: [{ url: "/og/golash.jpg", width: 1200, height: 630, alt: "Golash, a family of apps designed and built by Krishna Gahlod" }],
  },
};

const project = (slug: string) => projects.find((p) => p.slug === slug)!;
const films = project("internprep-ai"); // the films section takes its colours

type Work = { name: string; kind: string; text: string; link?: { url: string; label: string }; project?: Project; tour?: { src: string; poster: string } };

const fromProject = (slug: string, kind: string, text: string): Work => {
  const p = project(slug);
  return { name: p.name, kind, text, project: p, link: p.live?.[0] };
};

const services: { title: string; line: string; gets: string[]; work?: Project; kind?: string; about?: string; also: Work[] }[] = [
  {
    title: "Websites",
    line: "A fast site that explains what you do and makes it easy to contact you.",
    gets: ["A new site, or a rebuild of one that is slow, dated or unfinished", "Designed for phones first", "Text and photos you can change without a developer"],
    work: project("hostel-affairs"),
    kind: "Institution",
    about: "The official site for IIT Bombay's 21 hostels. I designed and built it alone, and the next council can update it without touching code.",
    also: [
      {
        name: "VYBE",
        kind: "Online store",
        text: "A concept store for women's activewear, with a size finder, a wishlist, a bag and a demo checkout.",
        tour: { src: "/tour/vybe.mp4", poster: "/img/cover-vybe.webp" },
        link: { url: "https://vybe-tau-seven.vercel.app", label: "VYBE" },
      },
      {
        name: "Students' Gymkhana",
        kind: "Official organisation",
        text: "The main site for IIT Bombay's student body. Six councils, their leaders and the portals students use, in one place.",
        tour: { src: "/tour/gymkhana.mp4", poster: "/img/cover-gymkhana.webp" },
        link: { url: "https://gymkhana.iitb.ac.in", label: "Students' Gymkhana" },
      },
      fromProject("tarashio", "App launch", "The launch site for a mindset training app, with the app itself behind it. I am the CTO and built both."),
      fromProject("golash", "Company and products", "One site for my own company: five apps and a set of free tools."),
    ],
  },
  {
    title: "Films",
    line: "Short films for your site, Instagram and ads, in the style that suits your product.",
    gets: ["Script, voice-over, music and captions", "Wide for your site, vertical for reels", "Made with AI tools, then edited and checked by me"],
    also: [],
  },
  {
    title: "Tools",
    line: "Simple software for the work you still do in spreadsheets and WhatsApp.",
    gets: ["A CRM set up around how you already sell", "Lead finding, with a reason to contact each company", "Follow-ups and quotes kept in one place", "Assistants for reminders, research and daily checks"],
    work: project("growth-crm"),
    kind: "Sales",
    about: "A CRM I built. An interior design studio uses it to find clients, write to them and track each deal. The screens show sample data.",
    also: [
      fromProject("personal-agent", "Daily operations", "An assistant on Telegram that sorts tasks, sends reminders and watches my apps for errors. I use it every day."),
      fromProject("diligence-desk", "Research", "Type a company name and it researches the company, with a source quote behind every answer. A working prototype."),
    ],
  },
];

// Published on Golash's Instagram and YouTube, one for each style.
const reels = [
  { file: "roommate", style: "3D animation", text: "Characters, a set and a story, like a short animated film." },
  { file: "first-interview", style: "2D cartoon", text: "A drawn character who can carry a whole series." },
  { file: "recap", style: "Cut to music", text: "Bold type, with every slide landing on the beat." },
  { file: "commentary", style: "Motion graphics", text: "An interview called like a live cricket match." },
  { file: "red-ink", style: "Handwritten", text: "Paper, blue ink and a red pen, drawn on screen." },
  { file: "launch", style: "Product launch", text: "The real product on screen, in about half a minute." },
];

const more = ["internprep-ai", "opportunity-os", "sustainability-cell", "golash-studio"].map(project);

const steps = [
  { title: "Tell me what you need", text: "A few lines by email is enough. I reply with questions, or we talk for 30 minutes." },
  { title: "Get a fixed price", text: "You get the scope, the price and the date in writing before any work starts." },
  { title: "See it early", text: "I share a working version within days, so you can change things while it is still easy." },
  { title: "Keep everything", text: "The site, the files and the accounts are yours. I show you how to run them." },
];

const button = "t-lead inline-flex items-center justify-between gap-6 px-[clamp(1rem,1.6vw,1.5rem)] py-[clamp(1rem,1.4vw,1.3rem)] font-medium transition-opacity duration-300 hover:opacity-80";

function WorkCard({ work }: { work: Work }) {
  return (
    <li>
      <div className="relative aspect-video overflow-hidden bg-black">
        {work.project ? <Cover project={work.project} sizes="(min-width: 768px) 46vw, 92vw" /> : work.tour && <Tour {...work.tour} alt={`${work.name} website`} sizes="(min-width: 768px) 46vw, 92vw" />}
      </div>
      <p className="t-small mt-4">{work.kind}</p>
      <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="t-big font-medium text-paper">{work.name}</h3>
        {work.link && (
          <a href={work.link.url} target="_blank" rel="noopener noreferrer" className="link t-body text-paper" aria-label={`Open ${work.name}`}>
            Open it
          </a>
        )}
      </div>
      <p className="t-body mt-2 max-w-[46ch] text-paper">{work.text}</p>
    </li>
  );
}

export default function ClientsPage() {
  return (
    <>
      <div className="relative z-10 bg-paper">
        <section className="wrap pb-[clamp(3rem,6vw,5rem)] pt-[clamp(1.25rem,2vw,1.75rem)]">
          <div className="flex items-center justify-between gap-6 text-[0.95rem]">
            <p className="py-2 font-medium tracking-tight">Krishna Gahlod</p>
            <a href="#contact" className="link py-2">
              Write to me
            </a>
          </div>
          <h1 className="t-mega mt-[clamp(3.5rem,9vw,8rem)]">
            <Lines onView={false} delay={0.45} lines={["Websites, films", "and tools for", "small businesses."]} />
          </h1>
          <div className="mt-[clamp(2rem,4vw,3.5rem)] grid gap-x-8 gap-y-8 lg:grid-cols-12">
            <p className="t-lead max-w-[46ch] lg:col-span-7">You work with one person from the first message to the finished thing. I design it, build it and hand it over ready to use.</p>
            <a href="#contact" className={button + " self-end bg-black text-paper lg:col-span-5"}>
              <span>Tell me what you need</span>
              <span aria-hidden>↓</span>
            </a>
          </div>
        </section>

        {services.map((s, i) => (
          <section key={s.title} className="wrap py-[clamp(4rem,9vw,8rem)]" style={{ background: (s.work ?? films).deep, color: (s.work ?? films).bright }}>
            <div className="grid gap-x-8 gap-y-8 lg:grid-cols-12">
              <h2 className="t-mega lg:col-span-7">
                <Lines lines={[s.title]} />
              </h2>
              <p className="t-big max-w-[26ch] text-paper lg:col-span-5 lg:self-end">{s.line}</p>
            </div>
            {s.work ? (
              <div className={"relative mt-[clamp(2rem,5vw,4rem)] aspect-video overflow-hidden" + (i ? " lg:ml-[16.66%]" : " lg:mr-[16.66%]")}>
                <Cover project={s.work} sizes="(min-width: 1024px) 80vw, 92vw" sound />
              </div>
            ) : (
              <ul className="mt-[clamp(2rem,5vw,4rem)] grid gap-x-[clamp(1rem,2vw,2rem)] gap-y-[clamp(2.5rem,5vw,4rem)] max-sm:snap-x max-sm:snap-mandatory max-sm:auto-cols-[78%] max-sm:grid-flow-col max-sm:overflow-x-auto max-sm:pb-4 sm:grid-cols-2 lg:grid-cols-3">
                {reels.map((r) => (
                  <li key={r.file} className="snap-start">
                    <div className="relative aspect-[9/16] overflow-hidden bg-black">
                      <Tour src={`/reel/${r.file}.mp4`} poster={`/img/reel-${r.file}.webp`} alt={`${r.style} reel`} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw" film={{ ground: "#000", name: `interview practice, made as ${r.style}`, sound: true }} />
                    </div>
                    <h3 className="t-big mt-4 font-medium text-paper">{r.style}</h3>
                    <p className="t-body mt-1 max-w-[36ch] text-paper">{r.text}</p>
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-[clamp(1.5rem,3vw,2.5rem)] grid gap-x-8 gap-y-10 text-paper lg:grid-cols-12">
              <div className="lg:col-span-5">
                {s.work ? (
                  <>
                    <p className="t-small" style={{ color: s.work.bright }}>
                      {s.kind}
                    </p>
                    <h3 className="t-big mb-2 mt-1 font-medium">{s.work.name}</h3>
                    <p className="t-body max-w-[46ch]">{s.about}</p>
                  </>
                ) : (
                  <>
                    <p className="t-body max-w-[46ch]">I made all six for InternPrep AI, my interview practice app: the script, the visuals, the sound and the edit. They run on Golash&apos;s Instagram and YouTube.</p>
                    <a href="https://www.instagram.com/golash_in" target="_blank" rel="noopener noreferrer" className="link t-body mt-4 inline-block font-medium">
                      See more on Instagram
                    </a>
                  </>
                )}
                {s.work?.live?.[0] && (
                  <a href={s.work.live[0].url} target="_blank" rel="noopener noreferrer" className="link t-body mt-4 inline-block font-medium">
                    Open {s.work.live[0].label}
                  </a>
                )}
              </div>
              <ul className="t-lead lg:col-span-6 lg:col-start-7">
                {s.gets.map((g) => (
                  <li key={g} className="rule py-4">
                    {g}
                  </li>
                ))}
              </ul>
            </div>
            {s.also.length > 0 && (
              <ul className="mt-[clamp(3.5rem,7vw,6rem)] grid gap-x-[clamp(1rem,2vw,2rem)] gap-y-[clamp(2.5rem,5vw,4rem)] md:grid-cols-2">
                {s.also.map((w) => (
                  <WorkCard key={w.name} work={w} />
                ))}
              </ul>
            )}
          </section>
        ))}

        <section className="wrap py-[clamp(5rem,11vw,10rem)]">
          <h2 className="t-huge">
            <Lines lines={["More things I have built"]} />
          </h2>
          <ul className="mt-[clamp(2rem,5vw,4rem)] grid gap-x-[clamp(1rem,2vw,2rem)] gap-y-[clamp(2.5rem,5vw,4rem)] md:grid-cols-2">
            {more.map((p) => (
              <li key={p.slug}>
                <div className="relative aspect-video overflow-hidden" style={{ background: p.deep }}>
                  <Cover project={p} sizes="(min-width: 768px) 46vw, 92vw" />
                </div>
                <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="t-big font-medium">{p.name}</h3>
                  {p.live?.[0] && (
                    <a href={p.live[0].url} target="_blank" rel="noopener noreferrer" className="link t-body" aria-label={`Open ${p.name}`}>
                      Open it
                    </a>
                  )}
                </div>
                <p className="t-body mt-1 text-mute">{p.kind}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap pb-[clamp(5rem,11vw,10rem)]">
          <h2 className="t-huge">
            <Lines lines={["How we would work"]} />
          </h2>
          <ol className="mt-[clamp(2rem,5vw,4rem)]">
            {steps.map((s, i) => (
              <li key={s.title} className="rule grid grid-cols-12 gap-x-8 gap-y-3 py-[clamp(1.5rem,3vw,2.75rem)]">
                <p className="t-small col-span-12 pt-1.5 tabular-nums text-mute lg:col-span-1">{i + 1}</p>
                <div className="col-span-12 lg:col-span-5">
                  <ScrollWords text={s.title} className="t-big font-medium" />
                </div>
                <p className="t-lead col-span-12 max-w-[46ch] text-mute lg:col-span-6">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section id="contact" aria-label="Contact" className="wrap flex min-h-[90svh] flex-col justify-between gap-16 bg-black pb-6 pt-[clamp(5rem,10vw,9rem)] text-paper">
        <div className="grid gap-x-8 gap-y-12 lg:grid-cols-12">
          <h2 className="t-mega lg:col-span-7">
            <Lines lines={["Tell me about", "your project."]} />
          </h2>
          <div className="lg:col-span-5 lg:self-end">
            <p className="t-lead mb-6 max-w-[38ch] text-dim">Send me a few lines about your business and what you need. I will reply with questions, and then a clear scope and price.</p>
            <CopyEmail email={email} />
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <a href={`mailto:${email}?subject=${encodeURIComponent("A project for my business")}`} className={button + " border border-paper/30"}>
                Write an email
              </a>
              <a href={person.booking} target="_blank" rel="noopener noreferrer" className={button + " border border-paper/30"}>
                Book a 30 minute call
              </a>
            </div>
          </div>
        </div>
        <footer className="rule t-small flex flex-wrap justify-between gap-3 pt-4 text-dim">
          <p>Krishna Gahlod</p>
          <p>Mumbai, India</p>
        </footer>
      </section>
    </>
  );
}
