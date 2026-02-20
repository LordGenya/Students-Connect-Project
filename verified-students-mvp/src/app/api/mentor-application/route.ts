import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseServer";

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export async function POST(req: Request) {
  try {
    const form = await req.formData();

    const fullName = String(form.get("fullName") || "").trim();
    const email = String(form.get("email") || "").trim().toLowerCase();
    const country = String(form.get("country") || "").trim();
    const city = String(form.get("city") || "").trim();
    const university = String(form.get("university") || "").trim();
    const program = String(form.get("program") || "").trim();
    const degreeLevel = String(form.get("degreeLevel") || "").trim();
    const headline = String(form.get("headline") || "").trim();
    const bio = String(form.get("bio") || "").trim();
    const topicsRaw = String(form.get("topics") || "").trim();
    const languagesRaw = String(form.get("languages") || "").trim();
    const bookingUrl = String(form.get("bookingUrl") || "").trim();
    const price20 = Number(form.get("price20") || 0);
    const price60 = Number(form.get("price60") || 0);
    const docFile = form.get("verificationDoc") as File | null;

    if (!fullName || !email || !headline || !bio) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const mentorId = crypto.randomUUID();
    const slugBase = slugify(`${fullName}-${city || country || "mentor"}`);
    const slug = `${slugBase}-${mentorId.slice(0, 6)}`;

    const { error: profileErr } = await supabaseAdmin.from("profiles").insert({
      id: mentorId,
      role: "mentor",
      full_name: fullName,
      email,
    });

    if (profileErr) throw profileErr;

    const topics = topicsRaw
      ? topicsRaw.split(",").map((x) => x.trim()).filter(Boolean)
      : [];
    const languages = languagesRaw
      ? languagesRaw.split(",").map((x) => x.trim()).filter(Boolean)
      : [];

    const { error: mentorErr } = await supabaseAdmin.from("mentors").insert({
      id: mentorId,
      slug,
      headline,
      bio,
      country,
      city,
      university,
      program,
      degree_level: degreeLevel || null,
      topics,
      languages,
      booking_url: bookingUrl || null,
      price_20min: Number.isFinite(price20) && price20 > 0 ? price20 : null,
      price_60min: Number.isFinite(price60) && price60 > 0 ? price60 : null,
      verification_status: "pending",
      verification_level: 0,
      is_listed: false,
    });

    if (mentorErr) throw mentorErr;

    if (docFile && docFile.size > 0) {
      const ext = docFile.name.split(".").pop() || "pdf";
      const path = `mentor/${mentorId}/${Date.now()}-verification.${ext}`;
      const bytes = new Uint8Array(await docFile.arrayBuffer());

      const { error: uploadErr } = await supabaseAdmin.storage
        .from("verification_docs")
        .upload(path, bytes, {
          contentType: docFile.type || "application/octet-stream",
          upsert: false,
        });

      if (uploadErr) throw uploadErr;

      const { error: docErr } = await supabaseAdmin
        .from("mentor_verification_documents")
        .insert({
          mentor_id: mentorId,
          doc_type: docFile.type || "document",
          storage_path: path,
        });

      if (docErr) throw docErr;
    }

    return NextResponse.json({ ok: true, mentorId });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unexpected error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
