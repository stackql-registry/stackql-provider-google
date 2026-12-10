import { logger } from '../util/logging.js';
import { 
    createOrCleanDir, 
    removeProviderIndexFile,
    createDir, 
    writeFile 
} from '../util/filesystem.js';
import { 
    getCurrentDate,
    populateSecuritySchemes,
    replaceSchemaRefs,
    processParameters,
    populatePaths,
    addMediaMethods,
    generateStackQLResources,
    planProjectScope,
    applyProjectScopedServer,
} from '../helper/functions.js';
import {
    providerConfig
} from '../config/providers.js';
import * as path from 'path';
import fetch from 'node-fetch';
import * as yaml from 'js-yaml';
import fs from 'fs';

const baseOpenApiDoc = {
    openapi: '3.1.0', 
    info: {
        contact: {
            name: 'StackQL Studios',
            url: 'https://github.com/stackql/google-discovery-to-openapi',
            email: 'info@stackql.io'
        },
    }, 
    externalDocs: {}, 
    servers: [], 
    components: {},
    paths: {}
};

/*
*  provider index creation function
*/
async function generateProviderIndex(provider, servicesDir, providerDir, configObj, debug) {

    logger.info(`generating provider index for ${provider}...`);

    const version = 'v00.00.00000';
    const providerServices = {};

    const providerName = provider === 'googleapis.com' ? 'google' : provider;

    // Read all YAML files in the servicesDir directory
    const files = fs.readdirSync(servicesDir);

    for (const file of files) {
        try {			
            debug ? logger.debug(`processing: ${file}`) : null;
            if (path.extname(file) === '.yaml') {
                const filePath = path.join(servicesDir, file);
                const fileContent = fs.readFileSync(filePath, 'utf8');
                const apiSpec = yaml.load(fileContent);
    
                const serviceName = path.basename(file, '.yaml');
                const info = apiSpec.info;
    
                providerServices[serviceName] = {
                    id: `${serviceName}:${version}`,
                    name: serviceName,
                    preferred: true,
                    service: {
                        $ref: `${provider}/${version}/services/${serviceName}.yaml`
                    },
                    title: info.title,
                    version: version,
                    description: info.description,
                };
            }
        } catch (err) {
            logger.error(`Error processing file ${file}: ${err.message}`);
        }
    }

    const providerYaml = {
        id: providerName,
        name: providerName,
        version: version,
        providerServices: providerServices,
        config: configObj
    };

    // Ensure the provider directory exists
    if (!fs.existsSync(providerDir)) {
        debug ? logger.debug(`${providerDir} does not exist, creating...`) : null;
        fs.mkdirSync(providerDir, { recursive: true });
    }

    // Write the provider YAML to the provider.yaml file
    const outputFilePath = path.join(providerDir, 'provider.yaml');
    debug ? logger.debug(`writing file to: ${outputFilePath}...`) : null;
    await writeFile(outputFilePath, yaml.dump(providerYaml, { sortKeys: true }), debug);
    debug ? logger.debug(`provider index generated at: ${outputFilePath}`) : null;
}

