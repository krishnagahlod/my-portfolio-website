import type { Metadata } from "next";
import { signIn } from "../data";

export const metadata: Metadata = { title: "Sign in", robots: { index: false, follow: false } };

const MESSAGE: Record<string, string> = { wrong: "Wrong password.", locked: "Too many wrong attempts. Try again in 15 minutes." };

/** The door to the private pages on the hosted site. On the laptop they open without it. */
export default async function Login({ searchParams }: { searchParams: Promise<{ e?: string }> }) {
  const { e } = await searchParams;
  return (
    <main className="wrap bg-paper pb-[clamp(5rem,10vw,9rem)] pt-[clamp(6rem,10vw,9rem)]">
      <h1 className="t-huge">Sign in</h1>
      <form action={signIn} className="mt-8 flex max-w-md flex-wrap items-end gap-4">
        <label className="t-small grid flex-1 gap-2">
          Password
          <input name="password" type="password" required autoComplete="current-password" className="t-body border-b border-black/30 bg-transparent py-2 outline-none focus:border-black" />
        </label>
        <button type="submit" className="t-small border border-black bg-black px-5 py-2 text-paper hover:bg-transparent hover:text-ink">
          Sign in
        </button>
      </form>
      {e && MESSAGE[e] && (
        <p className="t-small mt-4" role="alert">
          {MESSAGE[e]}
        </p>
      )}
    </main>
  );
}
