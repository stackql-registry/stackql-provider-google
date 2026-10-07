# Work order: September update - SQL-friendly surface, wire-correct on the wire

## Objective

One sentence: **the user-facing surface reads as snake_case SQL, the wire stays exactly as the API defines it, and neither spelling ever silently does the wrong thing.**

Concretely, for the `google` provider family:

| surface | presents | accepts |
| --- | --- | --- |
| generated web docs | snake | - |
| `DESCRIBE` / `SELECT *` columns | snake | snake **and** wire |
| `SHOW METHODS` / `SHOW INSERT` params and `data__` body keys | snake | snake **and** wire |
| column refs in projection / `ORDER BY` / local `WHERE` | - | snake **and** wire |
| HTTP request (path, query, header, JSON body) | - | **wire only, always** |
| nested JSON blob contents | wire | wire |
| server variables (`GOOGLE_PROJECT`) | wire | wire |

Two non-negotiables:

1. **Backward compatible.** Every wire-cased statement that works today keeps working. Accepting a new spelling must never remove an old one.
2. **Fail safe.** A name matching neither spelling errors. It must never be silently dropped, silently ignored by the API, or degraded into a client-side filter over a column that does not exist.

## Where this stands

### Done and verified in this repo

- **Project scope.** 132 of 187 `googleapis.com` services carry a `projects/{...}` server variable with `x-stackQL-envVar: GOOGLE_PROJECT`, so the project resolves from the environment. Explicit `WHERE` wins; unset leaves the parameter required. See CLAUDE.md, "Project scope".
- **Parameter casing.** Every non body-less-EXEC method declares `request.nativeCasing: camel`. Snake parameter spellings resolve wire-first, so camelCase cannot regress. 4374 methods with a body/media block, 4941 metadata-only, 363 omitted.
- **Docs.** `--snake-case-aliases params` via `@stackql/provider-utils@0.7.9`. Parameters render snake with a `(wire: maxResults)` hint; fields and `data__` body keys stay wire-cased because the engine does not yet serve them snake.
- **googleadmin `aliases`.** User and group aliases collided on one resource and flipped between regenerations; pinned via `resourceNameOverridesByOperationId`, with `group_aliases` added so both halves are reachable.
- **Tests.** All four metadata harnesses pass. Smoke test passes (24 steps), including a GOOGLE_PROJECT matrix, snake/camel wire-parity, a `data__` body-casing pin, and a body-less EXEC dispatch check.

### Blocked on upstream

| dependency | state | unblocks |
| --- | --- | --- |
| any-sdk #133 (panic, fixes #132) | PR open, CI green, awaiting review | nothing here directly - a crash fix |
| any-sdk #131 item 1 - column resolution fallback | not started | snake **fields** in docs + `DESCRIBE` |
| any-sdk #131 item 3 - body key translation | not started | snake `data__` keys |
| any-sdk #131 item 4 - `SHOW` presentation | not started | snake params in `SHOW METHODS` / `SHOW INSERT` |
| any-sdk #131 item 5 - body-less EXEC request block | not started | lets us drop the `isExecMethod` carve-out (+363 methods aliased) |
| stackql release carrying the above | not started | everything |

Nothing in this repo can deliver snake fields before #131 item 1 ships. Turning it on early produces docs whose `SELECT` examples fail with `no such column` - verified.

## Steps once the stackql release lands

Do these in order. Steps 1-2 are the change; 3-6 are the gate.

1. **Enable the flag.** In `src/config/providers.js`, add `snake_case_aliases: true` to the `googleapis.com` provider `config` block.
2. **Widen the docs surfaces.** In the `Makefile`, change `--snake-case-aliases params` to `--snake-case-aliases fields,params,body` on `docs-google` (and the sibling targets when those providers are published).
3. **Regenerate.** `make generate-google && make docs-google`.
4. **Re-verify the invariants** (see the acceptance checks below). The smoke test already pins most of them; extend it so both spellings are asserted for columns and body keys, not just parameters.
5. **Run the gate.** `make test` (all four harnesses) and `make smoke-test`.
6. **Publish in the right order.** Push the provider spec to the registry **before** merging the docs PR - the docs will name snake columns that only exist once the flag ships. Reverse that order and every doc page is briefly wrong.

### Acceptance checks for step 4

Each pair must return identical results and emit an identical wire request:

~~~sql
SELECT machineType FROM google.compute.instances WHERE project = 'p' AND zone = 'z';
SELECT machine_type FROM google.compute.instances WHERE project = 'p' AND zone = 'z';

SELECT name FROM google.storage.buckets WHERE project = 'p' AND maxResults = 2;
SELECT name FROM google.storage.buckets WHERE project = 'p' AND max_results = 2;

INSERT INTO google.storage.buckets(project, data__name, data__location, data__storageClass)
SELECT 'p', 'b', 'US', 'NEARLINE';
INSERT INTO google.storage.buckets(project, data__name, data__location, data__storage_class)
SELECT 'p', 'b', 'US', 'NEARLINE';
~~~

Plus:

- `DESCRIBE`, `SHOW METHODS` and `SHOW INSERT` all present snake and agree with the generated docs.
- `GOOGLE_PROJECT` set / unset / overridden by an explicit `WHERE` all behave as they do today.
- Unknown names in either spelling error rather than being dropped.
- The `data__storage_class` smoke assertion **flips**: it currently pins the silent-drop behaviour and asserts the bucket is created `STANDARD`. Once #131 item 3 lands it must assert `NEARLINE`. That test failing is the signal the fix arrived, not a regression.

## Open decision, unrelated to casing

