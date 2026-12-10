# UoM `@uom.lk` Verification, Free Multi-Gmail Failover Mailer & Linked Google Sign-In

## Architecture Overview

1. **UoM-only student sign-up (`@uom.lk`)**:
   - Students create their account with their University of Moratuwa email (e.g. `name.25@uom.lk`) + password.
   - Server-side enforcement lives in `public.hook_before_user_created(event jsonb)` (`supabase/migrations/20261210121500_uom_auth_verification.sql`), configured as a Supabase **Before User Created** Postgres Auth Hook.
   - Non-`@uom.lk` signups are rejected with HTTP `403` unless the exact lowercase email exists in `mora_private.auth_email_allowlist` (private schema, outside PostgREST).
   - `student_intakes` supports Batches **21–25** and automatically infers the intake batch from `.25@uom.lk` (or `.21`–`.24`) if not explicitly set.
2. **Rs. 0 Auth Email Delivery (`send-email` Edge Function + Multi-Gmail Failover)**:
   - `supabase/functions/send-email/` is a Supabase **Send Email** Auth Hook verified via Standard Webhooks HMAC-SHA256 (`SEND_EMAIL_HOOK_SECRET`).
   - It delivers Mora-branded HTML + plain-text emails (`signup`, `recovery`, `email_change`, `magiclink`, `invite`, `reauthentication`) by POSTing to comma-separated Google Apps Script Web App `/exec` URLs (`MAILER_WEBHOOK_URLS`) with `MAILER_WEBHOOK_SECRET`.
   - If Mailer 1 hits its 100/day Gmail quota (`{ "ok": false }`) or errors, it automatically fails over to Mailer 2 (200+ free emails/day total).
3. **Post-Signup Google Account Linking & 1-Click Sign-In**:
   - After verifying `@uom.lk`, students can connect their personal Google account (`@gmail.com`) in **You → Settings → Sign-in & security → Google account → Connect**.
   - Once linked, they can sign in with **Continue with Google** on the Sign-In screen.
   - Unlinked personal Google accounts cannot create a new account directly because `Before User Created` blocks unlinked non-`@uom.lk` user creation.

---

## Owner Activation Checklist (Run When Ready to Enable on Hosted Supabase)

### 1. Apply the SQL Migration
Run `supabase/migrations/20261210121500_uom_auth_verification.sql` against your Supabase project (via `supabase db push` or Supabase Dashboard → SQL Editor).

Optional — add an exception email to the private allowlist (for admin/test accounts):
```sql
insert into mora_private.auth_email_allowlist (email, reason)
values ('your-test-account@gmail.com', 'Owner test account')
on conflict (email) do nothing;
```

### 2. Enable the `Before User Created` Auth Hook
1. Open **Supabase Dashboard → Authentication → Hooks**.
2. Under **Before User Created**, choose **Postgres Function**.
3. Select schema `public` and function `hook_before_user_created`.
4. Save.

### 3. Deploy the `send-email` Edge Function & Set Secrets
1. Deploy the function (with `--no-verify-jwt` because Auth Hooks use Standard Webhooks HMAC, not user JWTs):
   ```powershell
   supabase functions deploy send-email --no-verify-jwt
   ```
2. Open **Supabase Dashboard → Authentication → Hooks → Send Email**:
   - Choose **HTTPS / Edge Function** and select `send-email` (URL: `https://zjjvtqcuaqyccxdklvbs.supabase.co/functions/v1/send-email`).
   - Click **Generate Secret** and copy the `v1,whsec_...` value.
3. Set the Edge Function secrets (never commit these to git):
   ```powershell
   supabase secrets set SEND_EMAIL_HOOK_SECRET="v1,whsec_..."
   supabase secrets set MAILER_WEBHOOK_URLS="https://script.google.com/macros/s/MAILER_1/exec,https://script.google.com/macros/s/MAILER_2/exec"
   supabase secrets set MAILER_WEBHOOK_SECRET="YOUR_SHARED_SECRET_FROM_APPS_SCRIPT"
   ```
4. Save/Enable the **Send Email** hook in Supabase Dashboard.

### 4. Enable Google OAuth & Manual Identity Linking
1. In **Google Cloud Console → APIs & Services → Credentials**, create an **OAuth 2.0 Client ID (Web application)** with Authorized Redirect URI:
   `https://zjjvtqcuaqyccxdklvbs.supabase.co/auth/v1/callback`
2. In **Supabase Dashboard → Authentication → Providers → Google**:
   - Enable Google and paste the Client ID and Client Secret.
3. In **Supabase Dashboard → Authentication → Settings** (User Signups):
   - Enable **Allow manual linking** (required for `supabase.auth.linkIdentity({ provider: 'google' })`).
4. In **Supabase Dashboard → Authentication → URL Configuration**:
   - Ensure Site URL is `https://moraquiz.vercel.app` and Redirect URLs include `https://moraquiz.vercel.app/**` and `http://localhost:4173/**`.

---

## Future Paid-Tier Expansion
When ready to open Mora Quiz to non-UoM students on paid tiers, relax `public.hook_before_user_created` to allow non-`@uom.lk` signups while treating `@uom.lk` accounts as the verified free UoM undergrad tier. No auth or progress schema rewrite is required.
