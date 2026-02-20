import Link from "next/link";
import AnimatedStats from "@/components/AnimatedStats";
import Reveal from "@/components/Reveal";

const howItWorks = [
  {
    title: "1) Find a verified student mentor",
    text: "Browse students currently abroad by country, city, university, and goals.",
  },
  {
    title: "2) Pick a call package",
    text: "Choose a 20-min Intro or 60-min Deep Dive based on what you need right now.",
  },
  {
    title: "3) Pay and book instantly",
    text: "Secure your slot, then continue on your mentor’s booking link for the call.",
  },
];

const corridors = [
  "Germany · Masters",
  "Canada · PG Diploma",
  "UK · Masters",
  "Ireland · Data & Tech",
  "Australia · Nursing",
  "France · Business",
];

const reviewSnippets = [
  {
    quote: "I avoided two costly mistakes in one call. Totally worth it.",
    name: "Riya · Germany applicant",
  },
  {
    quote: "The parent assurance session made my family comfortable with the plan.",
    name: "Aman · UK applicant",
  },
  {
    quote: "Clear timeline, clear checklist, no fluff.",
    name: "Sneha · Canada applicant",
  },
];

const faqs = [
  {
    q: "Are mentors officially verified?",
    a: "Yes. Every listed mentor goes through manual verification before being visible in the directory.",
  },
  {
    q: "Do you provide legal or immigration advice?",
    a: "No. Mentors share personal experience only. This platform does not provide legal, visa, or immigration advice.",
  },
  {
    q: "What if I need to reschedule or refund?",
    a: "Refund and reschedule terms depend on each mentor’s policy and the package selected at checkout.",
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl animate-pulse-glow" />
      <div className="pointer-events-none absolute right-0 top-56 h-80 w-80 rounded-full bg-cyan-400/15 blur-3xl animate-pulse-glow animation-delay-300" />

      <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="text-lg font-semibold tracking-tight transition hover:text-emerald-300">
            Verified Students Abroad
          </a>
          <div className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
            <a href="#how-it-works" className="transition hover:text-white">How it works</a>
            <a href="#trust" className="transition hover:text-white">Trust</a>
            <a href="#faq" className="transition hover:text-white">FAQ</a>
          </div>
          <Link
            href="/apply"
            className="rounded-lg border border-white/20 px-4 py-2 text-sm font-medium transition hover:-translate-y-0.5 hover:bg-white hover:text-slate-900"
          >
            Become a Verified Mentor
          </Link>
        </nav>
      </header>

      <main>
        <section className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-2 md:py-28">
          <div className="animate-fade-up">
            <p className="mb-4 inline-block rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">
              India-first • Verified-only mentors
            </p>
            <h1 className="text-4xl font-bold leading-tight md:text-5xl">
              Get clarity from verified students abroad before you spend time and money.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate-300">
              Skip random forums. Book focused 1:1 calls for admissions strategy, budget planning, housing reality, and first-month survival.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/mentors"
                className="rounded-lg bg-emerald-400 px-5 py-3 font-semibold text-slate-900 transition hover:-translate-y-0.5 hover:bg-emerald-300 hover:shadow-[0_0_30px_rgba(16,185,129,0.35)]"
              >
                Find a Student
              </Link>
              <Link
                href="/apply"
                className="rounded-lg border border-white/20 px-5 py-3 font-semibold transition hover:-translate-y-0.5 hover:bg-white hover:text-slate-900"
              >
                Become a Verified Mentor
              </Link>
              <Link
                href="/start"
                className="rounded-lg border border-emerald-300/40 px-5 py-3 font-semibold text-emerald-200 transition hover:-translate-y-0.5 hover:bg-emerald-300/10"
              >
                60s Match Wizard
              </Link>
            </div>
            <p className="mt-4 text-xs text-slate-400">
              Experience sharing only. No legal/immigration advice. No admission guarantees.
            </p>

            <AnimatedStats />
          </div>

          <div className="animate-fade-up animation-delay-200">
            <div className="animate-float-slow rounded-2xl border border-white/10 bg-slate-900/90 p-6 shadow-2xl shadow-black/30">
              <h2 className="text-lg font-semibold">MVP call packages</h2>
              <div className="mt-4 space-y-3 text-sm text-slate-300">
                <div className="rounded-lg border border-white/10 p-4 transition hover:border-emerald-400/40 hover:bg-slate-800">
                  <p className="font-medium text-white">20-min Intro</p>
                  <p>Typical range: ₹499 – ₹999</p>
                </div>
                <div className="rounded-lg border border-white/10 p-4 transition hover:border-emerald-400/40 hover:bg-slate-800">
                  <p className="font-medium text-white">60-min Deep Dive</p>
                  <p>Typical range: ₹1,499 – ₹3,999</p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2 text-xs">
                <span className="rounded-full border border-emerald-300/40 bg-emerald-500/10 px-2 py-1 text-emerald-200">Manual verification</span>
                <span className="rounded-full border border-sky-300/40 bg-sky-500/10 px-2 py-1 text-sky-200">India-first guidance</span>
                <span className="rounded-full border border-amber-300/40 bg-amber-500/10 px-2 py-1 text-amber-200">Public ratings</span>
              </div>

              <div className="mt-5 space-y-2">
                {reviewSnippets.map((r) => (
                  <blockquote key={r.name} className="rounded-lg border border-white/10 bg-slate-950 p-3 text-xs text-slate-300">
                    “{r.quote}”
                    <p className="mt-1 text-slate-500">— {r.name}</p>
                  </blockquote>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="mx-auto max-w-6xl px-6 py-14">
          <h2 className="text-3xl font-bold">How it works</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {howItWorks.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.08}>
                <article className="rounded-xl border border-white/10 bg-slate-900 p-5 transition hover:-translate-y-1 hover:border-emerald-300/40 hover:shadow-lg hover:shadow-emerald-500/10">
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-300">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="trust" className="mx-auto max-w-6xl px-6 py-14">
          <div className="animate-fade-up rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-8">
            <h2 className="text-3xl font-bold">Built on trust, not guesswork</h2>
            <ul className="mt-4 list-disc space-y-2 pl-6 text-slate-200">
              <li>Only manually verified mentors are listed publicly.</li>
              <li>Verification documents are stored privately.</li>
              <li>Paid bookings create an auditable record for both sides.</li>
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-14">
          <h2 className="text-3xl font-bold">Popular study corridors</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {corridors.map((c, idx) => (
              <Reveal key={c} delay={idx * 0.05}>
                <span className="inline-block rounded-full border border-white/15 px-4 py-2 text-sm text-slate-200 transition hover:border-emerald-300/40 hover:bg-slate-800">
                  {c}
                </span>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-14">
          <h2 className="text-3xl font-bold">India-first resources</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Link href="/resources/checklists" className="rounded-xl border border-white/10 bg-slate-900 p-5 transition hover:border-emerald-300/40">
              <h3 className="font-semibold">Readiness checklists</h3>
              <p className="mt-2 text-sm text-slate-300">Avoid deadline mistakes with structured pre-departure lists.</p>
            </Link>
            <Link href="/resources/scholarships" className="rounded-xl border border-white/10 bg-slate-900 p-5 transition hover:border-emerald-300/40">
              <h3 className="font-semibold">Scholarship alerts</h3>
              <p className="mt-2 text-sm text-slate-300">Track high-relevance scholarship pathways by country and intake.</p>
            </Link>
            <Link href="/resources/playbooks" className="rounded-xl border border-white/10 bg-slate-900 p-5 transition hover:border-emerald-300/40">
              <h3 className="font-semibold">City playbooks</h3>
              <p className="mt-2 text-sm text-slate-300">First 30-day action plans for top destination cities.</p>
            </Link>
            <Link href="/planner" className="rounded-xl border border-white/10 bg-slate-900 p-5 transition hover:border-emerald-300/40">
              <h3 className="font-semibold">Intake timeline planner</h3>
              <p className="mt-2 text-sm text-slate-300">Check your Fall/Spring readiness score in under a minute.</p>
            </Link>
          </div>
        </section>

        <section id="faq" className="mx-auto max-w-6xl px-6 py-14">
          <h2 className="text-3xl font-bold">FAQ</h2>
          <div className="mt-6 space-y-4">
            {faqs.map((f, idx) => (
              <Reveal key={f.q} delay={idx * 0.08}>
                <details className="rounded-xl border border-white/10 bg-slate-900 p-5 transition hover:border-emerald-300/30">
                  <summary className="cursor-pointer font-medium">{f.q}</summary>
                  <p className="mt-2 text-sm text-slate-300">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </section>
      </main>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-slate-950/95 p-3 backdrop-blur md:hidden">
        <div className="mx-auto flex max-w-6xl gap-2">
          <Link href="/start" className="flex-1 rounded-lg bg-emerald-400 px-3 py-2 text-center text-sm font-semibold text-slate-900">
            Get matched
          </Link>
          <Link href="/mentors" className="flex-1 rounded-lg border border-white/20 px-3 py-2 text-center text-sm font-semibold">
            Browse mentors
          </Link>
        </div>
      </div>

      <footer className="border-t border-white/10 py-8 pb-24 md:pb-8">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-3 px-6 text-sm text-slate-400 md:flex-row">
          <p>© {new Date().getFullYear()} Verified Students Abroad</p>
          <div className="flex gap-5">
            <Link href="/terms" className="transition hover:text-white">Terms</Link>
            <Link href="/privacy" className="transition hover:text-white">Privacy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
