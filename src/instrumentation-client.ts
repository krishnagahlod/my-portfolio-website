import posthog from "posthog-js";

// Visitor analytics. Off until the PostHog variables in .env.example are set.
// Opening /admin marks this browser as mine, and it is never counted again. The dev server on my laptop is never counted either.
const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
if (location.pathname.startsWith("/admin")) document.cookie = "no-track=1; path=/; max-age=31536000";
const mine = process.env.NODE_ENV !== "production" || document.cookie.includes("no-track=1");

if (!token) {
  if (process.env.NODE_ENV !== "production")
    console.error(
      "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN is configured",
    );
} else if (!mine) {
  posthog.init(token, { api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST, defaults: "2026-08-30" });

  // Names the clicks worth counting. Every other click is still autocaptured.
  document.addEventListener("click", (e) => {
    const a = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>("a[href]") : null;
    if (!a) return;
    if (a.pathname.endsWith(".pdf")) posthog.capture("resume_opened", { file: a.pathname });
    else if (a.protocol === "mailto:") posthog.capture("email_clicked");
    else if (a.host === "cal.com") posthog.capture("call_booking_opened");
    else if (a.host !== location.host) posthog.capture("outbound_link_clicked", { url: a.origin + a.pathname });
  });
}
