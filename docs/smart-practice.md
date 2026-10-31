# Smart practice - local v144 / shell v152

Approved by the owner: Option B, retained mistakes with gradual recovery; correct
answers multiply difficulty by 0.7. AI remains deferred. This is the approved
Smart follow-up, not a new numbered roadmap stage or a release approval.

## Behavior

Difficulty starts at 0. A wrong answer adds 2 up to 10; a correct answer multiplies
by 0.7. Attempted-question priority is 1 + difficulty; unseen priority is 5.
Five wrong answers then one correct give difficulty 7 and priority 8. Full
precision is retained internally. Selection is weighted without replacement;
higher priority increases probability rather than guaranteeing order. The floor
of 1 keeps review possible even after repeated success. Old configurable Smart
weights are superseded by this fixed formula; admin settings explain the formula.

Bundled and published unit/target practice use the same selector. Standard,
Weak Areas and full-paper coverage remain separate. Smart uses the selected
source pool before Standard's unseen filter, retains shared question identities
and respects the requested count. A source/control failure leaves Smart explicitly
unavailable instead of guessing progress or silently using the old selector.

## Persistence and isolation

Only automatically graded, actually answered questions from completed attempts
create Smart events. Manual/self-mark answers, unfinished attempts and unanswered
exam questions do not add mistakes. Each completed attempt has a stable separate
receipt. Repeated save/persist calls reuse it. Duplicate questions within one
attempt are counted once. Existing answer/session schemas and score rules remain.

Signed-in Smart receipts use the existing durable outbox with a separate
save_smart_progress_operation RPC and owner-only smart_attempt_history table.
Guest receipts use a separate guest-scoped local journal and the existing explicit
V2 guest-import ownership lock. Unsupported backends leave the guest journal
untouched and do not enqueue unsupported Smart work that could block other saves.

Reads capture pending work before cloud queries, merge by receipt ID and rebuild
scores in event-time order with receipt-ID tie breaking. Delayed offline arrivals
therefore produce the same scores as chronological replay. Pending saves retain
their IDs until acknowledged. Account/generation guards reject stale reads/writes.
No response prose, answer values or public ranking data are stored by Smart.

Published progress is keyed by owning content version plus question ID. Bundled
versions are SHA-256 fingerprints of canonical question JSON, normalizing shuffled
option order. Changing question content starts a fresh counter; unrelated content
keeps its fingerprint. Bundled figures edited in place need a versioned asset
reference in question JSON, since fingerprints do not read external image bytes.
Lifetime incorrect_count is not treated as an ordered mistake sequence. Existing
latest answers provide baseline seen/correct/wrong evidence; new detailed tracking
starts with future completed attempts.

## Availability and verification limits

The migration `20261031164514_smart_personal_progress.sql` is prepared and verified
only in isolated PGlite tests. It has NOT been applied to the connected hosted
Supabase project. Signed-in Smart remains unavailable against that backend until
an explicitly authorized migration is applied. Guest Smart works locally. Ordinary
saving remains usable without Smart database support. No push or deployment.

Reads have a ten-second deadline. A module read reaching 1,000 Smart attempts is
marked incomplete/unavailable rather than claiming a complete score. Pagination
or compacted checkpoint support will be needed before raising that history limit.
This is an explicit capacity limit, not silent truncation.

Automated coverage includes numerical sequences, version isolation, canonical
fingerprints, manual separation, unique selection/counts, real bundled pool
integration, pending/cloud replay races, delayed account reads, timeout recovery,
unsupported-backend imports, RPC permissions, duplicate/changed receipts and an
actual IndexedDB outbox -> isolated SQL -> selection journey. The V2 engine test
checks automatic-only events and stable receipt reuse after failed persistence.

