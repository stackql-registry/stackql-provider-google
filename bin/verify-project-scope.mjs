#!/usr/bin/env node

// Verifies the project-scoped server hoist in the generated googleapis.com
// specs (src/helper/functions.js: applyProjectScopedServer). Cheap structural
// checks that would otherwise only surface as a runtime routing failure:
//
//   1. a scoped service declares exactly one document-level server whose
//      {var} template matches the variable carrying x-stackQL-envVar
//   2. no rebased path still declares the project path parameter, and no
//      rebased path key still contains the hoisted prefix
//   3. every path NOT under the hoisted prefix carries an operation- or
//      path-level servers override (otherwise it would inherit the
//      project-scoped base and address a URL that does not exist)
//   4. every x-stackQL-resources operation $ref resolves to a real path+verb
//
// Also reports the methods that sit on pinned paths: docgen merges the
// document-level server variable into every method's required params, so
// those are the rows where the generated docs overstate the project
// requirement.
//
// Usage: node bin/verify-project-scope.mjs [openapi/src/googleapis.com/v00.00.00000/services]

import fs from 'fs';
import path from 'path';
import yaml from 'js-yaml';
import { projectEnvVar, projectPrefixPattern } from '../src/config/projectscope.js';

const servicesDir = process.argv[2] || path.join('openapi', 'src', 'googleapis.com', 'v00.00.00000', 'services');

if (!fs.existsSync(servicesDir)) {
  console.error(`${servicesDir} not found - run 'make generate-google' first`);
  process.exit(1);
}

const HTTP_VERBS = ['get', 'put', 'post', 'delete', 'options', 'head', 'patch', 'trace'];
const errors = [];
let scoped = 0;
let unscoped = 0;
let rebasedPaths = 0;
let pinnedPaths = 0;
const pinnedMethods = [];

for (const file of fs.readdirSync(servicesDir).filter((f) => f.endsWith('.yaml')).sort()) {
  const service = path.basename(file, '.yaml');
  const doc = yaml.load(fs.readFileSync(path.join(servicesDir, file), 'utf8'));
  const server = (doc.servers || [])[0];
  const paths = doc.paths || {};

  const fail = (msg) => errors.push(`${service}: ${msg}`);

  if (!server) {
    fail('no document-level server');
    continue;
  }

  const variables = server.variables || {};
  const varNames = Object.keys(variables);
  if (varNames.length === 0) {
    unscoped++;
    continue;
  }

  scoped++;
  if (varNames.length !== 1) {
    fail(`expected one server variable, found ${varNames.join(', ')}`);
    continue;
  }
  const paramName = varNames[0];
  if (variables[paramName]['x-stackQL-envVar'] !== projectEnvVar) {
    fail(`server variable ${paramName} does not carry x-stackQL-envVar: ${projectEnvVar}`);
  }
  if (variables[paramName].default !== undefined) {
    fail(`server variable ${paramName} declares a default - an unset ${projectEnvVar} must leave it required`);
  }
  const match = /\/projects\/\{([A-Za-z0-9_]+)\}$/.exec(server.url);
  if (!match) {
    fail(`server url ${server.url} does not end in a projects/{...} template`);
    continue;
  }
  if (match[1] !== paramName) {
    fail(`server url template {${match[1]}} does not match the variable ${paramName}`);
  }
  let rebasedHere = 0;
  for (const [pathKey, pathItem] of Object.entries(paths)) {
    // a path is pinned back to the unscoped base by a path-level override, or
    // (synthesised media methods) by an override on every one of its operations
    const verbs = HTTP_VERBS.filter((v) => pathItem[v]);
    const pinned = Boolean(pathItem.servers) || (verbs.length > 0 && verbs.every((v) => pathItem[v].servers));
    if (pinned) {
      pinnedPaths++;
      continue;
    }
    rebasedPaths++;
    rebasedHere++;
    // a project-relative remainder never leads with a version segment or with
    // the hoisted prefix - either means an absolute path escaped the rebase
    // and would now be appended to the project-scoped base
    if (/^\/v[0-9]/.test(pathKey) || projectPrefixPattern.test(pathKey)) {
      fail(`${pathKey} is not project relative but has no servers override - it would resolve under ${server.url}`);
    }
    for (const verb of verbs) {
      const stale = (pathItem[verb].parameters || []).find((p) => p.in === 'path' && p.name === paramName);
      if (stale) {
        fail(`${verb.toUpperCase()} ${pathKey} still declares the ${paramName} path parameter`);
      }
    }
  }
  if (rebasedHere === 0) {
    fail(`scoped on ${paramName} but every path is pinned back to the unscoped base`);
  }

  const resources = (doc.components && doc.components['x-stackQL-resources']) || {};
  for (const [resourceName, resource] of Object.entries(resources)) {
    for (const [methodName, method] of Object.entries(resource.methods || {})) {
      const ref = method.operation && method.operation.$ref;
      if (!ref || !ref.startsWith('#/paths/')) {
        fail(`${resourceName}.${methodName} has no #/paths operation ref`);
        continue;
      }
      const rest = ref.slice('#/paths/'.length);
      const verbIdx = rest.lastIndexOf('/');
      const pathKey = rest.slice(0, verbIdx).replace(/~1/g, '/');
      const verb = rest.slice(verbIdx + 1);
      if (!paths[pathKey] || !paths[pathKey][verb]) {
        fail(`${resourceName}.${methodName} ref ${ref} does not resolve`);
        continue;
      }
      if (paths[pathKey].servers) {
        pinnedMethods.push(`${service}.${resourceName}.${methodName}`);
      }
    }
  }
}

console.log(`project scope: ${scoped} scoped services, ${unscoped} unscoped, ${rebasedPaths} project-relative paths, ${pinnedPaths} pinned paths`);
console.log(`${pinnedMethods.length} method(s) sit on a pinned path (docgen overstates ${projectEnvVar} for these - bin/fix-project-scope-docs.mjs corrects them)`);
if (pinnedMethods.length > 0 && process.env.VERBOSE) {
  for (const m of pinnedMethods) console.log(`  ${m}`);
}
if (errors.length > 0) {
  console.error(`\nFAILED with ${errors.length} error(s):`);
  for (const e of errors.slice(0, 60)) console.error(`  ${e}`);
  if (errors.length > 60) console.error(`  ... and ${errors.length - 60} more`);
  process.exit(1);
}
console.log('project scope: OK');
