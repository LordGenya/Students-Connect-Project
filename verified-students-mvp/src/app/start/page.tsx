"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { TOP_INDIAN_LANGUAGES } from "@/lib/indiaLanguages";

export default function StartPage() {
  const [language, setLanguage] = useState("Hindi");
  const [budget, setBudget] = useState(1200);
  const [goal, setGoal] = useState("quick");

  const recommendation = useMemo(() => {
    if (goal === "profile") return "Profile Rescue Pack mentors";
    if (goal === "parents") return "Parent Assurance mentors";
    return "Intro or Deep Dive mentors";
  }, [goal]);

  const href = `/mentors?language=${encodeURIComponent(language)}&max20=${encodeURIComponent(String(budget))}`;

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-slate-100">
      <div className="mx-auto max-w-3xl rounded-xl border border-white/10 bg-slate-900 p-6">
        <h1 className="text-3xl font-bold">Find your best mentor match</h1>
        <p className="mt-2 text-slate-300">60-second onboarding wizard for language + budget + goals.</p>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm text-slate-300">Preferred language</label>
            <select value={language} onChange={(e) => setLanguage(e.target.value)} className="w-full rounded-lg border border-white/20 bg-slate-950 px-3 py-2">
              {TOP_INDIAN_LANGUAGES.map((lang) => (
                <option key={lang} value={lang}>{lang}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-2 block text-sm text-slate-300">20-min budget (INR)</label>
            <input type="number" value={budget} onChange={(e) => setBudget(Number(e.target.value || 0))} className="w-full rounded-lg border border-white/20 bg-slate-950 px-3 py-2" />
          </div>
        </div>

        <div className="mt-4">
          <label className="mb-2 block text-sm text-slate-300">Primary goal</label>
          <select value={goal} onChange={(e) => setGoal(e.target.value)} className="w-full rounded-lg border border-white/20 bg-slate-950 px-3 py-2">
            <option value="quick">Quick clarity</option>
            <option value="profile">Profile and SOP support</option>
            <option value="parents">Parent confidence and planning</option>
          </select>
        </div>

        <div className="mt-5 rounded-lg border border-emerald-300/30 bg-emerald-500/10 p-4 text-sm text-emerald-100">
          Recommendation: <strong>{recommendation}</strong>
        </div>

        <Link href={href} className="mt-5 inline-block rounded-lg bg-emerald-400 px-5 py-3 font-semibold text-slate-900">
          See my mentor shortlist
        </Link>
      </div>
    </main>
  );
}
