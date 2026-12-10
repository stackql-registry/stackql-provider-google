#!/usr/bin/env node
/*
 * End-to-end smoke test for the google provider.
 *
 * Exercises query (SELECT), mutation (INSERT/UPDATE/DELETE) and lifecycle (EXEC)
 * operations against primitive GCP resources in a real project:
 *
 *   1. create a VPC network, observe state
 *   2. create a subnet in the VPC, observe state
 *   3. create a VM (e2-micro, no external IP), observe state
 *   4. stop the VM (EXEC), observe state
 *   5. start the VM (EXEC), observe state
 *   6. delete the VM, subnet and VPC, observing state each time
 *   7. create, read, update (labels) and delete a GCS bucket
 *   8. object content CRUD in the bucket: INSERT a tfstate specimen via
 *      google.storage.objects_content, SELECT it back (byte-exact), REPLACE
 *      it, then DELETE via google.storage.objects
 *
 * By default the locally generated provider (./openapi) is used. Pass --live to
 * run the same test against the latest google provider from the hosted registry.
 *
 * Usage:
 *   node test/smoke-test-google.js [--live] [--project <id>] [--region <region>] [--zone <zone>]
 *
 * Requires:
 *   - stackql on the PATH (or STACKQL_BIN set)
 *   - GOOGLE_CREDENTIALS set to a service account key (JSON) with compute/storage admin
 */

import { spawnSync } from 'child_process';
import * as path from 'path';
import * as fs from 'fs';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');

// ---------------------------------------------------------------------------
// options
// ---------------------------------------------------------------------------

const args = process.argv.slice(2);
const getArg = (flag, dflt) => {
    const i = args.indexOf(flag);
    return i !== -1 && args[i + 1] ? args[i + 1] : dflt;
};

const live = args.includes('--live');
const project = getArg('--project', process.env.GOOGLE_PROJECT || 'stackql-demo');
const region = getArg('--region', process.env.GOOGLE_REGION || 'us-central1');
const zone = getArg('--zone', process.env.GOOGLE_ZONE || `${region}-a`);
const stackqlBin = process.env.STACKQL_BIN || 'stackql';

if (!process.env.GOOGLE_CREDENTIALS) {
    console.error('GOOGLE_CREDENTIALS must be set to a service account key (JSON string)');
    process.exit(1);
}

// unique-ish suffix so concurrent/failed runs do not collide
const suffix = Date.now().toString(36);
const vpcName = `smoke-${suffix}-vpc`;
const subnetName = `smoke-${suffix}-subnet`;
const vmName = `smoke-${suffix}-vm`;
const bucketName = `stackql-smoke-${suffix}`;

const machineType = `https://compute.googleapis.com/compute/v1/projects/${project}/zones/${zone}/machineTypes/e2-micro`;
const sourceImage = 'https://compute.googleapis.com/compute/v1/projects/debian-cloud/global/images/family/debian-12';

// ---------------------------------------------------------------------------
// stackql invocation helpers
// ---------------------------------------------------------------------------

const openapiDir = path.join(repoRoot, 'openapi');
const approot = path.join(repoRoot, 'test', '.stackql', live ? 'live' : 'local');
fs.mkdirSync(approot, { recursive: true });

// note: the Windows stackql binary expects file://C:/path (two slashes), not the
// file:///C:/path form produced by pathToFileURL
const localRegistry = JSON.stringify({
    url: `file://${openapiDir.replace(/\\/g, '/')}`,
    localDocRoot: openapiDir.replace(/\\/g, '/'),
    verifyConfig: { nopVerify: true }
});

function stackqlArgs(outputFormat) {
    const a = ['exec', '--approot', approot, '--output', outputFormat];
    if (!live) {
        a.push(`--registry=${localRegistry}`);
    }
    return a;
}

function runStackql(sql, outputFormat = 'json', envOverrides = null, extraArgs = []) {
    const res = spawnSync(stackqlBin, [...stackqlArgs(outputFormat), ...extraArgs, sql], {
        encoding: 'utf8',
        maxBuffer: 64 * 1024 * 1024,
        env: envOverrides ? { ...process.env, ...envOverrides } : process.env
    });
    if (res.error) {
        throw new Error(`failed to launch stackql: ${res.error.message}`);
    }
    return { stdout: (res.stdout || '').trim(), stderr: (res.stderr || '').trim(), status: res.status };
}

function fail(msg) {
    console.error(`\nFAIL: ${msg}`);
    process.exitCode = 1;
    throw new Error(msg);
}

