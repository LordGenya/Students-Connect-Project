"use client";

import { useState } from "react";
import type { MentorPackage } from "@/lib/mentors";

type Props = {
  mentorId: string;
  packages: MentorPackage[];
};

export default function BookCallCard({ mentorId, packages }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [goal, setGoal] = useState("quick");
  const [budget, setBudget] = useState<number>(1500);
  const [loadingPackageId, setLoadingPackageId] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  const recommended = (() => {
    const active = packages.filter((p) => p.is_active).sort((a, b) => a.price_inr - b.price_inr);
    if (active.length === 0) return null;

    if (goal === "parents") {
      return active.find((p) => p.code === "parent_assurance") || active[0];
    }
    if (goal === "profile") {
      return active.find((p) => p.code === "profile_rescue") || active[active.length - 1];
    }

    const within = active.filter((p) => p.price_inr <= budget);
    return within[within.length - 1] || active[0];
  })();

  async function startCheckout(packageId: string) {
    if (!name || !email) {
      setMsg("Please enter your name and email first.");
      return;
    }

    setLoadingPackageId(packageId);
    setMsg(null);

    const res = await fetch("/api/stripe/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mentorId,
        packageId,
        applicantName: name,
        applicantEmail: email,
        notes,
      }),
    });

    const json = await res.json();
    if (!res.ok) {
      setMsg(json?.error || "Failed to start checkout");
      setLoadingPackageId(null);
      return;
    }

    if (json?.checkoutUrl) {
      window.location.assign(json.checkoutUrl);
      return;
    }

    setMsg("Checkout URL missing.");
    setLoadingPackageId(null);
  }

  return (
    <div className="mt-8 rounded-xl border border-white/10 bg-slate-900 p-5">
      <h2 className="text-lg font-semibold">Book a package</h2>
      <p className="mt-1 text-sm text-slate-300">Pick outcome-based support, then complete payment securely.</p>

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your full name"
          className="rounded-lg border border-white/20 bg-slate-950 px-3 py-2"
        />
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          placeholder="Your email"
          className="rounded-lg border border-white/20 bg-slate-950 px-3 py-2"
        />
      </div>

      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        rows={3}
        placeholder="What do you want help with? (optional)"
        className="mt-3 w-full rounded-lg border border-white/20 bg-slate-950 px-3 py-2"
      />

      <div className="mt-4 rounded-lg border border-emerald-300/30 bg-emerald-500/10 p-3 text-sm">
        <p className="font-semibold text-emerald-200">Need help choosing?</p>
        <div className="mt-2 grid gap-2 md:grid-cols-2">
          <select value={goal} onChange={(e) => setGoal(e.target.value)} className="rounded border border-white/20 bg-slate-950 px-2 py-1">
            <option value="quick">Quick clarity</option>
            <option value="profile">Profile/SOP heavy help</option>
            <option value="parents">Parent confidence call</option>
          </select>
          <input type="number" value={budget} onChange={(e) => setBudget(Number(e.target.value || 0))} className="rounded border border-white/20 bg-slate-950 px-2 py-1" placeholder="Budget in INR" />
        </div>
        {recommended && (
          <p className="mt-2 text-emerald-100">
            Recommended: <strong>{recommended.title}</strong> (₹{recommended.price_inr})
          </p>
        )}
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {packages
          .filter((p) => p.is_active)
          .map((pkg) => (
            <button
              key={pkg.id}
              onClick={() => startCheckout(pkg.id)}
              disabled={loadingPackageId !== null}
              className="rounded-lg border border-white/20 px-4 py-3 text-left disabled:opacity-60"
            >
              <p className="font-semibold">{pkg.title} · ₹{pkg.price_inr}</p>
              <p className="text-xs text-slate-400">{pkg.duration_minutes} min</p>
              {pkg.description && <p className="mt-1 text-xs text-slate-300">{pkg.description}</p>}
              {loadingPackageId === pkg.id && <p className="mt-1 text-xs text-emerald-300">Redirecting...</p>}
            </button>
          ))}
      </div>

      {msg && <p className="mt-3 text-sm text-rose-300">{msg}</p>}
    </div>
  );
}
