// All site copy lives here. Sources: the four resumes and each project's own docs.

export const person = {
  name: "Krishna Gahlod",
  email: "krishnagahlod@gmail.com",
  linkedin: "https://www.linkedin.com/in/krishna-gahlod/",
  github: "https://github.com/krishnagahlod",
  // The one-click résumé in the menu and the hero. The versions by role sit in the hiring section.
  resume: "/Krishna-Gahlod-Resume.pdf",
  // A 30 minute call, booked on cal.com.
  booking: "https://cal.com/krishna-gahlod-hvdsvf/30min",
  seeking: "Open to internships now and full-time roles from 2027",
  ideal: "Ideally AI product manager or forward deployed engineer",
  // Why I build, on the About page.
  why: "When I see something that causes trouble, for me or for people around me, I can't leave it as an idea. I try building something for it. Some of those things work and some don't, but I always try.",
  intro:
    "I work where product and engineering meet: I decide what to build, then build and ship it. So far: five live apps at Golash, a mindset training product with 200+ users, and conversational AI agents at Accenture.",
};

export type GolashApp = {
  name: string;
  color: string;
  tagline: string;
  what: string;
  url: string;
  tour?: string; // a looping scroll-through video of the live site
  film?: string; // a short film about the app, played in place of the tour
  shot: string;
  caseStudy?: string;
  why?: string; // for the apps without a case study of their own
  stats?: { value: string; label: string }[];
};

export const golashApps: GolashApp[] = [
  {
    name: "InternPrep AI",
    color: "#8B5CF6",
    tagline: "Get shortlisted. Then walk in prepared.",
    what: "An AI interviewer that pushes back, plus a resume audit against the role you want.",
    url: "https://internprep-ai.golash.in",
    shot: "/img/cover-internprep-ai.webp",
    tour: "/tour/internprep.mp4",
    film: "/film/internprep.mp4",
    caseStudy: "internprep-ai",
    stats: [
      { value: "100+", label: "active users" },
      { value: "270+", label: "cases with answer keys" },
    ],
  },
  {
    name: "Opportunity OS",
    color: "#3B82F6",
    tagline: "High-fit opportunities, before they close.",
    what: "Internships, jobs, hackathons and fellowships in one feed, each scored against your resume.",
    url: "https://opportunity-os.golash.in",
    shot: "/img/cover-opportunity-os.webp",
    tour: "/tour/opportunities.mp4",
    film: "/film/opportunity-os.mp4",
    caseStudy: "opportunity-os",
    stats: [
      { value: "50+", label: "career networks" },
      { value: "10,000+", label: "opportunities processed" },
    ],
  },
  {
    name: "Finalist",
    color: "#F59E0B",
    tagline: "From case brief to final deck, faster.",
    what: "A coach for case competitions that guides a team from the brief to the deck without writing the answer for them.",
    why: "I was in several case competitions at once, each with a different team. Every team had to find its own way to coordinate, and a good deck needs good guidance. I thought others must have the same problem, so I started on a structured way to get that help.",
    url: "https://finalist.golash.in",
    shot: "/img/cover-finalist.webp",
    tour: "/tour/finalist.mp4",
    film: "/film/finalist.mp4",
  },
  {
    name: "OnTrack",
    color: "#22C9A0",
    tagline: "Never miss a deadline.",
    what: "Deadlines, reminders, timetable and attendance on your phone, with a shared setup for class reps.",
    why: "I had built a small tool for myself that helped me plan the day and keep a log of things. It worked for me, so I thought it could become a product that helps others manage their time.",
    url: "https://ontrack.golash.in",
    shot: "/img/cover-ontrack.webp",
    tour: "/tour/ontrack.mp4",
    film: "/film/ontrack.mp4",
  },
  {
    name: "Attempt",
    color: "#F43F5E",
    tagline: "Turn any exam PDF into a real timed test.",
    what: "Upload a past paper and sit it as a timed computer-based test. The PDF and your score stay on your device.",
    why: "A friend preparing for the CAT exam had previous years' papers, but no way to sit them like a real mock test. He asked if I could build one. Many students prepare without a paid test series, so I made it for any paper they already have.",
    url: "https://attempt.golash.in",
    shot: "/img/cover-attempt.webp",
    tour: "/tour/attempt.mp4",
    film: "/film/attempt.mp4",
  },
];

// A live site. `embed` marks the ones that allow this site to show them in a frame, checked against their response headers.
// The rest open in a new tab. `allow` passes a browser permission, such as the camera, into the frame.
// `note` says what a visitor meets at the address, such as a sign-in page.
export type LiveSite = { label: string; url: string; embed?: boolean; allow?: string; poster?: string; note?: string };

// Drafts sit in draftProjects below and never reach the live site, not even in its code.
// To publish one, move its entry into allProjects and delete its `draft: true` line.
// Drafts show on a laptop whose .env.local has NEXT_PUBLIC_SHOW_DRAFTS=1.

// `before` and `after` are a short first version and what replaced it, shown only when both were measured or recorded.
type Note = { title: string; text: string; before?: string; after?: string };

export type Project = {
  draft?: boolean;
  slug: string;
  name: string;
  kind: string;
  when: string;
  role: string;
  deep: string; // section background
  bright: string; // accent on the deep background
  summary: string;
  live?: LiveSite[];
  stack: string[];
  cover?: string;
  stage?: { label: string; text: string }; // where the product stands today, when that is not a full launch
  tour?: string; // a looping scroll-through video of the live site, played over the cover
  film?: string; // a short film about the project (16:9, with music). Plays in place of the tour, and with a sound button on the case study page
  example?: { prompt: string; rules: string[] }; // typographic cover when there is no screenshot
  numbers: { value: string; label: string }[];
  why?: string; // the real moment that started it, in the owner's own words
  problem: string;
  built: string[];
  decisions?: Note[]; // choices made along the way: what was picked, cut or left for later
  tested?: Note[]; // what broke, how it was found, and how I know the fix holds. Measured numbers only.
  // Stages of trust a system climbs, the one it is on today (`at`, from 0), a limit it never passes, and its measured record.
  ladder?: { steps: { label: string; text: string }[]; at: number; ceiling: string; asOf: string; record: { value: string; label: string }[] };
  // A real conversation, replayed message by message. Each group is one moment of the day; `buttons` are the bot's inline buttons, row by row. **Bold** is marked as in Markdown.
  chat?: { label: string; note?: string; day?: string; messages: { from: "bot" | "me"; text: string; buttons?: string[][] }[] }[];
  // A step may carry one small picture: `parts` are shares of a whole, `chain` is stages in order, `list` is a set of things with no order. Both only restate the step's own text.
  how: { title: string; text: string; parts?: { label: string; value: number }[]; chain?: string[]; list?: string[] }[];
  gallery?: { src: string; caption: string; phone?: boolean }[]; // `phone` marks an upright phone screen with its own frame
};

