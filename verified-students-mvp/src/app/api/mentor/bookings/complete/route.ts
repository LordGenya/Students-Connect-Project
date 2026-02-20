import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseServer";

export async function POST(req: Request) {
  try {
    const { mentorEmail, bookingId } = (await req.json()) as { mentorEmail: string; bookingId: string };
    const email = (mentorEmail || "").toLowerCase();
    if (!email || !bookingId) return NextResponse.json({ error: "Missing fields" }, { status: 400 });

    const { data: profile } = await supabaseAdmin
      .from("profiles")
      .select("id")
      .eq("email", email)
      .eq("role", "mentor")
      .maybeSingle();

    if (!profile) return NextResponse.json({ error: "Mentor not found" }, { status: 404 });

    const { error } = await supabaseAdmin
      .from("bookings")
      .update({
        status: "completed",
        completed_at: new Date().toISOString(),
        review_requested_at: new Date().toISOString(),
      })
      .eq("id", bookingId)
      .eq("mentor_id", profile.id);

    if (error) throw error;

    return NextResponse.json({ ok: true });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unexpected error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
