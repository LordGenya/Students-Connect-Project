import { supabaseAdmin } from "@/lib/supabaseServer";

export type ScholarshipDeadline = {
  id: string;
  country: string;
  scholarship_name: string;
  intake: string | null;
  deadline_date: string;
  notes: string | null;
  source_url: string | null;
};

export async function getActiveScholarshipDeadlines() {
  const { data, error } = await supabaseAdmin
    .from("scholarship_deadlines")
    .select("id,country,scholarship_name,intake,deadline_date,notes,source_url")
    .eq("is_active", true)
    .order("deadline_date", { ascending: true });

  if (error) throw new Error(error.message);
  return (data || []) as ScholarshipDeadline[];
}

export function deadlineBadge(deadlineDate: string) {
  const today = new Date();
  const d = new Date(deadlineDate + "T00:00:00");
  const diffDays = Math.ceil((d.getTime() - today.setHours(0, 0, 0, 0)) / (1000 * 60 * 60 * 24));

  if (diffDays <= 0) return { label: "Closed", tone: "bg-rose-500/20 text-rose-200 border-rose-400/40" };
  if (diffDays <= 14) return { label: `${diffDays}d left`, tone: "bg-amber-500/20 text-amber-200 border-amber-300/40" };
  if (diffDays <= 30) return { label: `${diffDays}d left`, tone: "bg-sky-500/20 text-sky-200 border-sky-300/40" };
  return { label: `${diffDays}d left`, tone: "bg-emerald-500/20 text-emerald-200 border-emerald-300/40" };
}
