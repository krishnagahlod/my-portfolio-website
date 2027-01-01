import type { ReactNode } from "react";
import Contact from "./Contact";

/** A page that ends with the contact section: the content slides away to uncover it, so the content needs its own ground. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="relative z-10 bg-paper">{children}</div>
      {/* The contact section is pinned under the page, so links jump to this marker at the end of the content */}
      <div id="contact" data-section="Contact" aria-hidden />
      <Contact />
    </>
  );
}
