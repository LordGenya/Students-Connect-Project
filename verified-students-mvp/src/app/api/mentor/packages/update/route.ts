import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseServer";

type Payload = {
  mentorEmail: string;
  packageId: string;
  priceInr: number;
  description?: string;
  deliverables?: string;
  isActive?: boolean;
};

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Payload;
    const mentorEmail = (body.mentorEmail || "").toLowerCase();

    if (!mentorEmail || !body.packageId || !body.priceInr) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const { data: profile } = await supabaseAdmin
      .from("profiles")
      .select("id")
      .eq("email", mentorEmail)
      .eq("role", "mentor")
      .maybeSingle();

    if (!profile) return NextResponse.json({ error: "Mentor not found" }, { status: 404 });

    const deliverables = (body.deliverables || "")
      .split(",")
      .map((x) => x.trim())
      .filter(Boolean);

    const { error } = await supabaseAdmin
      .from("mentor_packages")
      .update({
        price_inr: body.priceInr,
        description: body.description || null,
        deliverables,
        is_active: body.isActive ?? true,
        updated_at: new Date().toISOString(),
      })
      .eq("id", body.packageId)
      .eq("mentor_id", profile.id);

    if (error) throw error;

    return NextResponse.json({ ok: true });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unexpected error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
