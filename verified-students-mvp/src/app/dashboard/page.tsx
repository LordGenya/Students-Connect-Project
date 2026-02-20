"use client";

import { useState } from "react";

type PackageRow = {
  id: string;
  code: string;
  title: string;
  description: string | null;
  price_inr: number;
  duration_minutes: number;
  deliverables: string[];
  is_active: boolean;
};

type BookingRow = {
  id: string;
  applicant_name: string;
  applicant_email: string;
  status: string;
  package_name: string | null;
  amount: number;
  created_at: string;
  review_requested_at: string | null;
  completed_at: string | null;
};

type ScholarshipUrgent = {
  id: string;
  scholarship_name: string;
  country: string;
  deadline_date: string;
};

export default function DashboardPage() {
  const [mentorEmail, setMentorEmail] = useState("");
  const [packages, setPackages] = useState<PackageRow[]>([]);
  const [bookings, setBookings] = useState<BookingRow[]>([]);
  const [msg, setMsg] = useState<string | null>(null);
  const [urgentScholarships, setUrgentScholarships] = useState<ScholarshipUrgent[]>([]);
  const [loading, setLoading] = useState(false);

  async function load() {
    setMsg(null);
    setLoading(true);
    const res = await fetch(`/api/mentor/dashboard?mentorEmail=${encodeURIComponent(mentorEmail)}`);
    const json = await res.json();
    if (!res.ok) {
      setMsg(json?.error || "Failed to load dashboard");
      setLoading(false);
      return;
    }
    setPackages(json.packages || []);
    setBookings(json.bookings || []);
    setUrgentScholarships(json.urgentScholarships || []);
    setLoading(false);
  }

  async function savePackage(pkg: PackageRow) {
    const res = await fetch("/api/mentor/packages/update", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mentorEmail,
        packageId: pkg.id,
        priceInr: pkg.price_inr,
        description: pkg.description || "",
        deliverables: pkg.deliverables.join(", "),
        isActive: pkg.is_active,
      }),
    });

    const json = await res.json();
    if (!res.ok) {
      setMsg(json?.error || "Failed to update package");
      return;
    }

    setMsg(`Saved ${pkg.title}`);
  }

  async function markCompleted(bookingId: string) {
    const res = await fetch("/api/mentor/bookings/complete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mentorEmail, bookingId }),
    });

    const json = await res.json();
    if (!res.ok) {
      setMsg(json?.error || "Failed to mark completed");
      return;
    }

    await load();
    setMsg("Booking marked completed. Review request can be sent.");
  }

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-slate-100">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-bold">Mentor Dashboard</h1>
        <p className="mt-2 text-slate-300">Manage packages, bookings, and retention actions.</p>

        <div className="mt-4 flex gap-3">
          <input value={mentorEmail} onChange={(e) => setMentorEmail(e.target.value)} placeholder="Mentor email" className="w-full max-w-md rounded-lg border border-white/20 bg-slate-900 px-3 py-2" />
          <button onClick={load} className="rounded-lg bg-emerald-400 px-4 py-2 font-semibold text-slate-900">{loading ? "Loading..." : "Load"}</button>
        </div>

        {msg && <p className="mt-3 text-sm text-slate-200">{msg}</p>}

        {urgentScholarships.length > 0 && (
          <section className="mt-6 rounded-xl border border-amber-300/30 bg-amber-500/10 p-4">
            <h2 className="font-semibold text-amber-100">Scholarship deadlines in next 14 days</h2>
            <div className="mt-2 flex flex-wrap gap-2">
              {urgentScholarships.map((s) => (
                <span key={s.id} className="rounded-full border border-amber-300/40 bg-amber-300/10 px-3 py-1 text-xs text-amber-100">
                  {s.country}: {s.scholarship_name} ({s.deadline_date})
                </span>
              ))}
            </div>
          </section>
        )}

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Your packages</h2>
          <div className="mt-3 space-y-3">
            {!loading && packages.length === 0 && (
              <div className="rounded-xl border border-white/10 bg-slate-900 p-4 text-sm text-slate-400">
                No packages found for this mentor yet.
              </div>
            )}
            {packages.map((pkg, idx) => (
              <div key={pkg.id} className="rounded-xl border border-white/10 bg-slate-900 p-4">
                <p className="font-semibold">{pkg.title} · {pkg.duration_minutes} min</p>
                <div className="mt-2 grid gap-2 md:grid-cols-2">
                  <input
                    type="number"
                    value={pkg.price_inr}
                    onChange={(e) => {
                      const v = Number(e.target.value || 0);
                      setPackages((prev) => prev.map((p, i) => (i === idx ? { ...p, price_inr: v } : p)));
                    }}
                    className="rounded border border-white/20 bg-slate-950 px-3 py-2"
                  />
                  <input
                    value={pkg.deliverables.join(", ")}
                    onChange={(e) => {
                      const arr = e.target.value.split(",").map((x) => x.trim()).filter(Boolean);
                      setPackages((prev) => prev.map((p, i) => (i === idx ? { ...p, deliverables: arr } : p)));
                    }}
                    className="rounded border border-white/20 bg-slate-950 px-3 py-2"
                    placeholder="Deliverables (comma separated)"
                  />
                </div>
                <button onClick={() => savePackage(packages[idx])} className="mt-3 rounded bg-emerald-400 px-3 py-1 text-sm font-semibold text-slate-900">Save package</button>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-semibold">Recent bookings</h2>
          <div className="mt-3 space-y-3">
            {!loading && bookings.length === 0 && (
              <div className="rounded-xl border border-white/10 bg-slate-900 p-4 text-sm text-slate-400">
                No bookings yet. Once students book, they will appear here.
              </div>
            )}
            {bookings.map((b) => (
              <div key={b.id} className="rounded-xl border border-white/10 bg-slate-900 p-4">
                <p className="font-semibold">{b.applicant_name} · {b.package_name || "Session"}</p>
                <p className="text-sm text-slate-300">{b.applicant_email} · ₹{b.amount} · {b.status}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {b.status !== "completed" && (
                    <button onClick={() => markCompleted(b.id)} className="rounded bg-emerald-400 px-3 py-1 text-sm font-semibold text-slate-900">Mark completed</button>
                  )}
                  <a
                    href={`/review?bookingId=${encodeURIComponent(b.id)}&email=${encodeURIComponent(b.applicant_email)}`}
                    className="rounded border border-white/20 px-3 py-1 text-sm"
                  >
                    Review link
                  </a>
                  <a href="/parent-summary" className="rounded border border-white/20 px-3 py-1 text-sm">Parent summary</a>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