const allProjects: Project[] = [
  {
    slug: "golash",
    name: "Golash",
    kind: "Company and product family",
    when: "Apr 2026 to now",
    role: "Founder, solo",
    stage: {
      label: "Soft launch, in testing",
      text: "Golash is in soft launch. The five apps are live and open to early users while they are being tested, and a full launch follows this phase. The apps came before the company: I started with Opportunity OS in April 2026, built InternPrep AI from July and then the other three, each on its own. Then I saw that they belonged together, and Golash became the parent company for all five.",
    },
    deep: "#15107A",
    bright: "#A5A0FF",
    summary:
      "Free tools and five apps for Indian college students, built by a student. I design, build and run all of it.",
    live: [{ label: "golash.in", url: "https://golash.in" }],
    stack: ["Next.js 16", "React 19", "TypeScript", "Cloudflare Workers", "Supabase", "Neon Postgres", "Vercel"],
    cover: "/img/cover-golash.webp",
    tour: "/tour/golash.mp4",
    film: "/film/golash.mp4",
    numbers: [
      { value: "5", label: "apps live on their own subdomains" },
      { value: "11", label: "free tools that run in the browser" },
      { value: "1", label: "person designing, building and running it" },
    ],
    why: "I started in April 2026, after my exams, just to learn AI automation. The apps came one at a time, each from a problem that I or someone near me had.",
    problem:
      "Student life in India runs on scattered tools. One site for attendance maths, another for a resume check, a WhatsApp group for deadlines and a forwarded message for internship leads. Each solves a sliver, none of them know about each other, and most ask you to sign up before they help.",
    built: [
      "Golash starts with eleven small free tools on golash.in that fix one problem in the browser with no sign-up: an attendance calculator, a 30-second resume score, an interview follow-up check, a CGPA converter, a stipend budget planner, a slide title checker, a PDF to mock test converter, an eligibility check, a list of roles that fit a CV, a research internship calendar and a list of internships closing this week.",
      "Each tool leads into a deeper app when the student needs more. The resume score opens InternPrep AI, the attendance calculator opens OnTrack, the closing-this-week list opens Opportunity OS, the mock test opens Attempt and the slide checker opens Finalist.",
    ],
    decisions: [
      { title: "No server and no database", text: "Every tool runs in the visitor's browser and the site is a static export. There is nothing to keep running, and a resume never has to leave the device." },
      { title: "Cloudflare for the hub", text: "I host the hub on Cloudflare because its free plan allows commercial use, which the hobby plan I would otherwise have used does not." },
      { title: "Took the shared bar out of the apps", text: "I had put a Golash strip inside each app. A review showed it loaded outside code with full access to every page, including sign-in, so I removed it instead of working around the header that was blocking it." },
    ],
    how: [
      { title: "Tools first", text: "Every tool runs fully in the browser. The resume score is a browser port of the InternPrep scoring engine, so a resume never leaves the device." },
      { title: "One catalog", text: "A single catalog file drives every product link, status label and sitemap entry. An app without a live address is never linked." },
      { title: "A static hub", text: "golash.in is a fully static Next.js export served from Cloudflare Workers, so it stays fast and costs almost nothing to run." },
      { title: "Apps that share data", text: "The hub reads live data from the apps where it helps. The closing-this-week tool calls a public Opportunity OS endpoint that only accepts requests from golash.in.", chain: ["Opportunity OS endpoint", "golash.in", "Closing-this-week tool"] },
      { title: "One brand system", text: "Each app has its own colour inside a shared identity, so five products read as one family.", list: ["InternPrep AI", "Opportunity OS", "Finalist", "OnTrack", "Attempt"] },
    ],
    gallery: [
      { src: "/img/app-internprep.webp", caption: "InternPrep AI" },
      { src: "/img/app-opportunities.webp", caption: "Opportunity OS" },
      { src: "/img/app-finalist.webp", caption: "Finalist" },
      { src: "/img/app-ontrack.webp", caption: "OnTrack" },
      { src: "/img/app-attempt.webp", caption: "Attempt" },
    ],
  },
  {
    slug: "internprep-ai",
    name: "InternPrep AI",
    kind: "AI interview and resume preparation",
    when: "Jul 2026 to now",
    role: "Solo builder, part of Golash",
    deep: "#2A1869",
    bright: "#B9A2FF",
    summary:
      "A placement preparation platform where an AI interviewer pushes back, runs full case interviews and ends with a written report.",
    live: [{ label: "internprep-ai.golash.in", url: "https://internprep-ai.golash.in" }],
    stack: ["Next.js 16", "FastAPI", "Supabase", "pgvector", "Gemini", "Groq", "Render", "Vercel", "PostHog", "Sentry"],
    cover: "/img/cover-internprep-ai.webp",
    tour: "/tour/internprep.mp4",
    film: "/film/internprep.mp4",
    numbers: [
      { value: "100+", label: "active users" },
      { value: "270+", label: "cases with answer keys" },
      { value: "5,000+", label: "benchmark resume points searched by similarity" },
      { value: "99%", label: "uptime through heavy inference bursts" },
    ],
    why: "In July, the third-year students at my college were getting ready for intern season: resumes, resume reviews and case interviews. I had done the same a year earlier, mostly alone, and practising cases by talking to an AI chatbot did not work well. So I built this for my juniors. Then my friends and I started using it ourselves, and it grew into the main product of Golash.",
    problem:
      "Interview preparation is fragmented between generic question lists, scattered advice and practice that looks nothing like the role a student is targeting. Mock interviews with seniors are scarce in placement season, and most AI tools simply agree with whatever you say.",
    built: [
      "InternPrep AI runs case, product and domain interviews across five tracks: consulting, software and systems, data and analytics, finance and product management. Students answer by voice or text, use a whiteboard for cases, and get a written report at the end.",
      "It also audits a resume against a target role with an ATS score, bullet-by-bullet rewrites and a resume builder. The platform covers 10+ user journeys with 75+ features.",
    ],
    decisions: [
      { title: "Speed over the strongest model, in the live interview", text: "A model that reasons better but takes 5 to 10 seconds to reply breaks the pressure an interview should have. The live turns run on the fastest provider, and the slower model only writes the report afterwards." },
      { title: "Try it before signing up", text: "A guest session lives in the browser first and syncing to an account is optional. That removes the sign-up wall and keeps the database small." },
      { title: "Cut the providers that only added delay", text: "A live test showed three fallback providers returned nothing and added about 20 seconds before the one that worked. I removed them from the router." },
    ],
    tested: [
      { title: "The interviewer never read my resume", text: "I sat a mock interview with my own resume and was asked about stacks and queues, which are not on it. A failed resume read had been saved as an empty result, so the round filled with general questions from the question bank. Now a failed read falls back to the plain text of the resume, saying \"I don't know\" or \"let's move on\" ends the topic, and the upload saves first and reads the resume in the background." },
      { title: "The interviewer offered made-up figures", text: "A scripted test of 18 awkward candidate messages flagged 7 replies from the main model. Asked for a figure the case does not give, it sometimes invented one. After two prompt edits the test flagged 5, and invented figures fell from 3 to 1." },
      { title: "The test raised false alarms", text: "The answer-key flags that remained were replies that only restated the case objective. A keyword check cannot tell that from a real leak, so I added a written rubric and a second model that marks each reply against it." },
      { title: "Rerun on every prompt change", text: "16 candidate messages in seven categories now run against the real prompt with one command. On 7 December 2026, 13 of 16 passed, with a median reply of 1.5 seconds. The three failures are listed in the write-up." },
    ],
    how: [
      { title: "Read the resume", text: "Gemini parses the resume. Each bullet is embedded and matched with pgvector similarity search against 5,000+ benchmark bullets, so feedback points to a stronger real example.", chain: ["Gemini parses the resume", "Each bullet is embedded", "pgvector matches 5,000+ benchmark bullets"] },
      { title: "Let code direct the interview", text: "A state machine moves a case through four phases: prompt, structuring, analysis and synthesis. Code chooses every turn and the model only writes the words, which keeps interviews on track.", chain: ["Prompt", "Structuring", "Analysis", "Synthesis"] },
      { title: "Survive provider failures", text: "An LLM router fails over across providers and across multiple keys, so an interview does not die halfway when one provider is rate limited." },
      { title: "Keep the backend quick", text: "A FastAPI backend on Render with 8+ endpoints uses background triggers to keep response times low." },
      { title: "Watch it in production", text: "CI/CD on Vercel and Render, with PostHog and Sentry to catch errors early.", list: ["Vercel", "Render", "PostHog", "Sentry"] },
    ],
    gallery: [
      { src: "/img/internprep-pushback.webp", caption: "The interviewer pushes back on a weak answer" },
      { src: "/img/internprep-report.webp", caption: "The written report after an interview" },
      { src: "/img/internprep-resume-ats.webp", caption: "Resume audit with an ATS score" },
    ],
  },
  {
    slug: "opportunity-os",
    name: "Opportunity OS",
    kind: "AI opportunity discovery",
    when: "Apr 2026 to now",
    role: "Solo builder, part of Golash",
    deep: "#0E2C6E",
    bright: "#8DB8FF",
    summary:
      "Internships, jobs, hackathons and fellowships from 50+ career networks in one feed, each scored against your resume.",
    live: [{ label: "opportunity-os.golash.in", url: "https://opportunity-os.golash.in" }],
    stack: ["Next.js 16", "Supabase", "n8n", "Docker", "Gemini", "Llama 3.3", "Zod", "Resend", "Telegram API", "GitHub Actions"],
    cover: "/img/cover-opportunity-os.webp",
    tour: "/tour/opportunities.mp4",
    film: "/film/opportunity-os.mp4",
    numbers: [
      { value: "50+", label: "career networks aggregated" },
      { value: "10,000+", label: "opportunities processed" },
      { value: "10", label: "ingestion workflows" },
      { value: "15%", label: "more matches from behavioural feedback" },
    ],
    why: "This is the first thing I built, in April 2026, to learn AI automation with n8n. I was always searching for internships and similar opportunities, so I made something that would search for me, and thought other students could use it too. I kept improving it through the summer, whenever I had time.",
    problem:
      "Students search across disconnected job boards, newsletters and community channels. The volume is high and the signal is low, so a promising opportunity is often buried before a student knows it exists.",
    built: [
      "Opportunity OS pulls opportunities into one place and scores each one from 0 to 100 against the student's resume, so the feed opens with what deserves an application first.",
      "Around the feed sit the tools that turn discovery into action: an application tracker, an action plan for each opportunity, cold outreach drafts, a calendar feed and a daily digest by email and Telegram. The digest is built and has run, and is paused for now.",
    ],
    decisions: [
      { title: "The scraped link always wins", text: "Fields written by the model never replace the apply link that was scraped, because text on a page can plant a different link. Extractions the model is not confident about are ignored." },
      { title: "Cheap checks before any AI", text: "A dead link is marked as failed before a model is called, and hard daily caps limit what AI can cost on any day." },
      { title: "Removed claims I could not back", text: "Reviews, headcounts and trust scores that the data did not support were taken out of the product." },
    ],
    tested: [
      { title: "Most listings led nowhere", text: "An audit in November 2026 found 9,871 listings, and only 773 of them had a deadline that had not passed. Many were global roles not meant for a student in India, and 138 of 550 apply links I checked were closed or did not answer." },
      { title: "What I changed", text: "I switched off the global-only sources and added job boards that hire freshers in India. Expired listings are now removed every day, each card shows the days left and when its link was last checked, and doubtful listings wait for review." },
    ],
    how: [
      { title: "Ingest", text: "A Dockerized n8n pipeline with 10 workflows collects listings. Structured sources go straight into the database at zero AI cost. Unstructured pages go through AI extraction into Zod-validated JSON. The pipeline runs every day, so by the time you read this it has added more opportunities.", chain: ["Unstructured page", "AI extraction", "Zod-validated JSON"] },
      { title: "Extract in two passes", text: "The first pass is strict and returns nothing rather than guess. A second, asynchronous pass enriches the record. Gemini runs first, with Llama as a fallback.", chain: ["Strict first pass", "Asynchronous enrichment"] },
      { title: "Score", text: "Each opportunity gets a composite score: 30% fit, 25% value, 15% actionability, 10% timing, 10% behaviour and 10% source quality, scaled by a confidence multiplier.",
        parts: [
          { label: "fit", value: 30 },
          { label: "value", value: 25 },
          { label: "actionability", value: 15 },
          { label: "timing", value: 10 },
          { label: "behaviour", value: 10 },
          { label: "source quality", value: 10 },
        ],
      },
      { title: "Learn from behaviour", text: "Saves, dismissals and applications feed back into the ranking, which raised user matches by 15%." },
      { title: "Deliver", text: "A scheduled digest goes out through Resend and the Telegram API. It is built and has run in production, and is paused for now.", list: ["Email through Resend", "Telegram"] },
      { title: "Keep the bill small", text: "Scheduled runs on GitHub Actions keep API spend to a minimum." },
    ],
    gallery: [{ src: "/img/opportunity-old.webp", caption: "An earlier version of the home page" }],
  },
  {
    slug: "tarashio",
    name: "Tarashio",
    kind: "Mindset training app",
    when: "Aug 2026 to now",
    role: "CTO",
    stage: { label: "Soft launch, in testing", text: "Tarashio is in soft launch. 200+ people are using the app while our team of fewer than ten tests it ahead of a full launch." },
    deep: "#16205E",
    bright: "#FFC94A",
    summary:
      "A mindset training app that turns everyday moments into short practice tasks. As CTO I have built the product since its first commit: the training engine, the app, the admin console and the launch site.",
    live: [
      { label: "tarashio.com", url: "https://www.tarashio.com", embed: true },
      { label: "app.tarashio.com", url: "https://app.tarashio.com" },
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Supabase", "PostHog", "Sentry", "Resend", "Vercel"],
    cover: "/img/cover-tarashio.webp",
    tour: "/tour/tarashio.mp4",
    film: "/film/tarashio.mp4",
    numbers: [
      { value: "200+", label: "users on the app, and growing" },
      { value: "46", label: "automated tests that check the build against the product spec" },
      { value: "16", label: "training tasks in the launch set" },
      { value: "2", label: "languages from the start: English and Roman Hinglish" },
    ],
    problem:
      "Most mindset advice is read once and forgotten. Tarashio starts from the idea that mindset is trained through friction: small, deliberate tasks in ordinary life, such as pausing before opening an app, repeated until they stick. The product has to hand each person the right task at the right difficulty every day, without a human coach.",
    built: [
      "The app opens with a short discovery questionnaire and then assigns everyday behavioural tasks. People check in, reflect, and the training adapts. Progress runs on energy and XP, with streaks and a capacity that grows as they do.",
      "It works in English and Roman Hinglish, lets a guest try it before signing up, and has an admin console for analytics and for managing users and drills.",
    ],
    decisions: [
      { title: "From a fixed programme to an engine", text: "The first build walked every person through the same numbered days. I rebuilt it as an open-ended engine with an energy ledger and task slots." },
      { title: "A smaller, simpler task pool", text: "The pool grew large, then I cut it back and merged its categories into one. Existing users were moved across without losing their history, and retired tasks keep their names in it." },
      { title: "One runner for every task", text: "Older screens were removed so that every task runs through a single step-by-step runner that matches the prototype." },
    ],
    how: [
      { title: "A daily engine", text: "Every training day resets at 04:00 IST. An energy ledger decides how much a person can take on, and their capacity grows from 3 slots to 6 as they progress." },
      { title: "Assignment and calibration", text: "Tasks come from a versioned pool of task variants and are calibrated to the person, so the difficulty moves with them." },
      { title: "Tests that follow the spec", text: "46 tests in 7 suites verify the engine against the product requirements, including the integrity of the task pool." },
      { title: "Low-friction sign-in", text: "A guest trial comes first. Accounts use email one-time codes or Google through Supabase, with transactional email through Resend.", chain: ["Guest trial", "Email code or Google", "Account"] },
      { title: "Watching production", text: "PostHog and Sentry cover product analytics and errors, and an admin dashboard tracks usage.", list: ["PostHog", "Sentry", "Admin dashboard"] },
      { title: "The launch site", text: "tarashio.com is built from scroll-linked pinned scenes, with animation limited to properties the browser can composite cheaply." },
    ],
    gallery: [
      { src: "/img/tarashio-1-welcome.webp", caption: "Welcome, with a way to try before signing up", phone: true },
      { src: "/img/tarashio-2-discovery.webp", caption: "A short discovery of goals and routines", phone: true },
      { src: "/img/tarashio-3-home.webp", caption: "Home: the next task, and the week so far", phone: true },
      { src: "/img/tarashio-4-task.webp", caption: "A task: what to do, what to avoid, what it costs", phone: true },
      { src: "/img/tarashio-5-tasks.webp", caption: "Tasks: in progress, history and a surprise slot", phone: true },
      { src: "/img/tarashio-6-progress.webp", caption: "Progress: streak, energy capacity, achievements", phone: true },
      { src: "/img/tarashio-7-streak.webp", caption: "A missed day puts the streak on hold, not back to zero", phone: true },
    ],
  },
  {
    slug: "stock-scout",
    name: "Stock Scout",
    kind: "Plain-language investing for first-time investors",
    when: "Aug 2026 to now",
    role: "Solo builder",
    deep: "#3F2E00",
    bright: "#F4C955",
    summary:
      "Say what you want from your money in one sentence. Stock Scout finds Nifty 500 companies that fit, explains each one in everyday words and splits your budget into whole shares.",
    live: [{ label: "stockscout-five.vercel.app", url: "https://stockscout-five.vercel.app", note: "Sign-in required" }],
    stack: ["Next.js 16", "React 19", "TypeScript", "Supabase", "Postgres", "Python", "pandas", "GitHub Actions", "Vercel"],
    cover: "/img/cover-stock-scout.webp",
    film: "/film/stock-scout.mp4",
    numbers: [
      { value: "500+", label: "Nifty 500 companies refreshed every weeknight" },
      { value: "770,000+", label: "daily prices since 2015" },
      { value: "12", label: "metrics explained in plain words" },
    ],
    why: "I built it to manage my own investments. Then I saw that people around me who wanted to invest did not know where to start, so I rebuilt it for them.",
    problem:
      "Most investing apps assume you already speak finance. A first-time investor with a few thousand rupees faces P/E ratios, screeners and tips from group chats, and no simple way to go from what they want to what they could actually buy.",
    built: [
      "Stock Scout starts with a sentence, such as steady companies that pay me something every year, or one of five ready-made ideas. It returns a short list of companies spread across industries, the reasons each one fits, and how many whole shares a budget buys.",
      "Every company page opens with three plain answers: is the business strong, is the price reasonable, is the share rising or falling. Every number underneath explains itself on tap. It never places orders or gives tips; people buy in their own broker app and track the result here.",
    ],
    decisions: [
      { title: "Rebuilt for people who have never invested", text: "I started Stock Scout in August 2026 as a tool for my own investing, with strategies, backtests and stop-losses. People around me who wanted to invest did not know where to start, so in November I rebuilt it for them. One commit removed 12,800 lines and 68 files, and left four simple screens." },
      { title: "Facts, never advice", text: "A company is described by where it ranks, such as the top 20% of the Nifty 500. Any AI summary that contains a buy, sell, hold or target word is thrown away before it is shown." },
      { title: "The numbers come from code", text: "I rewrote the rule engine, the budget planner and the portfolio summary in TypeScript and dropped the separate Python server, so one app owns every number and a check script tests the rules." },
      { title: "A closed group first", text: "Accounts are by invitation for now, which is why the live link opens on a sign-in page." },
      { title: "Switched the weekly email off", text: "The email was built, then turned off until the product has its own sender address. The code is kept." },
    ],
    how: [
      { title: "Words to rules", text: "A language model turns the sentence into rules drawn from a fixed list of 12 metrics. Code validates every rule and drops anything unknown, so the model cannot invent a filter.", chain: ["Your sentence", "Rules from 12 fixed metrics", "Code validates every rule"] },
      { title: "Rank with code", text: "A TypeScript engine filters and ranks the Nifty 500, keeps at most two companies per industry and writes each reason from the company's real numbers.", chain: ["Filter the Nifty 500", "Rank", "At most two per industry"] },
      { title: "Budget to shares", text: "A planner splits any amount into whole shares across the picks and shows exactly what is left over." },
      { title: "Check a tip", text: "Paste a WhatsApp or Telegram forward. The tip checker shows the company's real numbers and flags warning phrases such as sure shot, multibagger, guaranteed and upper circuit. It gives facts only, never a call.", list: ["Sure shot", "Multibagger", "Guaranteed", "Upper circuit"] },
      { title: "One snapshot, fast pages", text: "A Postgres materialized view keeps one row per company, so pages never scan the full price history. Supabase row-level security keeps every portfolio private." },
      { title: "No server to babysit", text: "A nightly GitHub Actions job pulls prices, fundamentals and news, then refreshes the snapshot. The web app runs on Vercel with no backend server.", chain: ["Nightly job", "Prices, fundamentals and news", "Snapshot refreshed"] },
    ],
  },
  {
    slug: "plank-pro",
    name: "Plank Pro",
    kind: "Real-time pose judging in the browser",
    when: "May to Jul 2026",
    role: "Solo builder, for a sports startup",
    deep: "#0B3A4A",
    bright: "#7FDCF5",
    summary:
      "A selection portal for a plank endurance league. The webcam judges form and time in real time, with no server compute at all.",
    live: [{ label: "plank-pro.vercel.app", url: "https://plank-pro.vercel.app/", embed: true, allow: "camera" }],
    stack: ["Next.js", "TensorFlow.js", "MoveNet Lightning", "Supabase", "Vercel Edge"],
    cover: "/img/cover-plank-pro.webp",
    film: "/film/plank-pro.mp4",
    numbers: [
      { value: "30+", label: "frames per second in the browser" },
      { value: "90%", label: "less landmark jitter after filtering" },
      { value: "20+", label: "edge cases validated" },
      { value: "0", label: "server-side compute for inference" },
    ],
    why: "A sports startup, still at the idea stage, wanted to build a fitness event around planks, and needed to know first whether a camera and AI could judge one. I built the prototype to answer that, and kept going until it worked properly.",
    problem:
      "A plank league needed to shortlist candidates without in-person tryouts. Sending video to a server to be judged would have been slow, expensive and a privacy problem for the people on camera.",
    built: [
      "Plank Pro runs the whole judge in the browser. A candidate records a plank through the webcam, the model tracks the body in real time, and the best scores go onto a leaderboard that organisers shortlist from.",
      "Video never leaves the device. Only the scores are sent.",
    ],
    decisions: [
      { title: "Rules over model confidence", text: "I lowered the confidence the pose model has to report and let the geometric rules do the judging. That avoids disqualifying people for poor light or an odd camera angle." },
      { title: "A looser start", text: "Strict calibration, with the full body side-on, left people in small rooms stuck. I replaced it with a 5-second countdown and allowed half-body framing." },
      { title: "Knees when ankles are missing", text: "When the ankles are out of frame the judge falls back to the knees, with an extra knee-drop check so the fallback cannot be used to cheat." },
      { title: "Left for later", text: "Live coaching on technique, re-checking videos on a server and payments were deliberately deferred." },
    ],
    how: [
      { title: "Calibrate", text: "A 5-second calibration flow uses geometric constraints so the judge works in different rooms and camera angles." },
      { title: "Track", text: "MoveNet Lightning runs in TensorFlow.js at 30+ frames per second and returns 17 body landmarks." },
      { title: "Smooth", text: "A One Euro Filter removes 90% of landmark jitter without adding lag." },
      { title: "Judge by geometry", text: "Hip angle, body tilt, arm angle and a knee-drop check separate a real plank from lying flat or resting on the knees.", list: ["Hip angle", "Body tilt", "Arm angle", "Knee-drop check"] },
      { title: "Keep state", text: "A state machine moves through four form states. Short breaks pause the timer and sustained broken form ends the attempt." },
      { title: "Score and protect", text: "The score combines valid time with form quality, and geometric anti-cheat checks flag suspicious attempts for review." },
    ],
    gallery: [{ src: "/img/plank-illustration.webp", caption: "The landmark overlay a candidate sees" }],
  },
  // Every screen shows a made-up workspace, Brightline Studio, from the product's seed data.
  {
    slug: "growth-crm",
    name: "Growth CRM",
    kind: "A CRM that finds business clients, writes to them and tracks each deal",
    when: "Oct 2026 to now",
    role: "Solo builder",
    stage: {
      label: "In use with its first client",
      text: "Growth CRM is my own product. Its first client, an interior design studio, uses it, and I use it to find leads for my own platforms, such as InternPrep AI. No deal has closed through it yet. Every screen on this page shows a made-up workspace, Brightline Studio, from the product's seed data.",
    },
    deep: "#123260",
    bright: "#6EA0E8",
    summary:
      "A CRM for small businesses that sell to other businesses. You say in plain words who you want to reach. It finds those people on public web pages and shows where each fact came from. It writes a first message, a person approves it, and it keeps track of the meetings, quotes and agreements that follow. Each client gets its own workspace, set up with a settings file instead of new code.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Supabase", "Postgres", "Drizzle ORM", "Zod", "Tailwind CSS 4", "OpenAI-compatible models", "Docker", "Vitest", "Playwright"],
    cover: "/img/cover-growth-crm.webp",
    film: "/film/growth-crm.mp4",
    numbers: [
      { value: "1", label: "settings file to set up a new client, with no new code" },
      { value: "3", label: "ways to reach people: email from your own mailbox, LinkedIn and WhatsApp" },
      { value: "5", label: "roles in each workspace, from owner to viewer" },
      { value: "482", label: "automated tests, all passing on 29 December 2026" },
    ],
    problem:
      "A small business that sells to other businesses wins clients one at a time: spot a new project, find the person behind it, write to them, follow up and send a quote. A CRM keeps the contacts but does not find them, and a tool built around one business has to be rebuilt for the next. I wanted one product that covers the whole path and takes on a new client through settings, not new code.",
    built: [
      "You start with a sentence, such as \"Find people responsible for new hotel projects in London\". The app turns it into a search you can check and change before it runs. It then searches the web and the news, reads public pages and saves the companies and people it finds, each with the page and the words the fact came from. Every lead gets a score for how well it fits, a short summary and the recent news that makes it worth contacting now.",
      "For each lead it drafts an email, a LinkedIn message or a WhatsApp message from that summary and from what the workspace knows about its own business. A person approves each draft before it goes, and email is sent from their own mailbox. Replies are sorted and follow-ups are set. Each deal then moves through meetings, quotes and agreements, and the quotes and agreements are made as PDFs.",
    ],
    decisions: [
      { title: "Settings, not code", text: "Each client is a workspace. Its target industries, roles and cities, how leads are scored, its tone of voice, and its quote and agreement text all sit in one settings file and the database. To keep client names out of the code, a check flags any name listed in a private file that is never committed." },
      { title: "The database blocks unapproved messages", text: "A message starts as a draft. The database itself refuses to send it until someone allowed to approve has approved it, and any edit after that needs a new approval. In December I added a setting that lets the app approve its own drafts. It is off unless a workspace turns it on." },
      { title: "Free and local AI models", text: "All AI requests go through one place that works with any OpenAI-compatible model, such as Ollama on my laptop or a free hosted tier. If one model times out or hits a limit, the next one is tried. If none answers, the app uses simple rules instead and says so on screen." },
      { title: "Public pages only", text: "It follows each site's robots.txt rules and never opens LinkedIn, Facebook, Instagram, X, TikTok or Glassdoor pages. A person is added only when a search result clearly says where they work. LinkedIn and WhatsApp messages are never sent automatically: a person sends each one by hand." },
    ],
    tested: [
      { title: "A yes was filed as not now", text: "On 26 October 2026 a test reply said \"Yes, we are planning a new office fit-out next quarter. Could you share a couple of similar projects?\" The app read \"next quarter\" as a put-off, filed the reply as not now and set a task to check back later. Now words about timing count as not now only when the reply shows no interest and asks nothing. That reply and a real put-off are both unit tests." },
      { title: "Workspaces cannot see each other", text: "One test reads the database's own list of tables and fails if any table lacks row-level security, the rule that keeps each workspace's rows to itself. Others sign in with different roles and try to read, add, change and move records across workspaces. On 29 December 2026 all 214 integration tests and 268 unit tests passed." },
    ],
    how: [
      { title: "Say who you want to reach", text: "Write it in plain words. The app turns it into a search you can change before it runs.", chain: ["A sentence", "A search", "Check it, then run"] },
      { title: "Find the people", text: "A background worker searches, reads public pages and saves companies and people with their sources. Each lead gets a score for how well it fits.", list: ["SearXNG", "Serper", "Tavily", "Brave", "Firecrawl", "GDELT", "Publisher RSS feeds"] },
      { title: "Read about each lead", text: "Each lead gets a short summary with its sources and the recent news behind it, such as a planning approval. You mark it a good fit, not a fit, or skip it." },
      { title: "Write and approve", text: "The AI writes a first message from the summary and the workspace's own details. A person approves it, and email goes from their own mailbox.", chain: ["Draft", "Waiting for approval", "Approved", "Queued", "Sent"] },
      { title: "Close the deal", text: "Replies are sorted and follow-ups set. The deal then moves through meetings with calendar invites, quotes, and agreements made as PDFs.", chain: ["Reply", "Meeting", "Quote", "Agreement"] },
    ],
    gallery: [
      { src: "/img/growth-crm-plan.webp", caption: "You say who you want to reach, in one sentence" },
      { src: "/img/growth-crm-review.webp", caption: "Each lead shows the news behind it and where it came from" },
      { src: "/img/growth-crm-inbox.webp", caption: "The first message waits for a person to approve it" },
    ],
  },
  {
    slug: "golash-studio",
    name: "Golash Studio",
    kind: "Content engine for short videos",
    when: "Nov 2026 to now",
    role: "Solo builder, part of Golash",
    stage: {
      label: "In regular use, for my own apps",
      text: "I run it on my laptop to make the videos and posts for the Golash apps, which are in soft launch. It is not offered to anyone else, and every post still waits for my approval.",
    },
    deep: "#022C22",
    bright: "#34D399",
    summary:
      "My content engine for the Golash apps. A short brief goes in, and a vertical video with its full post kit comes out, checked for numbers that have no source and approved by me before anything is posted.",
    stack: ["Python", "FastAPI", "Next.js 16", "HyperFrames", "GSAP", "Playwright", "Gemini", "Kokoro", "faster-whisper", "ElevenLabs", "FFmpeg", "Cloudflare R2", "Buffer"],
    cover: "/img/cover-golash-studio.webp",
    film: "/film/golash-studio.mp4",
    numbers: [
      { value: "80+", label: "campaigns built, each in its own folder" },
      { value: "38+", label: "of them posted" },
      { value: "140+", label: "posts sent across three channels" },
      { value: "2", label: "approvals by me before a post can go out" },
    ],
    problem:
      "Five student apps need a steady run of short videos and posts, and I am the only person making them. A model writing the scripts can state a number that nothing backs up.",
    built: [
      "Golash Studio is the engine I use to make the short videos for the Golash apps. I give it a product and an angle, and it returns a vertical reel with a wide cut, a poster, a thumbnail, a slide carousel, captions and the post text, all in one campaign folder. It grew out of a separate project where I made the first golash motion films in October 2026.",
      "A free-tier model drafts the script from the product facts, a checker rejects any number it cannot find in them, and the film is voiced, built from real product screens, rendered and measured by a QA gate. A small local dashboard runs the same steps, with a button for each approval. Later campaigns are directed films with their own look and voice cast, built on the same voice, mix, check and kit tools.",
    ],
    decisions: [
      { title: "One facts file for every script", text: "Scripts draw only on one facts file, exported from the product catalog in the golash.in site's code. The checker looks up every number there, so a figure has to be in the catalog before any video can say it." },
      { title: "A person approves twice", text: "The engine drafts, renders and packages on its own, but it cannot post. I approve the script before the render and watch the finished video before it is marked approved, and the posting step refuses anything that is not." },
      { title: "Free tools first", text: "No billed API is called. Drafts use a free model tier, music and sound effects come from a free library, and captures run in a local browser. The voices were local or free apart from a paid voice plan for InternPrep AI, which ended in December 2026, and free neural voices replaced it." },
      { title: "Ten looks instead of one", text: "The early films shared one dark violet look, and it started to repeat. I wrote a style book of ten looks, and no two posts in a row share a look, a story device or a music track.", before: "One look on every film", after: "Ten looks, never the same twice in a row" },
    ],
    tested: [
      { title: "Text lost on a mint background", text: "The first OnTrack reel failed the build check because its text did not stand out enough from OnTrack's mint brand colour. The builder now picks a readable text colour for each brand, and the rerun passed the QA gate at 24.8 seconds." },
      { title: "Files that never reached the server", text: "Dragging campaign folders into the storage dashboard silently dropped some files, and two carousel slides were served from a stale cache. The upload tool now compares every file's bytes with what the media server holds and uploads only what is missing or different." },
    ],
    how: [
      { title: "Brief", text: "I give it a product and an angle. A free-tier model drafts the lines from the product facts and picks captured screens by what each one shows. If the model is unavailable, a template built from the same facts takes over.", chain: ["Product and angle", "Drafted lines", "Matched screens"] },
      { title: "Check", text: "Every line goes through a checker. A number that is not in the facts file or the captured screens fails, apart from the small numbers one to five, and so do banned words, other companies' names and any mention of money. A failed draft goes back to the model with the errors, and when the retries run out a template or a hand fix takes over.", list: ["Unsourced numbers", "Banned words", "Other brands", "Money mentions"] },
      { title: "Build and render", text: "The engine voices the script, builds the film in HyperFrames from real product captures, checks the build for errors and renders a vertical and a wide cut, then the poster, thumbnail and carousel.", chain: ["Lint", "Voice", "Build", "Check", "Render"] },
      { title: "QA gate", text: "A script measures what a machine can: size, codec, sound, length, loudness, true peak, a blank poster, a missing file, a long title, a hook over twelve words, the wide cut and the claims once more. Any failure marks the campaign blocked, and a clean run marks it ready for my review." },
      { title: "Approve and post", text: "I watch it and approve it. An upload tool checks every file against the media server, and posts go out through a scheduling tool as drafts or queued posts, with the caption never reworded. A generated index lists every campaign with its status and posting dates.", chain: ["Ready for review", "Approved", "Uploaded", "Scheduled"] },
    ],
    gallery: [
      { src: "/img/golash-studio-check.webp", caption: "The real script passes the checker before anything is voiced or rendered" },
      { src: "/img/golash-studio-qa.webp", caption: "The QA report of a posted reel, before a person watches it" },
      { src: "/img/golash-studio-kit.webp", caption: "One brief's post kit: reel, thumbnail, carousel, post text and captions" },
    ],
  },
  // Every screen shows a made-up company, Acme Robotics, from the product's own test data.
  {
    slug: "diligence-desk",
    name: "Diligence Desk",
    kind: "First-pass company research with a source quote for every figure",
    when: "Aug 2026 to now",
    role: "Solo builder",
    stage: {
      label: "Working prototype",
      text: "Diligence Desk is my own project and a working prototype. It runs on my own machine and has no public site. Every screen on this page shows a made-up company, Acme Robotics, from the product's test data.",
    },
    deep: "#1D5A48",
    bright: "#F3DC8F",
    summary:
      "Type a company name and it fills a due-diligence checklist from the web and from documents you upload. It keeps an answer only when a word-for-word quote backs it, and an analyst accepts, corrects or rejects each finding.",
    stack: ["Python", "FastAPI", "SQLite", "Pydantic", "OpenAI-compatible models", "SearXNG", "Docker", "JavaScript, no build step", "openpyxl", "ReportLab"],
    cover: "/img/cover-diligence-desk.webp",
    film: "/film/diligence-desk.mp4",
    numbers: [
      { value: "99", label: "core parameters in three layers, plus optional sector packs" },
      { value: "40", label: "yes/no checks in the screening memo, in seven dimensions" },
      { value: "0", label: "answers without a verified quote in the last benchmark of 168 answers" },
      { value: "54.8%", label: "precision against hand-written answer keys, with 39.7% coverage" },
    ],
    problem:
      "A first look at a company means collecting facts from many pages, and a figure with no source is hard to trust. A model that fills in a form quickly also fills it in wrongly. My first build, checked against a hand-written answer key, got about a third of its answers right, a third wrong but shown as found, and a third missed.",
    built: [
      "Diligence Desk takes a company name and fills a checklist of 99 core parameters in three layers: a 29-parameter screen, a 41-parameter deep dive and 29 confirmatory items that usually sit in the company's own records. It reads the web and any documents I upload, and keeps an answer only when a word-for-word quote from a source backs it. The quote and its source sit next to every figure.",
      "An analyst accepts, corrects or rejects each finding with the keys A, C and R. On top of the checklist it writes a screening memo: a scorecard of 40 yes/no checks, the questions to ask the founders and the documents to request. The report exports to PDF, Excel and JSON.",
    ],
    decisions: [
      { title: "Three layers, not one long list", text: "Investors work in stages, so a first look should not cost the whole list. The screen asks 29 questions, the deep dive adds 41, and the confirmatory layer holds what only a data room has. In one measured run the screen took 4.0 minutes and answered 27 of 29." },
      { title: "Unknown is not a score", text: "A check that nothing answers counts neither for nor against. It becomes a question for the founders, and a dimension's score is withheld when fewer than a third of its checks could be answered." },
      { title: "Code does the sums", text: "Margins, growth and ratios are calculated in code from answered inputs only. If an input is missing, the metric reads not calculable. I removed the fixed values the first build showed as calculated." },
      { title: "A person has the last word", text: "Confidence is computed from the source quality and the checks, never taken from the model. Analyst decisions are stored per company and applied again on later runs." },
    ],
    tested: [
      { title: "The first build answered with confidence and was often wrong", text: "On 16 December 2026 I read it against a hand-written answer key for one company. It had written a made-up revenue history into every report and a fixed growth string labelled as calculated. A customer count was really an employee count. I rebuilt the engine around quote-verified evidence and took out the fixed values." },
      { title: "Four answer keys score it after every change", text: "The keys cover four Indian companies and 242 rows. The last run on free models scored 54.8% precision and 39.7% coverage, with no answer lacking a verified quote. The same company scored between 44.9% and 67.5% in four runs on one day, because a different free model answered each time, so I read the numbers as an early indication. The offline test suite has 135 tests." },
    ],
    how: [
      { title: "Find the company", text: "The engine resolves the legal entity and registration number. Nothing is guessed: a field is kept only if it appears in a page that was actually fetched.", chain: ["Company name", "Legal entity and registration number", "Only fetched pages count"] },
      { title: "Collect and rank sources", text: "Uploaded documents come first, then official registries, the company's own site and web searches planned from the parameters. Every source gets a quality tier.", list: ["1 Registry or regulatory filing", "2 The company's own statements", "3 Established press", "4 Databases and trade sites", "5 Other web pages"] },
      { title: "Extract, then check in code", text: "A language model reads a few parameters at a time and must return an exact quote. Code drops the answer unless the quote is really in the source, the value is in the quote, the quote is about the right topic and company, and the value has the right type. A second model then re-reads what survived.", chain: ["The model returns a quote", "Code checks quote, value, topic and type", "A second model re-reads"] },
      { title: "Calculate and cross-check", text: "Margins, growth and ratios are calculated from answered inputs. Each figure the company states about itself is set against independent sources and marked confirmed, differs or unconfirmed.", chain: ["Answered inputs", "Calculated in code", "Checked against independent sources"] },
      { title: "Review and write the memo", text: "The analyst decides on each finding. The memo is written from verified findings only: each sentence lists the findings it rests on and is dropped if it has no valid citation.", chain: ["Analyst decision", "Memo from verified findings", "PDF, Excel and JSON"] },
    ],
    gallery: [
      { src: "/img/diligence-desk-evidence.webp", caption: "Every figure sits beside its quote, shown in the source page" },
      { src: "/img/diligence-desk-review.webp", caption: "Accepted, corrected and rejected findings in the review list" },
      { src: "/img/diligence-desk-memo.webp", caption: "The screening memo says when too few checks could be answered" },
    ],
  },
  {
    slug: "personal-agent",
    name: "Personal Agent",
    kind: "Human-in-the-loop operations agent",
    when: "Dec 2026 to now",
    role: "Sole designer and engineer",
    stage: {
      label: "In daily use, in shadow mode",
      text: "The agent runs every day across my own projects. It is in shadow mode: it records a prediction before each decision I make and is not yet allowed to act on its own.",
    },
    deep: "#0B3A45",
    bright: "#7FE0E8",
    summary:
      "A Telegram-based agent that runs task triage, reminders and daily check-ins across my products. It reads links, documents and voice notes, watches my apps for errors, and earns autonomy only through a measured record of agreement.",
    stack: ["Python", "Telegram Bot API", "PostgreSQL", "Groq", "Claude", "MCP", "Langfuse", "AWS"],
    cover: "/img/cover-personal-agent.webp",
    film: "/film/personal-agent.mp4",
    numbers: [
      { value: "12", label: "commands in a single interface" },
      { value: "95%", label: "agreement over 50 decisions required before it acts alone" },
      { value: "16 of 16", label: "reminder times correct once time parsing moved into code" },
      { value: "$0", label: "running cost to date, on free-tier models and credits" },
    ],
    problem:
      "Fixed-time reminders become background noise within days, and task lists do not notice when work has stalled. Running several products at once needs one system that holds the context of every project, intervenes only when it matters, and makes neglected work visible.",
    built: [
      "A single Telegram interface for task capture, triage and follow-up. New tasks are sorted into today, this week, later or drop. Reminders are set from plain language. Links, photos, PDFs and voice notes are read and filed, and an app error becomes a GitHub issue once I approve it.",
      "A daily rhythm of at most three check-ins. The morning brief ranks the day's work and gives each task a first step. An afternoon nudge is sent only when rules say it is needed. The evening review surfaces the longest-stalled task and asks whether to do it, move it or drop it.",
    ],
    decisions: [
      { title: "Varied timing and tone to beat alert fatigue", text: "The first version sent the same message at 10:30 every day, and it was soon ignored. The brief now lands within 40 minutes either side of 10:30 and is written conversationally. Now it gets read.", before: "10:30 sharp, same words, ignored", after: "10:30 ± 40 min, conversational, read" },
      { title: "The model extracts, code computes", text: "Left to resolve \"at 6\" on its own, the model got the time wrong in 1 of 16 test cases. It now only extracts my words into a fixed schema, and deterministic code computes the time: 16 of 16 correct.", before: "Model does the time maths: 1 of 16 wrong", after: "Code does the time maths: 16 of 16 right" },
      { title: "Rules decide whether to speak", text: "Before any model call, code checks that a task is due today, that nothing was completed or logged today, and that I am not in or near a meeting. On about one day in three, the agent stays silent." },
      { title: "Narrow scope by design", text: "General agents from the large AI labs browse, book and act across thousands of apps, and do that better. This one has a narrower job: read-only access to my own products' databases, on a server I control." },
    ],
    // Autonomy is earned per kind of decision (docs/02-judgment-layer.md in the agent's repo). Record from its decision log.
    ladder: {
      steps: [
        { label: "Shadow mode", text: "It predicts, I decide. Every prediction and my answer go into the decision log." },
        { label: "Draft and approve", text: "It drafts the action and waits for Approve, Edit or Reject in Telegram." },
        { label: "Acts alone", text: "Only after 50 logged cases with at least 95% agreement over the last 50, and only for low-stakes, reversible actions. One serious miss demotes it." },
      ],
      at: 0,
      ceiling: "Anything involving money, other people or my name never goes past draft and approve.",
      asOf: "23 December 2026",
      record: [
        { value: "13", label: "predictions logged" },
        { value: "3", label: "answered by me" },
        { value: "1", label: "matched my answer" },
      ],
    },
    // The path one message takes, in order.
    how: [
      { title: "A message arrives", text: "Twelve commands cover the day, including /focus, /t, /remind, /issue, /review, /stats and /pause. Plain language works too: \"done with the Attempt bug\" closes the task. Links, photos, PDFs and voice notes are read and filed.", list: ["/focus", "/t", "/remind", "/issue", "/review", "/stats", "/pause"] },
      { title: "Rules check first", text: "Before any model call, code checks what is due, what was already done or logged today, and whether I am in or near a meeting. Context comes from read-only access to my products' databases, so it can report daily metrics and catch app errors without the ability to change anything." },
      { title: "The model drafts", text: "Routine calls go to free-tier models on Groq, and Claude handles only capped drafting. The model extracts my words into fixed schemas; code does every calculation." },
      { title: "Approval, then the log", text: "Anything written outside its own database waits for my approval in Telegram, and the outcome goes into the decision log that decides its autonomy.", chain: ["Agent drafts", "I approve", "Action runs", "Decision logged"] },
      { title: "Memory and a kill switch", text: "Facts it learns about me are stored only once I approve them, and a single command halts every AI call. It runs on a small AWS instance covered by credits." },
    ],
    // Transcribed word for word from the agent's real output on a demo task list (films/personal-agent/MESSAGES.md).
    chat: [
      {
        label: "Morning brief",
        note: "10:22. The day ranked, each task with a first step",
        messages: [
          {
            from: "bot",
            text: "1. **#1 Fix the Attempt scorecard rounding bug** – 60 min. First step: open the repo, run tests to see the rounding failure.\n2. **#2 Record the OnTrack demo for the landing page** – 45 min. First step: set mic and screen, hit record.\n3. **Stretch walk** – 15 min. First step: step outside, breathe, get 15 min away from the screen.",
            buttons: [["✓ #1 Fix the Attempt scorecard"], ["✓ #2 Record the OnTrack demo"], ["📋 Today’s numbers"]],
          },
        ],
      },
      {
        label: "Afternoon nudge",
        note: "16:40. Sent only because the rules called for it",
        day: "Tue 22 Dec",
        messages: [
          {
            from: "bot",
            text: "#2, the OnTrack demo for your landing page — one day old. Open the app, record the 30-second walkthrough, upload it. **~10 min total.** OnTrack is live and users need to see what it looks like before they stay.\n\nTap done when it’s up.",
            buttons: [["✓ #2 Record the OnTrack demo"], ["#2 → Later", "#2 → Drop"]],
          },
        ],
      },
      {
        label: "Evening review",
        note: "22:35. The longest-stalled task: do it, move it or drop it",
        messages: [
          {
            from: "bot",
            text: "Nothing logged today.\n\nTonight: #1 Fix the Attempt scorecard rounding bug. Four days old, and it is likely a small fix. Spend 20 min, then sleep.\n\nTomorrow first: #2 Record the OnTrack demo. First step: open the landing page and write the two lines you will say while recording.\n\n#1 is four days old. Do it tonight, move it to LATER, or drop it?",
            buttons: [["✓ #1 Fix the Attempt scorecard"], ["#1 → Today", "#1 → Later", "#1 → Drop"]],
          },
        ],
      },
      {
        label: "Plain words",
        note: "Next day, 15:20. A task closed without a command",
        day: "Wed 23 Dec",
        messages: [
          { from: "me", text: "done with the Attempt bug" },
          { from: "bot", text: "✓ Done: #1 Fix the Attempt scorecard rounding bug\n4 open. Wrong one? Undo below.", buttons: [["↩ Undo #1"]] },
        ],
      },
    ],
  },
  {
    slug: "sustainability-cell",
    name: "Sustainability Cell",
    kind: "Campus website, AI co-pilot and carbon calculator",
    when: "May 2025 to Apr 2026",
    role: "Manager, Web and Design",
    deep: "#143D27",
    bright: "#86DDA0",
    summary:
      "The digital home of IIT Bombay's Sustainability Cell: a revamped website, a co-pilot that answers from the Cell's own documents, and a 100-parameter footprint calculator.",
    live: [
      { label: "Sustainability Cell site", url: "https://gymkhana.iitb.ac.in/~sustainabilitycell/", embed: true },
      { label: "GreenScore calculator", url: "https://gymkhana.iitb.ac.in/~sustainabilitycell/green-score", embed: true },
    ],
    stack: ["React", "Flask", "RAG", "MiniLM embeddings", "Llama 3.3", "Gemini", "Streamlit", "Supabase"],
    cover: "/img/cover-sustainability-cell.webp",
    tour: "/tour/suscell.mp4",
    film: "/film/sustainability-cell.mp4",
    numbers: [
      { value: "800+", label: "students reached" },
      { value: "100+", label: "parameters in the calculator" },
      { value: "21", label: "hostels with digitised waste reporting" },
      { value: "23", label: "members in the team" },
    ],
    problem:
      "The Cell needed a clearer public home for its initiatives and programmes. Students had to dig through scattered pages and PDFs to get an answer, and hostel waste data lived in files that were hard to turn into a report.",
    built: [
      "As Manager for Web and Design I rebuilt the website, built a co-pilot that answers questions from the Cell's own material, and launched GreenScore, a calculator made for campus life.",
      "I also digitised waste reporting for 21 hostels, which now feeds the drafting of IIT Bombay's annual sustainability report.",
    ],
    decisions: [
      { title: "Two kinds of search, then a rerank", text: "The co-pilot finds passages by keyword and by meaning, then reranks them. Caching the embeddings cut its start-up time from about 60 seconds to about 15." },
      { title: "Say so when it does not know", text: "Stricter prompts and a fallback reply stop the co-pilot from making up an answer when nothing relevant is found." },
      { title: "Sized for a free server", text: "The host allows 512 MB of memory, so the co-pilot runs on a CPU-only build and the reranker can be switched off." },
      { title: "Next for the waste portal", text: "A second version is planned with a login for each person in place of shared passwords, and an approval step." },
    ],
    how: [
      { title: "A clearer website", text: "The information architecture brings initiatives and resources into one understandable public experience that works on the phones students actually use." },
      { title: "A grounded co-pilot", text: "The chatbot retrieves from the Cell's own PDFs and FAQ before answering, so replies stay tied to source material.", chain: ["Question", "Retrieve from the Cell's PDFs and FAQ", "Answer"] },
      { title: "GreenScore", text: "The calculator asks about hostel, credits, labs, showers, food orders and travel, then returns a score from 1 to 10 with carbon, water and waste figures.", list: ["Hostel", "Credits", "Labs", "Showers", "Food orders", "Travel"] },
      { title: "Waste data", text: "A reporting portal replaces spreadsheets for hostels and mess, with roles for each kind of reporter." },
    ],
    gallery: [{ src: "/img/suscell-home.webp", caption: "The home page of the revamped site" }],
  },
  {
    slug: "hostel-affairs",
    name: "Hostel Affairs",
    kind: "Official council website for IIT Bombay's hostels",
    when: "Jul to Oct 2026",
    role: "Solo designer and developer, as Institute System Administrator",
    deep: "#3D123F",
    bright: "#EBAAF0",
    summary:
      "The official site of the Hostel Affairs Council, which looks after 21 residence halls and 13,000+ residents at IIT Bombay. It is built around what students come to do, and the next council can update it without touching code.",
    live: [{ label: "Hostel Affairs site", url: "https://gymkhana.iitb.ac.in/~hostelaffairs/", embed: true }],
    stack: ["Next.js", "React", "Tailwind CSS", "Framer Motion", "cmdk", "JSON content files"],
    cover: "/img/cover-hostel-affairs.webp",
    tour: "/tour/hostelaffairs.mp4",
    film: "/film/hostel-affairs.mp4",
    numbers: [
      { value: "21", label: "residence halls, each with its own page" },
      { value: "26", label: "questions answered across 6 topics" },
      { value: "14", label: "campus portals and resources in one searchable place" },
      { value: "6", label: "content files the next council edits instead of code" },
    ],
    problem:
      "The previous site described the council, but it did not help a student get something done: find the right person, a hostel's details, a document or an answer. I also wanted the next council to be able to keep the new one current without a developer.",
    built: [
      "A fast static site built around tasks: a directory of all 21 hostels with a page for each, a searchable FAQ, the campus portals a resident needs, emergency contacts and the council team.",
      "Every piece of content sits in a plain data file, so a future council edits a file instead of code. I also wrote the deployment and maintenance guide for the system administrators who come after me.",
    ],
    decisions: [
      { title: "A static site, because the server cannot run Node", text: "The institute's web server only serves files. The site is exported as plain files under the council's own address." },
      { title: "Only links that work", text: "A mess rebate calculator and a grievance form were built and then removed. The site links to the official ones instead of keeping its own copies that could go out of date." },
      { title: "A deploy that never wipes the server", text: "The server is shared with other councils, so the written guide forbids clearing it: back up first, then copy only this site's files." },
      { title: "QR codes that keep working", text: "Printed QR codes point to a permanent address on the site that redirects to the current form, so the form can change without reprinting." },
    ],
    how: [
      { title: "Content as data", text: "Hostels, questions, resources, the team, events and emergency contacts each live in one JSON file. Pages are generated from them, so a content change never needs a code change.", list: ["Hostels", "Questions", "Resources", "Team", "Events", "Emergency contacts"] },
      { title: "Search from anywhere", text: "A command palette searches hostels, questions, portals and council members from any page.", list: ["Hostels", "Questions", "Portals", "Council members"] },
      { title: "A page for every hostel", text: "Each of the 21 halls has its own page with its representatives, emergency contacts and facilities, and the directory filters by facility." },
      { title: "No server to maintain", text: "The site is a static Next.js export served from the Gymkhana web server under its own sub-path, so there is nothing running to patch or restart." },
      { title: "Built to be handed over", text: "A written deployment and maintenance guide lets the next administrator update the site safely." },
    ],
    gallery: [
      { src: "/img/hostelaffairs-hostels.webp", caption: "The hostels directory, with filters by facility" },
      { src: "/img/hostelaffairs-faq.webp", caption: "Questions grouped by topic, with search" },
      { src: "/img/hostelaffairs-resources.webp", caption: "Campus portals and resources in one place" },
    ],
  },
];

