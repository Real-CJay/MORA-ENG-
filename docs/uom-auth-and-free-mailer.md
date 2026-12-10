# UoM `@uom.lk` Verification, Free Multi-Gmail Failover Mailer & Linked Google Sign-In

## Architecture Overview

1. **Two smooth student onboarding paths (both enforcing `@uom.lk` verification)**:
   - **Path A — Google-first (`Continue with Google` on Sign In or Create Account):**
     - Creates the account and signs the student in immediately via Google OAuth.
     - If their account is not yet UoM-verified (`public.uom_verification_status()` returns `verified: false`), Mora Quiz immediately opens the mandatory **Verify your `@uom.lk` email** gate (`UomVerifyGate`).
     - The student enters their `name.25@uom.lk` email + intake batch (Batches 21–25, auto-detected from `.25@uom.lk`), receives a 6-digit code via the `verify-uom` Edge Function (reusing `MAILER_WEBHOOK_URLS` + `MAILER_WEBHOOK_SECRET`), and unlocks their account once verified (`public.uom_verifications` enforces 1-to-1 uniqueness per `@uom.lk` email).
   - **Path B — Direct `@uom.lk` email + password (`Create account`):**
     - Students can also sign up directly with `name.25@uom.lk` + password, confirmed via the `send-email` Auth Hook, and can optionally link Google later in **You → Settings**.
   - **Guest mode** stays active via the **Continue as guest** button on Sign In, Create Account, and the UoM verification gate.
2. **Rs. 0 Auth & Verification Email Delivery (Multi-Gmail Failover)**:
   - Both `supabase/functions/send-email/` (Auth Hook) and `supabase/functions/verify-uom/` (6-digit `@uom.lk` OTP) share `MAILER_WEBHOOK_URLS` + `MAILER_WEBHOOK_SECRET` with automatic Mailer 1 → Mailer 2 failover (200 free emails/day total).
   - Admin accounts (`user_profiles.is_admin = true`), primary `@uom.lk` accounts, and `mora_private.auth_email_allowlist` entries bypass the extra `@uom.lk` OTP gate automatically.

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