The browser fixture uses the actual Smart tracker with native localStorage and
synthetic answers. Five wrong then correct produced difficulty 7 / priority 8 and
survived reload. It is not complete-app signed-in/browser acceptance. Browser
warnings/errors were empty; its temporary tab/server were closed. Screenshot:
`.local-reports/v143-smart-browser.png`. Full compatibility record:
`.local-reports/v143-smart-sync.json`.

## Check locally

Use synthetic data for fault injection. In a guest session, open a bundled module,
select units, choose Smart and complete an attempt. Reopen the module and choose
Smart again to refresh its history. For published content use Unit-wise Papers ->
Past Paper Questions or Target Questions -> select units -> Smart -> Start Quiz.
Repeated mistakes should appear more often while previously correct questions
remain eligible at lower priority; selected units and count must stay intact.

For a reproducible numeric check, run the local synthetic browser fixture
`.local-reports/smart-browser.cjs`, open http://127.0.0.1:4244/check, record five
wrong answers then one correct answer, and reload. Expect wrong 5, correct 1,
difficulty 7 and priority 8. Do not use synthetic questions in real student quizzes.

For signed-in acceptance use an isolated backend with the new migration applied:
complete attempts, reconnect after offline queueing, reload with the same account,
then switch accounts. Original counts should survive exactly once and remain
invisible to the other account. Production activation requires a future explicit
owner request; these instructions authorize no hosted changes.


## Integration recovery follow-up - local v144

A synthetic signed-in read/save race was reproduced: a read could capture pending
and cloud state before a new completed-attempt receipt, then finish afterward and
restore stale priorities as ready. A successfully queued/stored completion now
invalidates earlier read requests for that module before clearing the cached
summary. A completion in one module cannot leave a different module read stuck. Later reads
rebuild from the new receipt. Account changes still prevent old completions from
invalidating a different account's current state. No database/save format changes.

Regressions execute this race for both signed-in and guest paths, then verify a
new read prioritizes the newly recorded mistake. Another regression executes the
actual bundled completion handler with a delayed session save and a changed screen;
it still records the original attempt's canonical answers. Cross-module completion
and concurrent history reads are covered separately. Existing V2, database,
IndexedDB replay and numerical tests remain part of the full compatibility gate.
Record: `.local-reports/v144-smart-integration-sync.json`.

Local checks remain the unit/target Smart navigation above. For deterministic
fault injection run `node --test tests/smart.test.cjs`; the race tests must leave
old reads invalidated and select the new mistake after a fresh load. No browser
acceptance or hosted backend activation is added by this follow-up. The v143
native-browser result retains its original tracker-only scope.


## Published menu browser acceptance - local v144

The actual published menu/controller, verified synthetic source loader, Smart
selector and V2 attempt persistence passed a loopback browser journey: choose
Unit-wise Papers -> Past Paper Questions -> only Unit 2 -> Smart -> Practice ->
No Timer, complete a synthetic wrong response, return to the menu and repeat with
a correct response. The unit stayed at one eligible question despite being fully
answered. Wrong/correct history remained 1/1 with difficulty 1.4 and priority 2.4
through a page reload and reopening Smart. No duplicate completion appeared.

The reusable published-menu harness now loads Smart and uses a null guest owner,
matching the real guest identity contract. Acceptance used an ignored wrapper that
persisted synthetic answer/session stubs in a separate localStorage key and exposed
synthetic finish/history diagnostic controls. The actual V2 engine called the
actual Smart tracker; ordinary answer/session transport was stubbed. This checks
menu/attempt/Smart integration, not the complete live quiz-answer UI, signed-in
backend or physical-device persistence. Existing accepted checks retain scope.

Browser warning/error logs were empty. Its temporary tab/server were closed.
Evidence: `.local-reports/v144-smart-menu-reload-browser.png`; wrapper:
`.local-reports/smart-menu-browser.cjs`. Compatibility record:
`.local-reports/v144-smart-menu-acceptance-sync.json`. Runtime remains v144; this
acceptance/harness update adds no deployment, migration or new app feature.
