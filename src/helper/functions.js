import { logger } from '../util/logging.js';
import {
  getResource,
  getSQLVerb,
  getObjectKey,
  getMethodName,
  getQualifiedMethodName,
} from '../config/tagging.js';
import {
  mediaDownloadMethods,
  mediaUploadMethods,
  mediaMethodEntryOverrides,
} from '../config/media.js';
import {
  projectEnvVar,
  projectPrefixPattern,
  minProjectPathCoverage,
  minProjectPaths,
  projectVariableDescription,
} from '../config/projectscope.js';
import { resourceNameOverridesByOperationId } from '../config/overrides.js';
import { isParamRequired } from './reqparams.js';

/*
*  helper functions 
*/

function getOpParams(method, paramOrder, path, verb) {
    const inParams = method['parameters'];
    const paramList = [];
    for (const param of paramOrder) {
      if (param in inParams) {
        paramList.push({ ...inParams[param], name: param });
      }
    }
    // remaining params sorted by name: discovery docs are served with
    // nondeterministic JSON key order, and parameter lists are arrays so
    // yaml key sorting cannot stabilise them
    for (const param of Object.keys(inParams).filter((p) => !paramOrder.includes(p)).sort()) {
      paramList.push({ ...inParams[param], name: param });
    }
    const paramListFinal = [];
    // add path params
    for (const token of path.split('/')) {
      if (token.startsWith('{')) {
        const finalParam = {};
        finalParam['in'] = 'path';
        finalParam['name'] = token.replace('{', '').replace('}', '').split(':')[0];
        finalParam['required'] = true;
        finalParam['schema'] = { type: 'string' };
        paramListFinal.push(finalParam);
      }
    }
    // add non path
    for (const param of paramList) {
      if (param['location'] !== 'path') {
        const finalParam = {};
        finalParam['in'] = param['location'];
        finalParam['name'] = param['name'];
        if ('required' in param) {
          finalParam['required'] = param['required'];
        } else {
          // check if required
          if(isParamRequired(path, param, verb)) {
            finalParam['required'] = true;
          }
        }
        finalParam['schema'] = { type: param['type'], format: param['format'] };
        paramListFinal.push(finalParam);
      }
    }
    return paramListFinal;
}

function getResponse(respSchema) {
    return {
      '200': {
        description: 'Successful response',
        content: {
          'application/json': {
            schema: {
              '$ref': `#/components/schemas/${respSchema}`,
            },
          },
        },
      },
    };
}

function getEmptyResponse() {
  return {
    '204': {
      description: 'No Content'
    }
  };
}
    
function getMethodScopes(obj) {
    const scopes = [];
    if ('scopes' in obj) {
      for (const scope of obj['scopes']) {
        scopes.push({
          Oauth2: [scope],
          Oauth2c: [scope],
        });
      }
    }
    return scopes;
}

function getValidPath(path) {
    if (path.startsWith('/')) {
      return path;
    } else {
      return `/${path}`;
    }
}
  
function processMethods(pathsObj, methodsObj, paramsRefList, debug) {
    for (const method in methodsObj) {
      debug ? logger.debug(`Processing method: ${method}...`) : null;
      let path;
      if ('flatPath' in methodsObj[method]) {
        path = getValidPath(methodsObj[method]['flatPath']);
      } else if ('path' in methodsObj[method]) {
        path = getValidPath(methodsObj[method]['path']);
      } else {
        throw new Error(`Method ${method} has no path`);
      }
      const verb = methodsObj[method]['httpMethod'].toLowerCase();
      let description;
      if ('description' in methodsObj[method]) {
        description = methodsObj[method]['description'];
      } else {
        description = '';
      }
      const operationId = methodsObj[method]['id'];
  
      // update path - when the flatPath second segment is a synthetic
      // `{<version>Id}` token (name-based APIs where the parent type is a
      // free segment), fall back to the un-flat discovery path with the
      // RFC6570 reserved-expansion markers removed. The `:verb` suffix of
      // custom methods is KEPT: it is part of the real URL, and stripping it
      // used to collapse sibling methods (get/enable/disable etc.) onto one
      // path key where the last-processed method silently won - dependent on
      // the (nondeterministic) key order of the served discovery doc
      const version = path.split('/')[1];
      if (path.split('/').length > 2) {
        if (path.split('/')[2] === `{${version}Id}`) {
          path = getValidPath(methodsObj[method]['path']).replace(/\+/g, '');
        }
      }

      // fix for serviceusage, cloudasset, etc
      if (path.includes('{parent}')) {
        path = path.replace('{parent}', '{parentType}/{parent}');
      }
      
      if (!(path in pathsObj)) {
        debug ? logger.debug(`Adding ${path} path and global params...`) : null;
        pathsObj[path] = { parameters: paramsRefList };
      }

      // (path, verb) collision guard: some name-based APIs expose multiple
      // discovery methods with genuinely identical URLs (e.g. logging
      // buckets.get / views.get / exclusions.get are all GET v2/{+name}).
      // OpenAPI path keys must be unique, so only one can be emitted - keep
      // the lexicographically smallest operationId so the winner is
      // deterministic across regenerations (discovery docs are served with
      // nondeterministic JSON key order), and report the drop. Representing
      // the dropped siblings needs path aliasing support in stackql core.
      const existingOp = pathsObj[path][verb];
      if (existingOp && existingOp.operationId !== operationId) {
        if (existingOp.operationId < operationId) {
          logger.warn(`path collision: dropping ${operationId} (${verb.toUpperCase()} ${path} retained by ${existingOp.operationId})`);
          continue;
        }
        logger.warn(`path collision: dropping ${existingOp.operationId} (${verb.toUpperCase()} ${path} retained by ${operationId})`);
      }

      debug ? logger.debug(`Adding ${verb} verb...`) : null;
      pathsObj[path][verb] = { description: description, operationId: operationId };
      if ('request' in methodsObj[method]) {
        const reqRef = methodsObj[method]['request']['$ref'];

        // wierd one with a datalineage post method...
        if(reqRef) {
          pathsObj[path][verb]['requestBody'] = {
            content: {
              'application/json': {
                schema: {
                  '$ref': `#/components/schemas/${reqRef}`,
                },
              },
            },
          };
        } else {
          logger.warn(`No req body for ${path}:${verb}...`)
        }
      }
      pathsObj[path][verb]['security'] = getMethodScopes(methodsObj[method]);
      if ('response' in methodsObj[method]) {
        pathsObj[path][verb]['responses'] = getResponse(methodsObj[method]['response']['$ref']);
      } else {
        pathsObj[path][verb]['responses'] = getEmptyResponse();
      }
      const parameterOrder = 'parameterOrder' in methodsObj[method] ? methodsObj[method]['parameterOrder'] : [];
      if ('parameters' in methodsObj[method]) {
        pathsObj[path][verb]['parameters'] = getOpParams(methodsObj[method], parameterOrder, path, verb);
      }
    }
    return pathsObj;
}
    
