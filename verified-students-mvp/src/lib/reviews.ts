import { supabaseAdmin } from "@/lib/supabaseServer";

export type PublicReview = {
  id: string;
  mentor_id: string;
  rating: number;
  comment: string | null;
  created_at: string;
};

export async function getMentorReviews(mentorId: string, limit = 8) {
  const { data, error } = await supabaseAdmin
    .from("reviews")
    .select("id,mentor_id,rating,comment,created_at")
    .eq("mentor_id", mentorId)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) throw new Error(error.message);
  const rows = (data || []) as PublicReview[];
  const avg = rows.length ? rows.reduce((a, b) => a + b.rating, 0) / rows.length : 0;
  return { rows, avgRating: Number(avg.toFixed(1)), total: rows.length };
}

export async function getReviewStatsForMentors(mentorIds: string[]) {
  if (!mentorIds.length) return new Map<string, { avg: number; count: number }>();

  const { data, error } = await supabaseAdmin
    .from("reviews")
    .select("mentor_id,rating")
    .in("mentor_id", mentorIds);

  if (error) throw new Error(error.message);

  const map = new Map<string, { sum: number; count: number }>();
  for (const row of data || []) {
    const mentorId = row.mentor_id as string;
    const rating = Number(row.rating || 0);
    const prev = map.get(mentorId) || { sum: 0, count: 0 };
    prev.sum += rating;
    prev.count += 1;
    map.set(mentorId, prev);
  }

  const out = new Map<string, { avg: number; count: number }>();
  for (const [id, v] of map.entries()) {
    out.set(id, { avg: Number((v.sum / v.count).toFixed(1)), count: v.count });
  }
  return out;
}
