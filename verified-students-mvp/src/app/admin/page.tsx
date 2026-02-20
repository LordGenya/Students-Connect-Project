"use client";

import { useEffect, useState } from "react";

type PendingMentor = {
  id: string;
  headline: string | null;
  country: string | null;
  city: string | null;
  university: string | null;
  verification_status: string;
};

export default function AdminPage() {
  const [adminEmail, setAdminEmail] = useState(() => {
    if (typeof window === "undefined") return "";
    return localStorage.getItem("adminEmail") || "";
  });
  const [pending, setPending] = useState<PendingMentor[]>([]);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  async function loadPending(email: string) {
    if (!email) return;
    setLoading(true);
    setMsg(null);

    const res = await fetch(`/api/admin/pending?adminEmail=${encodeURIComponent(email)}`);
    const json = await res.json();

    if (!res.ok) {
      setMsg(json?.error || "Failed to load queue");
      setLoading(false);
      return;
    }

    setPending(json.items || []);
    setLoading(false);
  }

  useEffect(() => {
    if (adminEmail) {
      void loadPending(adminEmail);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function review(mentorId: string, action: "approved" | "rejected") {
    setMsg(null);
    const reason = action === "rejected" ? prompt("Optional rejection reason") || "" : "";

    const res = await fetch("/api/admin/mentor-review", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mentorId, action, reason, adminEmail }),
    });

    const json = await res.json();
    if (!res.ok) {
      setMsg(json?.error || "Review failed");
      return;
    }

    setPending((prev) => prev.filter((m) => m.id !== mentorId));
    setMsg(`Mentor ${action}.`);
  }

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-slate-100">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-bold">Admin Verification Queue</h1>
        <p className="mt-2 text-slate-300">Enter admin email to load pending mentor applications.</p>

        <div className="mt-4 flex gap-3">
          <input
            type="email"
            value={adminEmail}
            onChange={(e) => setAdminEmail(e.target.value)}
            placeholder="Admin email"
            className="w-full max-w-md rounded-lg border border-white/20 bg-slate-900 px-3 py-2"
          />
          <button
            onClick={() => {
              localStorage.setItem("adminEmail", adminEmail);
              void loadPending(adminEmail);
            }}
            className="rounded-lg bg-emerald-400 px-4 py-2 font-semibold text-slate-900"
          >
            Load
          </button>
        </div>

        {msg && <p className="mt-4 text-sm text-slate-200">{msg}</p>}

        <div className="mt-8 space-y-3">
          {loading && <p className="text-slate-300">Loading...</p>}
          {!loading && pending.length === 0 && <p className="text-slate-400">No pending mentors.</p>}

          {pending.map((m) => (
            <div key={m.id} className="rounded-xl border border-white/10 bg-slate-900 p-4">
              <h2 className="text-lg font-semibold">{m.headline || "Untitled mentor"}</h2>
              <p className="text-sm text-slate-300">
                {[m.city, m.country].filter(Boolean).join(", ")} • {m.university || "No university"}
              </p>
              <p className="mt-1 text-xs text-slate-400">Status: {m.verification_status}</p>

              <div className="mt-3 flex gap-2">
                <button
                  onClick={() => review(m.id, "approved")}
                  className="rounded bg-emerald-400 px-3 py-1 text-sm font-semibold text-slate-900"
                >
                  Approve
                </button>
                <button
                  onClick={() => review(m.id, "rejected")}
                  className="rounded border border-white/20 px-3 py-1 text-sm"
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