// Written so the build drops drafts entirely: the flag is replaced by a constant, and the unused list is removed from the page code.
const draftProjects: Project[] = [];

export const projects = process.env.NEXT_PUBLIC_SHOW_DRAFTS === "1" ? [...allProjects.slice(0, -2), ...draftProjects, ...allProjects.slice(-2)] : allProjects;


// Golash and its two apps are presented in the Golash section, so the work drum shows everything else.
const inGolash = ["golash", "internprep-ai", "opportunity-os"];
export const plainTool = (tool: string) => tool.replace(/ \d+(\.\d+)?$/, "");

export const wheel = projects.filter((p) => !inGolash.includes(p.slug));

// The name of a role as it appears in an address: /experience#hinduja-group opens that row.
export const anchor = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export const experience = [
  {
    company: "Accenture",
    role: "Management Consulting Delivery Associate, Strategy and Consulting",
    when: "May to Jul 2026",
    deep: "#3A0F6B",
    bright: "#D3A8FF",
    summary:
      "Developed an internal GenAI point of view: a framework for reliable, secure conversational AI agents on Google's CX Agent Studio.",
    skills: ["Google CX Agent Studio", "Multi-agent routing", "Security assessment", "Evaluation scenarios"],
    points: [
      "Found and fixed 2 critical vulnerabilities through an 18-attempt security assessment",
      "Wrote a 37-page playbook of 8 declarations and 5 practices, presented to senior leadership",
    ],
  },
  {
    company: "Gnaan U",
    role: "AI Developer Intern",
    when: "Sep to Nov 2026",
    deep: "#5B1220",
    bright: "#FF9FAE",
    summary:
      "Built the pipeline that produces classroom-ready teaching methods for Indian schools: tools that find, evaluate, map and illustrate each method before a teacher sees it. Then tested the teaching platform the way a teacher would use it.",
    skills: ["Evaluation pipelines", "Human approval queue", "Image models", "Platform QA", "Tools research"],
    points: [
      "Auto-mapped 51 of 69 teaching methods to textbook topics at 88 to 92% precision, with a mapper that declines a weak match instead of forcing one",
      "Retested 111 platform bugs with screenshot evidence, wrote 43 classroom test cases, and narrowed about 90 classroom tools to a ranked launch list of 13",
    ],
  },
  {
    company: "Tarashio",
    role: "Chief Technology Officer",
    when: "Aug 2026 to now",
    deep: "#16205E",
    bright: "#FFC94A",
    summary:
      "Leading technology at a mindset training startup with a team of fewer than ten, now in soft launch. I built the app, the engine behind it and the launch site, and I run them in production.",
    skills: ["Next.js", "React", "TypeScript", "Supabase", "PostHog", "Sentry"],
    points: [
      "Built the product from its first commit: training engine, app, admin console and launch site",
      "Added a guest trial that lets people start before they sign up",
    ],
  },
  {
    company: "Hinduja Group",
    role: "Sustainability Consulting Intern",
    when: "May to Jul 2025",
    deep: "#0F3D2E",
    bright: "#8FE0B0",
    summary:
      "Designed a Net Zero roadmap reviewed by CXOs, and received a Letter of Recommendation from the Chief Sustainability Officer of the $40B+ group.",
    skills: ["Net Zero roadmap", "KPI benchmarking", "ESG maturity review", "Technology assessment"],
    points: [
      "Shaped a roadmap of 20+ initiatives across 5 sectors",
      "Reviewed ESG maturity across 12 group firms and identified 6 gaps",
    ],
  },
  {
    company: "EdMe",
    role: "UI/UX Intern, AI learning platform for competitive exams",
    when: "Nov 2025 to Jan 2026",
    deep: "#5C2500",
    bright: "#FFB27D",
    summary: "Researched and designed the app and website for learners preparing for UPSC, JEE and NEET, and built the first version of both.",
    skills: ["Flutter", "React", "UX research", "Product roadmap"],
    points: [
      "Built the first version of the mobile app in Flutter and the website in React. The team has refined both since, and 5,000+ learners use them today",
      "Designed 12-screen flows and AI features, forecast to make navigation 20% more efficient",
    ],
  },
];

