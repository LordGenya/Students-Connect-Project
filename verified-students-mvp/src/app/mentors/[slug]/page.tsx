import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublicMentorBySlug } from "@/lib/mentors";
import BookCallCard from "@/components/BookCallCard";
import { getMentorReviews } from "@/lib/reviews";

export default async function MentorProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const mentor = await getPublicMentorBySlug(slug);

  if (!mentor) return notFound();

  const reviews = await getMentorReviews(mentor.id, 10);
  const trustScore = Math.min(
    100,
    Math.round(
      (mentor.verification_level || 0) * 20 +
        Math.min((mentor.mentor_packages || []).filter((p: { is_active: boolean }) => p.is_active).length * 8, 24) +
        (reviews.total ? Math.min(reviews.avgRating * 10, 50) : 10)
    )
  );

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-slate-100">
      <div className="mx-auto max-w-3xl">
        <Link href="/mentors" className="text-sm text-emerald-300 hover:text-emerald-200">
          ← Back to mentors
        </Link>

        <div className="mt-4 rounded-2xl border border-white/10 bg-slate-900 p-6">
          <div className="flex items-start justify-between gap-4">
            <h1 className="text-3xl font-bold">{mentor.headline || "Verified Mentor"}</h1>
            <span className="rounded-full border border-emerald-400/40 bg-emerald-400/10 px-2 py-1 text-xs text-emerald-300">
              Verified
            </span>
          </div>

          <p className="mt-2 text-slate-300">
            {[mentor.city, mentor.country].filter(Boolean).join(", ")} • {mentor.university || "University not provided"}
          </p>

          <div className="mt-3 grid gap-3 rounded-lg border border-white/10 bg-slate-950 p-3 text-xs md:grid-cols-3">
            <p>
              <span className="text-slate-400">Trust score:</span> <span className="text-emerald-300">{trustScore}/100</span>
            </p>
            <p>
              <span className="text-slate-400">Public rating:</span> ⭐ {reviews.total ? reviews.avgRating : "New"}
            </p>
            <p>
              <span className="text-slate-400">Review count:</span> {reviews.total}
            </p>
          </div>

          <p className="mt-6 whitespace-pre-wrap text-slate-200">{mentor.bio || "No bio provided yet."}</p>

          <div className="mt-6 grid gap-3 rounded-lg border border-white/10 p-4 text-sm text-slate-200 md:grid-cols-2">
            <p>
              <span className="text-slate-400">Program:</span> {mentor.program || "—"}
            </p>
            <p>
              <span className="text-slate-400">Degree:</span> {mentor.degree_level || "—"}
            </p>
            <p>
              <span className="text-slate-400">Field:</span> {mentor.field_of_study || "—"}
            </p>
            <p>
              <span className="text-slate-400">Years abroad:</span> {mentor.years_abroad ?? "—"}
            </p>
          </div>

          {!!mentor.topics?.length && (
            <div className="mt-5 flex flex-wrap gap-2">
              {mentor.topics.map((topic: string) => (
                <span key={topic} className="rounded-full border border-white/15 px-3 py-1 text-xs text-slate-200">
                  {topic}
                </span>
              ))}
            </div>
          )}

          <BookCallCard mentorId={mentor.id} packages={mentor.mentor_packages || []} />

          <section className="mt-8">
            <h2 className="text-lg font-semibold">Public feedback from students</h2>
            {reviews.rows.length === 0 ? (
              <p className="mt-2 text-sm text-slate-400">No public reviews yet.</p>
            ) : (
              <div className="mt-3 space-y-3">
                {reviews.rows.map((r) => (
                  <article key={r.id} className="rounded-lg border border-white/10 bg-slate-950 p-3">
                    <p className="text-amber-200">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</p>
                    <p className="mt-1 text-sm text-slate-200">{r.comment || "Great mentoring session."}</p>
                    <p className="mt-1 text-xs text-slate-500">{new Date(r.created_at).toLocaleDateString()}</p>
                  </article>
                ))}
              </div>
            )}
          </section>

          <p className="mt-4 text-xs text-slate-400">
            Mentors share personal experience only. Not legal/immigration advice.
          </p>
        </div>
      </div>
    </main>
  );
}
