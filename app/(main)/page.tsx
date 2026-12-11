import type { Metadata } from "next";

/* -------------------------------------------------------------------------- */
/*  Nexus Three - holding page                                                */
/*  Replaces the agency site with one page that sends visitors to Shahzad's   */
/*  portfolio. Change PORTFOLIO_URL once the portfolio has its own domain.    */
/* -------------------------------------------------------------------------- */

const PORTFOLIO_URL = "https://shahzadameerofficial.vercel.app";
const REDIRECT_SECONDS = 6;
const EMAIL = "shahzadameerofficials@gmail.com";
const WHATSAPP_URL = `https://wa.me/923041530367?text=${encodeURIComponent(
  "Hi Shahzad, I found you through Nexus Three and I'd like to talk about my web app.",
)}`;
const LINKEDIN_URL = "https://www.linkedin.com/in/shahzadameerofficial";

export const metadata: Metadata = {
  title: "Nexus Three - the studio of Shahzad Ameer",
  description:
    "Nexus Three is the web studio of Shahzad Ameer, a full-stack developer who fixes, improves and maintains business web apps. Visit his portfolio for services and packages.",
  // Keep this page out of search results and point all ranking signals at the portfolio.
  robots: { index: false, follow: true },
  alternates: { canonical: PORTFOLIO_URL },
};

const services = [
  "Take over & fix existing web apps",
  "Improvements & new features",
  "Monthly care & maintenance",
];

export default function Page() {
  return (
    <>
      {/* Automatic redirect after a few seconds; the button works instantly. */}
      <meta httpEquiv="refresh" content={`${REDIRECT_SECONDS};url=${PORTFOLIO_URL}`} />

      <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-6 py-16 text-slate-100">
        {/* Soft background glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-indigo-600/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 right-0 h-[22rem] w-[22rem] rounded-full bg-sky-500/15 blur-3xl"
        />

        <section className="relative w-full max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-indigo-300">
            Nexus Three
          </p>

          <h1 className="mt-6 text-3xl font-bold leading-tight sm:text-5xl">
            Nexus Three is the studio of{" "}
            <span className="bg-gradient-to-r from-indigo-300 to-sky-300 bg-clip-text text-transparent">
              Shahzad Ameer
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            I&apos;m currently working with clients directly. I fix, improve and maintain the web
            apps businesses already run on, and bring in trusted designers and developers when a
            project needs extra hands.
          </p>

          <ul className="mx-auto mt-8 flex max-w-xl flex-wrap justify-center gap-2">
            {services.map((s) => (
              <li
                key={s}
                className="rounded-full border border-slate-700 bg-slate-900/70 px-4 py-1.5 text-sm text-slate-300"
              >
                {s}
              </li>
            ))}
          </ul>

          <a
            href={PORTFOLIO_URL}
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-indigo-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:bg-indigo-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
          >
            Visit my portfolio
            <span aria-hidden="true">&rarr;</span>
          </a>

          <p className="mt-4 text-xs text-slate-500">
            Taking you there in {REDIRECT_SECONDS} seconds&hellip;
          </p>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-t border-slate-800 pt-8 text-sm text-slate-400">
            <a href={`mailto:${EMAIL}`} className="transition hover:text-slate-100">
              {EMAIL}
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-slate-100"
            >
              WhatsApp
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-slate-100"
            >
              LinkedIn
            </a>
          </div>

          <p className="mt-8 text-xs text-slate-600">
            &copy; {new Date().getFullYear()} Nexus Three &middot; Sargodha, Pakistan
          </p>
        </section>
      </main>
    </>
  );
}