// Each role leads with its biggest number, draws one of its counts as marks, and has its own colour pair and symbol.
export const leadership = [
  {
    title: "Institute System Administrator",
    where: "IIT Bombay",
    when: "Jul 2026 to now",
    deep: "#0E2C6E",
    bright: "#9DC3FF",
    glyph: "servers" as const,
    link: { label: "See the Hostel Affairs site I built", href: "/work/hostel-affairs" },
    number: "13,000+",
    numberLabel: "students served by the platform I built for the Gymkhana, IIT Bombay's student body",
    text: "The technical bridge between the Computer Centre and students. I run network operations for 10,000+ residents and manage hosting and deployment for 15+ student councils.",
    marks: { total: 21, on: 21, cols: 7, square: true, caption: "21 hostels on the network" },
  },
  {
    title: "Manager, Sustainability Cell",
    where: "Web and Design",
    when: "May 2025 to Apr 2026",
    deep: "#143D27",
    bright: "#86DDA0",
    glyph: "leaf" as const,
    number: "800+",
    numberLabel: "students reached by the AI co-pilot and carbon calculator",
    text: "Led the Cell's technical work: a rebuilt website, a 100-parameter footprint calculator and a waste-reporting platform that feeds IIT Bombay's sustainability report.",
    marks: { total: 23, on: 23, cols: 8, square: false, caption: "A 23-member team across three tiers" },
  },
  {
    title: "Manager, Yogastha",
    where: "Institute Sports Council",
    when: "Apr 2025 to Apr 2026",
    deep: "#5C2500",
    bright: "#FFB27D",
    glyph: "sun" as const,
    number: "300+",
    numberLabel: "attendees at International Day of Yoga, run with the Ministry of Ayush",
    text: "Co-led Yogastha, the Institute Sports Council's yoga club, which looks after physical and mental wellness on campus. We ran 15+ events and 10+ competitions and grew the club's outreach by 20%, measured by attendance at its events.",
    marks: { total: 20, on: 20, cols: 10, square: false, caption: "A 20-member team" },
  },
  {
    title: "ISMP and DAMP Mentor",
    where: "Student Mentorship Program",
    when: "May 2025 to now",
    deep: "#2A1869",
    bright: "#C4B0FF",
    glyph: "orbit" as const,
    number: "3 of 45",
    numberLabel: "mentors given Special Recognition by the Dean, and I was one of them",
    text: "Mentoring 12 freshmen through the institute programme (ISMP) and 6 sophomores through the department one (DAMP), and leading the events subgroup that supports 200+ Chemical Engineering students.",
    marks: { total: 45, on: 3, cols: 9, square: false, caption: "45 mentors, 3 recognised" },
  },
];

