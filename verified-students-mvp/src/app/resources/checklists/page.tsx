export default function ChecklistsPage() {
  const items = [
    "University shortlist + deadline tracker",
    "Visa document bundle",
    "Blocked account / proof of funds",
    "Housing search timeline",
    "First 30-day settling plan",
  ];

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-slate-100">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold">Destination Readiness Checklists</h1>
        <p className="mt-3 text-slate-300">India-first checklists to avoid last-minute misses.</p>
        <ul className="mt-6 list-disc space-y-2 pl-6 text-slate-200">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </main>
  );
}
