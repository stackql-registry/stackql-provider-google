#!/usr/bin/env node

import { docgen } from '@stackql/provider-utils';

async function generateDocs() {
  // Get command line arguments
  const args = process.argv.slice(2);
  const getArg = (flag) => {
    const index = args.indexOf(flag);
    return index !== -1 ? args[index + 1] : null;
  };

  const providerName = getArg('--provider-name');
  const providerDir = getArg('--provider-dir');
  const outputDir = getArg('--output-dir');
  const providerDataDir = getArg('--provider-data-dir');
  const sourceProject = getArg('--source-project');
  // comma separated subset of fields,params,body: the surfaces rendered with
  // the engine's snake_case aliases (see the Makefile docs-* targets)
  const snakeCaseSurfaces = getArg('--snake-case-aliases');

  if (!providerName || !providerDir || !outputDir || !providerDataDir) {
    console.error('Error: Missing required arguments');
    console.error('Usage: node generate-docs.mjs --provider-name NAME --provider-dir DIR --output-dir DIR --provider-data-dir DIR');
    process.exit(1);
  }

  try {
    console.log(`Generating docs for provider: ${providerName}`);
    console.log(`Provider directory: ${providerDir}`);
    console.log(`Output directory: ${outputDir}`);
    console.log(`Provider data directory: ${providerDataDir}`);

    const result = await docgen.generateDocs({
      providerName,
      providerDir,
      outputDir,
      providerDataDir,
      sourceProject,
      ...(snakeCaseSurfaces
        ? { snakeCaseAliases: Object.fromEntries(
            ['fields', 'params', 'body'].map(k => [k, snakeCaseSurfaces.split(',').map(v => v.trim()).includes(k)])) }
        : {}),
    });
    
    console.log('Documentation generated successfully:', result);
  } catch (error) {
    console.error('Error generating documentation:', error);
    process.exit(1);
  }
}

generateDocs();