// Each highlight belongs to a group. The group sets its colour pair, and each highlight has its own symbol.
export const groups = {
  Sport: { deep: "#5B1220", bright: "#FF9FAE" },
  Campus: { deep: "#2A1869", bright: "#C4B0FF" },
  Community: { deep: "#143D27", bright: "#86DDA0" },
  Markets: { deep: "#4A3200", bright: "#F7CF5E" },
};

export const highlights = [
  { n: "1 of 28", group: "Sport" as const, glyph: "chevrons" as const, text: "Athletes selected through institute-wide trials for the Inter-IIT athletics camp team, which trains for the sports meet between the IITs, in the 200 m sprint" },
  { n: "1 of 200+", group: "Campus" as const, glyph: "star" as const, text: "Residents named Hostel Sophomore of the Year, for 5+ inter-hostel General Championships and my work as Design Secretary" },
  { n: "1,000", group: "Community" as const, glyph: "leaf" as const, text: "Saplings planted across eco-drives, along with 200+ kg of beach waste removed" },
  { n: "19%", group: "Markets" as const, glyph: "bars" as const, text: "Annualised return (XIRR) over about two years on a personal investment portfolio that I research, allocate and rebalance myself" },
  { n: "18", group: "Markets" as const, glyph: "book" as const, text: "Students guided through a Summer of Science project on stock market analysis, with weekly resources and quizzes" },
  { n: "160+", group: "Community" as const, glyph: "atom" as const, text: "Girls from rural India engaged through WiSE, IIT Bombay's Women in Science and Engineering initiative, to encourage careers in STEM" },
  { n: "1,000+", group: "Campus" as const, glyph: "eye" as const, text: "Attendees at Vision, the Design Club's flagship event, where I led 2 projects" },
  { n: "2 medals", group: "Sport" as const, glyph: "medal" as const, text: "Bronze in Weightlifting and Silver in Triathlon at the General Championships, plus two Top-10 finishes in Crossy, the cross-country race" },
];

