# CLAUDE.md

Guidance for Claude Code when working in this repository.

## What this repo does

Generates the google family of StackQL providers (`google`, `googleworkspace`, `googleadmin`, `firebase`) from Google API discovery documents. For each provider it:

1. Fetches the root discovery document (`https://discovery.googleapis.com/discovery/v1/apis?preferred=true`) and each service discovery document
2. Converts each service discovery document into an OpenAPI 3.1 spec with StackQL extensions (`components.x-stackQL-resources`: resource names, methods, SQL verb mappings)
3. Writes specs to `openapi/src/<provider>/v00.00.00000/services/*.yaml` plus a `provider.yaml` index (`openapi/` is gitignored - it is a build output)
4. Generates docusaurus microsite docs per provider under `website/<provider>/`

The generated specs are published by PR to [stackql-provider-registry](https://github.com/stackql/stackql-provider-registry) (`providers/src` on the `dev` branch). Note the provider named `google` is generated from the config key `googleapis.com`.

## Commands

All pipeline steps are in the `Makefile` (GNU make; on Windows run from Git Bash - `make` is installed via scoop):

- `make all` - install, generate all providers, metadata tests, smoke test, generate and build docs
- `make install` - `npm install`
- `make generate` / `make generate-google|googleworkspace|googleadmin|firebase` - regenerate specs from the latest discovery docs (network-bound, google takes several minutes for ~180 services)
- `make verify-project-scope` - structural check of the GOOGLE_PROJECT server hoist in the generated google specs (also runs at the end of `make generate-google`)
- `make test` / `make test-<provider>` - metadata test harness (SHOW SERVICES/RESOURCES, DESCRIBE, SHOW INSERT over every resource; no cloud calls). Wraps [stackql-provider-tests](https://github.com/stackql/stackql-provider-tests), expected as a sibling clone (default `../../../../stackql/core/stackql-provider-tests`, override via `STACKQL_PROVIDER_TESTS_DIR`). Linux-only harness - runs under WSL on Windows via `test/run-provider-tests.sh`. It downloads `latest` stackql only when no `stackql` binary is cached in its folder, so delete the cached binary to test against the current release (the hoist needs >= v0.10.601: v0.10.559 fails `SHOW INSERT` on every hoisted resource). On stackql 1.x the harness aborts on messages it does not know yet: `declares no select verb` (resources without a select method) and an empty `DESCRIBE` for resources whose response is a list of plain strings (`accesscontextmanager.permissions`), which 1.x reports as having no columns. Reading the specs over WSL's `/mnt/c` mount is also very slow on 1.x (a few resources a minute in large services); copy `openapi/` into the WSL filesystem and run the harness against that copy
- `make smoke-test` - end-to-end test against a real GCP project using the locally generated provider in `./openapi` (see below)
- `make smoke-test-live` - same test using the latest `google` provider from the hosted registry
- `make docs` / `make docs-<provider>` - generate markdown docs into `website/<provider>/docs` (uses `@stackql/provider-utils` docgen), then post-process: `bin/fix-broken-links-<provider>.sh` (links), `bin/fix-mdx-braces.mjs` (escapes literal `{ }` in prose and repairs `<CodeBlock>` template literals - docgen output is not MDX-safe on its own), and `bin/verify-mdx.mjs` (compiles every page with @mdx-js/mdx to catch build errors in seconds instead of during the ~30 minute google site build)
- `make docs-build` / `make docs-build-<provider>` - `yarn build` the docusaurus site(s). Each site's `prebuild` hook re-vendors the shared config (see below), so builds need network access to GitHub
- `make docs-serve-<provider>` - local docs dev server

Underlying generation command: `node bin/google-discovery-to-openapi.mjs generate <googleapis.com|googleworkspace|googleadmin|firebase> [--debug] [--preferred]`.

## Smoke tests

`test/smoke-test-google.js` (node, no test framework) exercises query, mutation and lifecycle ops against primitive GCP resources: checks GOOGLE_PROJECT server variable resolution (env-resolved, explicit override, unset), creates a VPC, subnet and e2-micro VM, observes state via SELECT after every step, stops/starts the VM via EXEC lifecycle ops, deletes everything, then runs CRUD on a GCS bucket (INSERT, SELECT, UPDATE labels, DELETE).

- Requires `stackql` on the PATH and `GOOGLE_CREDENTIALS` set to a service account key JSON (defaults: project `stackql-demo`, region `us-central1`, zone `us-central1-a`; override with `--project/--region/--zone` or `GOOGLE_PROJECT/GOOGLE_REGION/GOOGLE_ZONE`)
- Default mode uses a `file://` registry pointing at `./openapi`; `--live` uses the hosted registry
- Resource names are suffixed with a per-run id; cleanup on failure is best-effort - check the `stackql-demo` project for leftovers named `smoke-*` / `stackql-smoke-*` if a run aborts
- Also covered: overloaded method routing (`iam_policies` by project, organization and folder), snake/camel parameter parity, the body-less EXEC dispatch, `data__` body key casing, and object content (media) round trips
- Known engine defect ([stackql/stackql#979](https://github.com/stackql/stackql/issues/979)), tolerated with a `WARNING` line: stackql 1.x (seen on v1.2.1028) drops a backslash that precedes a double quote in any written string value (`'a\\"b'` is stored as `a"b`; a SELECT of the same literal gives `a\"b`). It reproduces with the published provider and on plain JSON bodies (a compute network `description`), so it is not a provider issue. The object content step accepts exactly that difference and fails on any other; remove that tolerance (`engineDropsEscapedQuote`) once a release carries the fix

## Architecture

- `src/index.js` - CLI entry (invoked via `bin/google-discovery-to-openapi.mjs`), dispatches to `generateSpecs`
- `src/commands/generate.js` - main pipeline: fetch root discovery doc, filter services, fetch each service discovery doc, convert to OpenAPI, write yaml, then write `provider.yaml` index. Exits non-zero on the first service that fails to fetch/parse (a dead discovery endpoint breaks the whole run - exclude the service in `providers.js`)
- `src/config/providers.js` - per-provider config: root discovery URL, included/excluded services (`excludedServices`, `includedServiceNames`, name patterns), `additionalServiceData` for services missing from the root doc (e.g. iam v1/v2, speech v2), `serviceNameMap` renames, required OAuth scopes filter, and the provider `config` block (auth via `GOOGLE_CREDENTIALS` env var)
- `src/config/overrides.js` - manual overrides keyed by operationId: resource names, method names, SQL verb reassignments
- `src/config/media.js` - allowlist config for synthesised raw media (object content) methods (currently storage only: `google.storage.objects_content` with `download`/`upload`); `addMediaMethods` in `src/helper/functions.js` emits the extra paths (media endpoints via operation-level `servers`, pinning query strings baked into the path keys) and `generateStackQLResources` applies the request/response transform blocks (cloudflare kv.values recipe). Text objects only - binary is out of scope. Do not enable generically: drive etc. advertise media support but are unverified
- `src/config/projectscope.js` - the GOOGLE_PROJECT server hoist config for `googleapis.com`: the project prefix pattern, the coverage threshold that decides which services are scoped, and the server variable description. `applyProjectScopedServer` in `src/helper/functions.js` applies it, `bin/verify-project-scope.mjs` checks the result (see Gotchas)
- `src/config/tagging.js` - heuristics mapping discovery operations to StackQL resource/method names and SQL verbs (`getResource`, `getMethodName`, `getSQLVerb`)
- `src/helper/functions.js` - OpenAPI construction: schema/parameter conversion, path population, `generateStackQLResources` builds the `x-stackQL-resources` block
- `bin/generate-docs.mjs` - wraps `@stackql/provider-utils` `docgen.generateDocs` (config in `docgen/provider-data/<provider>/`)

## Docusaurus microsites

The four sites under `website/<provider>/` share one look and feel via [stackql/docusaurus-config](https://github.com/stackql/docusaurus-config), vendored (shallow-cloned) into each site's gitignored `.shared-config/` folder by the `vendor-config` npm script (runs automatically via `prestart`/`prebuild` hooks). Per-site files:

- `provider.js` - the only routinely edited file: exports `providerName` and `providerTitle`
- `docusaurus.config.js` - thin wrapper over `createConfig` from the shared config, plus site-specific overrides: `projectName`/`editUrl` (all four sites live in this one repo under `website/<provider>/`), the social card image, and the vendored registry-branded logos in `static/img/`
- `sidebars.js` - standard shape reading `providerTitle` from `provider.js`; docs are mounted at the site root, `provider-intro` is the homepage
- Cross-site nav links (Install, Providers, Blog, ...) are client-side redirect routes registered by the shared config's plugin - the old `src/pages/*.js` redirect stubs are gone; `src/` (css/theme/components) mirrors the openai provider site

The provider index page content is mastered in `docgen/provider-data/<provider>/headerContent1.txt` (frontmatter + intro) and `headerContent2.txt` (installation, auth, and the getting-started reference queries). Edit those files and re-run `make docs-<provider>` - never edit `website/<provider>/docs/index.md` directly. Reference queries were validated against the live provider (google, via the stackql MCP server) or against the generated spec metadata (others); keep them runnable when editing.

## Method overloading

One resource fronts the same thing at every scope it is addressed at - organizations, folders, projects and billing accounts, global vs regional vs zonal, nested parents - and the `WHERE` clause picks the operation. `sinks`, `iam_policies`, `operations` are each one resource, never `organizations_sinks` / `projects_sinks`. This is how stackql is meant to work: keep it that way when adding overrides.

How the engine picks (stackql >= 1.x, omnisdk `internal/analyze/analyze.go`): a method qualifies only if every input it requires is supplied and it accepts every input the statement sends (a method with a request body accepts anything); the qualifying method with the most required inputs wins; a tie is an error (`several select methods are satisfiable`), never a guess. Older any-sdk based releases take the first method in `sqlVerbs` order whose required params are all supplied (`MethodSet.getFirstNamespaceMatch`).

`generateStackQLResources` (`src/helper/functions.js`) tags every operation of a service before building anything, then:

- `mergeScopedResources` - operations directly on a hierarchy container (`<service>.<container>.<action>`) are tagged with the container in the resource name when the heuristics cannot strip it (`projects.getIamPolicy` -> `projects_iam_policies`, `billingAccounts.getSettings` -> `billing_accounts_settings`). Where the same thing is addressed on two or more containers, they merge into one resource named for the thing (`cloudresourcemanager.iam_policies`, `logging.settings`). A second pass folds location variants the same way: `region_*` / `global_*` / `zone_*` resources merge into the unprefixed resource when it exists or when two variants share the name (compute `region_snapshots` -> `snapshots`, `global_operations` -> `operations`, `global_`/`zone_vm_extension_policies` -> `vm_extension_policies`). A name already used by an unrelated resource is left alone and logged
- `overloadCollidingMethods` - operations tagged to the same `resource.method` used to overwrite each other (last walked wins, in the discovery doc's nondeterministic key order), leaving the rest unreachable. Now the canonical one keeps the bare name (project scoped first, then least nested, then operationId) and the others take their qualified operationId name (`getQualifiedMethodName`: `organizations_locations_notifications_list`), and all of them stay in `sqlVerbs`
- `resolveRoutingTies` - two methods under one SQL verb with identical required inputs make every query supplying exactly those inputs fail on the current engine. Where the tie only exists because the `GOOGLE_PROJECT` hoist removed the project from one side (`iam.roles`: `projects/{p}/roles/{r}` vs predefined `roles/{r}`; compute network vs organization firewall policies), the project-relative paths are kept pinned (`plan.keepPinned`) so the project stays an explicit input, as before the hoist. Any other tie keeps one method on the verb - the conventional action for it (`verbAffinity`: `aggregated_list`, `list`, `get` for select; `create`/`insert`; `patch`/`update`; `delete`), then a method that kept its own name, then the method name - and leaves the rest as methods outside the verb (still in `SHOW METHODS`, callable with `EXEC`). This also settles ties the tagging heuristics created before overloading (`get` vs `query_workloads`, `create` vs `batch_create`), which the published provider still carries
- `routingRank` orders each `sqlVerbs` list for the older engines: most required inputs after the hoist first, then most required inputs before it, then the method ref - so an org-scoped overload is tried before a project-scoped sibling whose project comes from the environment

Each decision is logged per service (`merging resource ...`, `... method names overloaded across ... operations`, `keeping the project explicit on ...`, `... routes to ...; ... stay EXEC only`). Hand-written disambiguations predating this (`iam.projects.roles.*` -> `list_project_roles` etc. in `methodNameOverrides`) are left as published.

The hoist plan is made before tagging (`planProjectScope` in `generate.js`) because routing depends on which paths lose the project parameter; `applyProjectScopedServer` carries it out last. Set `DISCOVERY_CACHE_DIR` to a scratch folder when iterating on any of this: the run saves every service discovery document there and later runs reuse them, so two generator versions can be compared on identical input (delete the folder to pick up upstream changes).

## Project scope (GOOGLE_PROJECT)

The engine resolves OpenAPI *server variables* from the environment when the variable carries `x-stackQL-envVar: <NAME>`, and an explicit input value always wins (stackql 1.x: omnisdk `pkg/omnisdk/server_inputs.go`; 0.10.x: any-sdk `internal/anysdk/server.go`, `resolveServerVariableFromEnv`). There is no equivalent hook on a path parameter, so the google project can only be env-defaulted by lifting `projects/{...}` out of the path keys and into the server URL - the recipe the clickhouse provider uses for `CLICKHOUSE_ORG_ID`. Needs stackql >= v0.10.601; older engines do not know the variable, and the metadata harness on v0.10.559 fails `SHOW INSERT` on every hoisted resource.

`applyProjectScopedServer` runs last in `processService` (after `generateStackQLResources`, whose routing precedence already discounts the project parameter - see Method overloading), for `googleapis.com` only:

- the dominant `projects/{...}` prefix becomes the document-level server URL, with the discovery parameter name kept as the server variable name so existing `WHERE project` / `WHERE projectsId` queries still route
- paths under that prefix are rebased project-relative and lose the project path parameter; `x-stackQL-resources` operation `$ref`s are rewritten to follow
- every other path keeps its full key and gets a path-level `servers` override back to the unscoped base (servers resolve operation -> path item -> document). That includes the project-relative paths `resolveRoutingTies` keeps pinned, which take the project as their own path parameter
- no `default` is emitted on the variable: with `GOOGLE_PROJECT` unset the parameter stays required and an unqualified query fails (`server variable "project" requires an input or its declared environment configuration` on 1.x, `cannot find any viable servers` on 0.10.x), rather than silently addressing the wrong project
- a service is scoped only when the prefix covers at least half its paths (`minProjectPathCoverage`), because the document-level server is what `SHOW METHODS` and docgen report for *every* method in the service. `storage`, `logging`, `cloudresourcemanager`, `securitycenter`, `appengine` and the other org/folder-addressed services stay unscoped and keep taking the project as a parameter

docgen merges the document-level server variable into every method's required params, so for the methods that sit on pinned paths it overstates the requirement; `bin/fix-project-scope-docs.mjs` strips those rows after generation (skipping pinned paths that carry the parameter themselves), and `bin/verify-project-scope.mjs` reports the count.

## Parameter casing (request.nativeCasing)

Every method entry carries a `request` block with `nativeCasing: camel`, emitted in `generateStackQLResources` for all four providers. With it the engine accepts the `snake_case` spelling of a parameter as well as its wire name, so `WHERE max_results = 2` and `WHERE maxResults = 2` issue the identical request. The wire name is matched first and an alias never clobbers a real wire parameter, so camelCase queries cannot regress. stackql 1.x implements this in omnisdk (`pkg/namespace/naming.go`: `Surface` for parameters, `Native` for body keys); on 0.10.x it was any-sdk's `GetParametersIncludingNativeCasing` (>= v0.10.601).

- A method with a JSON `requestBody` gets `{ mediaType: application/json, nativeCasing: camel }`; every other method gets `{ nativeCasing: camel }`. The `mediaType` is not optional on the former - request schema resolution (and therefore `SHOW INSERT` and body marshalling) keys off it, and an empty one breaks Content-Type
- Body-less EXEC methods carry the block too (363 methods, e.g. `compute.instances.stop`). 0.10.x engines built on any-sdk before v0.5.5-alpha01 rejected them (`no request body for operation = <id>`: the EXEC analyzer treated a missing body schema as fatal once a request block existed), so the generator used to leave the block off. The fix shipped in any-sdk v0.5.5-alpha01 and stackql 1.x dispatches them; the smoke test's body-less POST step and VM stop/start pin it
- Snake aliases are live in all three input positions: `WHERE` predicates, INSERT/REPLACE column lists, and `EXEC @args`. Names that do not round-trip (`BinaryId` -> `binary_id` -> `binaryId`) do not resolve - there are 4 in the google family, all on healthcare FHIR methods
- docgen documents the parameter surface in snake case with the wire name noted (`--snake-case-aliases params` in every `docs-<provider>` target, passed through `bin/generate-docs.mjs` to provider-utils `snakeCaseAliases`). The `fields` and `body` surfaces stay off
- Media methods keep their own request blocks from `config/media.js` (`objects.upload` marshals via a transform, so its `nativeCasing` only affects parameters; `objects.download` carries a metadata-only block)
- **Request body keys**: on stackql 1.x a snake `data__` key maps to the declared camel property (`data__storage_class` sets `storageClass`; the smoke test pins it). On 0.10.x the snake key was forwarded verbatim and Google silently ignored it (a STANDARD bucket, no error). The docs keep the native spelling (`data__storageClass`), which works on every release
- `config.snake_case_aliases` (snake *output* columns) stays OFF. On 1.x it makes `DESCRIBE` show snake names and camelCase projections still resolve, but `SELECT *` output keys switch to snake case, which breaks consumers reading the JSON by key. Enabling it is a separate decision, not part of a refresh
- Metadata surfaces are unaffected: `SHOW METHODS`, `SHOW INSERT` and `DESCRIBE` keep presenting native wire names. `nativeCasing` adds runtime matching aliases only
- Wire names beginning with an acronym (`IPProtocol`) may not resolve from their snake spelling on every path (lossy reverse-casing); the native name always works

## Gotchas

- Services are skipped unless their discovery doc advertises a scope in `requiredScopes` (`cloud-platform` for google/firebase), and services with no auth block are skipped
- Generation output is deterministic for a given discovery revision: paths and verbs are walked in sorted order, yaml is dumped with sorted keys, parameter lists and objectKey candidates are sorted, method name collisions are resolved by overloading (see Method overloading) and sqlVerb routing ties break on the method ref. This matters because Google serves discovery docs with nondeterministic JSON key order (and even alternates revisions between consecutive requests during rollouts) - verified for aiplatform, where four consecutive fetches of revision 20260822 returned four different key orders. Before overloading, colliding `resource.method` names were last-walked-wins in that order, so a refresh re-pointed a few hundred methods with no discovery drift behind it
- `googleadmin.directory.aliases` (users vs groups) is pinned with `resourceNameOverridesByOperationId`: user aliases stay on `aliases` and the group endpoints get their own `group_aliases` resource. They are different things (keyed by `userKey` vs `groupKey`), not one thing at two scopes, so they are not overloaded
- Custom-method `:verb` suffixes are kept in path keys (e.g. `/v1/{name}:enable`) - they are part of the real URL. Name-based APIs still have genuinely identical (path, verb) pairs across discovery methods (e.g. logging `buckets.get`/`views.get`/`exclusions.get` are all `GET v2/{+name}`); OpenAPI path keys must be unique, so the generator keeps the lexicographically-smallest operationId and logs a `path collision` warning for each drop. Representing the dropped siblings needs path aliasing support in stackql core
- `openapi/`, `node_modules/`, website `build/` outputs and `test/.stackql/` are gitignored; the ~2000 tracked files under `website/*/docs` are generated - regenerate them via `make docs`, don't hand-edit
- Booleans and JSON objects in generated docs/specs come straight from discovery docs; provider behavior fixes belong in `overrides.js`/`tagging.js`, not in generated yaml
- Local provider inspection: `stackql shell --registry='{"url": "file://<abs-path>/openapi", "localDocRoot": "<abs-path>/openapi", "verifyConfig": {"nopVerify": true}}'`
- The local stackql MCP server (project `stackql-demo`) queries the hosted registry, not `./openapi` - use it to explore resource shapes, not to validate local generation output
- Never run `make generate` while a smoke test is running: the smoke test reads `./openapi` on every statement and generation wipes/rewrites it mid-run (its failure-cleanup can then orphan GCP resources)
- stackql 1.x gives every create method of the `google` provider a default post-create lifecycle (`state_derivation: self_read_returns_data`, omnisdk `pkg/docparse/stackqldoc/defaults/google.yaml`) that polls a GET detail method of the same resource. Where the resource has none, the engine rejects the method and with it the whole resource (`self_read_returns_data needs a get/select detail method`; `SHOW METHODS` fails too). `generateStackQLResources` declares `config.lifecycle.state_derivation: none` on exactly those resources (`createLacksSelfRead` mirrors the engine's read-method search; 87 resources, e.g. `compute.networks_peering`, `alloydb.clusters_secondary`) and logs `post-create lifecycle off`. 0.10.x engines ignore the key. Reported upstream as [stackql-labs/omnisdk#74](https://github.com/stackql-labs/omnisdk/issues/74), which also covers the engine skipping select methods whose name merely contains `list` (`analyticshub.listings`, `networksecurity.url_lists`); if omnisdk changes its read-method rules, change `createLacksSelfRead` to match
