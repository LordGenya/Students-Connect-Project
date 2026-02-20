"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "10+", label: "Verified mentors" },
  { value: "6", label: "Countries covered" },
  { value: "20m / 60m", label: "Call packages" },
  { value: "100%", label: "Manual verification" },
];

export default function AnimatedStats() {
  return (
    <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((s, idx) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: idx * 0.08 }}
          className="rounded-xl border border-white/10 bg-slate-900/80 p-4"
        >
          <p className="text-2xl font-bold text-emerald-300">{s.value}</p>
          <p className="mt-1 text-sm text-slate-300">{s.label}</p>
        </motion.div>
      ))}
    </div>
  );
}
