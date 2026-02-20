import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseServer";

export async function POST(req: Request) {
  try {
    const { mentorId, action, reason, adminEmail } = await req.json();

    if (!mentorId || !action || !adminEmail) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const allowedAdmin = process.env.ADMIN_EMAIL;
    if (!allowedAdmin || adminEmail.toLowerCase() !== allowedAdmin.toLowerCase()) {
      return NextResponse.json({ error: "Unauthorized admin" }, { status: 403 });
    }

    if (!["approved", "rejected"].includes(action)) {
      return NextResponse.json({ error: "Invalid action" }, { status: 400 });
    }

    const profileStatus = action === "approved" ? "verified" : "rejected";
    const isListed = action === "approved";

    const { error: mentorErr } = await supabaseAdmin
      .from("mentors")
      .update({
        verification_status: profileStatus,
        is_listed: isListed,
        verification_level: action === "approved" ? 2 : 0,
        updated_at: new Date().toISOString(),
      })
      .eq("id", mentorId);

    if (mentorErr) throw mentorErr;

    const { data: adminProfile } = await supabaseAdmin
      .from("profiles")
      .select("id")
      .eq("email", adminEmail.toLowerCase())
      .eq("role", "admin")
      .maybeSingle();

    if (adminProfile?.id) {
      await supabaseAdmin.from("admin_actions").insert({
        admin_id: adminProfile.id,
        mentor_id: mentorId,
        action,
        reason: reason || null,
      });
    }

    return NextResponse.json({ ok: true });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unexpected error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