/*
*  service processing function
*/
async function processService(provider, serviceName, serviceData, serviceDir, debug){
    try {

        // init openapi doc
        let openApiDoc = baseOpenApiDoc;

        // populate service info
        debug ? logger.debug('populating service info...') : null;
        openApiDoc['info']['title'] = serviceData.title;
        openApiDoc['info']['description'] = serviceData.description;
        openApiDoc['info']['version'] = serviceData.version;
        openApiDoc['info']['x-discovery-doc-revision'] = serviceData.revision; 
        openApiDoc['info']['x-generated-date'] = getCurrentDate();

        // populate external docs
        debug ? logger.debug('populating external docs..') : null;
        openApiDoc['externalDocs']['url'] = serviceData.documentationLink;

        // populate servers
        debug ? logger.debug('populating servers..') : null;
        let serverUrl = `${serviceData.rootUrl}${serviceData.servicePath}`;
        if(serverUrl.endsWith('/')){
            serverUrl = serverUrl.slice(0, -1);
        }
        openApiDoc['servers'] = [];
        openApiDoc['servers'].push({'url': serverUrl});        
        
        // populate securitySchemes
        debug ? logger.debug('populating securitySchemes..') : null;
        
        if(serviceData.auth){
            openApiDoc['components']['securitySchemes'] = populateSecuritySchemes(serviceData.auth);
            // console.log(serviceData.auth);
        }
    
        // populate schemas
        debug ? logger.debug('populating schemas..') : null;
        openApiDoc['components']['schemas'] = replaceSchemaRefs(serviceData.schemas);

        // populate parameters
        debug ? logger.debug('populating parameters..') : null;
        let paramRefList = [];
        if(serviceData.parameters){
            const [paramsObj, retParamsRefList] = processParameters(serviceData.parameters);
            paramRefList = retParamsRefList;
            openApiDoc['components']['parameters'] = paramsObj;
        }

        // populate paths (most of the action happens here)
        debug ? logger.debug('populating paths..') : null;
        openApiDoc['paths'] = populatePaths({}, serviceData.resources, paramRefList, debug);

        // synthesise media (object content) download/upload methods where
        // allowlisted (see config/media.js - storage only)
        debug ? logger.debug('adding media methods..') : null;
        openApiDoc = addMediaMethods(openApiDoc, serviceData, serviceName, debug);

        // remove problematic operations
        debug ? logger.debug('removing problem paths..') : null;
        const pathsToRemove = [
            '/v1alpha/projects/{projectsId}/locations/{locationsId}/integrations/{integrationsId}:executeEvent'
        ];

        pathsToRemove.forEach(path => {
            delete openApiDoc['paths'][path];
        });

        // decide the GOOGLE_PROJECT hoist (googleapis.com only - see
        // config/projectscope.js) before tagging resources: method routing
        // depends on which paths lose the project parameter, and tagging adds
        // the paths that must keep it (plan.keepPinned)
        const scopePlan = provider === 'googleapis.com' ? planProjectScope(openApiDoc, serviceName, debug) : null;

        // add stackql resources
        debug ? logger.debug('adding stackQL resources...') : null;
        openApiDoc = generateStackQLResources(provider, openApiDoc, serviceName, debug, scopePlan);

        // hoist the dominant projects/{...} path prefix into the server URL as
        // a GOOGLE_PROJECT-resolved variable. Runs last, rewriting the method
        // operation $refs to follow the rebased path keys
        if (scopePlan) {
            debug ? logger.debug('applying project scoped server..') : null;
            openApiDoc = applyProjectScopedServer(openApiDoc, serviceName, debug, scopePlan);
        }

        // write out openapi doc as yaml - sortKeys makes output reproducible:
        // discovery docs are served with nondeterministic JSON key order, so
        // without sorting every regeneration reorders schemas/paths and
        // registry publish diffs are unreviewable. Order-significant data
        // (sqlVerbs routing precedence, parameter lists) lives in arrays,
        // which sortKeys does not touch
        const openApiDocYaml = yaml.dump(openApiDoc, { sortKeys: true });
        await writeFile(path.join(serviceDir, `${serviceName}.yaml`), openApiDocYaml, debug);

        return
    } catch (err) {
        logger.error(err);
        process.exit(1);
    }
}