// find a converted operation in the paths object by operationId
function findOperationByOperationId(pathsObj, operationId) {
    for (const path of Object.keys(pathsObj)) {
      for (const verb of Object.keys(pathsObj[path])) {
        if (verb !== 'parameters' && pathsObj[path][verb].operationId === operationId) {
          return pathsObj[path][verb];
        }
      }
    }
    return null;
}

/*
*  exported functions
*/

/*
 * Synthesise raw media (object content) download/upload methods for
 * operations advertising supportsMediaDownload/supportsMediaUpload in the
 * discovery doc, gated to the allowlist in config/media.js (storage only).
 * Each synthetic path entry carries an operation-level servers block
 * (the media endpoints live under the service rootUrl, outside the
 * rootUrl + servicePath base in the document-level servers block) and a
 * path key with the pinning query string baked in (?alt=media /
 * ?uploadType=media) - stackql resolves query-string-in-path keys and
 * appends further query params with '&'.
 */
export function addMediaMethods(openApiDoc, serviceData, service, debug) {
    const downloads = mediaDownloadMethods[service] || {};
    const uploads = mediaUploadMethods[service] || {};

    if (Object.keys(downloads).length === 0 && Object.keys(uploads).length === 0) {
      return openApiDoc;
    }

    const pathsObj = openApiDoc['paths'];
    const rootUrl = serviceData.rootUrl.replace(/\/+$/, '');
    const servicePath = serviceData.servicePath;

    // index the discovery methods by operationId
    const discoveryMethods = {};
    const walk = (node) => {
      if (!node || typeof node !== 'object') {
        return;
      }
      if (node.methods) {
        for (const m of Object.values(node.methods)) {
          if (m.id) {
            discoveryMethods[m.id] = m;
          }
        }
      }
      if (node.resources) {
        Object.values(node.resources).forEach(walk);
      }
    };
    walk({ resources: serviceData.resources });

    for (const [sourceOpId, cfg] of Object.entries(downloads)) {
      const discoveryMethod = discoveryMethods[sourceOpId];
      if (!discoveryMethod || !discoveryMethod.supportsMediaDownload) {
        logger.warn(`media download source ${sourceOpId} not found or does not support media download, skipping...`);
        continue;
      }
      const sourceOp = findOperationByOperationId(pathsObj, sourceOpId);
      if (!sourceOp) {
        logger.warn(`converted operation ${sourceOpId} not found in paths, skipping media download...`);
        continue;
      }
      // preferred media endpoint per useMediaDownloadService: /download/<servicePath><path>
      const mediaPath = `/download/${servicePath}${discoveryMethod.path}?alt=media`;
      debug ? logger.debug(`adding media download path ${mediaPath} (${cfg.operationId})...`) : null;
      pathsObj[mediaPath] = {
        get: {
          description: cfg.description,
          operationId: cfg.operationId,
          servers: [{ url: rootUrl }],
          security: JSON.parse(JSON.stringify(sourceOp.security || [])),
          responses: {
            '200': {
              description: 'The raw content of the object.',
              content: {
                'application/octet-stream': {
                  schema: {
                    type: 'object',
                    properties: {
                      contents: {
                        description: 'The text content of the object.',
                        type: 'string',
                      },
                    },
                  },
                },
              },
            },
          },
          parameters: JSON.parse(JSON.stringify(sourceOp.parameters || [])),
        },
      };
    }

    for (const [sourceOpId, cfg] of Object.entries(uploads)) {
      const discoveryMethod = discoveryMethods[sourceOpId];
      const simplePath = discoveryMethod
        && discoveryMethod.supportsMediaUpload
        && discoveryMethod.mediaUpload
        && discoveryMethod.mediaUpload.protocols
        && discoveryMethod.mediaUpload.protocols.simple
        && discoveryMethod.mediaUpload.protocols.simple.path;
      if (!simplePath) {
        logger.warn(`media upload source ${sourceOpId} not found or has no simple upload path, skipping...`);
        continue;
      }
      const sourceOp = findOperationByOperationId(pathsObj, sourceOpId);
      if (!sourceOp) {
        logger.warn(`converted operation ${sourceOpId} not found in paths, skipping media upload...`);
        continue;
      }
      const mediaPath = `${getValidPath(simplePath)}?uploadType=media`;
      debug ? logger.debug(`adding media upload path ${mediaPath} (${cfg.operationId})...`) : null;

      // SQL-facing request body shape (referenced via request.schema_override)
      openApiDoc['components']['schemas'][cfg.bodySchemaName] = {
        type: 'object',
        required: ['contents'],
        properties: {
          contents: {
            description: 'The text content of the object. Text (non-binary) content only.',
            type: 'string',
          },
        },
      };

      const parameters = JSON.parse(JSON.stringify(sourceOp.parameters || []));
      for (const param of parameters) {
        if ((cfg.requiredParams || []).includes(param.name)) {
          param.required = true;
        }
      }

      pathsObj[mediaPath] = {
        post: {
          description: cfg.description,
          operationId: cfg.operationId,
          servers: [{ url: rootUrl }],
          security: JSON.parse(JSON.stringify(sourceOp.security || [])),
          // the declared schema is the SQL-facing contract (drives SHOW
          // INSERT and docgen columns); the actual wire body is the raw
          // contents string produced by the request transform
          requestBody: {
            required: true,
            content: {
              'application/octet-stream': {
                schema: {
                  '$ref': `#/components/schemas/${cfg.bodySchemaName}`,
                },
              },
            },
          },
          responses: JSON.parse(JSON.stringify(sourceOp.responses)),
          parameters: parameters,
        },
      };
    }

    return openApiDoc;
}

