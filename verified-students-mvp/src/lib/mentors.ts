import { supabaseAdmin } from "@/lib/supabaseServer";

export type MentorCard = {
  id: string;
  slug: string;
  headline: string | null;
  bio: string | null;
  country: string | null;
  city: string | null;
  university: string | null;
  degree_level: string | null;
  field_of_study: string | null;
  topics: string[] | null;
  languages: string[] | null;
  price_20min: number | null;
  price_60min: number | null;
  created_at?: string;
};

export async function getPublicMentors() {
  const { data, error } = await supabaseAdmin
    .from("mentors")
    .select(
      "id,slug,headline,bio,country,city,university,degree_level,field_of_study,topics,languages,price_20min,price_60min,created_at"
    )
    .eq("is_listed", true)
    .eq("verification_status", "verified")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(`Failed to load mentors: ${error.message}`);
  }

  return (data || []) as MentorCard[];
}

export type MentorPackage = {
  id: string;
  code: "intro_20" | "deep_dive_60" | "profile_rescue" | "parent_assurance";
  title: string;
  description: string | null;
  duration_minutes: number;
  price_inr: number;
  deliverables: string[];
  is_active: boolean;
};

export async function getPublicMentorsBySlugs(slugs: string[]) {
  if (!slugs.length) return [];
  const { data, error } = await supabaseAdmin
    .from("mentors")
    .select("id,slug,headline,country,city,university,languages,topics,price_20min,price_60min,mentor_packages(title,price_inr,duration_minutes,is_active)")
    .in("slug", slugs)
    .eq("is_listed", true)
    .eq("verification_status", "verified");

  if (error) throw new Error(`Failed to load compare mentors: ${error.message}`);
  return data || [];
}

export async function getPublicMentorBySlug(slug: string) {
  const { data, error } = await supabaseAdmin
    .from("mentors")
    .select("*, mentor_packages(id,code,title,description,duration_minutes,price_inr,deliverables,is_active)")
    .eq("slug", slug)
    .eq("is_listed", true)
    .eq("verification_status", "verified")
    .maybeSingle();

  if (error) {
    throw new Error(`Failed to load mentor: ${error.message}`);
  }

  return data;
}
