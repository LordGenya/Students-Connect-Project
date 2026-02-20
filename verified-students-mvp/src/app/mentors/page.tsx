import Link from "next/link";
import { getPublicMentors } from "@/lib/mentors";
import { TOP_INDIAN_LANGUAGES } from "@/lib/indiaLanguages";
import { getReviewStatsForMentors } from "@/lib/reviews";

export default async function MentorsPage({
  searchParams,
}: {
  searchParams: Promise<{ language?: string; max20?: string; sort?: string }>;
}) {
  const mentors = await getPublicMentors();
  const { language, max20, sort } = await searchParams;

  const budget = max20 ? Number(max20) : null;

  const filtered = mentors.filter((mentor) => {
    const languageOk = !language || mentor.languages?.includes(language);
    const budgetOk = !budget || (!!mentor.price_20min && mentor.price_20min <= budget);
    return languageOk && budgetOk;
  });

  const reviewStats = await getReviewStatsForMentors(filtered.map((m) => m.id));

  const sorted = [...filtered].sort((a, b) => {
    if (sort === "top_rated") {
      const ra = reviewStats.get(a.id)?.avg ?? 0;
      const rb = reviewStats.get(b.id)?.avg ?? 0;
      if (rb !== ra) return rb - ra;
      const ca = reviewStats.get(a.id)?.count ?? 0;
      const cb = reviewStats.get(b.id)?.count ?? 0;
      return cb - ca;
    }

    if (sort === "price_low") {
      return (a.price_20min ?? Number.MAX_SAFE_INTEGER) - (b.price_20min ?? Number.MAX_SAFE_INTEGER);
    }

    if (sort === "newest") {
      return new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime();
    }

    return 0;
  });

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-slate-100">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-bold">Verified Mentors</h1>
        <p className="mt-3 text-slate-300">
          Learn from students already abroad. Filter by language, budget, and rating in under 30 seconds.
        </p>

        <div className="mt-4 flex flex-wrap gap-2 text-sm">
          <Link href="/start" className="rounded-lg border border-white/20 px-3 py-1 hover:bg-white hover:text-slate-900">60s Match Wizard</Link>
          <Link href="/compare" className="rounded-lg border border-white/20 px-3 py-1 hover:bg-white hover:text-slate-900">Compare mentors</Link>
        </div>

        <div className="mt-6 grid gap-3 rounded-xl border border-white/10 bg-slate-900 p-4 md:grid-cols-2">
          <form className="flex flex-col gap-2">
            <label className="text-xs text-slate-400">Preferred counseling language</label>
            <select
              name="language"
              defaultValue={language || ""}
              className="rounded-lg border border-white/20 bg-slate-950 px-3 py-2"
            >
              <option value="">Any language</option>
              {TOP_INDIAN_LANGUAGES.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>

            <label className="mt-2 text-xs text-slate-400">Max budget for 20 min call (₹)</label>
            <input
              name="max20"
              type="number"
              defaultValue={max20 || ""}
              placeholder="e.g. 899"
              className="rounded-lg border border-white/20 bg-slate-950 px-3 py-2"
            />

            <label className="mt-2 text-xs text-slate-400">Sort by</label>
            <select
              name="sort"
              defaultValue={sort || ""}
              className="rounded-lg border border-white/20 bg-slate-950 px-3 py-2"
            >
              <option value="">Recommended</option>
              <option value="top_rated">Top rated</option>
              <option value="price_low">Price: low to high</option>
              <option value="newest">Newest mentors</option>
            </select>

            <div className="mt-2 flex gap-2">
              <button className="rounded-lg bg-emerald-400 px-4 py-2 text-sm font-semibold text-slate-900">
                Apply filters
              </button>
              <Link href="/mentors" className="rounded-lg border border-white/20 px-4 py-2 text-sm font-semibold">
                Clear
              </Link>
            </div>
          </form>

          <div className="rounded-lg border border-white/10 p-3 text-sm text-slate-300">
            <p className="font-semibold text-white">Quick market features (India-first)</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Regional language preference for counseling</li>
              <li>Budget-first mentor matching</li>
              <li>Destination readiness checklists and playbooks</li>
            </ul>
          </div>
        </div>

        {sorted.length === 0 ? (
          <div className="mt-10 rounded-xl border border-white/10 bg-slate-900 p-6 text-slate-300">
            No mentors match current filters. Try removing language or increasing budget.
          </div>
        ) : (
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {sorted.map((mentor) => (
              <article key={mentor.id} className="rounded-xl border border-white/10 bg-slate-900 p-5">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="text-xl font-semibold">{mentor.headline || "Verified Mentor"}</h2>
                  <span className="rounded-full border border-emerald-400/40 bg-emerald-400/10 px-2 py-1 text-xs text-emerald-300">
                    Verified
                  </span>
                </div>

                <p className="mt-2 text-sm text-slate-300">
                  {[mentor.city, mentor.country].filter(Boolean).join(", ")} • {mentor.university || "University not provided"}
                </p>
                <p className="mt-1 text-xs text-amber-200">
                  ⭐ {reviewStats.get(mentor.id)?.avg ?? "New"}
                  {reviewStats.get(mentor.id)?.count ? ` (${reviewStats.get(mentor.id)?.count} reviews)` : " · no public reviews yet"}
                </p>

                <p className="mt-4 line-clamp-3 text-sm text-slate-300">{mentor.bio || "No bio yet."}</p>

                {!!mentor.topics?.length && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {mentor.topics.slice(0, 4).map((topic) => (
                      <span key={topic} className="rounded-full border border-white/15 px-2 py-1 text-xs text-slate-200">
                        {topic}
                      </span>
                    ))}
                  </div>
                )}

                {!!mentor.languages?.length && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {mentor.languages.map((lang) => (
                      <span
                        key={lang}
                        className="rounded-full border border-fuchsia-300/40 bg-fuchsia-500/10 px-2 py-1 text-xs text-fuchsia-200"
                      >
                        {lang} support
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-5 flex items-center justify-between">
                  <div className="text-sm text-slate-200">
                    <p>20 min: ₹{mentor.price_20min ?? "—"}</p>
                    <p>60 min: ₹{mentor.price_60min ?? "—"}</p>
                  </div>

                  <Link
                    href={`/mentors/${mentor.slug}`}
                    className="rounded-lg bg-emerald-400 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-emerald-300"
                  >
                    View profile
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
