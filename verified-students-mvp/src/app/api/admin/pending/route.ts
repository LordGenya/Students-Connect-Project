import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseServer";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const adminEmail = (searchParams.get("adminEmail") || "").toLowerCase();

  const allowedAdmin = (process.env.ADMIN_EMAIL || "").toLowerCase();
  if (!adminEmail || !allowedAdmin || adminEmail !== allowedAdmin) {
    return NextResponse.json({ error: "Unauthorized admin" }, { status: 403 });
  }

  const { data: profile } = await supabaseAdmin
    .from("profiles")
    .select("id,role")
    .eq("email", adminEmail)
    .eq("role", "admin")
    .maybeSingle();

  if (!profile) {
    return NextResponse.json({ error: "Admin profile not found" }, { status: 403 });
  }

  const { data, error } = await supabaseAdmin
    .from("mentors")
    .select("id,headline,country,city,university,verification_status")
    .eq("verification_status", "pending")
    .order("created_at", { ascending: true });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ items: data || [] });
}
