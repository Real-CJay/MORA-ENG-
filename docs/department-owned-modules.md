# Shared and department-owned modules

Approved and implemented locally 2026-09-21. This extends the existing shared
module/placement model without duplicating question banks or changing progress.
No hosted migration, deployment or push was performed.

## Model

- Every module still has one stable record and immutable module key.
- `curriculum_modules.department_identity_id` is optional and immutable.
  - `null`: shared module; may be placed at semester, department or stream level.
  - an identity ID: department-owned module; every placement must be under a
    department linked to that same shared identity.
- Ownership uses the shared department identity, not one semester's department
  row. A Mechanical module can therefore be reused under Mechanical in Semesters
  2–8 but cannot accidentally appear under Civil.
- Streams inherit their department boundary. A Mechanical module may be placed
  in Aeronautical, Mechatronics or Common Stream locations under Mechanical.
- Units and papers remain owned by the exact module placement. Reusing the same
  department module in another semester does not reuse its content folders.
- Existing Materials, Mechanics, Fluid and Mathematics records remain shared.
  Existing module keys, questions, progress and placements are unchanged.

## Admin behavior

Inside a department or its stream, **New department module** creates the module
record and its first draft placement in one database transaction. Stable module
and placement IDs are generated before the request and retained across retries.
If either insert fails, neither is committed. A lost acknowledgement is reconciled
from a fresh snapshot before any retry.

**Place existing module** shows all shared modules plus modules owned by the
current department. Modules owned by other departments are omitted. **All modules**
remains the central catalog for finding/editing identities; it labels entries as
Shared or `Department: <name>`. Creating a module there creates a shared module.

The owner cannot be reassigned after creation. If a module was created in the
wrong department, archive it before content/history exists and create the correct
record; do not silently change its meaning.

## Database and rollout

The additive migration is
`20260921040209_department_owned_modules.sql`. Apply it only after the dynamic
curriculum, shared identities, units/papers and placement-ownership migrations.
It adds the optional owner, enforces placement scope in the authenticated write
operation, and adds the atomic `module_placements` create operation. Direct client
writes remain denied; existing RLS and explicit grants remain in force.

Before an authorized hosted rollout, inspect the migration ledger and current
unit/paper row count. The preceding placement-ownership migration intentionally
refuses ambiguous automatic conversion when rows already exist. Run database
advisors and verify guest/student/admin access after applying migrations.

## Manual check

Start the synthetic server:

```powershell
$env:MORA_TEST_PORT='4187'
node tests/serve.cjs --curriculum-admin
```

Open `http://127.0.0.1:4187/curriculum-admin-test`:

1. Curriculum → Synthetic departmental semester → Mechanical → **New department
   module**. Enter a name and create the draft.
2. Confirm the new module appears inside Mechanical and under All modules as
   `Department: Mechanical`.
3. Open Civil → **Place existing module**. The Mechanical module must not appear.
4. Shared Mathematics must remain available for placement in either department.
5. Open the new Mechanical module placement and create a unit. Its unit belongs
   only to that semester/location.

The harness uses synthetic memory data and resets on reload. Automated checks cover
atomic creation, owner immutability, cross-department denial, same-department reuse,
uncertain acknowledgements, desktop/mobile layout and previous Admin behavior.
