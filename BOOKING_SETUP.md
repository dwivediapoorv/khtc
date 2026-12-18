# Online appointment booking: setup

The code is in place. Until the steps below are done, the Appointments page shows the normal call-to-book text and nothing breaks.

## 1. Create the database (Supabase)
1. Create a Supabase project (choose a region close to India, for example Mumbai).
2. Open **SQL editor**, paste all of `supabase/schema.sql`, and run it. It is safe to run twice.
3. Open **Authentication > Providers > Email** and turn **off** "Allow new users to sign up". Only staff you add yourself should be able to sign in.
4. Open **Authentication > Users > Add user** and create a login (email and password) for each staff member, with "Auto confirm" on.

## 2. Add keys to Vercel
Project > **Settings > Environment Variables**, then **redeploy**:

| Name | Value |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase **Project Settings > API > Project URL** |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | the **anon / publishable** key |
| `SUPABASE_SERVICE_ROLE_KEY` | the **service_role / secret** key. Keep it secret: never paste it in chat or commit it. |
| `ADMIN_EMAILS` | comma-separated emails of the staff users from step 1 |

## 3. Set doctor hours
1. Go to `/admin/login` and sign in.
2. Open **Doctors and schedules**. For each doctor add the weekly OPD hours, then press **Turn on**.
3. Slots are 15 minutes and patients can book 14 days ahead. Change both on the same page.

Doctors are off by default, so nobody can book a doctor whose hours have not been entered.

## 4. Test before announcing
Book a slot as a patient, check it appears in `/admin`, then press **Cancel** and confirm the slot opens again.

## How it works
- A slot is a doctor's weekly hours cut into slot-length pieces, minus days off, minus taken slots, minus times already past. All times are India time.
- Two people cannot take the same slot: the database refuses the second booking.
- One mobile number can hold at most 3 upcoming appointments.
- Staff can mark a visit **Seen**, **Did not come** or **Cancelled** (which reopens the slot).
- The public key can read nothing from the database. Patient details are readable only through the staff dashboard.

## Not built yet
- SMS, WhatsApp or email confirmations and reminders (the email is stored but nothing is sent).
- Staff booking on behalf of phone callers (phone bookings and online bookings can clash until this exists).
- Patient self-service cancel or reschedule.
- Spam protection beyond the 3-booking limit.
