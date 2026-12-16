---
title: google
hide_title: false
hide_table_of_contents: false
keywords:
  - google
  - google cloud platform
  - stackql
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: Query, deploy and manage Google Cloud Platform resources using SQL
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
id: 'provider-intro'
softwareApplication: true

---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';

Cloud services from Google.

:::info[Provider Summary] 

total services: __189__  
total resources: __2405__  
source project: __[stackql-provider-google](https://github.com/stackql-registry/stackql-provider-google)__  

:::

See also:   
[[` SHOW `]](https://stackql.io/docs/language-spec/show) [[` DESCRIBE `]](https://stackql.io/docs/language-spec/describe)  [[` REGISTRY `]](https://stackql.io/docs/language-spec/registry)
* * * 

## Installation

To pull the latest version of the `google` provider, run the following command:  

```bash
REGISTRY PULL google;
```
> To view previous provider versions or to pull a specific provider version, see [here](https://stackql.io/docs/language-spec/registry).  

## Authentication


The following authentication methods are supported:
- <CopyableCode code="service_account" />
- <CopyableCode code="interactive" /> for running interactive queries from Cloud Shell or other machines where the user is authenticated using <CopyableCode code="gcloud auth login" />

> for more information on creating service accounts and key files, see [Service accounts overview](https://cloud.google.com/iam/docs/service-account-overview).

### Service Account Environment Variable (default)

The following system environment variable is used by default:  

- <CopyableCode code="GOOGLE_CREDENTIALS" /> - contents of the <code>google</code> service account key json file.  This variable is sourced at runtime (from the local machine using <code>export GOOGLE_CREDENTIALS=cat creds/my-sa-key.json</code> for example or as a CI variable/secret).

This variable is sourced at runtime (from the local machine using `export GOOGLE_CREDENTIALS=$(cat creds/my-sa-key.json)` for example or as a CI variable/secret).

<details>

<summary>Specifying the service account key file location directly</summary>

You can specify the path to the service account key file without using the default environment variable by using the <CopyableCode code="--auth" /> flag of the <code>stackql</code> program.  For example:  

```bash
AUTH='{ "google": { "type": "service_account",  "credentialsfilepath": "creds/sa-key.json" }}'
stackql shell --auth="${AUTH}"
```

or using PowerShell:  

```powershell
$Auth = "{ 'google': { 'type': 'service_account',  'credentialsfilepath': 'creds/sa-key.json' }}"
stackql.exe shell --auth=$Auth
```

</details>

### Interactive Authentication
When you are using Google Cloud Shell or on a machine where you have authenticated using <CopyableCode code="gcloud auth login" />, you can then use the following authentication method:   

```bash
AUTH='{ "google": { "type": "interactive" }}'
stackql shell --auth="${AUTH}"
```

or using PowerShell:  

```powershell
$Auth = "{ 'google': { 'type': 'interactive' }}"
stackql.exe shell --auth=$Auth
```

## Default project

Most services in this provider are project scoped, and the project is read from the <CopyableCode code="GOOGLE_PROJECT" /> environment variable when it is set:

```bash
export GOOGLE_PROJECT=my-project
```

```sql
-- no WHERE clause needed for the project
SELECT name, status, zone FROM google.compute.instances;
```

The project is still an ordinary parameter, so an explicit value always wins over the environment:

```sql
SELECT name, status, zone FROM google.compute.instances
WHERE project = 'my-other-project';
```

With <CopyableCode code="GOOGLE_PROJECT" /> unset the project must be supplied. The parameter is named <CopyableCode code="project" /> or <CopyableCode code="projectsId" /> depending on the service - `SHOW METHODS IN google.<service>.<resource>` reports which.

> Services addressed mainly at the organization or folder level - <CopyableCode code="storage" />, <CopyableCode code="logging" />, <CopyableCode code="cloudresourcemanager" />, <CopyableCode code="securitycenter" />, <CopyableCode code="appengine" /> and others - are not covered by <CopyableCode code="GOOGLE_PROJECT" />; supply the project on those queries as usual. Within a covered service, methods that address an organization or folder rather than a project take their own parameters, and the few that share their inputs with such a method keep the project as an explicit parameter.

## One resource, every scope

Where Google exposes the same thing at several scopes - organization, folder, project, billing account, or global, regional and zonal - this provider presents one resource, and the keys in the `WHERE` clause choose the operation. The IAM role bindings of any container in the hierarchy:

```sql
SELECT role, members FROM google.cloudresourcemanager.iam_policies
WHERE organizationsId = '123456789012';

SELECT role, members FROM google.cloudresourcemanager.iam_policies
WHERE foldersId = '345678901234';

SELECT role, members FROM google.cloudresourcemanager.iam_policies
WHERE projectsId = 'my-project';
```

`SHOW METHODS IN google.<service>.<resource>` lists every operation behind a resource with the parameters it requires.

## Parameter casing

Parameters accept a `snake_case` alias as well as the API's native name, so both of these work and issue the identical request:

```sql
SELECT name FROM google.storage.buckets WHERE project = 'my-project' AND max_results = 2;
SELECT name FROM google.storage.buckets WHERE project = 'my-project' AND maxResults = 2;
```

The native name is matched first and an alias never shadows a real parameter, so existing queries are unaffected. Columns returned by `SELECT` and `DESCRIBE` keep the API's native casing (for example <CopyableCode code="storageClass" />). Request body fields are documented in the native casing (<CopyableCode code="data__storageClass" />), which works on every stackql release; stackql 1.x also accepts the snake spelling (<CopyableCode code="data__storage_class" />).

## Example Queries

Try the following queries using `stackql shell`, or run them from a script or CI pipeline with `stackql exec`.

### Compute inventory

All virtual machines in a project across every zone, with their state:

```sql
SELECT
  name,
  status,
  machineType,
  zone
FROM google.compute.instances
WHERE project = 'my-project';
```

Instance counts by status - a one-line capacity/spend sanity check:

```sql
SELECT status, count(*) AS instances
FROM google.compute.instances
WHERE project = 'my-project'
GROUP BY status;
```

### Open firewall audit

Ingress rules open to the entire internet, and what they allow:

```sql
SELECT
  name,
  direction,
  sourceRanges,
  allowed
FROM google.compute.firewalls
WHERE project = 'my-project'
AND sourceRanges LIKE '%0.0.0.0/0%';
```

### Storage bucket estate

Buckets by age, with location and storage class:

```sql
SELECT
  name,
  location,
  storageClass,
  timeCreated
FROM google.storage.buckets
WHERE project = 'my-project'
ORDER BY timeCreated DESC;
```

### Service accounts

Every service account in the project - review this list regularly:

```sql
SELECT
  email,
  displayName,
  disabled
FROM google.iam.service_accounts
WHERE projectsId = 'my-project';
```

### Enabled APIs

Which services are switched on in the project (filtered server-side):

```sql
SELECT
  json_extract(config, '$.name') AS api,
  state
FROM google.serviceusage.services
WHERE parent = 'my-project'
AND parentType = 'projects'
AND filter = 'state:ENABLED';
```

### Project metadata

```sql
SELECT projectId, displayName, state
FROM google.cloudresourcemanager.projects
WHERE projectsId = 'my-project';
```

### Walking the resource hierarchy

Recursive CTEs (stackql v1.2.1028 and later) walk the organization, folder and project tree to any depth. The anchor seeds the walk with the organization - seed it with `'folders/<folder id>'` instead to cover one subtree - and each iteration joins the next level of folders, until an iteration finds no new folders.

The folder tree of an organization:

```sql
SET org_id = '123456789012';

WITH RECURSIVE folder_tree(name, path, depth) AS (
  SELECT 'organizations/' || $org_id AS name, 'organizations/' || $org_id AS path, 0 AS depth
  UNION ALL
  SELECT f.name, t.path || ' / ' || f.displayName, t.depth + 1
  FROM folder_tree AS t
  JOIN google.cloudresourcemanager.folders AS f ON f.parent = t.name
)
SELECT depth, name, path
FROM folder_tree
ORDER BY path;
```

Every project in the organization, with the folder it sits in:

```sql
SET org_id = '123456789012';

WITH RECURSIVE containers(name, display_name, depth) AS (
  SELECT 'organizations/' || $org_id AS name, 'organization' AS display_name, 0 AS depth
  UNION ALL
  SELECT f.name, f.displayName, c.depth + 1
  FROM containers AS c
  JOIN google.cloudresourcemanager.folders AS f ON f.parent = c.name
)
SELECT c.depth, c.display_name AS container, p.projectId, p.state
FROM containers AS c
JOIN google.cloudresourcemanager.projects AS p ON p.parent = c.name
ORDER BY c.depth, c.display_name, p.projectId;
```

Every Cloud Storage bucket in the organization, at any folder depth:

```sql
SET org_id = '123456789012';

WITH RECURSIVE containers(parent_name) AS (
  SELECT 'organizations/' || $org_id AS parent_name
  UNION
  SELECT f.name
  FROM containers AS c
  JOIN google.cloudresourcemanager.folders AS f ON f.parent = c.parent_name
), project_inventory AS (
  SELECT c.parent_name, p.projectId
  FROM containers AS c
  JOIN google.cloudresourcemanager.projects AS p ON p.parent = c.parent_name
)
SELECT p.parent_name, p.projectId, b.name AS bucket_name, b.location AS bucket_location
FROM project_inventory AS p
JOIN google.storage.buckets AS b ON b.project = p.projectId;
```

The walk needs `resourcemanager.folders.list` and `resourcemanager.projects.list` on the organization. See [Recursive CTEs](https://stackql.io/language-spec/with#recursive-ctes) for the full rules, including the iteration and row limits.

### Provision, mutate and tear down

Mutations use the same SQL grammar - `INSERT` creates a resource, `UPDATE` patches it, `EXEC` invokes lifecycle methods and `DELETE` removes it. A bucket end to end:

```sql
-- create
INSERT INTO google.storage.buckets (project, data__name, data__location, data__storageClass)
SELECT 'my-project', 'my-unique-bucket-name', 'US', 'STANDARD';

-- label it
UPDATE google.storage.buckets
SET data__labels = '{"env": "dev", "provisioner": "stackql"}'
WHERE bucket = 'my-unique-bucket-name';

-- remove it
DELETE FROM google.storage.buckets
WHERE bucket = 'my-unique-bucket-name';
```

Lifecycle operations, like stopping and starting a VM, are invoked with `EXEC`:

```sql
EXEC google.compute.instances.stop
  @instance = 'my-vm', @project = 'my-project', @zone = 'us-central1-a';

EXEC google.compute.instances.start
  @instance = 'my-vm', @project = 'my-project', @zone = 'us-central1-a';
```


## Services
<div class="row">
<div class="providerDocColumn">
<a href="/services/accessapproval/">accessapproval</a><br />
<a href="/services/accesscontextmanager/">accesscontextmanager</a><br />
<a href="/services/addressvalidation/">addressvalidation</a><br />
<a href="/services/advisorynotifications/">advisorynotifications</a><br />
<a href="/services/agentidentity/">agentidentity</a><br />
<a href="/services/agentidentitycredentials/">agentidentitycredentials</a><br />
<a href="/services/agentregistry/">agentregistry</a><br />
<a href="/services/aiplatform/">aiplatform</a><br />
<a href="/services/airquality/">airquality</a><br />
<a href="/services/alloydb/">alloydb</a><br />
<a href="/services/analyticshub/">analyticshub</a><br />
<a href="/services/apigateway/">apigateway</a><br />
<a href="/services/apigee/">apigee</a><br />
<a href="/services/apihub/">apihub</a><br />
<a href="/services/apikeys/">apikeys</a><br />
<a href="/services/apim/">apim</a><br />
<a href="/services/appengine/">appengine</a><br />
<a href="/services/apphub/">apphub</a><br />
<a href="/services/areainsights/">areainsights</a><br />
<a href="/services/artifactregistry/">artifactregistry</a><br />
<a href="/services/assuredworkloads/">assuredworkloads</a><br />
<a href="/services/auditmanager/">auditmanager</a><br />
<a href="/services/backupdr/">backupdr</a><br />
<a href="/services/baremetalsolution/">baremetalsolution</a><br />
<a href="/services/batch/">batch</a><br />
<a href="/services/beyondcorp/">beyondcorp</a><br />
<a href="/services/biglake/">biglake</a><br />
<a href="/services/bigquery/">bigquery</a><br />
<a href="/services/bigqueryconnection/">bigqueryconnection</a><br />
<a href="/services/bigquerydatapolicy/">bigquerydatapolicy</a><br />
<a href="/services/bigquerydatatransfer/">bigquerydatatransfer</a><br />
<a href="/services/bigqueryreservation/">bigqueryreservation</a><br />
<a href="/services/bigtableadmin/">bigtableadmin</a><br />
<a href="/services/billingbudgets/">billingbudgets</a><br />
<a href="/services/binaryauthorization/">binaryauthorization</a><br />
<a href="/services/blockchainnodeengine/">blockchainnodeengine</a><br />
<a href="/services/certificatemanager/">certificatemanager</a><br />
<a href="/services/ces/">ces</a><br />
<a href="/services/cloudasset/">cloudasset</a><br />
<a href="/services/cloudbilling/">cloudbilling</a><br />
<a href="/services/cloudbuild/">cloudbuild</a><br />
<a href="/services/cloudcommerceprocurement/">cloudcommerceprocurement</a><br />
<a href="/services/cloudcontrolspartner/">cloudcontrolspartner</a><br />
<a href="/services/clouddeploy/">clouddeploy</a><br />
<a href="/services/clouderrorreporting/">clouderrorreporting</a><br />
<a href="/services/cloudfunctions/">cloudfunctions</a><br />
<a href="/services/cloudidentity/">cloudidentity</a><br />
<a href="/services/cloudkms/">cloudkms</a><br />
<a href="/services/cloudlocationfinder/">cloudlocationfinder</a><br />
<a href="/services/cloudnumberregistry/">cloudnumberregistry</a><br />
<a href="/services/cloudprofiler/">cloudprofiler</a><br />
<a href="/services/cloudresourcemanager/">cloudresourcemanager</a><br />
<a href="/services/cloudscheduler/">cloudscheduler</a><br />
<a href="/services/cloudshell/">cloudshell</a><br />
<a href="/services/cloudsupport/">cloudsupport</a><br />
<a href="/services/cloudtasks/">cloudtasks</a><br />
<a href="/services/cloudtrace/">cloudtrace</a><br />
<a href="/services/composer/">composer</a><br />
<a href="/services/compute/">compute</a><br />
<a href="/services/config/">config</a><br />
<a href="/services/connectors/">connectors</a><br />
<a href="/services/contactcenteraiplatform/">contactcenteraiplatform</a><br />
<a href="/services/contactcenterinsights/">contactcenterinsights</a><br />
<a href="/services/container/">container</a><br />
<a href="/services/containeranalysis/">containeranalysis</a><br />
<a href="/services/databasecenter/">databasecenter</a><br />
<a href="/services/datacatalog/">datacatalog</a><br />
<a href="/services/dataflow/">dataflow</a><br />
<a href="/services/dataform/">dataform</a><br />
<a href="/services/datafusion/">datafusion</a><br />
<a href="/services/datalineage/">datalineage</a><br />
<a href="/services/datamigration/">datamigration</a><br />
<a href="/services/datapipelines/">datapipelines</a><br />
<a href="/services/dataplex/">dataplex</a><br />
<a href="/services/dataproc/">dataproc</a><br />
<a href="/services/datastore/">datastore</a><br />
<a href="/services/datastream/">datastream</a><br />
<a href="/services/deepreview/">deepreview</a><br />
<a href="/services/deploymentmanager/">deploymentmanager</a><br />
<a href="/services/developerconnect/">developerconnect</a><br />
<a href="/services/developerknowledge/">developerknowledge</a><br />
<a href="/services/devicerun/">devicerun</a><br />
<a href="/services/dialogflow/">dialogflow</a><br />
<a href="/services/discoveryengine/">discoveryengine</a><br />
<a href="/services/dlp/">dlp</a><br />
<a href="/services/dns/">dns</a><br />
<a href="/services/documentai/">documentai</a><br />
<a href="/services/domains/">domains</a><br />
<a href="/services/essentialcontacts/">essentialcontacts</a><br />
<a href="/services/eventarc/">eventarc</a><br />
<a href="/services/file/">file</a><br />
<a href="/services/firestore/">firestore</a><br />
<a href="/services/ftp/">ftp</a><br />
<a href="/services/geminicloudassist/">geminicloudassist</a><br />
<a href="/services/gkebackup/">gkebackup</a><br />
</div>
<div class="providerDocColumn">
<a href="/services/gkehub/">gkehub</a><br />
<a href="/services/gkeonprem/">gkeonprem</a><br />
<a href="/services/health/">health</a><br />
<a href="/services/healthcare/">healthcare</a><br />
<a href="/services/hypercomputecluster/">hypercomputecluster</a><br />
<a href="/services/iam/">iam</a><br />
<a href="/services/iamcredentials/">iamcredentials</a><br />
<a href="/services/iamv2/">iamv2</a><br />
<a href="/services/iamv2beta/">iamv2beta</a><br />
<a href="/services/iap/">iap</a><br />
<a href="/services/identitytoolkit/">identitytoolkit</a><br />
<a href="/services/ids/">ids</a><br />
<a href="/services/integrations/">integrations</a><br />
<a href="/services/jobs/">jobs</a><br />
<a href="/services/kmsinventory/">kmsinventory</a><br />
<a href="/services/language/">language</a><br />
<a href="/services/libraryagent/">libraryagent</a><br />
<a href="/services/logging/">logging</a><br />
<a href="/services/looker/">looker</a><br />
<a href="/services/managedidentities/">managedidentities</a><br />
<a href="/services/managedkafka/">managedkafka</a><br />
<a href="/services/memcache/">memcache</a><br />
<a href="/services/metastore/">metastore</a><br />
<a href="/services/migrationcenter/">migrationcenter</a><br />
<a href="/services/ml/">ml</a><br />
<a href="/services/monitoring/">monitoring</a><br />
<a href="/services/netapp/">netapp</a><br />
<a href="/services/networkconnectivity/">networkconnectivity</a><br />
<a href="/services/networkmanagement/">networkmanagement</a><br />
<a href="/services/networksecurity/">networksecurity</a><br />
<a href="/services/networkservices/">networkservices</a><br />
<a href="/services/notebooks/">notebooks</a><br />
<a href="/services/observability/">observability</a><br />
<a href="/services/ondemandscanning/">ondemandscanning</a><br />
<a href="/services/oracledatabase/">oracledatabase</a><br />
<a href="/services/orgpolicy/">orgpolicy</a><br />
<a href="/services/osconfig/">osconfig</a><br />
<a href="/services/oslogin/">oslogin</a><br />
<a href="/services/parallelstore/">parallelstore</a><br />
<a href="/services/parametermanager/">parametermanager</a><br />
<a href="/services/places/">places</a><br />
<a href="/services/policyanalyzer/">policyanalyzer</a><br />
<a href="/services/policysimulator/">policysimulator</a><br />
<a href="/services/policytroubleshooter/">policytroubleshooter</a><br />
<a href="/services/pollen/">pollen</a><br />
<a href="/services/privateca/">privateca</a><br />
<a href="/services/prod_tt_sasportal/">prod_tt_sasportal</a><br />
<a href="/services/publicca/">publicca</a><br />
<a href="/services/pubsub/">pubsub</a><br />
<a href="/services/pubsublite/">pubsublite</a><br />
<a href="/services/recaptchaenterprise/">recaptchaenterprise</a><br />
<a href="/services/recommendationengine/">recommendationengine</a><br />
<a href="/services/recommender/">recommender</a><br />
<a href="/services/redis/">redis</a><br />
<a href="/services/retail/">retail</a><br />
<a href="/services/run/">run</a><br />
<a href="/services/runtimeconfig/">runtimeconfig</a><br />
<a href="/services/saasservicemgmt/">saasservicemgmt</a><br />
<a href="/services/sasportal/">sasportal</a><br />
<a href="/services/secretmanager/">secretmanager</a><br />
<a href="/services/securesourcemanager/">securesourcemanager</a><br />
<a href="/services/securitycenter/">securitycenter</a><br />
<a href="/services/securityposture/">securityposture</a><br />
<a href="/services/serviceconsumermanagement/">serviceconsumermanagement</a><br />
<a href="/services/servicecontrol/">servicecontrol</a><br />
<a href="/services/servicedirectory/">servicedirectory</a><br />
<a href="/services/servicemanagement/">servicemanagement</a><br />
<a href="/services/servicenetworking/">servicenetworking</a><br />
<a href="/services/serviceusage/">serviceusage</a><br />
<a href="/services/solar/">solar</a><br />
<a href="/services/spanner/">spanner</a><br />
<a href="/services/speech/">speech</a><br />
<a href="/services/speechv2/">speechv2</a><br />
<a href="/services/sqladmin/">sqladmin</a><br />
<a href="/services/storage/">storage</a><br />
<a href="/services/storagebatchoperations/">storagebatchoperations</a><br />
<a href="/services/storagetransfer/">storagetransfer</a><br />
<a href="/services/texttospeech/">texttospeech</a><br />
<a href="/services/threatintelligence/">threatintelligence</a><br />
<a href="/services/tpu/">tpu</a><br />
<a href="/services/trafficdirector/">trafficdirector</a><br />
<a href="/services/transcoder/">transcoder</a><br />
<a href="/services/translate/">translate</a><br />
<a href="/services/videointelligence/">videointelligence</a><br />
<a href="/services/vision/">vision</a><br />
<a href="/services/vmmigration/">vmmigration</a><br />
<a href="/services/vmwareengine/">vmwareengine</a><br />
<a href="/services/vpcaccess/">vpcaccess</a><br />
<a href="/services/webrisk/">webrisk</a><br />
<a href="/services/websecurityscanner/">websecurityscanner</a><br />
<a href="/services/workflowexecutions/">workflowexecutions</a><br />
<a href="/services/workflows/">workflows</a><br />
<a href="/services/workloadmanager/">workloadmanager</a><br />
<a href="/services/workstations/">workstations</a><br />
</div>
</div>