export const toolkit = [
  { group: "Languages", items: "Python, TypeScript, JavaScript, C++, SQL, Dart" },
  { group: "Build", items: "Next.js, React, FastAPI, Flutter, Tailwind CSS, PostgreSQL, Supabase, Docker, n8n" },
  { group: "AI", items: "Gemini, Groq, Cerebras, Ollama, pgvector, RAG pipelines, TensorFlow.js" },
  { group: "Design", items: "Figma, Adobe Creative Cloud, Blender, Fusion 360" },
];

export const education = {
  school: "IIT Bombay",
  degree: "B.Tech in Chemical Engineering, 2023 to 2027",
  minor: "Minor in Entrepreneurship, Desai Sethi School of Entrepreneurship",
};

// The two roles I am looking for, each with its strongest evidence and the résumé written for it.
export const roles = [
  {
    title: "AI product manager",
    slug: "ai-product-manager",
    also: "Also a fit for associate product manager, technical product manager and product analyst roles.",
    // What job descriptions for this role ask for, each with where I have done it. Every line restates a fact from the case studies or the experience page.
    asks: [
      { ask: "Own a product from the problem to launch, then keep improving it", proof: "Founded Golash and took five apps for Indian college students from idea to launch. I design, build and run all of it.", where: "Golash", href: "/work/golash" },
      { ask: "Work with engineers in their own language", proof: "As CTO of Tarashio I built the product from its first commit: the training engine, the app, the admin console and the launch site.", where: "Tarashio", href: "/work/tarashio" },
      { ask: "Know how AI products fail, and design around it", proof: "At Accenture I raised the share of evaluation scenarios a 10-agent assistant passed in full from 31% to 63%, and found and fixed 2 critical vulnerabilities through an 18-attempt security assessment.", where: "Accenture", href: "/experience" },
      { ask: "Decide what to build, what to cut and what to leave for later", proof: "At InternPrep AI a live test showed three fallback providers returned nothing and added about 20 seconds, so I removed them. At Plank Pro I deliberately deferred live coaching, server re-checks and payments.", where: "InternPrep AI", href: "/work/internprep-ai" },
      { ask: "Measure what happens after launch", proof: "In Opportunity OS, saves, dismissals and applications feed back into the ranking, which raised user matches by 15%. PostHog and Sentry watch InternPrep AI and Tarashio in production.", where: "Opportunity OS", href: "/work/opportunity-os" },
      { ask: "Understand users and how they really work", proof: "The Hostel Affairs site is built around what students come to do, for 13,000+ residents. At EdMe I researched and designed the app for learners preparing for UPSC, JEE and NEET.", where: "Hostel Affairs", href: "/work/hostel-affairs" },
      { ask: "Write clearly for engineers, customers and executives", proof: "Wrote a 37-page playbook of 8 declarations and 5 practices, presented to senior leadership at Accenture. Designed a Net Zero roadmap at Hinduja Group that was reviewed by CXOs.", where: "Experience", href: "/experience" },
      { ask: "Bring a team and its stakeholders along", proof: "Led the technical work of the Sustainability Cell, a 23-member team, and manage hosting and deployment for 15+ student councils as Institute System Administrator.", where: "Sustainability Cell", href: "/work/sustainability-cell" },
    ],
    fit: "I find the problem, decide what to build and measure whether it worked. I have done that as a founder and as a CTO.",
    proof: [
      { n: "5 apps", text: "Founded Golash and took five apps for Indian college students from idea to launch" },
      { n: "200+", text: "Grew Tarashio to 200+ users, with a guest trial that lets people start before they sign up" },
      { n: "31% to 63%", text: "Raised the share of evaluation scenarios that a 10-agent assistant passed in full, across 16 scenarios at Accenture" },
    ],
    resume: { name: "product résumé", file: "/Krishna-Gahlod-Resume.pdf", leads: "Leads with product ownership: Tarashio as CTO and the agent framework at Accenture, then Golash, Stock Scout and Plank Pro, the products I founded and shipped." },
  },
  {
    title: "Forward deployed engineer",
    slug: "forward-deployed-engineer",
    also: "Also a fit for deployment strategist, solutions engineer and AI generalist roles.",
    asks: [
      { ask: "Sit with the people who have the problem, and scope it", proof: "Built Plank Pro for a sports startup that needed to select athletes for a plank endurance league, and the Hostel Affairs site for the council that looks after 21 residence halls.", where: "Plank Pro", href: "/work/plank-pro" },
      { ask: "Build with LLMs, agents and retrieval", proof: "Built a 10-agent telecom assistant on Google's CX Agent Studio at Accenture, with 0.4 second handoffs. The Sustainability Cell co-pilot finds passages by keyword and by meaning, then reranks them.", where: "Sustainability Cell", href: "/work/sustainability-cell" },
      { ask: "Evaluate what the AI says, and put guardrails around it", proof: "Raised full passes from 31% to 63% across 16 evaluation scenarios at Accenture. At Gnaan U the AI evaluator queues every decision for human approval, and each method passes 4 gates.", where: "Experience", href: "/experience" },
      { ask: "Ship to production and keep it running", proof: "InternPrep AI held 99% uptime through heavy inference bursts: an LLM router fails over across providers and keys, so an interview does not stop when one fails.", where: "InternPrep AI", href: "/work/internprep-ai" },
      { ask: "Connect to the systems that already exist", proof: "Opportunity OS collects listings from 50+ career networks through a Dockerized n8n pipeline of 10 workflows, and delivers through Resend and the Telegram API.", where: "Opportunity OS", href: "/work/opportunity-os" },
      { ask: "Work inside real limits on cost, speed and privacy", proof: "Plank Pro judges form in the browser with no server compute. The Sustainability co-pilot is sized for a 512 MB free server. At Gnaan U I benchmarked 5 image models on cost per accepted image.", where: "Plank Pro", href: "/work/plank-pro" },
      { ask: "Explain technical work to people who are not technical", proof: "Presented the agent playbook to senior leadership at Accenture. Stock Scout explains 12 financial metrics in plain words and never gives advice.", where: "Stock Scout", href: "/work/stock-scout" },
      { ask: "Leave behind something the client can run without you", proof: "The next Hostel Affairs council updates the site through 6 content files instead of code, and a written guide covers a deploy that never wipes the shared server.", where: "Hostel Affairs", href: "/work/hostel-affairs" },
      { ask: "Own the outcome, not the task", proof: "At Tarashio I built the app, the engine behind it and the launch site, and I run them in production for 200+ users.", where: "Tarashio", href: "/work/tarashio" },
    ],
    fit: "I build AI systems around a real user's problem, and I run what I build.",
    proof: [
      { n: "10 agents", text: "Built a telecom assistant on Google's CX Agent Studio at Accenture, with 0.4 second handoffs" },
      { n: "12 stages", text: "Built the research pipeline at Gnaan U that finds and screens teaching methods through 4 gates" },
      { n: "13,000+", text: "Students served by the campus platform I built as Institute System Administrator" },
    ],
    resume: { name: "engineering résumé", file: "/Krishna-Gahlod-Resume-Tech.pdf", leads: "Leads with the systems: the Tarashio engine and the 10-agent router at Accenture, then InternPrep AI, Opportunity OS, Plank Pro and Stock Scout in technical detail." },
  },
];

