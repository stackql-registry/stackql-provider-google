/*
*  project-scoped server config (googleapis.com only)
*
*  any-sdk resolves OpenAPI *server variables* from the environment when the
*  variable carries `x-stackQL-envVar: <NAME>` (any-sdk
*  internal/anysdk/server.go: resolveServerVariableFromEnv). There is no
*  equivalent hook on a path parameter, so the only way to default the Google
*  Cloud project from the environment is to lift the `projects/{...}` segment
*  out of the path keys and into the server URL template - the recipe the
*  clickhouse provider uses for CLICKHOUSE_ORG_ID.
*
*  Resolution order at query time is: an explicit WHERE value, then
*  GOOGLE_PROJECT, then the variable `default`. No default is emitted here on
*  purpose: with GOOGLE_PROJECT unset the variable stays a required parameter
*  (any-sdk requiredness is !isEnvResolved, so SHOW METHODS keeps listing it)
*  rather than silently addressing the wrong project.
*/

export const projectEnvVar = 'GOOGLE_PROJECT';

// A leading project segment, optionally behind a version segment for the
// services whose discovery servicePath is empty (name-based APIs carry the
// version in the path). Capture 1 is the prefix to hoist, capture 2 the
// path parameter name, which becomes the server variable name - keeping the
// discovery name means existing `WHERE projectsId = ...` queries still route.
export const projectPrefixPattern = /^(\/(?:v[0-9][^/]*\/)?projects\/\{([A-Za-z0-9_]+)\})(\/|$)/;

// Services address more than one scope: compute has 30 organization-level
// firewall policy paths, aiplatform has publisher and reasoning engine paths,
// storage is bucket-scoped with three project paths bolted on. Those paths
// keep their full key and are pinned back to the unscoped base with a
// path-level `servers` override (any-sdk resolves servers operation -> path
// item -> document), so the hoist is a per-service decision rather than a
// per-path one: the document-level server has to describe how the service is
// predominantly addressed, because it is what SHOW METHODS and the generated
// docs report for every method in the service.
//
// The observed coverage distribution has a clean gap either side of this
// value - 15 services sit at 33% or below (storage 6%, cloudresourcemanager
// 5%, logging 24%), the next is 50% and 103 are at 100%.
export const minProjectPathCoverage = 0.5;

// Below this many project-scoped paths the hoist is not worth the path-level
// pinning it forces on the rest of the service. A service that is entirely
// project scoped pins nothing, so the floor does not apply to it (publicca is
// a single project-scoped path and would otherwise be the only service at
// 100% coverage left unscoped).
export const minProjectPaths = 2;

export function projectVariableDescription(paramName) {
  return `Google Cloud project id. Resolved from the ${projectEnvVar} environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE ${paramName} = '<project>'. A WHERE value always takes precedence over the environment.`;
}
