import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseServer";

export async function POST(req: Request) {
  try {
    const { bookingId, applicantEmail, rating, comment } = (await req.json()) as {
      bookingId: string;
      applicantEmail: string;
      rating: number;
      comment: string;
    };

    if (!bookingId || !applicantEmail || !rating) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const { data: booking, error: bookingErr } = await supabaseAdmin
      .from("bookings")
      .select("id,mentor_id,applicant_email,status")
      .eq("id", bookingId)
      .maybeSingle();

    if (bookingErr) throw bookingErr;
    if (!booking) return NextResponse.json({ error: "Booking not found" }, { status: 404 });

    if (booking.applicant_email.toLowerCase() !== applicantEmail.toLowerCase()) {
      return NextResponse.json({ error: "Email does not match booking" }, { status: 403 });
    }

    if (!["confirmed", "completed"].includes(booking.status)) {
      return NextResponse.json({ error: "Review available after confirmed booking" }, { status: 400 });
    }

    const { data: existing } = await supabaseAdmin
      .from("reviews")
      .select("id")
      .eq("booking_id", bookingId)
      .maybeSingle();

    if (existing) {
      return NextResponse.json({ error: "Review already submitted for this booking" }, { status: 400 });
    }

    const { error } = await supabaseAdmin.from("reviews").insert({
      booking_id: bookingId,
      mentor_id: booking.mentor_id,
      rating,
      comment: comment || null,
    });

    if (error) throw error;

    return NextResponse.json({ ok: true });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unexpected error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