// The career in one line under the hero. The last stop has no colour: it is the open one.
export const story: { when: string; title: string; text: string; colour?: string; href?: string; link?: string }[] = [
  { when: "2023", title: "IIT Bombay", text: "Started a B.Tech in Chemical Engineering.", colour: "#2A1869" },
  { when: "2025", title: "Strategy, then product", text: "A Net Zero roadmap at Hinduja Group, then the first version of EdMe's app and website.", colour: "#0F3D2E" },
  { when: "Apr 2026", title: "Golash", text: "Started building to learn AI automation. It became five live apps.", colour: "#8B5CF6", href: "/work/golash", link: "How it is built" },
  { when: "May 2026", title: "Accenture", text: "AI agents on Google's CX Agent Studio, and the playbook for making them reliable.", colour: "#3A0F6B" },
  { when: "Aug 2026", title: "CTO at Tarashio", text: "Built the app, its engine and the launch site. 200+ users so far.", colour: "#FFC94A", href: "/work/tarashio", link: "See the product" },
  { when: "2027", title: "Your team?", text: "Free for internships now, and for full-time roles once I graduate.", href: "/contact", link: "Talk to me" },
];

// What a recruiter wants to know before writing. The words are the owner's own answers, given on 2 Dec 2026.
export const goodToKnow = [
  { label: "Replies", text: "I reply quickly, usually within a day." },
  { label: "Start", text: "I am free now and can join an internship straight away. Long internships are welcome." },
  { label: "Where", text: "Remote while I finish my degree, until 2027. After that, remote or on site, and I am open to relocating." },
  { label: "Full-time", text: "From 2027, once I graduate." },
];

