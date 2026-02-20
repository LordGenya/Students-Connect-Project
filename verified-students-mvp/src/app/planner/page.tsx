"use client";

import { useMemo, useState } from "react";

function monthsToIntake(intake: string) {
  const now = new Date();
  const year = now.getFullYear();
  const targetMonth = intake === "Fall" ? 8 : 1; // Sep / Feb
  let target = new Date(year, targetMonth, 1);
  if (target < now) target = new Date(year + 1, targetMonth, 1);
  const diff = (target.getFullYear() - now.getFullYear()) * 12 + (target.getMonth() - now.getMonth());
  return Math.max(1, diff);
}

export default function PlannerPage() {
  const [intake, setIntake] = useState("Fall");
  const [sop, setSop] = useState(false);
  const [shortlist, setShortlist] = useState(false);
  const [funds, setFunds] = useState(false);
  const [tests, setTests] = useState(false);
  const [docs, setDocs] = useState(false);

  const result = useMemo(() => {
    const readyItems = [sop, shortlist, funds, tests, docs].filter(Boolean).length;
    const score = Math.round((readyItems / 5) * 100);
    const months = monthsToIntake(intake);

    let status = "On track";
    if (score < 40 && months <= 4) status = "High risk";
    else if (score < 70) status = "Needs acceleration";

    return { score, months, status };
  }, [intake, sop, shortlist, funds, tests, docs]);

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-slate-100">
      <div className="mx-auto max-w-4xl rounded-xl border border-white/10 bg-slate-900 p-6">
        <h1 className="text-3xl font-bold">Intake Timeline Planner</h1>
        <p className="mt-2 text-slate-300">Quick readiness check for Fall/Spring intake.</p>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm text-slate-300">Target intake</label>
            <select value={intake} onChange={(e) => setIntake(e.target.value)} className="w-full rounded-lg border border-white/20 bg-slate-950 px-3 py-2">
              <option>Fall</option>
              <option>Spring</option>
            </select>

            <div className="mt-4 space-y-2 text-sm">
              {[{k:sop,t:"SOP draft ready",s:setSop},{k:shortlist,t:"University shortlist ready",s:setShortlist},{k:funds,t:"Funding plan ready",s:setFunds},{k:tests,t:"Tests done/planned",s:setTests},{k:docs,t:"Core docs collected",s:setDocs}].map((item)=> (
                <label key={item.t} className="flex items-center gap-2">
                  <input type="checkbox" checked={item.k} onChange={(e)=>item.s(e.target.checked)} />
                  {item.t}
                </label>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-white/10 bg-slate-950 p-4">
            <p className="text-sm text-slate-400">Months to intake</p>
            <p className="text-3xl font-bold">{result.months}</p>
            <p className="mt-3 text-sm text-slate-400">Readiness score</p>
            <p className="text-3xl font-bold text-emerald-300">{result.score}%</p>
            <p className="mt-3 rounded-full border border-white/20 px-3 py-1 text-xs inline-block">{result.status}</p>
          </div>
        </div>
      </div>
    </main>
  );
}
