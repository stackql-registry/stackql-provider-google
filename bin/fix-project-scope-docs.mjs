#!/usr/bin/env node

// Removes the project parameter from the generated docs of the methods that do
// not take it.
//
// The GOOGLE_PROJECT hoist (src/config/projectscope.js) puts the project on the
// document-level server of a scoped service. provider-utils docgen reads
// `servers[0].variables` and merges them into EVERY method's required params
// and example SQL (src/docgen/helpers.js, getRequiredServerVars), but any-sdk
// resolves servers operation -> path item -> document, so the methods whose
// path carries a `servers` override back to the unscoped base never see that
// variable. Those are the rows docgen overstates - a reader would copy a
// predicate the operation cannot place.
//
// Fails without writing if a page does not have the shape it expects, rather
// than leaving half-corrected pages behind.
//
// Usage: node bin/fix-project-scope-docs.mjs <docsDir> [servicesDir]

import fs from 'fs';
import path from 'path';
import yaml from 'js-yaml';

const docsDir = process.argv[2];
const servicesDir = process.argv[3] || path.join('openapi', 'src', 'googleapis.com', 'v00.00.00000', 'services');

if (!docsDir || !fs.existsSync(docsDir)) {
  console.error('usage: node bin/fix-project-scope-docs.mjs <docsDir> [servicesDir]');
  process.exit(1);
}
if (!fs.existsSync(servicesDir)) {
  console.error(`${servicesDir} not found - run 'make generate-google' first`);
  process.exit(1);
}

const HTTP_VERBS = ['get', 'put', 'post', 'delete', 'options', 'head', 'patch', 'trace'];
const errors = [];

// service -> { param, resources: Map<resource, { pinned:Set<method>, allPinned:boolean }> }
const scoped = new Map();
for (const file of fs.readdirSync(servicesDir).filter((f) => f.endsWith('.yaml'))) {
  const doc = yaml.load(fs.readFileSync(path.join(servicesDir, file), 'utf8'));
  const variables = ((doc.servers || [])[0] || {}).variables || {};
  const param = Object.keys(variables)[0];
  if (!param) continue;
  const paths = doc.paths || {};
  const resources = new Map();
  for (const [resourceName, resource] of Object.entries(doc.components['x-stackQL-resources'] || {})) {
    const methods = Object.entries(resource.methods || {});
    const pinned = new Set();
    for (const [methodName, method] of methods) {
      const ref = (method.operation || {}).$ref || '';
      const rest = ref.slice('#/paths/'.length);
      const pathKey = rest.slice(0, rest.lastIndexOf('/')).replace(/~1/g, '/');
      const pathItem = paths[pathKey];
      if (!pathItem) continue;
      // a path kept pinned to resolve a routing tie (resolveRoutingTies) still
      // carries the project as its own path parameter - docgen is right there
      if (pathKey.includes(`{${param}}`)) continue;
      const verbs = HTTP_VERBS.filter((v) => pathItem[v]);
      if (pathItem.servers || (verbs.length > 0 && verbs.every((v) => pathItem[v].servers))) {
        pinned.add(methodName);
      }
    }
    if (pinned.size > 0) {
      resources.set(resourceName, { pinned, allPinned: pinned.size === methods.length });
    }
  }
  if (resources.size > 0) scoped.set(path.basename(file, '.yaml'), { param, resources });
}

// Drops `param` from a Required Params cell - a comma separated list of
// <a href="#parameter-param"><code>param</code></a> links.
function stripParamLink(cell, param) {
  const link = `<a href="#parameter-${param}"><code>${param}</code></a>`;
  if (!cell.includes(link)) return null;
  return cell.split(', ').filter((entry) => entry !== link).join(', ');
}

// Drops the parameter from one fenced SQL example. Three shapes come out of
// docgen: the WHERE/AND predicate (SELECT/UPDATE/DELETE), the `@name = value`
// argument (EXEC), and the positional column-list/value-list pair (INSERT and
// REPLACE). The last entry of a list carries no trailing comma, so removing it
// means the entry before it has to lose its own.
function stripParamFromSql(sql, param, fail) {
  const lines = sql.split('\n');

  const predicate = new RegExp(`^(WHERE|AND) ${param} = '\\{\\{ ${param} \\}\\}'`);
  const predIdx = lines.findIndex((l) => predicate.test(l));
  if (predIdx !== -1) {
    const wasWhere = lines[predIdx].startsWith('WHERE ');
    lines.splice(predIdx, 1);
    if (wasWhere) {
      const next = lines.findIndex((l, i) => i >= predIdx && l.startsWith('AND '));
      if (next !== -1) lines[next] = `WHERE ${lines[next].slice(4)}`;
    }
    return lines.join('\n');
  }

  const execIdx = lines.findIndex((l) => new RegExp(`^@${param}\\s*=`).test(l));
  if (execIdx !== -1) {
    const wasLast = !/,\s*$/.test(lines[execIdx]);
    lines.splice(execIdx, 1);
    if (wasLast) {
      for (let i = execIdx - 1; i >= 0; i--) {
        if (/^@[A-Za-z]/.test(lines[i])) {
          lines[i] = lines[i].replace(/,(\s*)$/, '$1');
          break;
        }
        if (/^EXEC /.test(lines[i])) break;
      }
    }
    return lines.join('\n');
  }

  const colIdx = lines.findIndex((l) => l === `${param},` || l === param);
  const valIdx = lines.findIndex((l) => l === `'{{ ${param} }}',` || l === `'{{ ${param} }}'`);
  if (colIdx === -1 || valIdx === -1) {
    fail(`no ${param} predicate, EXEC argument or column/value pair in example`);
    return sql;
  }
  for (const i of [valIdx, colIdx]) {
    const isLast = !lines[i].endsWith(',');
    lines.splice(i, 1);
    if (isLast && i > 0 && lines[i - 1].endsWith(',')) {
      lines[i - 1] = lines[i - 1].slice(0, -1);
    }
  }
  return lines.join('\n');
}