/*
*  method overloading
*
*  stackql routes a SELECT/INSERT/UPDATE/REPLACE/DELETE to the FIRST method in
*  the resource's sqlVerbs list whose required parameters are all supplied
*  (any-sdk MethodSet.getFirstNamespaceMatch); unmatched WHERE keys fall
*  through as client-side filters. So one resource can front the same thing
*  at several scopes - organizations/folders/projects/billingAccounts, global
*  vs regional vs zonal, nested parents - and the WHERE clause picks the
*  operation, provided that (a) every operation keeps its own method entry
*  and (b) sqlVerbs lists the most demanding method first.
*/

// GCP resource hierarchy containers, by discovery token
const scopeContainerTokens = {
  organizations: 'organizations',
  folders: 'folders',
  projects: 'projects',
  billingAccounts: 'billing_accounts',
};

// a leading project segment (optionally behind a version segment), also when
// followed by a custom method suffix: /v3/projects/{projectsId}:getIamPolicy
const projectPathParamPattern = /^\/(?:v[0-9][^/]*\/)?projects\/\{([A-Za-z0-9_]+)\}/;

function groupBy(items, keyFn) {
  const groups = {};
  for (const item of items) {
    const key = keyFn(item);
    (groups[key] = groups[key] || []).push(item);
  }
  return groups;
}

// the container an operation addresses directly (<service>.<container>.<action>)
function topLevelContainer(op) {
  const tokens = op.operationId.split('.');
  return tokens.length === 3 ? scopeContainerTokens[tokens[1]] : undefined;
}

// Resources tagged from operations directly on a hierarchy container are
// named after the container when the tagging heuristics cannot strip it
// (projects.getIamPolicy -> projects_iam_policies, billingAccounts.getSettings
// -> billing_accounts_settings). Where the same thing is addressed on two or
// more containers, merge them into one resource named for the thing.
function mergeScopedResources(taggedOps, service) {
  const byResource = groupBy(taggedOps, (op) => op.resource);
  const things = {};
  for (const resource of Object.keys(byResource).sort()) {
    const ops = byResource[resource];
    if (!ops.every((op) => topLevelContainer(op))) {
      continue;
    }
    const containers = new Set(ops.map(topLevelContainer));
    let thing = resource;
    if (containers.size === 1) {
      const container = [...containers][0];
      if (resource.startsWith(`${container}_`)) {
        thing = resource.slice(container.length + 1);
      }
    }
    things[thing] = things[thing] || { containers: new Set(), resources: [] };
    containers.forEach((c) => things[thing].containers.add(c));
    things[thing].resources.push(resource);
  }
  for (const thing of Object.keys(things).sort()) {
    const { containers, resources } = things[thing];
    if (containers.size < 2 || resources.length < 2) {
      continue;
    }
    if (byResource[thing] && !resources.includes(thing)) {
      logger.warn(`${service}: not merging ${resources.join(', ')} - ${thing} is already a different resource`);
      continue;
    }
    for (const resource of resources.filter((r) => r !== thing)) {
      logger.info(`${service}: merging resource ${resource} into ${thing} (scopes: ${[...containers].sort().join(', ')})`);
      byResource[resource].forEach((op) => {
        op.resource = thing;
        op.native = false;
      });
    }
  }

  // compute names the regional, global and zonal variants of a resource type
  // with a location prefix (regionSnapshots, globalAddresses, zoneOperations).
  // Overrides fold most of them into one resource; this catches the rest -
  // typically operations added upstream after the overrides were written -
  // by folding region_x / global_x / zone_x into x where x is a resource, or
  // where two or more variants share x. A variant that exists at one location
  // only (region_health_sources) keeps its name
  const locationVariant = /^(region|global|zone)_(.+)$/;
  const current = groupBy(taggedOps, (op) => op.resource);
  const variants = {};
  for (const resource of Object.keys(current).sort()) {
    const match = locationVariant.exec(resource);
    if (match) {
      (variants[match[2]] = variants[match[2]] || []).push(resource);
    }
  }
  for (const thing of Object.keys(variants).sort()) {
    const names = variants[thing];
    if (!current[thing] && names.length < 2) {
      continue;
    }
    for (const resource of names) {
      logger.info(`${service}: merging resource ${resource} into ${thing} (location variant)`);
      current[resource].forEach((op) => {
        op.resource = thing;
        op.native = false;
      });
    }
  }
}