// run a SELECT, return rows (empty array when no rows / resource not found)
function select(sql, { quiet = false } = {}) {
    if (!quiet) console.log(`  sql> ${sql}`);
    const { stdout, stderr } = runStackql(sql, 'json');
    if (stdout) {
        try {
            const rows = JSON.parse(stdout);
            // stackql emits the literal string "null" on empty/not-found reads
            const normalized = rows === null ? [] : Array.isArray(rows) ? rows : [rows];
            if (!quiet) console.log(`  <-- ${JSON.stringify(normalized)}`);
            return normalized;
        } catch {
            /* fall through */
        }
    }
    // no parsable output: not-found reads surface as errors, treat as zero rows
    if (!quiet) console.log(`  <-- [] (${(stderr || 'no rows').split('\n')[0]})`);
    return [];
}

// run a mutation (INSERT/UPDATE/DELETE) or lifecycle EXEC, fail on error
function mutate(sql, { allowErrors = false } = {}) {
    console.log(`  sql> ${sql.replace(/\s+/g, ' ').trim()}`);
    const { stdout, stderr, status } = runStackql(sql, 'text');
    const out = [stdout, stderr].filter(Boolean).join(' | ');
    console.log(`  <-- ${out.split('\n').join(' ')}`);
    const errored = status !== 0 || /(^|\s)error[:\s]/i.test(out) || /failed/i.test(out);
    if (errored && !allowErrors) {
        fail(`mutation failed: ${out}`);
    }
    return !errored;
}

const sleep = (s) => new Promise((r) => setTimeout(r, s * 1000));

// poll until predicate over rows is true
async function waitFor(desc, sql, predicate, { retries = 30, delay = 10 } = {}) {
    process.stdout.write(`  waiting for ${desc}`);
    for (let i = 0; i < retries; i++) {
        const rows = select(sql, { quiet: true });
        if (predicate(rows)) {
            console.log(` ... ok`);
            console.log(`  state> ${JSON.stringify(rows)}`);
            return rows;
        }
        process.stdout.write('.');
        await sleep(delay);
    }
    console.log('');
    fail(`timed out waiting for ${desc}`);
}

// retry a mutation until it succeeds - needed where GCP is eventually consistent
// (creates referencing a just-created resource return resourceNotReady, deletes of
// resources with in-flight dependents return resourceInUse)
async function mutateWithRetry(sql, { retries = 12, delay = 10 } = {}) {
    for (let i = 0; i < retries; i++) {
        if (mutate(sql, { allowErrors: true })) return;
        await sleep(delay);
    }
    fail(`mutation did not succeed after ${retries} attempts: ${sql}`);
}

function step(title) {
    console.log(`\n=== ${title} ===`);
}

// ---------------------------------------------------------------------------
// state observation queries
// ---------------------------------------------------------------------------

const vpcState = `SELECT name, autoCreateSubnetworks, selfLink FROM google.compute.networks WHERE name = '${vpcName}' AND project = '${project}'`;
const subnetState = `SELECT name, ipCidrRange, selfLink FROM google.compute.subnetworks WHERE subnetwork = '${subnetName}' AND project = '${project}' AND region = '${region}'`;
const vmState = `SELECT name, status, machineType FROM google.compute.instances WHERE instance = '${vmName}' AND project = '${project}' AND zone = '${zone}'`;
const bucketState = `SELECT name, location, storageClass, labels FROM google.storage.buckets WHERE bucket = '${bucketName}'`;

// ---------------------------------------------------------------------------
// main
// ---------------------------------------------------------------------------

const started = Date.now();
const created = { vpc: false, subnet: false, vm: false, bucket: false, envVpc: false, camelBodyBucket: false, snakeBodyBucket: false };

