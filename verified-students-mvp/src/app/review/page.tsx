"use client";

import { FormEvent, useState } from "react";

export default function ReviewPage() {
  const [bookingId, setBookingId] = useState("");
  const [email, setEmail] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setMsg(null);

    const res = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bookingId, applicantEmail: email, rating, comment }),
    });

    const json = await res.json();
    if (!res.ok) {
      setMsg(json?.error || "Failed to submit review");
      return;
    }

    setMsg("Thanks! Your review was submitted.");
  }

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-slate-100">
      <div className="mx-auto max-w-2xl rounded-xl border border-white/10 bg-slate-900 p-6">
        <h1 className="text-3xl font-bold">Leave a review</h1>
        <p className="mt-2 text-slate-300">Help future students by rating your mentor call.</p>

        <form className="mt-6 space-y-3" onSubmit={onSubmit}>
          <input value={bookingId} onChange={(e) => setBookingId(e.target.value)} placeholder="Booking ID" className="w-full rounded-lg border border-white/20 bg-slate-950 px-3 py-2" />
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Booking email" className="w-full rounded-lg border border-white/20 bg-slate-950 px-3 py-2" />
          <select value={rating} onChange={(e) => setRating(Number(e.target.value))} className="w-full rounded-lg border border-white/20 bg-slate-950 px-3 py-2">
            {[5,4,3,2,1].map((r)=><option key={r} value={r}>{r} stars</option>)}
          </select>
          <textarea value={comment} onChange={(e) => setComment(e.target.value)} rows={4} placeholder="What was most useful?" className="w-full rounded-lg border border-white/20 bg-slate-950 px-3 py-2" />
          <button className="rounded-lg bg-emerald-400 px-4 py-2 font-semibold text-slate-900">Submit review</button>
          {msg && <p className="text-sm text-slate-200">{msg}</p>}
        </form>
      </div>
    </main>
  );
}
