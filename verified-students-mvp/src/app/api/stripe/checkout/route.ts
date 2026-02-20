import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseServer";
import { stripe } from "@/lib/stripe";

type CheckoutPayload = {
  mentorId: string;
  packageId: string;
  applicantName: string;
  applicantEmail: string;
  notes?: string;
};

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as CheckoutPayload;
    const { mentorId, packageId, applicantName, applicantEmail, notes } = body;

    if (!mentorId || !packageId || !applicantName || !applicantEmail) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const { data: mentor, error: mentorErr } = await supabaseAdmin
      .from("mentors")
      .select("id, headline, verification_status, is_listed")
      .eq("id", mentorId)
      .maybeSingle();

    if (mentorErr) throw mentorErr;
    if (!mentor || mentor.verification_status !== "verified" || mentor.is_listed !== true) {
      return NextResponse.json({ error: "Mentor unavailable" }, { status: 404 });
    }

    const { data: pkg, error: pkgErr } = await supabaseAdmin
      .from("mentor_packages")
      .select("id,mentor_id,code,title,description,duration_minutes,price_inr,is_active")
      .eq("id", packageId)
      .eq("mentor_id", mentorId)
      .maybeSingle();

    if (pkgErr) throw pkgErr;
    if (!pkg || !pkg.is_active) {
      return NextResponse.json({ error: "Package unavailable" }, { status: 404 });
    }

    const legacyCallType = pkg.duration_minutes <= 20 ? "20min" : "60min";

    const { data: booking, error: bookingErr } = await supabaseAdmin
      .from("bookings")
      .insert({
        mentor_id: mentorId,
        applicant_name: applicantName,
        applicant_email: applicantEmail,
        call_type: legacyCallType,
        package_id: pkg.id,
        package_code: pkg.code,
        package_name: pkg.title,
        duration_minutes: pkg.duration_minutes,
        amount: pkg.price_inr,
        currency: "INR",
        status: "pending_payment",
        notes: notes || null,
      })
      .select("id")
      .single();

    if (bookingErr) throw bookingErr;

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: applicantEmail,
      line_items: [
        {
          price_data: {
            currency: "inr",
            product_data: {
              name: `${mentor.headline || "Mentor"} · ${pkg.title}`,
              description: pkg.description || "Verified Students Abroad mentoring package",
            },
            unit_amount: pkg.price_inr * 100,
          },
          quantity: 1,
        },
      ],
      metadata: {
        booking_id: booking.id,
        mentor_id: mentorId,
        package_id: pkg.id,
      },
      success_url: `${baseUrl}/booking/success?bookingId=${booking.id}`,
      cancel_url: `${baseUrl}/mentors`,
    });

    const { error: updateErr } = await supabaseAdmin
      .from("bookings")
      .update({ stripe_checkout_session_id: session.id })
      .eq("id", booking.id);

    if (updateErr) throw updateErr;

    return NextResponse.json({ checkoutUrl: session.url });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unexpected error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