`generateStackQLResources` resolves a duplicated `resource.method` name by last-writer-wins over `openApiDoc.paths`, whose order follows the discovery document. Google serves that document with a randomised key order at a fixed revision - four consecutive fetches of `aiplatform` v1 rev 20260822 returned four different orders.

Consequence: **244 of 9073 methods address a different operation than the currently published provider**, and 75 of those lose project scoping. A different 244 next time. `googleadmin.directory.aliases` is pinned by override; the general case is not.

Fixing it needs a documented tie-break - "prefer the project-scoped path, then the lexicographically-smallest operationId" fits this provider - and re-points a few hundred methods relative to what is published. That is a user-visible change deserving its own review, not something to ride along with a refresh. Decide before the next publish.

---

# Prompt to take to stackql

Use this once the any-sdk changes are merged and vendored into stackql. It assumes #131 items 1, 3, 4, 5 and #132 are in.

~~~
Wire the any-sdk casing and nil-safety updates through to stackql, and prove the
result with robot integration tests.

## Context

any-sdk now supports a dual-cased surface: snake_case is presented to the user
while the wire keeps the API's native casing. The engine must accept BOTH
spellings everywhere a name can be written, and must present the snake spelling
consistently across DESCRIBE, SHOW METHODS and SHOW INSERT.

Landed in any-sdk:
- #131 item 1: column resolution fallback - a wire-cased identifier still
  resolves when the provider sets config.snake_case_aliases
- #131 item 3: request-body key translation under the default data__ regime,
  with unknown keys erroring rather than passing through
- #131 item 4: SHOW METHODS / SHOW INSERT present snake for parameters and
  top-level body keys
- #131 item 5: a metadata-only request block no longer breaks body-less EXEC
- #132 / PR #133: nil schema is no longer wrapped into a non-nil interface
  (panic in drm.GenerateSelectDML)

## Task

1. Bump the any-sdk dependency and resolve any surface drift.
2. Make sure the column resolution fallback is actually reachable from the
   stackql side - it lands at the column descriptor / select-items resolution
   layer, so check DRM, the primitive generator and the typing package all take
   the new path rather than short-circuiting on the old column set.
3. Re-check the six sites that nil-check an interface returned by the any-sdk
   facade (four in drm/drm_cfg.go and typing/standard_column_metadata.go are
   fixed by #132; confirm no new ones were introduced).
4. Add the robot scenarios below.

## Invariants that must hold

- Backward compatible: every wire-cased statement that works today keeps
  working, unchanged, byte for byte on the wire.
- Fail safe: a name matching neither spelling errors. Never silently dropped,
  never silently ignored by the provider API, never degraded into a client-side
  filter over a non-existent column.
- Wire-first: the key as written is matched first; a snake alias never clobbers
  a real wire name of the same spelling.
- With config.snake_case_aliases absent, behaviour is byte-identical to today.
- No panics. Any nil-check that can be defeated by a typed-nil interface is a
  bug, not a caller error.

## Robot test scenarios to add

Extend test/robot/functional/stackql_casing.robot, which already covers the
single-cased behaviour against the stackql_native_test flask mock. Add a
provider fixture with config.snake_case_aliases enabled plus methods declaring
request.nativeCasing, and assert on the echoed wire request, not just on
success.

Response columns (#131 item 1)
- snake column in a projection resolves and returns the value
- wire column in a projection resolves and returns the same value
- both spellings in one projection return the same value twice
- ORDER BY accepts each spelling
- a locally-evaluated WHERE predicate accepts each spelling
- DESCRIBE presents snake only
- SELECT * projects snake column names
- an unknown column errors in both spellings, and the error names the column
- nested JSON blob contents keep wire casing and are NOT aliased

Parameters
- snake and wire WHERE keys produce an identical wire request
- snake and wire keys in an INSERT column list produce an identical request
- a required parameter is satisfied by either spelling
- an acronym-headed wire parameter resolves from its snake spelling
  (regression for #131 item 2 - e.g. IPProtocol / ip_protocol)
- a server variable is NOT aliased and keeps its wire spelling
- an unknown parameter errors in both spellings

Request bodies (#131 item 3)
- data__ snake and data__ wire body keys both emit the wire-cased JSON body
- a body key matching neither spelling ERRORS - explicitly assert it is not
  silently forwarded, the highest-value assertion in this set
- nested body object keys keep wire casing
- a method with no request.nativeCasing is unaffected

Presentation (#131 item 4)
- SHOW METHODS presents snake parameter names
- SHOW INSERT presents snake top-level data__ keys and wire nested keys
- DESCRIBE, SHOW METHODS and SHOW INSERT agree with each other
- with the flag absent, all three present wire names, byte-identical to today

EXEC (#131 item 5)
- a body-less EXEC method carrying a metadata-only request block dispatches and
  returns the API response, for GET-, DELETE- and POST-backed exec methods
- an EXEC carrying a payload against a method with no body schema still errors
- required and optional EXEC arguments behave identically as to casing

Nil safety (#132)
- a projection containing a literal alongside real columns does not panic -
  this is the exact shape that crashed drm.GenerateSelectDML
- a resource whose response schema has an untyped column does not panic

Regression guard
- with config.snake_case_aliases absent and no request.nativeCasing, an
  existing suite run is byte-identical to before the bump

## Out of scope

- Enabling either flag in any published provider (separate registry decision,
  sequenced per provider).
- The resource.method collision tie-break in the google generator.
- Any change to wire-first matching order.
~~~

## Repo state at hand-off

- Working tree carries the google + googleadmin provider and docs changes; `googleworkspace` and `firebase` docs are deliberately reverted to HEAD so they stay aligned with what is published.
- `@stackql/provider-utils` pinned at `^0.7.9`, resolving from the npm registry.
- Nothing here is blocked on anything other than the upstream items above.