const pending = new Map();
let rowsFixed = 0;
let examplesFixed = 0;
let manifestsFixed = 0;
let paramRowsRemoved = 0;

for (const [service, { param, resources }] of scoped) {
  for (const [resource, { pinned, allPinned }] of resources) {
    const page = path.join(docsDir, 'services', service, resource, 'index.md');
    if (!fs.existsSync(page)) {
      errors.push(`${service}.${resource}: ${page} not found`);
      continue;
    }
    let content = fs.readFileSync(page, 'utf8');
    const before = content;
    const fail = (msg) => errors.push(`${service}.${resource}: ${msg}`);

    // 1. the Methods table - one row per method, the third cell is Required Params
    for (const method of pinned) {
      const row = new RegExp(
        `(<tr>\\n    <td><a href="#${method}"><CopyableCode code="${method}" /></a></td>\\n`
        + `    <td>[^\\n]*</td>\\n    <td>)([^\\n]*)(</td>)`,
      );
      const match = row.exec(content);
      if (!match) {
        fail(`no Methods table row for ${method}`);
        continue;
      }
      const stripped = stripParamLink(match[2], param);
      if (stripped === null) continue; // docgen did not list it, nothing to do
      content = content.replace(row, (_m, head, _cell, tail) => `${head}${stripped}${tail}`);
      rowsFixed++;
    }

    // 2. the SQL examples, scoped to each pinned method's own tab. One global
    //    pass over every TabItem: a method's example body can appear more than
    //    once on a page (the `SELECT examples` tab and the `Lifecycle Methods`
    //    tab render the same block), and a string-pattern replace would only
    //    rewrite the first of them, leaving the page half corrected
    content = content.replace(/<TabItem value="([^"]+)">\n([\s\S]*?)\n<\/TabItem>/g, (whole, name, body) => {
      if (!pinned.has(name) || !body.includes(`{{ ${param} }}`)) return whole;
      const fixed = body.replace(/```sql\n([\s\S]*?)\n```/g, (block, sql) => {
        if (!sql.includes(`{{ ${param} }}`)) return block;
        examplesFixed++;
        return '```sql\n' + stripParamFromSql(sql, param, fail) + '\n```';
      });
      return `<TabItem value="${name}">\n${fixed}\n</TabItem>`;
    });

    // 3. the INSERT manifest, only when the whole resource is pinned - the
    //    manifest is per resource, not per method, so a partly pinned resource
    //    still has an insert that legitimately takes the project
    if (allPinned) {
      const prop = new RegExp(`^( *)- name: ${param}\\n *value: "\\{\\{ ${param} \\}\\}"\\n *description: [^\\n]*\\n`, 'm');
      if (prop.test(content)) {
        content = content.replace(prop, '');
        manifestsFixed++;
      }
    }

    // 4. the Parameters table row, once nothing links to it any more
    if (!content.includes(`href="#parameter-${param}"`)) {
      const paramRow = new RegExp(`<tr id="parameter-${param}">\\n(?: *<td>[^\\n]*</td>\\n)+</tr>\\n`);
      if (paramRow.test(content)) {
        content = content.replace(paramRow, '');
        paramRowsRemoved++;
      }
    }

    // self-check: nothing a pinned method renders may still reference the
    // parameter, otherwise the page ships half corrected
    for (const [, name, body] of content.matchAll(/<TabItem value="([^"]+)">\n([\s\S]*?)\n<\/TabItem>/g)) {
      if (pinned.has(name) && body.includes(`{{ ${param} }}`)) {
        fail(`${name} still references ${param} after the rewrite`);
      }
    }

    if (content !== before) pending.set(page, content);
  }
}

if (errors.length > 0) {
  console.error(`FAILED with ${errors.length} error(s), nothing written:`);
  for (const e of errors.slice(0, 40)) console.error(`  ${e}`);
  if (errors.length > 40) console.error(`  ... and ${errors.length - 40} more`);
  process.exit(1);
}
for (const [page, content] of pending) fs.writeFileSync(page, content);
console.log(
  `project scope docs: ${rowsFixed} method rows, ${examplesFixed} examples, ${manifestsFixed} manifests`
  + ` and ${paramRowsRemoved} parameter rows corrected across ${pending.size} page(s)`,
);