// order of preference for keeping the bare method name: the operation native
// to the resource (tagged from its own operationId, not mapped in by an
// override or a scope merge - compute.addresses.list over
// compute.globalAddresses.list on `addresses`), then project scoped, then
// least nested, then operationId
function compareCanonical(a, b) {
  if (a.native !== b.native) {
    return a.native ? -1 : 1;
  }
  const aProject = projectPathParamPattern.test(a.path) ? 0 : 1;
  const bProject = projectPathParamPattern.test(b.path) ? 0 : 1;
  if (aProject !== bProject) {
    return aProject - bProject;
  }
  if (a.numPathParams !== b.numPathParams) {
    return a.numPathParams - b.numPathParams;
  }
  return a.operationId.localeCompare(b.operationId);
}

// Operations tagged to the same resource.method name used to overwrite one
// another (last walked wins, in the discovery doc's nondeterministic key
// order), leaving the others unreachable. Keep them all: the canonical one
// keeps the bare name, the rest take their qualified operationId name, and
// all of them stay in sqlVerbs so the WHERE clause routes between them.
function overloadCollidingMethods(taggedOps, service) {
  const taken = new Set(taggedOps.map((op) => `${op.resource}.${op.methodName}`));
  const groups = groupBy(taggedOps, (op) => `${op.resource}.${op.methodName}`);
  let overloadedNames = 0;
  let overloadedOps = 0;
  for (const key of Object.keys(groups).sort()) {
    const ops = groups[key];
    if (ops.length < 2) {
      continue;
    }
    ops.sort(compareCanonical);
    for (const op of ops.slice(1)) {
      let name = getQualifiedMethodName(op.operationId);
      if (taken.has(`${op.resource}.${name}`)) {
        name = getQualifiedMethodName(`${service}.${op.operationId}`);
      }
      if (taken.has(`${op.resource}.${name}`)) {
        throw new Error(`${service}: cannot give ${op.operationId} a unique method name on ${op.resource} (${name} is taken)`);
      }
      taken.add(`${op.resource}.${name}`);
      op.methodName = name;
    }
    overloadedNames++;
    overloadedOps += ops.length;
  }
  if (overloadedNames > 0) {
    logger.info(`${service}: ${overloadedNames} method names overloaded across ${overloadedOps} operations`);
  }
}

// The inputs a caller must supply for an operation, as the engine counts them:
// required parameters, less the project when the path is rebased under the
// GOOGLE_PROJECT server variable (server variables are never required inputs)
function requiredInputs(op, plan) {
  const hoisted = isRebased(plan, op.path) ? plan.paramName : undefined;
  return (op.operationObj.parameters || [])
    .filter((p) => p.required && p.name !== hoisted)
    .map((p) => p.name)
    .sort();
}

// Groups of routed operations the engine cannot tell apart: same resource and
// SQL verb, identical required inputs. On a select the engine prefers the
// methods without a request body, so those only tie among themselves.
function routingTies(taggedOps, plan) {
  const ties = [];
  const routed = taggedOps.filter((op) => op.sqlVerb && op.sqlVerb !== 'exec' && !op.unrouted);
  const byVerb = groupBy(routed, (op) => `${op.resource} ${op.sqlVerb}`);
  for (const key of Object.keys(byVerb).sort()) {
    const verb = key.split(' ')[1];
    const byInputs = groupBy(byVerb[key], (op) => requiredInputs(op, plan).join(','));
    for (const inputs of Object.keys(byInputs).sort()) {
      let ops = byInputs[inputs];
      if (verb === 'select') {
        const reads = ops.filter((op) => !op.operationObj.requestBody);
        if (reads.length > 0) {
          ops = reads;
        }
      }
      if (ops.length > 1) {
        ties.push(ops);
      }
    }
  }
  return ties;
}

// stackql >= 1.x (omnisdk) picks the satisfiable method with the most
// required inputs and reports a tie as an error rather than guessing, so two
// methods under one SQL verb with the same required inputs make every query
// supplying exactly those inputs fail. Two sources, two remedies:
//
// 1. the GOOGLE_PROJECT hoist removes the project from a project-relative
//    method's inputs, so it can tie with a sibling that never took a project
//    (iam roles: projects/{p}/roles/{r} vs roles/{r}). Those paths stay
//    pinned (plan.keepPinned) and keep the project as an explicit input,
//    exactly as before the hoist. Iterated, since pinning a path changes the
//    inputs of every operation on it
// 2. methods genuinely indistinguishable by their inputs - overloaded
//    siblings (aiplatform operations vs ragEngineConfig operations; a compute
//    global list vs aggregatedList, both project-only) and pairs the tagging
//    heuristics put under one verb (get vs query_workloads, create vs
//    batch_create): one stays routed (routingPreference) and the others stay
//    methods (SHOW METHODS, EXEC) outside the SQL verb
//
// the conventional method for each SQL verb, most preferred first
const verbAffinity = {
  select: ['aggregated_list', 'list', 'get'],
  insert: ['create', 'insert'],
  update: ['patch', 'update'],
  replace: ['update', 'replace'],
  delete: ['delete'],
};

