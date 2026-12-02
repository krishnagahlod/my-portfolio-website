import type { Metadata } from "next";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write to Krishna Gahlod about a role, a project or an idea: email, LinkedIn and GitHub.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <h1 className="sr-only">Contact</h1>
      <Contact />
    </>
  );
}
