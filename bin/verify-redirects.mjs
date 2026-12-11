#!/usr/bin/env node
/*
 * Checks a site's Netlify redirects (static/_redirects) against its generated
 * docs: every rule that targets a docs page must point at a page that exists,
 * so a refresh that renames or drops a resource again cannot leave a redirect
 * to a 404. A rule whose source is a page again is reported but not fatal -
 * Netlify serves the page and never applies the rule, so it is only stale.
 *
 * Usage: node bin/verify-redirects.mjs <site-dir> [<site-dir> ...]
 */

import * as fs from 'fs';
import * as path from 'path';

const sites = process.argv.slice(2);
if (sites.length === 0) {
    console.error('usage: node bin/verify-redirects.mjs <site-dir> [...]');
    process.exit(1);
}

// docs are mounted at the site root: /services/x/y/ is docs/services/x/y/index.md (or .mdx, or y.md)
function pageExists(docsDir, urlPath) {
    const rel = urlPath.replace(/^\/+|\/+$/g, '');
    const base = path.join(docsDir, ...rel.split('/'));
    return ['index.md', 'index.mdx'].some(f => fs.existsSync(path.join(base, f)))
        || ['.md', '.mdx'].some(ext => fs.existsSync(base + ext));
}

let failed = false;
for (const site of sites) {
    const file = path.join(site, 'static', '_redirects');
    if (!fs.existsSync(file)) continue;
    const docsDir = path.join(site, 'docs');
    const broken = [];
    const stale = [];
    let rules = 0;
    for (const [i, raw] of fs.readFileSync(file, 'utf8').split(/\r?\n/).entries()) {
        const line = raw.trim();
        if (!line || line.startsWith('#')) continue;
        const [from, to] = line.split(/\s+/);
        rules++;
        if (to?.startsWith('/') && !to.includes('*') && !to.includes(':') && !pageExists(docsDir, to)) {
            broken.push(`  ${file}:${i + 1} - target ${to} has no page`);
        }
        if (from && !from.includes('*') && !from.includes(':') && pageExists(docsDir, from)) {
            stale.push(`  ${file}:${i + 1} - source ${from} is a page again, the rule never applies`);
        }
    }
    if (stale.length > 0) console.warn(`verify-redirects: ${stale.length} stale rule(s):\n${stale.join('\n')}`);
    if (broken.length > 0) {
        console.error(`verify-redirects: ${broken.length} of ${rules} rule(s) FAILED:\n${broken.join('\n')}`);
        failed = true;
    } else {
        console.log(`verify-redirects: all ${rules} rule(s) in ${file} point at existing pages`);
    }
}
process.exit(failed ? 1 : 0);