// which of several tied methods keeps the SQL verb: the conventional action
// for the verb, then one that kept its own name over a qualified overload,
// then the method name (the order older engines fall back to on a tie)
function routingPreference(a, b) {
  const affinity = verbAffinity[a.sqlVerb] || [];
  const rank = (op) => {
    const i = affinity.indexOf(op.ownMethodName);
    return i < 0 ? affinity.length : i;
  };
  const aRenamed = a.methodName !== a.ownMethodName ? 1 : 0;
  const bRenamed = b.methodName !== b.ownMethodName ? 1 : 0;
  return rank(a) - rank(b) || aRenamed - bRenamed || a.methodName.localeCompare(b.methodName);
}

function resolveRoutingTies(taggedOps, service, plan) {
  if (plan) {
    for (let changed = true; changed;) {
      changed = false;
      for (const ops of routingTies(taggedOps, plan)) {
        const rebased = ops.filter((op) => isRebased(plan, op.path));
        if (rebased.length === 0 || rebased.length === ops.length) {
          continue;
        }
        for (const op of rebased) {
          plan.keepPinned.add(op.path);
          changed = true;
        }
        logger.info(`${service}: keeping the project explicit on ${rebased.map((op) => op.operationId).join(', ')} (would tie with ${ops.filter((op) => !rebased.includes(op)).map((op) => op.operationId).join(', ')})`);
      }
    }
  }
  for (const ops of routingTies(taggedOps, plan)) {
    const ranked = [...ops].sort(routingPreference);
    for (const op of ranked.slice(1)) {
      op.unrouted = true;
    }
    logger.info(`${service}: ${ranked[0].resource} ${ranked[0].sqlVerb} routes to ${ranked[0].methodName}; ${ranked.slice(1).map((op) => op.methodName).join(', ')} take the same inputs and stay EXEC only`);
  }
}

// Routing precedence for engines that take the first satisfiable method in
// sqlVerbs order (any-sdk based releases): methods demanding more
// user-supplied inputs first, so a method is only reached when no more
// specific one matched. The primary key is the inputs left after the project
// hoist (an env-resolved project need not appear in the WHERE clause); ties
// fall back to the inputs before the hoist, then the method ref.
function routingRank(op, plan) {
  return {
    primary: requiredInputs(op, plan).length,
    total: requiredInputs(op, null).length,
  };
}

