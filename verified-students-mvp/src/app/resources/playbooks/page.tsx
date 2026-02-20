export default function PlaybooksPage() {
  const playbooks = [
    "Berlin: first 30 days (registration, bank, SIM, transport)",
    "Toronto: housing and budgeting starter pack",
    "London: commute and living cost optimization",
  ];

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-slate-100">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold">City Playbooks</h1>
        <p className="mt-3 text-slate-300">Practical city-specific action plans for your first month abroad.</p>
        <ul className="mt-6 list-disc space-y-2 pl-6 text-slate-200">
          {playbooks.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
    </main>
  );
}
