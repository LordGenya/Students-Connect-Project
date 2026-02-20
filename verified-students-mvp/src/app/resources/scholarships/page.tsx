import { deadlineBadge, getActiveScholarshipDeadlines } from "@/lib/scholarships";

export default async function ScholarshipsPage() {
  const rows = await getActiveScholarshipDeadlines();

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-slate-100">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-bold">Scholarship Alert Board</h1>
        <p className="mt-3 text-slate-300">India-focused scholarship opportunities with urgency badges.</p>

        <div className="mt-6 space-y-3">
          {rows.length === 0 && (
            <div className="rounded-lg border border-white/10 bg-slate-900 p-4 text-slate-300">
              No scholarship rows yet. Seed data with migration 006.
            </div>
          )}

          {rows.map((r) => {
            const badge = deadlineBadge(r.deadline_date);
            return (
              <div key={r.id} className="rounded-lg border border-white/10 bg-slate-900 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold">{r.scholarship_name}</p>
                  <span className={`rounded-full border px-2 py-1 text-xs ${badge.tone}`}>{badge.label}</span>
                </div>

                <p className="mt-1 text-sm text-slate-300">
                  {r.country} {r.intake ? `· ${r.intake}` : ""} · Deadline: {r.deadline_date}
                </p>

                {r.notes && <p className="mt-1 text-sm text-slate-400">{r.notes}</p>}

                {r.source_url && (
                  <a href={r.source_url} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm text-emerald-300 hover:text-emerald-200">
                    Official source ↗
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