export function generateStackQLResources(provider, openapiDoc, service, debug, scopePlan = null) {
  const schemasObj = openapiDoc['components']['schemas'];
  const xStackQLResources = {};

  // tag every operation first: merging scoped resources and overloading
  // method names both need the whole service in view. Paths and verbs are
  // walked in sorted order so nothing depends on the discovery doc key order
  const taggedOps = [];
  for (const path of Object.keys(openapiDoc.paths).sort()) {
      for (const verb of Object.keys(openapiDoc.paths[path]).sort()) {
          if (verb === 'parameters' || verb === 'servers') {
              continue;
          }
          const operationObj = openapiDoc.paths[path][verb];
          const operationId = operationObj.operationId;
          const [resource, action] = getResource(service, operationId, debug);
          if (resource === 'skip_this_resource') {
              continue;
          }
          const methodName = getMethodName(service, operationId, debug);
          taggedOps.push({
              path,
              verb,
              operationId,
              operationObj,
              resource,
              native: !(resourceNameOverridesByOperationId[service] && resourceNameOverridesByOperationId[service][operationId]),
              methodName,
              ownMethodName: methodName,
              // sqlVerb is decided on the pre-merge resource name
              // (getSQLVerb keys iam handling off the _iam_policies suffix)
              sqlVerb: getSQLVerb(service, resource, action, operationId, path, verb, operationObj, schemasObj, debug),
              numPathParams: path.split('/').filter(token => token.startsWith('{')).length,
              objectKey: getObjectKey(openapiDoc, service, operationId, debug),
          });
      }
  }

  mergeScopedResources(taggedOps, service);
  overloadCollidingMethods(taggedOps, service);
  resolveRoutingTies(taggedOps, service, scopePlan);

  for (const op of taggedOps) {
      const { path, verb, operationId, operationObj, resource, methodName, sqlVerb, objectKey } = op;
      const rank = routingRank(op, scopePlan);

      if (!xStackQLResources[resource]) {
          xStackQLResources[resource] = {
              id: `${provider === 'googleapis.com' ? 'google' : provider}.${service}.${resource}`,
              name: resource,
              title: resource.charAt(0).toUpperCase() + resource.slice(1),
              methods: {},
              sqlVerbs: {
                  select: [],
                  insert: [],
                  update: [],
                  replace: [],
                  delete: [],
              }
          };
      }

      const methodRef = `#/paths/${path.replace(/\//g, '~1')}/${verb}`;
      const methodEntry = {
          operation: {
              $ref: methodRef,
          },
          response: {
              mediaType: 'application/json',
              openAPIDocKey: '200',
          }
      };

      // NOTE: do not blanket-apply config.requestBodyTranslate (algorithm: naive)
      // to mutation methods - it breaks operations whose required params are
      // query parameters (e.g. storage.buckets.insert 'project'), verified by
      // the smoke test. The published provider has no such config.

      // request.nativeCasing gives every declared parameter (path, query,
      // header) a snake_case alias at resolution time. any-sdk
      // (GetParametersIncludingNativeCasing) matches the wire name first and
      // never lets a snake alias clobber a real wire parameter, so existing
      // camelCase queries cannot regress. Emitted on every method: it is a
      // no-op where the wire names are already lowercase.
      //
      // Request BODY fields are NOT re-cased - `data__` keys keep the API's
      // native casing. A snake body key is currently accepted and forwarded
      // verbatim, which Google silently ignores, so do not present snake body
      // keys as supported anywhere (pinned by the smoke test).
      //
      // A method with a JSON requestBody must carry mediaType alongside
      // nativeCasing: it is what request schema resolution (and therefore
      // SHOW INSERT and body marshalling) keys off. On a body-less method
      // the block is metadata only. That used to break EXEC (the analyzer
      // treated a request block without a body schema as fatal); any-sdk
      // #140 (stackql/any-sdk#131 item 5) made a body-less request block
      // legal, so every method now carries one - the smoke test's EXEC
      // stop/start of the VM pins it.
      methodEntry.request = operationObj.requestBody
          ? { mediaType: 'application/json', nativeCasing: 'camel' }
          : { nativeCasing: 'camel' };

      objectKey ? methodEntry.response.objectKey = objectKey : null;

      // synthesised media methods carry their own request/response
      // blocks (raw body transforms - see config/media.js)
      const mediaOverride = mediaMethodEntryOverrides[service] && mediaMethodEntryOverrides[service][operationId];
      if (mediaOverride) {
          if (mediaOverride.response) {
              methodEntry.response = mediaOverride.response;
          }
          if (mediaOverride.request) {
              methodEntry.request = mediaOverride.request;
          }
      }

      // if (objectKey) {
      //     methodEntry.response.objectKey = objectKey;
      //     xStackQLResources[resource].methods[`_${methodName}`] = {
      //         ...methodEntry
      //     };
      // }

      xStackQLResources[resource].methods[methodName] = methodEntry;

      const verbRef = {
          $ref: `#/components/x-stackQL-resources/${resource}/methods/${methodName}`,
          rank,
      };

      if (sqlVerb && sqlVerb !== 'exec' && !op.unrouted) {
          xStackQLResources[resource].sqlVerbs[sqlVerb].push(verbRef);
      }

      // a method can serve more than one SQL verb (e.g. media upload
      // is create-or-overwrite, so INSERT and REPLACE)
      if (mediaOverride && mediaOverride.additionalSqlVerbs) {
          for (const additionalVerb of mediaOverride.additionalSqlVerbs) {
              xStackQLResources[resource].sqlVerbs[additionalVerb].push(verbRef);
          }
      }
  }

  // For each resource, order each sqlVerb by routing precedence (see
  // routingRank): most demanding method first, ties broken on the method ref
  // so precedence is deterministic across regenerations
  for (const resource in xStackQLResources) {
    for (const verb in xStackQLResources[resource].sqlVerbs) {
        xStackQLResources[resource].sqlVerbs[verb] = xStackQLResources[resource].sqlVerbs[verb]
            .sort((a, b) => {
                if (b.rank.primary !== a.rank.primary) {
                    return b.rank.primary - a.rank.primary;
                }
                if (b.rank.total !== a.rank.total) {
                    return b.rank.total - a.rank.total;
                }
                return a.$ref.localeCompare(b.$ref);
            })
            .map(ref => {
                return { $ref: ref.$ref };
            });

        // Remove duplicates while preserving order
        const uniqueRefs = new Set();
        xStackQLResources[resource].sqlVerbs[verb] = xStackQLResources[resource].sqlVerbs[verb].filter(ref => {
            if (!uniqueRefs.has(ref.$ref)) {
                uniqueRefs.add(ref.$ref);
                return true;
            }
            return false;
        });
    }
  }

  // stackql 1.x (omnisdk) gives every create method of the google provider a
  // default post-create lifecycle (state_derivation: self_read_returns_data,
  // pkg/docparse/stackqldoc/defaults/google.yaml) that polls a GET detail
  // method of the same resource. Where the resource has none, the engine
  // rejects the method and with it the whole resource (SHOW METHODS fails
  // too), so declare the lifecycle off there - the engine's own remedy.
  // 0.10.x engines ignore the key
  if (provider === 'googleapis.com') {
    const withoutRead = [];
    for (const resource in xStackQLResources) {
      if (!createLacksSelfRead(xStackQLResources[resource])) continue;
      xStackQLResources[resource].config = { lifecycle: { state_derivation: 'none' } };
      withoutRead.push(resource);
    }
    if (withoutRead.length > 0) {
      logger.info(`${service}: post-create lifecycle off (no GET detail method) for ${withoutRead.join(', ')}`);
    }
  }

  openapiDoc['components']['x-stackQL-resources'] = xStackQLResources;
  return openapiDoc;
}