/*
*  main routine
*/
export async function generateSpecs(options, rootDir) {
    const debug = options.debug;
    const preferred = options.preferred;
    let outputDir = options.output;
    const provider = options.provider;

    logger.info(`generate called for ${provider}...`);
    debug ? logger.debug({rootDir: rootDir, ...options}) : null;

    // make sure provider is supported
    if(![
        'googleapis.com',
        'firebase',
        'googleworkspace',
        'googleadmin'
    ].includes(provider)){
        logger.error('invalid service specified, exiting...');
        return;
    }

    // get output directory
    if(outputDir.startsWith('/') || outputDir.startsWith('C:\\')){
        debug ? logger.debug('absolute path supplied for output directory') : null;
    } else {
        outputDir = path.join(rootDir, outputDir, 'src');
    }
    logger.info(`output directory: ${outputDir}`);
    
    // create spec directory
    const providerDir = path.join(outputDir, provider, 'v00.00.00000'); 
    let servicesDir = path.join(providerDir, 'services');
    createOrCleanDir(servicesDir, debug);
    removeProviderIndexFile(providerDir, debug);

    // 
    // get service list
    //
    let services = [];

    if('includedServiceData' in providerConfig[provider]){
        // explict service list
        services = providerConfig[provider]['includedServiceData'];
    } else {
        // get all services from `rootDiscoveryUrl`
        logger.info(`Getting data from ${providerConfig[provider]['rootDiscoveryUrl']}...`);
        const rootResp = await fetch(providerConfig[provider]['rootDiscoveryUrl']);
        const rootData = await rootResp.json();
        
        // filter out `excludedServices` if any
        services = rootData.items.filter(item => 
            !providerConfig[provider]['excludedServices'].includes(item.name)
        );

        // Filter out services matching excludedServiceNamePattern if it exists
        if ('excludedServiceNamePattern' in providerConfig[provider]) {
        const regex = new RegExp(providerConfig[provider]['excludedServiceNamePattern']);
        services = services.filter(service => !regex.test(service.name));
        }

        // add `additionalServiceData` if any. An entry fills a gap: once the
        // root document lists a service of that name again, the root wins -
        // unless the root's entry is excluded, which is how an entry replaces
        // it (iam: the root's preferred version is excluded, v1 is supplied)
        const excludedNames = providerConfig[provider]['excludedServices'] || [];
        const listedNames = new Set(services.map(service => service.name).filter(name => !excludedNames.includes(name)));
        services = services.concat(providerConfig[provider]['additionalServiceData']
            .filter(service => !listedNames.has(service.name)));

        // if `includedServiceNames` or `includedServiceNamePattern` filter out all except these
        if('includedServiceNames' in providerConfig[provider] 
            || 'includedServiceNamePattern' in providerConfig[provider]
        ){
            services = services.filter(service => {
                let byName = false;
                let byPattern = false;

                if (providerConfig[provider]['includedServiceNames']) {
                    byName = providerConfig[provider]['includedServiceNames'].includes(service.name);
                }

                if (providerConfig[provider]['includedServiceNamePattern']) {
                    const regex = new RegExp(providerConfig[provider]['includedServiceNamePattern']);
                    byPattern = regex.test(service.name);
                }

                return byName || byPattern;
            });
        }
    }
    
    logger.info(`processing: ${services.length} services...`);
    debug ? logger.debug(`services to be processed:`) : null;
    if(debug){
        services.forEach(service => {
            logger.debug(service.name);
        });
    }

    const failedServices = [];

    for(let service of services){
        try {
            logger.info(`checking ${service.name}...`);

            // get service data (retry transient failures, skip services with dead
            // discovery endpoints - google retires APIs without removing them from
            // the root discovery document)
            logger.info(`fetching service data from ${service.discoveryRestUrl}...`);
            let svcData;
            // DISCOVERY_CACHE_DIR (development only): reuse service discovery
            // docs saved by an earlier run, and save the ones fetched now, so
            // generator changes can be compared on identical input without
            // refetching ~190 documents. Delete the folder to pick up upstream
            // changes again
            const cacheDir = process.env.DISCOVERY_CACHE_DIR;
            const cacheFile = cacheDir ? path.join(cacheDir, `${provider}-${service.name}-${service.version}.json`) : null;
            if (cacheFile && fs.existsSync(cacheFile)) {
                svcData = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));
            }
            const maxAttempts = 3;
            for (let attempt = 1; !svcData && attempt <= maxAttempts; attempt++) {
                try {
                    const svcResp = await fetch(service.discoveryRestUrl);
                    const responseText = await svcResp.text();

                    // Write to file if debugging
                    if (debug) {
                        await writeFile(path.join(rootDir, 'svcResp.tmp'), responseText, debug);
                    }

                    if (!svcResp.ok) {
                        throw new Error(`HTTP ${svcResp.status} from discovery endpoint`);
                    }

                    // Parse the text as JSON
                    svcData = JSON.parse(responseText);
                    if (cacheFile) {
                        fs.mkdirSync(cacheDir, { recursive: true });
                        fs.writeFileSync(cacheFile, responseText);
                    }
                    break;
                } catch (fetchErr) {
                    if (attempt === maxAttempts) {
                        throw Object.assign(new Error(`failed to fetch/parse discovery doc: ${fetchErr.message}`), { isFetchError: true });
                    }
                    logger.warn(`attempt ${attempt} failed for ${service.name} (${fetchErr.message}), retrying...`);
                    await new Promise(resolve => setTimeout(resolve, 2000 * attempt));
                }
            }

            // check if svcData.auth.oauth2.scopes includes any key
            if(svcData['auth'] && svcData['auth']['oauth2'] && svcData['auth']['oauth2']['scopes']
                && Object.keys(svcData['auth']['oauth2']['scopes']).length > 0
            ){
                logger.info('Checking OAuth scopes...');
                if (providerConfig[provider]['requiredScopes'].some(requiredScope => 
                    Object.keys(svcData.auth.oauth2.scopes).includes(requiredScope))) {
                    const serviceName = (() => {
                        if (providerConfig[provider]['serviceNameMap'] && 
                            providerConfig[provider]['serviceNameMap'][service.name]) {
                            return providerConfig[provider]['serviceNameMap'][service.name];
                        }
                        return service.name;
                    })();
                    logger.info(`-------------------------------------------------------`);
                    logger.info(`processing service ${service.name} as ${serviceName}...`);
                    logger.info(`-------------------------------------------------------`);
                    await processService(provider, serviceName, svcData, servicesDir, debug);
                } else {
                    logger.info(`service ${service.name} does not have required scope, skipping...`);
                }
            } else {
                logger.info(`service ${service.name} has no auth, skipping...`);
            }

        } catch (err) {
            if (err.isFetchError) {
                logger.warn(`skipping ${service.name}: ${err.message}`);
                failedServices.push(service.name);
                continue;
            }
            logger.error(err);
            process.exit(1);
        }
    }

    if (failedServices.length > 0) {
        logger.warn(`services skipped due to discovery doc failures: ${failedServices.join(', ')}`);
    }

    // add provider.yaml file
    await generateProviderIndex(provider, servicesDir, providerDir, providerConfig[provider]['configObj'], debug);

    const runtime = Math.round(process.uptime() * 100) / 100;
    logger.info(`generate completed in ${runtime}s. ${services.length} services processed, ${failedServices.length} skipped.`);
 
}
