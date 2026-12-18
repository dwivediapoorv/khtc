import { NextResponse } from "next/server";
import { getSlots } from "@/lib/booking/data";
import { bookingEnabled } from "@/lib/supabase/admin";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const doctorId = searchParams.get("doctorId") ?? "";
  const date = searchParams.get("date") ?? "";
  const headers = { "Cache-Control": "no-store" };
  if (!bookingEnabled() || !/^[0-9a-f-]{36}$/i.test(doctorId)) return NextResponse.json({ slots: [] }, { headers });
  try {
    return NextResponse.json({ slots: await getSlots(doctorId, date) }, { headers });
  } catch {
    return NextResponse.json({ slots: [], error: "unavailable" }, { status: 500, headers });
  }
}
