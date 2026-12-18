import { notFound, redirect } from "next/navigation";
import { signIn } from "@/app/admin/actions";
import { bookingEnabled, isDemo } from "@/lib/supabase/admin";

export const metadata = { title: "Staff sign in" };
export const dynamic = "force-dynamic";

const input = "mt-1 w-full rounded border-2 border-board/30 px-3 py-2.5 focus:border-board";

export default async function Page({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if (!bookingEnabled()) notFound();
  if (isDemo()) redirect("/admin");
  const { error } = await searchParams;
  return (
    <div className="mx-auto max-w-[420px] px-5 py-16">
      <h1 className="text-4xl!">Staff sign in</h1>
      <form action={signIn} className="mt-6 grid gap-4">
        <label>Email<input name="email" type="email" required autoComplete="username" className={input} /></label>
        <label>Password<input name="password" type="password" required autoComplete="current-password" className={input} /></label>
        {error && <p role="alert" className="font-semibold text-alert">{error === "forbidden" ? "This account is not allowed to use the dashboard." : "Wrong email or password."}</p>}
        <button className="rounded bg-board px-5 py-3 font-bold text-white">Sign in</button>
      </form>
    </div>
  );
}