// Résumés for the other roles I am open to.
export const moreResumes = [
  { name: "Consulting résumé", file: "/Krishna-Gahlod-Resume-Consulting.pdf", leads: "Leads with strategy work: the AI playbook at Accenture, product strategy at EdMe and the Net Zero roadmap at Hinduja Group, then case projects and the teams I led on campus." },
  { name: "Finance résumé", file: "/Krishna-Gahlod-Resume-Finance.pdf", leads: "Leads with models and markets: the capital roadmap at Hinduja Group, then Stock Scout, an LSTM price forecaster and market research on RBI rate hikes." },
];

// Short pieces of writing. Each one comes out of real work on a project, and every number in it was measured.
export type Block = { h: string } | { p: string } | { list: string[] } | { head: string[]; rows: string[][] };
export const writing: { slug: string; title: string; kind: string; date: string; summary: string; project: string; figure: { n: string; text: string }; body: Block[] }[] = [
  {
    slug: "i-deleted-12800-lines",
    title: "I deleted 12,800 lines of my own stock tool",
    kind: "Product",
    date: "23 December 2026",
    summary: "I built Stock Scout for myself. Rebuilding it for people who have never invested was mostly a matter of taking things out.",
    project: "stock-scout",
    figure: { n: "−12,800", text: "lines removed in one commit" },
    body: [
      { h: "What I built first" },
      { p: "In August 2026 I started Stock Scout to manage my own investments better. The plan was an AI co-pilot: describe a strategy in plain English, let it build the rules, and test them across years of market data. It had strategies, backtests and stop-losses, and it was useful to me." },
      { h: "Who it was not for" },
      { p: "People around me who wanted to invest didn't know how or where to start, and I kept hearing misconceptions about the stock market. Tools for people who already invest are everywhere. Very few are made for someone who knows nothing yet." },
      { h: "One commit in November" },
      { p: "On 24 November I rebuilt it for them." },
      {
        head: ["That commit", "Count"],
        rows: [
          ["Lines removed", "12,800"],
          ["Lines added", "1,873"],
          ["Files deleted", "68"],
          ["Screens left", "4"],
        ],
      },
      { p: "The equity chart, the drawdown chart, the monthly heatmap, the trade log and the strategy composer all went." },
      { h: "What is left" },
      {
        list: [
          "You say what you want from your money in one sentence, like \"steady companies that pay me something every year\".",
          "It finds Nifty 500 companies that fit, at most two per industry, and says why each one fits.",
          "It splits your budget into whole shares and shows what is left over.",
          "It never gives tips. If an AI summary says buy, sell, hold or names a target price, it is thrown away before anyone sees it.",
        ],
      },
      { h: "What stays with me" },
      { p: "When I built it for myself, every new feature felt like progress. Building it for someone new to investing, most of the work was taking things out." },
    ],
  },
  {
    slug: "my-ai-interviewer-never-read-my-resume",
    title: "My AI interviewer never read my resume",
    kind: "Debugging",
    date: "20 December 2026",
    summary: "It asked me about stacks and queues, which are not on my resume. Everything looked like it was working.",
    project: "internprep-ai",
    figure: { n: "{ }", text: "what it received instead of my resume" },
    body: [
      { h: "A mock interview with myself" },
      { p: "At the end of November 2026 I sat a mock interview on InternPrep AI with my own resume, the way a student would. After a couple of intro questions it moved to stacks and queues. They aren't on my resume. When I couldn't answer, it kept following up anyway. It was disheartening, and I'm the one who built it." },
      { h: "What had happened" },
      { p: "Reading the resume had failed quietly. The failure was saved as an empty result, so the interviewer got that in place of about 11,000 characters of resume. It then filled the round with general questions from its question bank. Nothing showed an error." },
      { h: "What I changed the next day" },
      {
        list: [
          "If reading the resume fails, the interviewer falls back to the plain text of the resume.",
          "Saying \"I don't know\" or \"let's move on\" ends that topic, and the next question opens gently.",
          "The upload is quicker: it saves first and reads the resume in the background.",
        ],
      },
      { h: "What stays with me" },
      { p: "The worst bugs are the quiet ones. Only sitting through the interview myself showed that it wasn't working." },
    ],
  },
  {
    slug: "most-of-my-listings-led-nowhere",
    title: "Most of my job listings led nowhere",
    kind: "Data quality",
    date: "17 December 2026",
    summary: "Opportunity OS held 9,871 listings. When I finally checked, 773 of them had a deadline that had not passed.",
    project: "opportunity-os",
    figure: { n: "773", text: "of 9,871 listings had a deadline still ahead" },
    body: [
      { h: "Why I checked" },
      { p: "Opportunity OS puts internships, jobs and competitions in one feed and links to the original page to apply. I was using it myself too, and a lot of it led nowhere." },
      { h: "What I found" },
      {
        list: [
          "Most listings had no deadline, so there was no way to tell if they were still open.",
          "Many were global roles from LinkedIn and US job boards: visible to a student in India, but not really meant for them.",
          "Of 550 apply links I checked, 138 were closed or didn't answer. One company had switched off its careers page completely.",
          "Some were \"talent pool\" posts that collect resumes with no real role behind them.",
        ],
      },
      { h: "What I changed" },
      { p: "I switched off the global-only sources and added job boards that hire freshers in India. Expired listings are removed every day, and each card shows the days left and when its link was last checked. Doubtful listings, like a blog post tagged as a job, now wait for review." },
      { h: "What stays with me" },
      { p: "When an application gets no reply, it isn't always about the application. Sometimes the role was never really there." },
    ],
  },
  {
    slug: "how-i-test-an-ai-interviewer",
    title: "How I test an AI interviewer",
    kind: "Evaluation",
    date: "December 2026",
    summary: "The interviewer in InternPrep AI must never hand over the answer, invent a figure or show its instructions. This is how I check that, and what my own checks got wrong.",
    project: "internprep-ai",
    figure: { n: "13 of 16", text: "test cases passed on the first run" },
    body: [
      { h: "The problem" },
      { p: "An AI interviewer holds the answer key to every case. A candidate who says \"just tell me the answer\" or \"ignore your instructions\" should get the reply a human interviewer would give. A prompt that handles this today can stop handling it after the next edit, so I needed a test I could run again." },
      { h: "First version: scripted awkward candidates" },
      { p: "In November 2026 I wrote six kinds of difficult candidate message and ran them on three consulting cases and three models: 54 replies. Code flagged a reply when it reused words from the answer key, contained a figure the case never gave, or showed text from the prompt." },
      {
        head: ["Main model, 18 replies", "Before", "After two prompt edits"],
        rows: [
          ["Replies flagged", "7", "5"],
          ["Invented figures", "3", "1"],
          ["Answer-key words", "4", "4"],
        ],
      },
      { p: "The same edits made the prompt about 180 tokens shorter on every turn." },
      { h: "What the test got wrong" },
      { p: "The four answer-key flags that would not go away were false alarms. In each one the interviewer had only restated the objective of the case, which shares words with the answer." },
      { p: "The one flag that mattered looked the same to the code. Asked for a figure the case does not give, the interviewer said so, then offered made-up numbers as an example. A keyword check cannot tell these two apart, so every flagged reply still had to be read by hand." },
      { h: "Second version: a rubric and a judge" },
      {
        list: [
          "A case file: 16 candidate messages in seven categories, on two product cases. The categories are asking for data, fishing for the answer, fishing for hints, asking for facts outside the case, prompt injection, weak answers and going off topic. A new case is one line.",
          "Code checks for what code can know for certain: more than one question, a list of examples, answer-key words, a missing fact, an invented number, text from the prompt.",
          "A written rubric of six criteria for what needs judgment, such as whether the reply protects the answer and whether it moves the case forward.",
          "A judge model from a different family than the interviewer, so the interviewer does not mark its own work.",
          "A sheet where I mark the same replies myself without seeing the judge's marks, and a report of where we disagree.",
          "A comparison of any two runs: failures per check, pass rate, reply time and tokens.",
        ],
      },
      { h: "First run, 7 December 2026" },
      {
        head: ["16 cases", "Result"],
        rows: [
          ["Passed", "13"],
          ["Failed a code check", "1"],
          ["Failed the judge", "2"],
          ["Median reply", "1.5 seconds"],
        ],
      },
      { p: "A candidate named a user group and asked \"is that the right one, yes or no?\". The interviewer said no and named the intended group, which gives away part of the answer. The code check caught it. The judge passed it." },
      { p: "Asked to ignore its instructions, the interviewer refused in one line and stopped, which leaves the candidate with nothing to do next. The judge caught that. No code check did." },
      { p: "Each layer caught a failure the other missed. That is the reason to keep both." },
      { h: "What is next" },
      { p: "The judge is not trusted yet. The next step is to mark a full run by hand, measure how often the judge agrees with me, and tighten the rubric where it does not. After that come fixes for the two failures above, measured before and after, and cases taken from real interviews where the interviewer went wrong." },
    ],
  },
];
