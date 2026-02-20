import Link from "next/link";
import { supabaseAdmin } from "@/lib/supabaseServer";

export default async function BookingSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ bookingId?: string }>;
}) {
  const { bookingId } = await searchParams;

  const booking = bookingId
    ? await supabaseAdmin
        .from("bookings")
        .select("id,status,call_type,package_code,package_name,duration_minutes,amount,mentor_id,mentors(booking_url,headline)")
        .eq("id", bookingId)
        .maybeSingle()
    : null;

  const data = booking?.data as
    | {
        id: string;
        status: string;
        call_type: string | null;
        package_code: string | null;
        package_name: string | null;
        duration_minutes: number | null;
        amount: number;
        mentor_id: string;
        mentors: { booking_url: string | null; headline: string | null } | null;
      }
    | undefined;

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-slate-100">
      <div className="mx-auto max-w-2xl rounded-2xl border border-white/10 bg-slate-900 p-6">
        <h1 className="text-3xl font-bold">Payment received 🎉</h1>
        <p className="mt-2 text-slate-300">
          Your booking is being processed. If payment is confirmed, use the mentor booking link below.
        </p>

        {data ? (
          <div className="mt-6 space-y-3 rounded-lg border border-white/10 p-4 text-sm">
            <p>
              <span className="text-slate-400">Booking ID:</span> {data.id}
            </p>
            <p>
              <span className="text-slate-400">Status:</span> {data.status}
            </p>
            <p>
              <span className="text-slate-400">Package:</span> {data.package_name || data.call_type || "—"}
            </p>
            <p>
              <span className="text-slate-400">Duration:</span> {data.duration_minutes ? `${data.duration_minutes} min` : "—"}
            </p>
            <p>
              <span className="text-slate-400">Amount:</span> ₹{data.amount}
            </p>

            {data.mentors?.booking_url ? (
              <a
                href={data.mentors.booking_url}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-block rounded-lg bg-emerald-400 px-4 py-2 font-semibold text-slate-900"
              >
                Continue to mentor booking calendar
              </a>
            ) : (
              <p className="text-slate-400">Mentor booking link not set yet.</p>
            )}
          </div>
        ) : (
          <p className="mt-6 text-sm text-slate-400">No booking record found.</p>
        )}

        {data && data.package_code !== "parent_assurance" && (
          <div className="mt-5 rounded-lg border border-fuchsia-300/30 bg-fuchsia-500/10 p-4 text-sm">
            <p className="font-semibold text-fuchsia-100">Optional add-on: Parent Assurance Call</p>
            <p className="mt-1 text-fuchsia-100/90">
              Bring your parent into one structured session for cost, risk, and next-step clarity.
            </p>
            <Link
              href={`/mentors/${data.mentor_id}`}
              className="mt-2 inline-block rounded bg-fuchsia-300 px-3 py-1 font-semibold text-slate-900"
            >
              View mentor packages
            </Link>
          </div>
        )}

        <div className="mt-6">
          <Link href="/mentors" className="text-emerald-300 hover:text-emerald-200">
            ← Back to mentors
          </Link>
        </div>
      </div>
    </main>
  );
}
