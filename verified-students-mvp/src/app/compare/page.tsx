import Link from "next/link";
import { getPublicMentorsBySlugs } from "@/lib/mentors";

type Search = { slugs?: string };

export default async function ComparePage({ searchParams }: { searchParams: Promise<Search> }) {
  const { slugs } = await searchParams;
  const slugList = (slugs || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 3);

  const mentors = await getPublicMentorsBySlugs(slugList);

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-slate-100">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-bold">Compare mentors</h1>
        <p className="mt-2 text-slate-300">Pass up to 3 slugs as query: <code>?slugs=slug1,slug2</code></p>

        {mentors.length === 0 ? (
          <p className="mt-6 text-slate-400">No mentors selected yet. Go to directory and copy slugs.</p>
        ) : (
          <div className="mt-6 overflow-x-auto">
            <table className="min-w-full border-collapse text-sm">
              <thead>
                <tr>
                  <th className="border border-white/10 p-3 text-left">Field</th>
                  {mentors.map((m) => (
                    <th key={m.id} className="border border-white/10 p-3 text-left">{m.headline || m.slug}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-white/10 p-3">Location</td>
                  {mentors.map((m) => (
                    <td key={m.id} className="border border-white/10 p-3">{[m.city, m.country].filter(Boolean).join(", ")}</td>
                  ))}
                </tr>
                <tr>
                  <td className="border border-white/10 p-3">University</td>
                  {mentors.map((m) => (
                    <td key={m.id} className="border border-white/10 p-3">{m.university || "—"}</td>
                  ))}
                </tr>
                <tr>
                  <td className="border border-white/10 p-3">Languages</td>
                  {mentors.map((m) => (
                    <td key={m.id} className="border border-white/10 p-3">{m.languages?.join(", ") || "—"}</td>
                  ))}
                </tr>
                <tr>
                  <td className="border border-white/10 p-3">Starting price</td>
                  {mentors.map((m) => (
                    <td key={m.id} className="border border-white/10 p-3">₹{m.price_20min ?? "—"}</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}

        <Link href="/mentors" className="mt-6 inline-block text-emerald-300 hover:text-emerald-200">← Back to directory</Link>
      </div>
    </main>
  );
}