// mirrors the read-method search in omnisdk's lifecycle derivation
// (pkg/docparse/stackqldoc/lifecycle.go): a create method needs a GET method
// named get, a select method that is not a list, or select/find/retrieve
function createLacksSelfRead(resourceObj) {
  const methods = resourceObj.methods || {};
  const lastSegment = (ref) => ref.split('/').pop();
  const inserts = (resourceObj.sqlVerbs.insert || []).map((ref) => lastSegment(ref.$ref));
  const creates = inserts.length > 0 ? inserts : Object.keys(methods).filter((m) => m === 'insert' || m === 'create');
  if (creates.length === 0) return false;
  const candidates = [];
  if (methods.get) candidates.push('get');
  for (const ref of resourceObj.sqlVerbs.select || []) {
    const name = lastSegment(ref.$ref);
    if (!name.toLowerCase().includes('list') && !candidates.includes(name)) candidates.push(name);
  }
  for (const name of ['select', 'find', 'retrieve']) {
    if (methods[name] && !candidates.includes(name)) candidates.push(name);
  }
  return !candidates.some((name) => methods[name] && lastSegment(methods[name].operation.$ref) === 'get');
}

export function populatePaths(pathsObj, obj, paramsRefList, debug) {
    for (const key in obj) {
      if (obj[key] instanceof Object) {
        if (key === 'methods') {
          pathsObj = processMethods(pathsObj, obj[key], paramsRefList, debug);
        }
        populatePaths(pathsObj, obj[key], paramsRefList, debug);
      } else if (Array.isArray(obj[key])) {
        for (const item of obj[key]) {
          if (item instanceof Object) {
            populatePaths(pathsObj, item, paramsRefList, debug);
          }
        }
      } else if (typeof obj[key] === 'string') {
        // do nothing
      }
    }
    return pathsObj;
}
  
export function getCurrentDate() {
    const date = new Date();
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    return `${year}-${month}-${day}`;
}

export function populateSecuritySchemes(authObj) {
    const securitySchemes = {};
    const scopesSource = authObj['oauth2']['scopes'];
    const scopesTarget = {};
    const authorizationUrl = 'https://accounts.google.com/o/oauth2/auth';
    const tokenUrl = 'https://accounts.google.com/o/oauth2/token';
  
    // reformat scopes
    for (const scope in scopesSource) {
      scopesTarget[scope] = scopesSource[scope]['description'];
    }
  
    // create implicit flow security scheme
    securitySchemes['Oauth2'] = {};
    securitySchemes['Oauth2']['type'] = 'oauth2';
    securitySchemes['Oauth2']['description'] = 'Oauth 2.0 implicit authentication';
    securitySchemes['Oauth2']['flows'] = {};
    securitySchemes['Oauth2']['flows']['implicit'] = {};
    securitySchemes['Oauth2']['flows']['implicit']['authorizationUrl'] = authorizationUrl;
    securitySchemes['Oauth2']['flows']['implicit']['scopes'] = scopesTarget;
  
    // create authorization code flow security scheme
    securitySchemes['Oauth2c'] = {};
    securitySchemes['Oauth2c']['type'] = 'oauth2';
    securitySchemes['Oauth2c']['description'] = 'Oauth 2.0 authorization code authentication';
    securitySchemes['Oauth2c']['flows'] = {};
    securitySchemes['Oauth2c']['flows']['authorizationCode'] = {};
    securitySchemes['Oauth2c']['flows']['authorizationCode']['authorizationUrl'] = authorizationUrl;
    securitySchemes['Oauth2c']['flows']['authorizationCode']['tokenUrl'] = tokenUrl;
    securitySchemes['Oauth2c']['flows']['authorizationCode']['scopes'] = scopesTarget;
  
    return securitySchemes;
}

export function replaceSchemaRefs(obj) {
    for (const key in obj) {
      if (typeof obj[key] === 'object') {
        // NOTE: do not hoist $ref out of additionalProperties for map-typed 'items'
        // properties (aggregated list responses) - the map wrapper is required for
        // objectKey paths like $.items[*].instances[*] to resolve (see smoke test)
        replaceSchemaRefs(obj[key]);
      } else if (Array.isArray(obj[key])) {
        for (const item of obj[key]) {
          if (typeof item === 'object') {
            replaceSchemaRefs(item);
          }
        }
      } else if (typeof obj[key] === 'string') {
        if (key === '$ref') {
          obj[key] = `#/components/schemas/${obj[key]}`;
        }
      }
    }
    return obj;
}