async function main() {
    console.log(`google provider smoke test`);
    console.log(`  mode:    ${live ? 'live (hosted registry)' : 'local (./openapi)'}`);
    console.log(`  project: ${project}, region: ${region}, zone: ${zone}`);
    console.log(`  names:   ${vpcName}, ${subnetName}, ${vmName}, gs://${bucketName}`);

    if (live) {
        step('pull latest google provider from registry');
        mutate('REGISTRY PULL google');
    }

    // -----------------------------------------------------------------------
    // GOOGLE_PROJECT server variable resolution
    // the project is an x-stackQL-envVar server variable on the scoped
    // services (see CLAUDE.md, Project scope): the environment fills it in,
    // an explicit value beats the environment, and neither means no server
    // -----------------------------------------------------------------------

    if (!live) {
        step('GOOGLE_PROJECT resolution');
        const netCount = `SELECT name FROM google.compute.networks`;

        console.log(`  sql> ${netCount}   (GOOGLE_PROJECT=${project})`);
        const resolved = runStackql(netCount, 'json', { GOOGLE_PROJECT: project });
        if (resolved.status !== 0 || !resolved.stdout.startsWith('[')) {
            fail(`GOOGLE_PROJECT did not resolve the project server variable: ${resolved.stderr || resolved.stdout}`);
        }
        console.log(`  <-- ${JSON.parse(resolved.stdout).length} network(s) with no project in the query`);

        console.log(`  sql> ${netCount} WHERE project = '${project}'   (GOOGLE_PROJECT=stackql-not-a-project)`);
        const overridden = runStackql(`${netCount} WHERE project = '${project}'`, 'json', { GOOGLE_PROJECT: 'stackql-not-a-project' });
        if (overridden.status !== 0 || overridden.stdout !== resolved.stdout) {
            fail(`an explicit project did not override GOOGLE_PROJECT: ${overridden.stderr || overridden.stdout}`);
        }
        console.log(`  <-- explicit project beats the environment`);

        console.log(`  sql> ${netCount}   (GOOGLE_PROJECT unset)`);
        const unset = runStackql(netCount, 'json', { GOOGLE_PROJECT: undefined });
        // any-sdk releases report "cannot find any viable servers", omnisdk (stackql >= 1.x) names the variable
        if (!/cannot find any viable servers|server variable "project" requires an input/.test(`${unset.stderr}${unset.stdout}`)) {
            fail(`an unqualified query with GOOGLE_PROJECT unset should fail for want of a project, got: ${unset.stderr || unset.stdout}`);
        }
        console.log(`  <-- project required, as expected`);

        console.log(`  sql> ${netCount} WHERE project = '${project}'   (GOOGLE_PROJECT unset)`);
        const explicitOnly = runStackql(`${netCount} WHERE project = '${project}'`, 'json', { GOOGLE_PROJECT: undefined });
        if (explicitOnly.status !== 0 || explicitOnly.stdout !== resolved.stdout) {
            fail(`an explicit project should work with GOOGLE_PROJECT unset: ${explicitOnly.stderr || explicitOnly.stdout}`);
        }
        console.log(`  <-- same rows as the env-resolved read`);

        // the scoping boundary: storage is addressed at the bucket level (only 3 of
        // its 52 paths are project scoped) so it is deliberately NOT hoisted onto a
        // project-scoped server - its project stays an ordinary query parameter and
        // GOOGLE_PROJECT must not silently satisfy it
        const bucketList = `SELECT name FROM google.storage.buckets`;
        console.log(`  sql> ${bucketList}   (GOOGLE_PROJECT=${project}, unscoped service)`);
        const unscoped = runStackql(bucketList, 'json', { GOOGLE_PROJECT: project });
        if (unscoped.status === 0 && unscoped.stdout.startsWith('[')) {
            fail('storage is not project scoped, so GOOGLE_PROJECT should not satisfy its project parameter');
        }
        console.log(`  <-- still requires an explicit project, as expected`);
    }

    // -----------------------------------------------------------------------
    // GOOGLE_PROJECT drives mutations, not just reads
    // a full INSERT / SELECT / DELETE lifecycle with no project anywhere in the
    // SQL - the server variable has to resolve for every verb, not only SELECT
    // -----------------------------------------------------------------------

    if (!live) {
        step('GOOGLE_PROJECT-driven VPC lifecycle (no project in any statement)');
        const envOnly = { GOOGLE_PROJECT: project };
        const envVpc = `${vpcName}-env`;
        const envVpcState = `SELECT name, autoCreateSubnetworks FROM google.compute.networks WHERE network = '${envVpc}'`;

        const ins = runStackql(
            `INSERT INTO google.compute.networks(data__name, data__autoCreateSubnetworks, data__routingConfig)
             SELECT '${envVpc}', false, '{"routingMode": "REGIONAL"}'`, 'text', envOnly);
        console.log(`  <-- insert: ${[ins.stdout, ins.stderr].filter(Boolean).join(' | ').split('\n')[0]}`);
        if (ins.status !== 0 || /error/i.test(`${ins.stdout}${ins.stderr}`)) {
            fail(`INSERT with only GOOGLE_PROJECT failed: ${ins.stderr || ins.stdout}`);
        }
        created.envVpc = true;

        let envRows = [];
        for (let i = 0; i < 20; i++) {
            const r = runStackql(envVpcState, 'json', envOnly);
            try { envRows = JSON.parse(r.stdout); } catch { envRows = []; }
            if (Array.isArray(envRows) && envRows.length === 1) break;
            await sleep(5);
        }
        if (envRows.length !== 1 || envRows[0].name !== envVpc) {
            fail(`SELECT with only GOOGLE_PROJECT did not return the VPC: ${JSON.stringify(envRows)}`);
        }
        console.log(`  <-- select: ${JSON.stringify(envRows)}`);

        let deleted = false;
        for (let i = 0; i < 20; i++) {
            const d = runStackql(`DELETE FROM google.compute.networks WHERE network = '${envVpc}'`, 'text', envOnly);
            if (d.status === 0 && !/error/i.test(`${d.stdout}${d.stderr}`)) { deleted = true; break; }
            await sleep(10);
        }
        if (!deleted) fail('DELETE with only GOOGLE_PROJECT did not succeed');
        created.envVpc = false;
        console.log(`  <-- delete: dispatched, full lifecycle ran without a project predicate`);
    }

    // -----------------------------------------------------------------------
    // parameter casing (request.nativeCasing: camel)
    // snake_case is an alias for a declared parameter; the wire request must be
    // byte-identical to the camelCase spelling, and camelCase must not regress
    // -----------------------------------------------------------------------

    step('parameter casing aliases (snake and camel produce the same wire request)');
    const firstWireUrl = (sql) => {
        const r = runStackql(sql, 'json', null, ['--http.log.enabled']);
        const m = `${r.stderr}\n${r.stdout}`.match(/https:\/\/storage\.googleapis\.com\/storage\/v1\/b\?[^\s'"]+/);
        return m ? m[0].replace(/[',]+$/, '') : null;
    };
    const camelSql = `SELECT name FROM google.storage.buckets WHERE project = '${project}' AND maxResults = 2`;
    const snakeSql = `SELECT name FROM google.storage.buckets WHERE project = '${project}' AND max_results = 2`;
    console.log(`  sql> ${camelSql}`);
    const camelUrl = firstWireUrl(camelSql);
    console.log(`  <-- ${camelUrl}`);
    console.log(`  sql> ${snakeSql}`);
    const snakeUrl = firstWireUrl(snakeSql);
    console.log(`  <-- ${snakeUrl}`);
    if (!camelUrl || !/[?&]maxResults=2(&|$)/.test(camelUrl)) {
        fail(`camelCase maxResults did not reach the wire: ${camelUrl}`);
    }
    if (snakeUrl !== camelUrl) {
        fail(`snake_case max_results produced a different wire request:\n  camel: ${camelUrl}\n  snake: ${snakeUrl}`);
    }
    console.log(`  <-- identical wire request for both spellings`);

    // -----------------------------------------------------------------------
    // backward compatibility matrix: {snake, camel} x {GOOGLE_PROJECT set, unset}
    // the two features are orthogonal and must compose - a snake spelling must
    // work whether the project came from the environment or from the query, and
    // the camel spelling (every script written before either feature) must be
    // unaffected in all four cells
    // -----------------------------------------------------------------------

    if (!live) {
        step('backward compatibility matrix (snake/camel x GOOGLE_PROJECT set/unset)');
        // a scoped service (compute) so the project can come from either source,
        // and a camelCase parameter so the casing alias is actually exercised
        const cells = [
            { casing: 'camel', env: true,  sql: `SELECT name FROM google.compute.instances WHERE zone = '${zone}' AND maxResults = 5` },
            { casing: 'snake', env: true,  sql: `SELECT name FROM google.compute.instances WHERE zone = '${zone}' AND max_results = 5` },
            { casing: 'camel', env: false, sql: `SELECT name FROM google.compute.instances WHERE project = '${project}' AND zone = '${zone}' AND maxResults = 5` },
            { casing: 'snake', env: false, sql: `SELECT name FROM google.compute.instances WHERE project = '${project}' AND zone = '${zone}' AND max_results = 5` },
        ];
        const results = [];
        for (const c of cells) {
            const env = c.env ? { GOOGLE_PROJECT: project } : { GOOGLE_PROJECT: undefined };
            const r = runStackql(c.sql, 'json', env);
            const label = `${c.casing.padEnd(5)} / GOOGLE_PROJECT ${c.env ? 'set  ' : 'unset'}`;
            if (r.status !== 0 || !r.stdout.startsWith('[')) {
                fail(`backward compat cell [${label}] failed: ${r.stderr || r.stdout}`);
            }
            console.log(`  ${label} -> ${JSON.parse(r.stdout).length} row(s)  ok`);
            results.push(r.stdout);
        }
        if (new Set(results).size !== 1) {
            fail(`the four backward compatibility cells returned different results:\n${results.join('\n')}`);
        }
        console.log(`  <-- all four cells return identical rows`);

        // and the same for a snake path parameter on a scoped service, resolved
        // purely from the environment (no project predicate anywhere)
        const snakePath = `SELECT name FROM google.compute.instances WHERE zone = '${zone}' AND max_results = 5`;
        const camelPath = `SELECT name FROM google.compute.instances WHERE zone = '${zone}' AND maxResults = 5`;
        const wire = (sql) => {
            const r = runStackql(sql, 'json', { GOOGLE_PROJECT: project }, ['--http.log.enabled']);
            const m = `${r.stderr}\n${r.stdout}`.match(/https:\/\/compute\.googleapis\.com\/compute\/v1\/[^\s'"]+/);
            return m ? m[0].replace(/[',]+$/, '') : null;
        };
        const wireSnake = wire(snakePath);
        const wireCamel = wire(camelPath);
        console.log(`  env-resolved project, camel -> ${wireCamel}`);
        console.log(`  env-resolved project, snake -> ${wireSnake}`);
        if (!wireCamel || wireSnake !== wireCamel) {
            fail(`snake and camel diverge when the project comes from GOOGLE_PROJECT:\n  camel: ${wireCamel}\n  snake: ${wireSnake}`);
        }
        if (!wireCamel.includes(`/projects/${project}/`)) {
            fail(`the env-resolved project did not reach the wire URL: ${wireCamel}`);
        }
        console.log(`  <-- identical wire request, project resolved from the environment`);
    }

    // -----------------------------------------------------------------------
    // method overloading: one resource fronts the same operation at several
    // scopes, and the WHERE keys pick the operation. cloudresourcemanager
    // iam_policies carries getIamPolicy on projects, folders and organizations
    // (three resources in earlier provider versions). The request URL is read
    // from the http log, so a 403 on a scope the service account cannot read
    // still proves the routing
    // -----------------------------------------------------------------------

    step('overloaded methods route by the WHERE clause');
    const crmRequestUrl = (sql) => {
        const r = runStackql(sql, 'json', null, ['--http.log.enabled']);
        const m = `${r.stderr}\n${r.stdout}`.match(/https:\/\/cloudresourcemanager\.googleapis\.com\/v3\/[^\s'"]+/);
        return m ? m[0].replace(/[',]+$/, '') : null;
    };
    const parentRows = select(`SELECT parent FROM google.cloudresourcemanager.projects WHERE projectsId = '${project}'`, { quiet: true });
    const parent = parentRows.length === 1 ? parentRows[0].parent : '';
    const orgId = parent.startsWith('organizations/') ? parent.split('/')[1] : '0';
    const routes = [
        { key: `projectsId = '${project}'`, path: `/v3/projects/${project}:getIamPolicy` },
        { key: `organizationsId = '${orgId}'`, path: `/v3/organizations/${orgId}:getIamPolicy` },
        { key: `foldersId = '0'`, path: '/v3/folders/0:getIamPolicy' },
    ];
    for (const route of routes) {
        const sql = `SELECT role FROM google.cloudresourcemanager.iam_policies WHERE ${route.key}`;
        console.log(`  sql> ${sql}`);
        const url = crmRequestUrl(sql);
        console.log(`  <-- ${url}`);
        if (!url || !url.endsWith(route.path)) {
            fail(`WHERE ${route.key} should route to ${route.path}, got ${url}`);
        }
    }

    // -----------------------------------------------------------------------
    // body-less POST lifecycle methods keep working
    // every method carries a request block (nativeCasing), including body-less
    // EXEC methods; older engines refused those with `no request body for
    // operation` before reaching the wire (see CLAUDE.md, Parameter casing).
    // instances.stop is exercised for real later; this pins the dispatch.
    // -----------------------------------------------------------------------

    step('body-less POST lifecycle method reaches the wire');
    const bodilessExec = runStackql(
        `EXEC google.compute.instances.stop @instance = 'no-such-vm-${suffix}', @project = '${project}', @zone = '${zone}'`,
        'text');
    const bodilessOut = `${bodilessExec.stdout}${bodilessExec.stderr}`;
    if (/no request body for operation/.test(bodilessOut)) {
        fail('a body-less POST lifecycle method did not dispatch - this stackql release '
            + 'rejects a request block without a body schema under EXEC');
    }
    if (!/response status code: 404/.test(bodilessOut)) {
        fail(`expected a 404 from the API for a nonexistent instance, got: ${bodilessOut.split('\n')[0]}`);
    }
    console.log(`  <-- dispatched to the API (404 for the nonexistent instance), as expected`);

    // -----------------------------------------------------------------------
    // request body casing - stackql >= 1.x (omnisdk) maps a snake data__ key to
    // the declared camel property when the method sets nativeCasing
    // (namespace.Naming.Native), so both spellings set storageClass. Older
    // any-sdk releases forwarded the snake key verbatim and Google ignored it
    // (bucket defaulted to STANDARD); the docs keep the native camel spelling,
    // which works on every release. Pinned so a regression fails loudly.
    // -----------------------------------------------------------------------

    step('request body casing (data__ fields accept the native and snake spelling)');
    const camelBodyBucket = `${bucketName}-camelbody`;
    const snakeBodyBucket = `${bucketName}-snakebody`;
    const classOf = (b) => {
        const rows = select(`SELECT name, storageClass FROM google.storage.buckets WHERE bucket = '${b}'`, { quiet: true });
        return rows.length === 1 ? rows[0].storageClass : null;
    };

    mutate(`INSERT INTO google.storage.buckets(project, data__name, data__location, data__storageClass)
            SELECT '${project}', '${camelBodyBucket}', 'US', 'NEARLINE'`);
    created.camelBodyBucket = true;
    const camelClass = classOf(camelBodyBucket);
    console.log(`  <-- data__storageClass = 'NEARLINE' -> storageClass ${camelClass}`);
    if (camelClass !== 'NEARLINE') {
        fail(`camelCase body field did not apply: expected NEARLINE, got ${camelClass}`);
    }

    mutate(`INSERT INTO google.storage.buckets(project, data__name, data__location, data__storage_class)
            SELECT '${project}', '${snakeBodyBucket}', 'US', 'NEARLINE'`);
    created.snakeBodyBucket = true;
    const snakeClass = classOf(snakeBodyBucket);
    console.log(`  <-- data__storage_class = 'NEARLINE' -> storageClass ${snakeClass}`);
    if (snakeClass !== 'NEARLINE') {
        fail(`snake_case body field did not apply: expected NEARLINE, got ${snakeClass} `
            + `(the engine no longer maps snake data__ keys to the declared camel property)`);
    }
    console.log(`  <-- snake body key mapped to storageClass by the engine`);

    mutate(`DELETE FROM google.storage.buckets WHERE bucket = '${camelBodyBucket}'`);
    created.camelBodyBucket = false;
    mutate(`DELETE FROM google.storage.buckets WHERE bucket = '${snakeBodyBucket}'`);
    created.snakeBodyBucket = false;

    // -----------------------------------------------------------------------
    // networking + compute lifecycle
    // -----------------------------------------------------------------------

    step('create VPC network');
    mutate(`INSERT INTO google.compute.networks(project, data__name, data__autoCreateSubnetworks, data__routingConfig)
            SELECT '${project}', '${vpcName}', false, '{"routingMode": "REGIONAL"}'`);
    created.vpc = true;
    const vpcRows = await waitFor('VPC to be created', vpcState, (r) => r.length === 1);
    const vpcLink = vpcRows[0].selfLink;

    step('create subnet');
    await mutateWithRetry(`INSERT INTO google.compute.subnetworks(project, region, data__name, data__network, data__ipCidrRange, data__privateIpGoogleAccess)
            SELECT '${project}', '${region}', '${subnetName}', '${vpcLink}', '10.10.0.0/24', true`, { retries: 18, delay: 10 });
    created.subnet = true;
    const subnetRows = await waitFor('subnet to be created', subnetState, (r) => r.length === 1);
    const subnetLink = subnetRows[0].selfLink;

    step('create VM (e2-micro)');
    const disks = JSON.stringify([{
        autoDelete: true,
        boot: true,
        mode: 'READ_WRITE',
        type: 'PERSISTENT',
        initializeParams: { diskSizeGb: 10, sourceImage }
    }]);
    const nics = JSON.stringify([{ subnetwork: subnetLink }]);
    await mutateWithRetry(`INSERT INTO google.compute.instances(zone, project, data__name, data__machineType, data__canIpForward, data__deletionProtection, data__scheduling, data__networkInterfaces, data__disks)
            SELECT '${zone}', '${project}', '${vmName}', '${machineType}', false, false, '{"automaticRestart": true}', '${nics}', '${disks}'`, { retries: 12, delay: 10 });
    created.vm = true;
    await waitFor('VM to be RUNNING', vmState, (r) => r.length === 1 && r[0].status === 'RUNNING');

    step('stop VM (lifecycle EXEC)');
    mutate(`EXEC google.compute.instances.stop @instance = '${vmName}', @project = '${project}', @zone = '${zone}'`);
    await waitFor('VM to be TERMINATED', vmState, (r) => r.length === 1 && r[0].status === 'TERMINATED');

    step('start VM (lifecycle EXEC)');
    mutate(`EXEC google.compute.instances.start @instance = '${vmName}', @project = '${project}', @zone = '${zone}'`);
    await waitFor('VM to be RUNNING again', vmState, (r) => r.length === 1 && r[0].status === 'RUNNING');

    step('delete VM');
    mutate(`DELETE FROM google.compute.instances WHERE instance = '${vmName}' AND project = '${project}' AND zone = '${zone}'`);
    await waitFor('VM to be deleted', vmState, (r) => r.length === 0, { retries: 36 });
    created.vm = false;

    step('delete subnet');
    await mutateWithRetry(`DELETE FROM google.compute.subnetworks WHERE subnetwork = '${subnetName}' AND project = '${project}' AND region = '${region}'`);
    await waitFor('subnet to be deleted', subnetState, (r) => r.length === 0);
    created.subnet = false;

    step('delete VPC network');
    await mutateWithRetry(`DELETE FROM google.compute.networks WHERE network = '${vpcName}' AND project = '${project}'`, { retries: 20 });
    await waitFor('VPC to be deleted', vpcState, (r) => r.length === 0);
    created.vpc = false;

    // -----------------------------------------------------------------------
    // GCS bucket CRUD
    // -----------------------------------------------------------------------

    step('create GCS bucket');
    mutate(`INSERT INTO google.storage.buckets(project, data__name, data__location, data__storageClass)
            SELECT '${project}', '${bucketName}', 'US', 'STANDARD'`);
    created.bucket = true;
    await waitFor('bucket to be created', bucketState, (r) => r.length === 1 && r[0].name === bucketName);

    step('read GCS bucket');
    const bucketRows = select(bucketState);
    if (bucketRows.length !== 1 || bucketRows[0].location !== 'US' || bucketRows[0].storageClass !== 'STANDARD') {
        fail('bucket read did not return expected location/storageClass');
    }

    // -----------------------------------------------------------------------
    // GCS object content CRUD (google.storage.objects_content)
    // text objects only - the specimen is a fictitious terraform.tfstate
    // -----------------------------------------------------------------------

    const objectName = 'env/terraform.tfstate';
    // object names containing '/' must be URL-encoded in the {object} path
    // parameter (applies to objects.get/delete and objects_content.download)
    const objectPathParam = encodeURIComponent(objectName);
    const tfstate = fs.readFileSync(path.join(__dirname, 'fixtures', 'terraform.tfstate'), 'utf8');
    // stackql string literals are MySQL-style: escape backslashes and quotes;
    // string() stops the parser converting valid-JSON content into an object
    const sqlString = (s) => `string('${s.replace(/\\/g, '\\\\').replace(/'/g, "''")}')`;
    const contentState = `SELECT contents FROM google.storage.objects_content WHERE bucket = '${bucketName}' AND object = '${objectPathParam}'`;
    // stackql 1.x (seen on v1.2.1028) drops a backslash that precedes a double
    // quote in a written string value - on any write, not just media (a compute
    // network description loses it too), and with the published provider as
    // well, so it is an engine defect rather than a provider one. The specimen
    // carries 10 of them (`provider[\"registry...\"]`). Tolerate exactly that
    // difference with a warning, fail on anything else; once the engine is
    // fixed the exact branch is taken and the warning disappears.
    const engineDropsEscapedQuote = (expected) => expected.replace(/\\"/g, '"');
    const contentCheck = (got, expected) => {
        if (got === expected) return 'exact';
        if (got === engineDropsEscapedQuote(expected)) return 'escaped-quote';
        return null;
    };
    const warnEscapedQuote = (expected) => console.log(`  !!! WARNING: content matches except for the ${(expected.match(/\\"/g) || []).length} `
        + `backslash(es) before a double quote, which the engine dropped on write (known stackql 1.x defect, not a provider issue)`);

    step(`write object content (INSERT ${objectName}, ${tfstate.length} bytes)`);
    mutate(`INSERT INTO google.storage.objects_content(bucket, name, data__contents) SELECT '${bucketName}', '${objectName}', ${sqlString(tfstate)}`);

    step('read object content back (byte-exact)');
    const contentRows = select(contentState, { quiet: true });
    const contentMatch = contentRows.length === 1 ? contentCheck(contentRows[0].contents, tfstate) : null;
    if (!contentMatch) {
        fail(`object content read mismatch: got ${contentRows.length} row(s), ${contentRows[0] ? String(contentRows[0].contents).length : 0} bytes vs ${tfstate.length} expected`);
    }
    if (contentMatch === 'exact') {
        console.log(`  <-- contents match specimen exactly (${tfstate.length} bytes)`);
    } else {
        warnEscapedQuote(tfstate);
    }
    const storedLength = contentMatch === 'exact' ? tfstate.length : engineDropsEscapedQuote(tfstate).length;

    step('read object metadata (objects.get must still work)');
    const metaRows = select(`SELECT name, size FROM google.storage.objects WHERE bucket = '${bucketName}' AND object = '${objectPathParam}'`);
    if (metaRows.length !== 1 || metaRows[0].name !== objectName || Number(metaRows[0].size) !== storedLength) {
        fail('object metadata read did not return expected name/size');
    }

    step('overwrite object content (REPLACE)');
    const tfstateReplaced = tfstate.replace('"serial": 42', '"serial": 43');
    mutate(`REPLACE google.storage.objects_content SET data__contents = ${sqlString(tfstateReplaced)} WHERE bucket = '${bucketName}' AND name = '${objectName}'`);
    const replacedRows = select(contentState, { quiet: true });
    const replacedMatch = replacedRows.length === 1 ? contentCheck(replacedRows[0].contents, tfstateReplaced) : null;
    if (!replacedMatch) {
        fail('replaced object content did not read back exactly');
    }
    if (replacedMatch === 'exact') {
        console.log(`  <-- replaced contents match exactly (serial 42 -> 43)`);
    } else {
        warnEscapedQuote(tfstateReplaced);
        console.log(`  <-- replaced contents otherwise match (serial 42 -> 43)`);
    }

    step('delete object (objects.delete must still work)');
    mutate(`DELETE FROM google.storage.objects WHERE bucket = '${bucketName}' AND object = '${objectPathParam}'`);
    await waitFor('object to be deleted', `SELECT name FROM google.storage.objects WHERE bucket = '${bucketName}'`, (r) => r.length === 0, { retries: 6, delay: 5 });

    step('update GCS bucket (labels)');
    mutate(`UPDATE google.storage.buckets SET data__labels = '{"provisioner": "stackql", "purpose": "smoke-test"}' WHERE bucket = '${bucketName}'`);
    await waitFor('bucket labels to be applied', bucketState, (r) => {
        if (r.length !== 1 || !r[0].labels) return false;
        const labels = typeof r[0].labels === 'string' ? JSON.parse(r[0].labels) : r[0].labels;
        return labels.provisioner === 'stackql' && labels.purpose === 'smoke-test';
    }, { retries: 6, delay: 5 });

    step('delete GCS bucket');
    mutate(`DELETE FROM google.storage.buckets WHERE bucket = '${bucketName}'`);
    await waitFor('bucket to be deleted', bucketState, (r) => r.length === 0, { retries: 6, delay: 5 });
    created.bucket = false;

    const mins = ((Date.now() - started) / 60000).toFixed(1);
    console.log(`\nPASS: google smoke test (${live ? 'live' : 'local'}) completed in ${mins} minutes`);
}

// best-effort cleanup of anything left behind on failure
async function cleanup() {
    console.log('\n=== cleanup (best effort) ===');
    if (created.vm) {
        mutate(`DELETE FROM google.compute.instances WHERE instance = '${vmName}' AND project = '${project}' AND zone = '${zone}'`, { allowErrors: true });
        await waitFor('VM to be deleted', vmState, (r) => r.length === 0, { retries: 36 }).catch(() => {});
    }
    if (created.subnet) {
        await mutateWithRetry(`DELETE FROM google.compute.subnetworks WHERE subnetwork = '${subnetName}' AND project = '${project}' AND region = '${region}'`).catch(() => {});
    }
    if (created.vpc) {
        await mutateWithRetry(`DELETE FROM google.compute.networks WHERE network = '${vpcName}' AND project = '${project}'`, { retries: 20 }).catch(() => {});
    }
    if (created.bucket) {
        // best-effort object cleanup first - bucket delete requires an empty bucket
        mutate(`DELETE FROM google.storage.objects WHERE bucket = '${bucketName}' AND object = '${encodeURIComponent('env/terraform.tfstate')}'`, { allowErrors: true });
        mutate(`DELETE FROM google.storage.buckets WHERE bucket = '${bucketName}'`, { allowErrors: true });
    }
    if (created.camelBodyBucket) {
        mutate(`DELETE FROM google.storage.buckets WHERE bucket = '${bucketName}-camelbody'`, { allowErrors: true });
    }
    if (created.snakeBodyBucket) {
        mutate(`DELETE FROM google.storage.buckets WHERE bucket = '${bucketName}-snakebody'`, { allowErrors: true });
    }
    if (created.envVpc) {
        await mutateWithRetry(`DELETE FROM google.compute.networks WHERE network = '${vpcName}-env' AND project = '${project}'`, { retries: 20 }).catch(() => {});
    }
}

main().catch(async (err) => {
    console.error(`\nsmoke test failed: ${err.message}`);
    process.exitCode = 1;
    await cleanup().catch(() => {});
});
