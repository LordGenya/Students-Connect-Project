"use client";

import { useMemo, useState } from "react";

export default function ParentSummaryPage() {
  const [studentName, setStudentName] = useState("");
  const [parentName, setParentName] = useState("");
  const [destination, setDestination] = useState("");
  const [mentorName, setMentorName] = useState("");
  const [focusAreas, setFocusAreas] = useState("");
  const [risks, setRisks] = useState("");
  const [nextSteps, setNextSteps] = useState("");
  const [monthlyBudget, setMonthlyBudget] = useState("");

  const output = useMemo(() => {
    return `Parent Summary\n\nDear ${parentName || "Parent"},\n\nThis is a quick summary of ${studentName || "the student"}'s mentoring session for ${destination || "their destination"}.\n\nMentor: ${mentorName || "TBD"}\n\nFocus areas discussed:\n${focusAreas || "-"}\n\nKey risks to watch:\n${risks || "-"}\n\nEstimated monthly budget guidance (INR): ${monthlyBudget || "-"}\n\nRecommended next steps:\n${nextSteps || "-"}\n\nNote: This guidance is experience-based and does not constitute legal or immigration advice.`;
  }, [studentName, parentName, destination, mentorName, focusAreas, risks, nextSteps, monthlyBudget]);

  async function copy() {
    await navigator.clipboard.writeText(output);
  }

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(output)}`;

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-slate-100">
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-white/10 bg-slate-900 p-6">
          <h1 className="text-3xl font-bold">Parent Summary Builder</h1>
          <p className="mt-2 text-slate-300">Create a parent-friendly call summary in 2 minutes.</p>

          <div className="mt-6 space-y-3">
            <input value={studentName} onChange={(e) => setStudentName(e.target.value)} placeholder="Student name" className="w-full rounded-lg border border-white/20 bg-slate-950 px-3 py-2" />
            <input value={parentName} onChange={(e) => setParentName(e.target.value)} placeholder="Parent name" className="w-full rounded-lg border border-white/20 bg-slate-950 px-3 py-2" />
            <input value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="Destination (city/country)" className="w-full rounded-lg border border-white/20 bg-slate-950 px-3 py-2" />
            <input value={mentorName} onChange={(e) => setMentorName(e.target.value)} placeholder="Mentor name" className="w-full rounded-lg border border-white/20 bg-slate-950 px-3 py-2" />
            <textarea value={focusAreas} onChange={(e) => setFocusAreas(e.target.value)} rows={3} placeholder="Focus areas discussed" className="w-full rounded-lg border border-white/20 bg-slate-950 px-3 py-2" />
            <textarea value={risks} onChange={(e) => setRisks(e.target.value)} rows={3} placeholder="Key risks" className="w-full rounded-lg border border-white/20 bg-slate-950 px-3 py-2" />
            <input value={monthlyBudget} onChange={(e) => setMonthlyBudget(e.target.value)} placeholder="Estimated monthly budget (INR)" className="w-full rounded-lg border border-white/20 bg-slate-950 px-3 py-2" />
            <textarea value={nextSteps} onChange={(e) => setNextSteps(e.target.value)} rows={3} placeholder="Recommended next steps" className="w-full rounded-lg border border-white/20 bg-slate-950 px-3 py-2" />
            <div className="flex flex-wrap gap-2">
              <button onClick={copy} className="rounded-lg bg-emerald-400 px-4 py-2 font-semibold text-slate-900">Copy summary text</button>
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="rounded-lg border border-white/20 px-4 py-2 font-semibold">Share on WhatsApp</a>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-slate-900 p-6">
          <h2 className="text-xl font-semibold">Generated summary</h2>
          <pre className="mt-4 whitespace-pre-wrap text-sm text-slate-200">{output}</pre>
        </div>
      </div>
    </main>
  );
}
