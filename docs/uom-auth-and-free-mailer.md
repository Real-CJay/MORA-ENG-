# UoM `@uom.lk` Verification, Free Multi-Gmail Failover Mailer & Linked Google Sign-In

## Architecture Overview

1. **Two separate student onboarding paths (both enforcing `@uom.lk` verification)**:
   - **Path A — Google-connected onboarding (`Continue with Google`):**
     - Creates the account and signs the student in immediately via Google OAuth.
     - If their account is not yet UoM-verified (`public.uom_verification_status()` returns `verified: false`), Mora Quiz redirects them straight into a dedicated simplified **Create account** view (`googleOnboarding: true`) with **only Display name**, **UoM email**, and **Your intake batch** (dropdown, Batches 21–25) — no password fields, no Google button, no Continue as guest, and no "Already have an account?" link.
     - Clicking **Create account →** sends a 6-digit code via `verify-uom` (reusing `MAILER_WEBHOOK_URLS` + `MAILER_WEBHOOK_SECRET`), verifies their `@uom.lk` email (`public.uom_verifications` enforces 1-to-1 uniqueness), saves their display name and intake batch, and unlocks their account.
   - **Path B — Standard `@uom.lk` email + password (`Create account` tab):**
     - Retains the full standard signup form (Display name, UoM email, Password, Confirm password, Intake batch dropdown, Continue with Google, Continue as guest, and "Already have an account? Sign in"), confirmed via the `send-email` Auth Hook.
2. **Rs. 0 Auth & Verification Email Delivery (Multi-Gmail Failover)**:
   - Both `supabase/functions/send-email/` (Auth Hook) and `supabase/functions/verify-uom/` (6-digit `@uom.lk` OTP) share `MAILER_WEBHOOK_URLS` + `MAILER_WEBHOOK_SECRET` with automatic Mailer 1 → Mailer 2 failover (200 free emails/day total).
   - Admin accounts (`user_profiles.is_admin = true`), primary `@uom.lk` accounts, and `mora_private.auth_email_allowlist` entries bypass the extra `@uom.lk` OTP gate automatically.

---

## Owner Activation Checklist (Run When Ready to Enable on Hosted Supabase)

### 1. Check migration order and existing ownership

Check the applied history before a hosted rollout. The local sequence is
`student_intakes`, `uom_auth_verification`, `uom_google_first_verification`,
`uom_allowlist_aliases`, then `auth_eligibility_and_recovery`.
If the final migration raises `UOM_OWNERSHIP_REVIEW_REQUIRED`, review the
affected accounts with the owner. Do not merge users or delete histories automatically.

Apply database changes before updating the verification, email and offline grading
functions, Januda endpoint and app shell. Student access requires a positive
`uom_verification_status` decision. On a cold start without the service, use Retry.
Regular sign-in, OAuth and confirmation returns use the same verified guest import.
For a Google-only sign-in, Settings offers an email link to set a password.

Check confirmation, reset and both email-change deliveries with a dedicated test
inbox. The email hook shares four seconds across mailers. If every university
code delivery fails, only the matching pending code is invalidated. A short
ten-second retry delay remains. The default cooldown applies if cleanup fails.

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
