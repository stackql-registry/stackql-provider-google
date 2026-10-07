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
  // Render the engine's snake_case surface for the surfaces the engine actually
  // serves. Parameters alias on methods declaring request.nativeCasing, which
  // this generator emits; response columns and data__ body keys do NOT alias
  // today (stackql/any-sdk#131), so they stay wire-cased.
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