import Link from "next/link";
import { signOut } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/admin";
import { isDemo } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

export default async function Layout({ children }: { children: React.ReactNode }) {
  const email = await requireAdmin();
  return (
    <div className="mx-auto max-w-[1080px] px-5 py-8">
      <div className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-b-2 border-board pb-3">
        <strong className="font-display text-xl">Bookings</strong>
        <Link href="/admin" className="underline">Appointments</Link>
        <Link href="/admin/schedule" className="underline">Doctors and schedules</Link>
        {isDemo() ? (
          <span className="ml-auto rounded bg-sign px-2 py-1 text-sm font-semibold">Demo mode: no login, sample data</span>
        ) : (
          <form action={signOut} className="ml-auto flex items-center gap-3">
            <span className="text-sm">{email}</span>
            <button className="rounded border-2 border-board px-3 py-1.5 font-semibold text-board">Sign out</button>
          </form>
        )}
      </div>
      {children}
    </div>
  );
}
