import "server-only";
import { notFound, redirect } from "next/navigation";
import { bookingEnabled, isDemo } from "@/lib/supabase/admin";
import { createSupabase } from "@/lib/supabase/server";

const adminEmails = () => (process.env.ADMIN_EMAILS ?? "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);

/** Call at the top of every admin page and every admin action. */
export async function requireAdmin() {
  if (!bookingEnabled()) notFound();
  if (isDemo()) return "demo";
  const supabase = await createSupabase();
  const { data } = await supabase.auth.getUser();
  const email = data.user?.email?.toLowerCase();
  if (!email) redirect("/admin/login");
  if (!adminEmails().includes(email)) redirect("/admin/login?error=forbidden");
  return email;
}
