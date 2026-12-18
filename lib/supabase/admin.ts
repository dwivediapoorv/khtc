import "server-only";
import { createClient } from "@supabase/supabase-js";

const hasSupabase = () => Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
/** Demo mode: sample data in memory, no login. Only when BOOKING_DEMO=true and no real database keys exist. */
export const isDemo = () => process.env.BOOKING_DEMO === "true" && !hasSupabase();
export const bookingEnabled = () => hasSupabase() || isDemo();

/** Full-access client. Server only; never import this in a client component. */
export const adminDb = () =>
  createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
