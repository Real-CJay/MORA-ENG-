# Januda Ayya

Januda Ayya uses the existing chat window and mascot. **Help with** sets
the tutoring intent. Practice and Target sessions can attach their current
question by identity. Timed exams keep general chat available and omit automatic
question context. Mora's exams start in the browser, so this boundary does not
stop a student from typing or pasting a question manually.

## Local review

Run `$env:MORA_TEST_PORT='4279'; node tests/serve.cjs --januda` and open
[Januda preview](http://127.0.0.1:4279/januda-preview). The preview has synthetic
accounts and questions, a disposable PGlite database and mock inference. It
does not require API keys or contact hosted services. Its Admin edits reset
when the preview server stops.

Use [the direct Admin preview](http://127.0.0.1:4279/januda-preview?view=admin)
to review model settings. The regular local server on port 4173 only serves
app files. A missing `/api/januda` there is independent of the hosted
`admin_security_status` RPC, which needs the Admin security migration.

For a real local session, free port 4173 and run
`npx vercel dev --listen 127.0.0.1:4173` with the server credentials below.
Open `http://localhost:4173`. Published content delivery allows this exact
browser origin, which also lets the app and its Januda API share one address.

- **Practice** → open the mascot → choose **Get a hint** → press Send. Check
  the reply and the mascot's reaction.
- **Diagram** → choose **Interpret the diagram** → press Send. The mock reply
  refers to the diagram axes.
- **Exam** → type a question → press Send. The request carries general chat
  only, without a question reference.
- **Admin** → **Januda Ayya** → edit or archive a model, reorder a category,
  change allowances or reload provider usage. To inspect the sample published
  question, choose Published and enter module `synthetic`, placement
  `place_one`, source `pastUnit`, entry `unit_one`, version
  `00000000-0000-4000-8000-000000000001` and question `synthetic_Q001`.

## Authoring

Content Studio and the CLI master prompt ask for `tutorCategory`, using
`standard`, `reasoning` or `diagram`. The field is optional for existing
question JSON. After loading JSON in Studio, open **Private Testing** →
**Tutor categories** to review or correct the authored or automatic category
before creating a draft. Delivery strips the authoring field from the pack
and stores it in the optional `questionTutorCategories` manifest map. Older
clients can open the original question shape and keep their scored identities.

For existing and published content, Januda resolves the question before
determining its category. Admin overrides use the qualified question identity,
apply on the next request and do not republish the source. A diagram request
requires a verified image and a vision route.

## Server setup

The local migration and provider adapters are prepared. This change does not
deploy or activate them. Apply the migration and update content-upload validation
before enabling authoring of new manifest metadata in a hosted environment.

The endpoint uses the existing Supabase URL and service credential. Each
provider uses a server-only key. Activation requires confirming a genuine
free-only account with paid overflow unavailable, reviewing its data policies
and recording its current limits. The model form's free-entitlement checkbox
records the owner's model verification. It does not query provider billing.

- Groq uses `GROQ_API_KEY`.
- Cloudflare uses `CLOUDFLARE_AI_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` on Workers Free.
- OpenRouter uses `OPENROUTER_API_KEY`, explicit `:free` IDs and zero-cost,
  zero-data-retention provider routing.
- Gemini uses `GEMINI_API_KEY` on an eligible unbilled project. Its route
  accepts only canonical, nonpersonal, text-only explanations from approved
  question content. All Gemini 4 routes are excluded.

Set `JANUDA_FREE_ACCOUNTS` to a JSON object indexed by provider key
(`groq`, `cloudflare`, `openrouter`, `gemini`). Each entry has
`verifiedFree: true`, a `reset` of `rolling`, `utc` or `pacific` matching
the provider, and a `limits` object with `rpm`, `rpd`, `tpm`, `tpd`
and `neurons`. Use `null` only for dimensions that do not apply to the account.
Gemini requires `reset: "pacific"` and `geminiEligible: true`. Cloudflare
uses `reset: "utc"` and caps the account at 10,000 neurons per day.
Unfunded OpenRouter is capped at 20 requests per minute and 50 per day.

Set `JANUDA_SHARED_EXPLANATIONS=1` only for approved, nonpersonal question
content eligible for shared text explanations. This enables a seven-day cache
for the exact Explain this question action with no recent turns, and is also
required for Gemini. Set `JANUDA_BUNDLED_ORIGIN` to the exact HTTPS origin of
Mora's bundled images if using those images with vision.

The quota ledger reserves capacity before each call. It counts failed attempts,
retains conservative charges for ambiguous timeouts, and attempts one eligible
fallback at most. The default student limits are 10 turns and one advanced
turn per UTC day. Application limits protect capacity, while the provider
account restriction is the hard spending boundary. Counters and failures
are available in Admin without storing private messages or working.