export function processParameters(inputParams) {
    const paramsObj = {};
    const paramsRefList = [];
    // sorted for reproducible output - the discovery doc's parameters map is
    // served with nondeterministic JSON key order and the shared path-level
    // ref list is an array, which yaml key sorting cannot stabilise
    for (const key of Object.keys(inputParams).sort()) {
      paramsRefList.push({ '$ref': `#/components/parameters/${key.replace('$.', '_.')}` });
  
      let schemaObj;
      if ('enum' in inputParams[key]) {
        schemaObj = {
          type: inputParams[key]['type'],
          enum: inputParams[key]['enum'],
        };
      } else if ('format' in inputParams[key]) {
        schemaObj = {
          type: inputParams[key]['type'],
          format: inputParams[key]['format'],
        };
      } else {
        schemaObj = {
          type: inputParams[key]['type'],
        };
      }
  
      paramsObj[key.replace('$.', '_.')] = {
        description: inputParams[key]['description'],
        in: inputParams[key]['location'],
        name: key,
        schema: schemaObj,
      };
    }
    return [paramsObj, paramsRefList];
}
/*
*  project-scoped server hoist (googleapis.com only - see config/projectscope.js)
*
*  Lifts the dominant `projects/{...}` path prefix into the document-level
*  server URL as a variable carrying x-stackQL-envVar: GOOGLE_PROJECT, so the
*  project resolves from the environment instead of being required in every
*  WHERE clause. Paths that do not sit under that prefix keep their full key
*  and get a path-level `servers` override back to the unscoped base.
*
*  planProjectScope decides whether and on which prefix a service is scoped;
*  it runs before generateStackQLResources, which adds to plan.keepPinned the
*  prefix paths whose rebasing would make an overloaded method tie with a
*  sibling (see resolveRoutingTies). applyProjectScopedServer runs last and
*  carries the plan out; the operation $refs are rewritten to follow the
*  rebased path keys.
*/
export function planProjectScope(openApiDoc, service, debug) {
  const baseUrl = openApiDoc['servers'] && openApiDoc['servers'][0] && openApiDoc['servers'][0]['url'];
  if (!baseUrl) {
    return null;
  }

  const pathKeys = Object.keys(openApiDoc['paths']);
  const prefixCounts = {};
  const prefixParams = {};
  for (const pathKey of pathKeys) {
    const match = projectPrefixPattern.exec(pathKey);
    if (match) {
      prefixCounts[match[1]] = (prefixCounts[match[1]] || 0) + 1;
      prefixParams[match[1]] = match[2];
    }
  }

  // most paths wins; ties break lexicographically so the choice does not
  // depend on the (nondeterministic) discovery doc key order
  const prefix = Object.keys(prefixCounts).sort((a, b) => prefixCounts[b] - prefixCounts[a] || a.localeCompare(b))[0];
  if (!prefix) {
    return null;
  }
  const count = prefixCounts[prefix];
  const coverage = count / pathKeys.length;
  if (coverage < minProjectPathCoverage || (count < minProjectPaths && count < pathKeys.length)) {
    debug ? logger.debug(`${service}: not project scoping, ${prefix} covers ${count}/${pathKeys.length} paths`) : null;
    return null;
  }
  return { baseUrl, prefix, paramName: prefixParams[prefix], keepPinned: new Set() };
}

// whether a path is rebased project-relative under a plan
function isRebased(plan, pathKey) {
  return Boolean(plan) && pathKey.startsWith(`${plan.prefix}/`) && !plan.keepPinned.has(pathKey);
}

export function applyProjectScopedServer(openApiDoc, service, debug, plan) {
  if (!plan) {
    return openApiDoc;
  }
  const { baseUrl, prefix, paramName } = plan;
  const pathKeys = Object.keys(openApiDoc['paths']);

  const newPaths = {};
  const refRewrites = {};
  let rebased = 0;
  let pinned = 0;
  for (const pathKey of pathKeys) {
    const pathItem = openApiDoc['paths'][pathKey];
    // a path equal to the prefix (e.g. compute /projects/{project}) cannot be
    // rebased - it would leave an empty key; plan.keepPinned paths stay put so
    // the project remains an explicit input on them
    if (!isRebased(plan, pathKey)) {
      pathItem['servers'] = [{ url: baseUrl }];
      newPaths[pathKey] = pathItem;
      pinned++;
      continue;
    }
    const newPathKey = pathKey.slice(prefix.length);
    if (newPathKey in newPaths || (newPathKey !== pathKey && newPathKey in openApiDoc['paths'])) {
      throw new Error(`${service}: project scope rebase collides on ${pathKey} -> ${newPathKey}`);
    }
    for (const verb of Object.keys(pathItem)) {
      if (verb === 'parameters' || verb === 'servers') {
        continue;
      }
      const params = pathItem[verb]['parameters'];
      if (!params) {
        continue;
      }
      const kept = params.filter((p) => !(p['in'] === 'path' && p['name'] === paramName));
      if (kept.length === params.length) {
        throw new Error(`${service}: ${pathKey} is under ${prefix} but ${verb} has no ${paramName} path parameter`);
      }
      if (kept.length > 0) {
        pathItem[verb]['parameters'] = kept;
      } else {
        delete pathItem[verb]['parameters'];
      }
    }
    newPaths[newPathKey] = pathItem;
    refRewrites[`#/paths/${pathKey.replace(/\//g, '~1')}/`] = `#/paths/${newPathKey.replace(/\//g, '~1')}/`;
    rebased++;
  }

  openApiDoc['paths'] = newPaths;
  openApiDoc['servers'] = [{
    url: `${baseUrl}${prefix}`,
    variables: {
      [paramName]: {
        description: projectVariableDescription(paramName),
        'x-stackQL-envVar': projectEnvVar,
      },
    },
  }];

  // follow the path keys in the resource method operation refs
  const resources = openApiDoc['components']['x-stackQL-resources'] || {};
  for (const resource of Object.values(resources)) {
    for (const method of Object.values(resource['methods'] || {})) {
      const ref = method['operation'] && method['operation']['$ref'];
      if (!ref) {
        continue;
      }
      const verbIdx = ref.lastIndexOf('/');
      const rewrite = refRewrites[ref.slice(0, verbIdx + 1)];
      if (rewrite) {
        method['operation']['$ref'] = `${rewrite}${ref.slice(verbIdx + 1)}`;
      }
    }
  }

  logger.info(`${service}: project scoped on ${paramName} (${rebased} paths rebased, ${pinned} pinned to ${baseUrl})`);
  return openApiDoc;
}
