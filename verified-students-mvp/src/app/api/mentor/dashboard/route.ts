import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseServer";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const email = (searchParams.get("mentorEmail") || "").toLowerCase();

  if (!email) return NextResponse.json({ error: "mentorEmail required" }, { status: 400 });

  const { data: profile } = await supabaseAdmin
    .from("profiles")
    .select("id,role,email")
    .eq("email", email)
    .eq("role", "mentor")
    .maybeSingle();

  if (!profile) return NextResponse.json({ error: "Mentor not found" }, { status: 404 });

  const today = new Date();
  const d14 = new Date(today.getTime() + 14 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

  const [{ data: mentor }, { data: packages }, { data: bookings }, { data: urgentScholarships }] = await Promise.all([
    supabaseAdmin
      .from("mentors")
      .select("id,headline,verification_status,is_listed")
      .eq("id", profile.id)
      .maybeSingle(),
    supabaseAdmin
      .from("mentor_packages")
      .select("id,code,title,description,price_inr,duration_minutes,deliverables,is_active")
      .eq("mentor_id", profile.id)
      .order("created_at", { ascending: true }),
    supabaseAdmin
      .from("bookings")
      .select("id,applicant_name,applicant_email,status,package_name,amount,created_at,review_requested_at,completed_at")
      .eq("mentor_id", profile.id)
      .order("created_at", { ascending: false })
      .limit(25),
    supabaseAdmin
      .from("scholarship_deadlines")
      .select("id,scholarship_name,country,deadline_date")
      .eq("is_active", true)
      .lte("deadline_date", d14)
      .gte("deadline_date", today.toISOString().slice(0, 10))
      .order("deadline_date", { ascending: true })
      .limit(5),
  ]);

  return NextResponse.json({
    mentor,
    packages: packages || [],
    bookings: bookings || [],
    urgentScholarships: urgentScholarships || [],
  });
}
