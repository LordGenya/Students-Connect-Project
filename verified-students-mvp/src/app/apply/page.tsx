"use client";

import { FormEvent, useState } from "react";
import { TOP_INDIAN_LANGUAGES } from "@/lib/indiaLanguages";

export default function ApplyPage() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    const formEl = e.currentTarget;
    const formData = new FormData(formEl);

    const res = await fetch("/api/mentor-application", {
      method: "POST",
      body: formData,
    });

    const json = await res.json();
    if (!res.ok) {
      setMessage(json?.error || "Failed to submit application.");
      setLoading(false);
      return;
    }

    formEl.reset();
    setLoading(false);
    setMessage("Application submitted. We’ll review and get back to you.");
  }

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-slate-100">
      <div className="mx-auto max-w-3xl rounded-xl border border-white/10 bg-slate-900 p-6">
        <h1 className="text-3xl font-bold">Become a Verified Mentor</h1>
        <p className="mt-2 text-slate-300">Submit your profile and verification document. Status starts as pending review.</p>

        <form className="mt-6 space-y-4" onSubmit={onSubmit}>
          <div className="grid gap-4 md:grid-cols-2">
            <input name="fullName" required placeholder="Full name" className="rounded-lg border border-white/20 bg-slate-950 px-3 py-2" />
            <input name="email" required type="email" placeholder="Email" className="rounded-lg border border-white/20 bg-slate-950 px-3 py-2" />
            <input name="country" placeholder="Country" className="rounded-lg border border-white/20 bg-slate-950 px-3 py-2" />
            <input name="city" placeholder="City" className="rounded-lg border border-white/20 bg-slate-950 px-3 py-2" />
            <input name="university" placeholder="University" className="rounded-lg border border-white/20 bg-slate-950 px-3 py-2" />
            <input name="program" placeholder="Program" className="rounded-lg border border-white/20 bg-slate-950 px-3 py-2" />
            <select name="degreeLevel" className="rounded-lg border border-white/20 bg-slate-950 px-3 py-2">
              <option value="">Degree level</option>
              <option value="bachelors">Bachelors</option>
              <option value="masters">Masters</option>
              <option value="language_school">Language school</option>
              <option value="other">Other</option>
            </select>
            <input name="bookingUrl" placeholder="Booking URL (Calendly/Cal.com)" className="rounded-lg border border-white/20 bg-slate-950 px-3 py-2" />
            <input name="price20" type="number" placeholder="Price 20min (INR)" className="rounded-lg border border-white/20 bg-slate-950 px-3 py-2" />
            <input name="price60" type="number" placeholder="Price 60min (INR)" className="rounded-lg border border-white/20 bg-slate-950 px-3 py-2" />
          </div>

          <input name="headline" required placeholder="Headline (e.g. TU Berlin Data Science Mentor)" className="w-full rounded-lg border border-white/20 bg-slate-950 px-3 py-2" />
          <textarea name="bio" required placeholder="Short bio" rows={4} className="w-full rounded-lg border border-white/20 bg-slate-950 px-3 py-2" />
          <input name="topics" placeholder="Topics (comma-separated)" className="w-full rounded-lg border border-white/20 bg-slate-950 px-3 py-2" />
          <div>
            <label className="mb-2 block text-sm text-slate-300">Languages you can counsel in (comma-separated)</label>
            <input
              name="languages"
              placeholder={`e.g. English, Hindi, ${TOP_INDIAN_LANGUAGES[1]}`}
              className="w-full rounded-lg border border-white/20 bg-slate-950 px-3 py-2"
            />
            <p className="mt-1 text-xs text-slate-400">Popular in India: {TOP_INDIAN_LANGUAGES.join(", ")}</p>
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">Verification document (optional for now)</label>
            <input name="verificationDoc" type="file" accept=".pdf,.jpg,.jpeg,.png" className="w-full rounded-lg border border-white/20 bg-slate-950 px-3 py-2" />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-emerald-400 px-5 py-3 font-semibold text-slate-900 disabled:opacity-60"
          >
            {loading ? "Submitting..." : "Submit for verification"}
          </button>

          {message && <p className="text-sm text-slate-200">{message}</p>}
        </form>
      </div>
    </main>
  );
}
