--- 
title: functions
hide_title: false
hide_table_of_contents: false
keywords:
  - functions
  - cloudfunctions
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the functions resource in the google cloudfunctions service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>functions</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="functions" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.cloudfunctions.functions" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>A user-defined name of the function. Function names must be unique globally and match pattern `projects/*/locations/*/functions/*`</td>
</tr>
<tr>
    <td><CopyableCode code="buildConfig" /></td>
    <td><code>object</code></td>
    <td>Describes the Build step of the function that builds a container from the given source. (id: BuildConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The create timestamp of a Cloud Function. This is only applicable to 2nd Gen functions.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>User-provided description of a function.</td>
</tr>
<tr>
    <td><CopyableCode code="environment" /></td>
    <td><code>string</code></td>
    <td>Describe whether the function is 1st Gen or 2nd Gen. (ENVIRONMENT_UNSPECIFIED, GEN_1, GEN_2)</td>
</tr>
<tr>
    <td><CopyableCode code="eventTrigger" /></td>
    <td><code>object</code></td>
    <td>An Eventarc trigger managed by Google Cloud Functions that fires events in response to a condition in another service. (id: EventTrigger)</td>
</tr>
<tr>
    <td><CopyableCode code="kmsKeyName" /></td>
    <td><code>string</code></td>
    <td>Resource name of a KMS crypto key (managed by the user) used to encrypt/decrypt function resources. It must match the pattern `projects/&#123;project&#125;/locations/&#123;location&#125;/keyRings/&#123;key_ring&#125;/cryptoKeys/&#123;crypto_key&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Labels associated with this Cloud Function.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceConfig" /></td>
    <td><code>object</code></td>
    <td>Describes the Service being deployed. Currently deploys services to Cloud Run (fully managed). (id: ServiceConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the function. (STATE_UNSPECIFIED, ACTIVE, FAILED, DEPLOYING, DELETING, UNKNOWN, DETACHING, DETACH_FAILED)</td>
</tr>
<tr>
    <td><CopyableCode code="stateMessages" /></td>
    <td><code>array</code></td>
    <td>Output only. State Messages for this Cloud Function.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of a Cloud Function.</td>
</tr>
<tr>
    <td><CopyableCode code="upgradeInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. UpgradeInfo for this Cloud Function (id: UpgradeInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="url" /></td>
    <td><code>string</code></td>
    <td>Output only. The deployed url for the function.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>A user-defined name of the function. Function names must be unique globally and match pattern `projects/*/locations/*/functions/*`</td>
</tr>
<tr>
    <td><CopyableCode code="buildConfig" /></td>
    <td><code>object</code></td>
    <td>Describes the Build step of the function that builds a container from the given source. (id: BuildConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The create timestamp of a Cloud Function. This is only applicable to 2nd Gen functions.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>User-provided description of a function.</td>
</tr>
<tr>
    <td><CopyableCode code="environment" /></td>
    <td><code>string</code></td>
    <td>Describe whether the function is 1st Gen or 2nd Gen. (ENVIRONMENT_UNSPECIFIED, GEN_1, GEN_2)</td>
</tr>
<tr>
    <td><CopyableCode code="eventTrigger" /></td>
    <td><code>object</code></td>
    <td>An Eventarc trigger managed by Google Cloud Functions that fires events in response to a condition in another service. (id: EventTrigger)</td>
</tr>
<tr>
    <td><CopyableCode code="kmsKeyName" /></td>
    <td><code>string</code></td>
    <td>Resource name of a KMS crypto key (managed by the user) used to encrypt/decrypt function resources. It must match the pattern `projects/&#123;project&#125;/locations/&#123;location&#125;/keyRings/&#123;key_ring&#125;/cryptoKeys/&#123;crypto_key&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Labels associated with this Cloud Function.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceConfig" /></td>
    <td><code>object</code></td>
    <td>Describes the Service being deployed. Currently deploys services to Cloud Run (fully managed). (id: ServiceConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the function. (STATE_UNSPECIFIED, ACTIVE, FAILED, DEPLOYING, DELETING, UNKNOWN, DETACHING, DETACH_FAILED)</td>
</tr>
<tr>
    <td><CopyableCode code="stateMessages" /></td>
    <td><code>array</code></td>
    <td>Output only. State Messages for this Cloud Function.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of a Cloud Function.</td>
</tr>
<tr>
    <td><CopyableCode code="upgradeInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. UpgradeInfo for this Cloud Function (id: UpgradeInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="url" /></td>
    <td><code>string</code></td>
    <td>Output only. The deployed url for the function.</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-functions_id"><code>functions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-revision"><code>revision</code></a></td>
    <td>Returns a function with the given name from the requested project.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Returns a list of functions that belong to the requested project.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-function_id"><code>function_id</code></a></td>
    <td>Creates a new function. If a function with the given name already exists in the specified project, the long running operation will return `ALREADY_EXISTS` error.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-functions_id"><code>functions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates existing function.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-functions_id"><code>functions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a function with the given name from the specified project. If the given function is used by some trigger, the trigger will be updated to remove this function.</td>
</tr>
<tr>
    <td><a href="#abort_function_upgrade"><CopyableCode code="abort_function_upgrade" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-functionsId"><code>functionsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Aborts generation upgrade process for a function with the given name from the specified project. Deletes all 2nd Gen copy related configuration and resources which were created during the upgrade process.</td>
</tr>
<tr>
    <td><a href="#commit_function_upgrade"><CopyableCode code="commit_function_upgrade" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-functionsId"><code>functionsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Finalizes the upgrade after which function upgrade can not be rolled back. This is the last step of the multi step process to upgrade 1st Gen functions to 2nd Gen. Deletes all original 1st Gen related configuration and resources.</td>
</tr>
<tr>
    <td><a href="#commit_function_upgrade_as_gen2"><CopyableCode code="commit_function_upgrade_as_gen2" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-functionsId"><code>functionsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Commits a function upgrade from GCF Gen1 to GCF Gen2. This action deletes the Gen1 function, leaving the Gen2 function active and manageable by the GCFv2 API.</td>
</tr>
<tr>
    <td><a href="#detach_function"><CopyableCode code="detach_function" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-functionsId"><code>functionsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Detaches 2nd Gen function to Cloud Run function.</td>
</tr>
<tr>
    <td><a href="#generate_download_url"><CopyableCode code="generate_download_url" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-functionsId"><code>functionsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Returns a signed URL for downloading deployed function source code. The URL is only valid for a limited period and should be used within 30 minutes of generation. For more information about the signed URL usage see: https://cloud.google.com/storage/docs/access-control/signed-urls</td>
</tr>
<tr>
    <td><a href="#generate_upload_url"><CopyableCode code="generate_upload_url" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Returns a signed URL for uploading a function source code. For more information about the signed URL usage see: https://cloud.google.com/storage/docs/access-control/signed-urls. Once the function source code upload is complete, the used signed URL should be provided in CreateFunction or UpdateFunction request as a reference to the function source code. When uploading source code to the generated signed URL, please follow these restrictions: * Source file type should be a zip file. * No credentials should be attached - the signed URLs provide access to the target bucket using internal service identity; if credentials were attached, the identity from the credentials would be used, but that identity does not have permissions to upload files to the URL. When making a HTTP PUT request, specify this header: * `content-type: application/zip` Do not specify this header: * `Authorization: Bearer YOUR_TOKEN`</td>
</tr>
<tr>
    <td><a href="#redirect_function_upgrade_traffic"><CopyableCode code="redirect_function_upgrade_traffic" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-functionsId"><code>functionsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Changes the traffic target of a function from the original 1st Gen function to the 2nd Gen copy. This is the second step of the multi step process to upgrade 1st Gen functions to 2nd Gen. After this operation, all new traffic will be served by 2nd Gen copy.</td>
</tr>
<tr>
    <td><a href="#rollback_function_upgrade_traffic"><CopyableCode code="rollback_function_upgrade_traffic" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-functionsId"><code>functionsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Reverts the traffic target of a function from the 2nd Gen copy to the original 1st Gen function. After this operation, all new traffic would be served by the 1st Gen.</td>
</tr>
<tr>
    <td><a href="#setup_function_upgrade_config"><CopyableCode code="setup_function_upgrade_config" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-functionsId"><code>functionsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a 2nd Gen copy of the function configuration based on the 1st Gen function with the given name. This is the first step of the multi step process to upgrade 1st Gen functions to 2nd Gen. Only 2nd Gen configuration is setup as part of this request and traffic continues to be served by 1st Gen.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-functionsId">
    <td><CopyableCode code="functionsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-functions_id">
    <td><CopyableCode code="functions_id" /></td>
    <td><code>string</code></td>
    <td> (wire: functionsId)</td>
</tr>
<tr id="parameter-locationsId">
    <td><CopyableCode code="locationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-function_id">
    <td><CopyableCode code="function_id" /></td>
    <td><code>string</code></td>
    <td> (wire: functionId)</td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
</tr>
<tr id="parameter-page_size">
    <td><CopyableCode code="page_size" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: pageSize)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-revision">
    <td><CopyableCode code="revision" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Returns a function with the given name from the requested project.

```sql
SELECT
name,
buildConfig,
createTime,
description,
environment,
eventTrigger,
kmsKeyName,
labels,
satisfiesPzi,
satisfiesPzs,
serviceConfig,
state,
stateMessages,
updateTime,
upgradeInfo,
url
FROM google.cloudfunctions.functions
WHERE locations_id = '{{ locations_id }}' -- required
AND functions_id = '{{ functions_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND revision = '{{ revision }}'
;
```
</TabItem>
<TabItem value="list">

Returns a list of functions that belong to the requested project.

```sql
SELECT
name,
buildConfig,
createTime,
description,
environment,
eventTrigger,
kmsKeyName,
labels,
satisfiesPzi,
satisfiesPzs,
serviceConfig,
state,
stateMessages,
updateTime,
upgradeInfo,
url
FROM google.cloudfunctions.functions
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a new function. If a function with the given name already exists in the specified project, the long running operation will return `ALREADY_EXISTS` error.

```sql
INSERT INTO google.cloudfunctions.functions (
data__buildConfig,
data__description,
data__environment,
data__eventTrigger,
data__kmsKeyName,
data__labels,
data__name,
data__serviceConfig,
locations_id,
projectsId,
function_id
)
SELECT 
'{{ buildConfig }}',
'{{ description }}',
'{{ environment }}',
'{{ eventTrigger }}',
'{{ kmsKeyName }}',
'{{ labels }}',
'{{ name }}',
'{{ serviceConfig }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ function_id }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: functions
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the functions resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the functions resource.
    - name: buildConfig
      description: |
        Describes the Build step of the function that builds a container from the given source.
      value:
        automaticUpdatePolicy: "{{ automaticUpdatePolicy }}"
        build: "{{ build }}"
        dockerRegistry: "{{ dockerRegistry }}"
        dockerRepository: "{{ dockerRepository }}"
        entryPoint: "{{ entryPoint }}"
        environmentVariables: "{{ environmentVariables }}"
        onDeployUpdatePolicy:
          runtimeVersion: "{{ runtimeVersion }}"
        runtime: "{{ runtime }}"
        serviceAccount: "{{ serviceAccount }}"
        source:
          gitUri: "{{ gitUri }}"
          repoSource:
            branchName: "{{ branchName }}"
            commitSha: "{{ commitSha }}"
            dir: "{{ dir }}"
            projectId: "{{ projectId }}"
            repoName: "{{ repoName }}"
            tagName: "{{ tagName }}"
          storageSource:
            bucket: "{{ bucket }}"
            generation: "{{ generation }}"
            object: "{{ object }}"
            sourceUploadUrl: "{{ sourceUploadUrl }}"
        sourceProvenance:
          gitUri: "{{ gitUri }}"
          resolvedRepoSource:
            branchName: "{{ branchName }}"
            commitSha: "{{ commitSha }}"
            dir: "{{ dir }}"
            projectId: "{{ projectId }}"
            repoName: "{{ repoName }}"
            tagName: "{{ tagName }}"
          resolvedStorageSource:
            bucket: "{{ bucket }}"
            generation: "{{ generation }}"
            object: "{{ object }}"
            sourceUploadUrl: "{{ sourceUploadUrl }}"
        sourceToken: "{{ sourceToken }}"
        workerPool: "{{ workerPool }}"
    - name: description
      value: "{{ description }}"
      description: |
        User-provided description of a function.
    - name: environment
      value: "{{ environment }}"
      description: |
        Describe whether the function is 1st Gen or 2nd Gen.
      valid_values: ['ENVIRONMENT_UNSPECIFIED', 'GEN_1', 'GEN_2']
    - name: eventTrigger
      description: |
        An Eventarc trigger managed by Google Cloud Functions that fires events in response to a condition in another service.
      value:
        channel: "{{ channel }}"
        eventFilters:
          - attribute: "{{ attribute }}"
            operator: "{{ operator }}"
            value: "{{ value }}"
        eventType: "{{ eventType }}"
        pubsubTopic: "{{ pubsubTopic }}"
        retryPolicy: "{{ retryPolicy }}"
        service: "{{ service }}"
        serviceAccountEmail: "{{ serviceAccountEmail }}"
        trigger: "{{ trigger }}"
        triggerRegion: "{{ triggerRegion }}"
    - name: kmsKeyName
      value: "{{ kmsKeyName }}"
      description: |
        Resource name of a KMS crypto key (managed by the user) used to encrypt/decrypt function resources. It must match the pattern \`projects/{project}/locations/{location}/keyRings/{key_ring}/cryptoKeys/{crypto_key}\`.
    - name: labels
      value: "{{ labels }}"
      description: |
        Labels associated with this Cloud Function.
    - name: name
      value: "{{ name }}"
      description: |
        A user-defined name of the function. Function names must be unique globally and match pattern \`projects/*/locations/*/functions/*\`
    - name: serviceConfig
      description: |
        Describes the Service being deployed. Currently deploys services to Cloud Run (fully managed).
      value:
        allTrafficOnLatestRevision: {{ allTrafficOnLatestRevision }}
        availableCpu: "{{ availableCpu }}"
        availableMemory: "{{ availableMemory }}"
        binaryAuthorizationPolicy: "{{ binaryAuthorizationPolicy }}"
        directVpcEgress: "{{ directVpcEgress }}"
        directVpcNetworkInterface:
          - network: "{{ network }}"
            subnetwork: "{{ subnetwork }}"
            tags: "{{ tags }}"
        environmentVariables: "{{ environmentVariables }}"
        ingressSettings: "{{ ingressSettings }}"
        maxInstanceCount: {{ maxInstanceCount }}
        maxInstanceRequestConcurrency: {{ maxInstanceRequestConcurrency }}
        minInstanceCount: {{ minInstanceCount }}
        revision: "{{ revision }}"
        secretEnvironmentVariables:
          - key: "{{ key }}"
            projectId: "{{ projectId }}"
            secret: "{{ secret }}"
            version: "{{ version }}"
        secretVolumes:
          - mountPath: "{{ mountPath }}"
            projectId: "{{ projectId }}"
            secret: "{{ secret }}"
            versions: "{{ versions }}"
        securityLevel: "{{ securityLevel }}"
        service: "{{ service }}"
        serviceAccountEmail: "{{ serviceAccountEmail }}"
        timeoutSeconds: {{ timeoutSeconds }}
        uri: "{{ uri }}"
        vpcConnector: "{{ vpcConnector }}"
        vpcConnectorEgressSettings: "{{ vpcConnectorEgressSettings }}"
    - name: function_id
      value: "{{ function_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="patch"
    values={[
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="patch">

Updates existing function.

```sql
UPDATE google.cloudfunctions.functions
SET 
data__buildConfig = '{{ buildConfig }}',
data__description = '{{ description }}',
data__environment = '{{ environment }}',
data__eventTrigger = '{{ eventTrigger }}',
data__kmsKeyName = '{{ kmsKeyName }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__serviceConfig = '{{ serviceConfig }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND functions_id = '{{ functions_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
done,
error,
metadata,
response;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Deletes a function with the given name from the specified project. If the given function is used by some trigger, the trigger will be updated to remove this function.

```sql
DELETE FROM google.cloudfunctions.functions
WHERE locations_id = '{{ locations_id }}' --required
AND functions_id = '{{ functions_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="abort_function_upgrade"
    values={[
        { label: 'abort_function_upgrade', value: 'abort_function_upgrade' },
        { label: 'commit_function_upgrade', value: 'commit_function_upgrade' },
        { label: 'commit_function_upgrade_as_gen2', value: 'commit_function_upgrade_as_gen2' },
        { label: 'detach_function', value: 'detach_function' },
        { label: 'generate_download_url', value: 'generate_download_url' },
        { label: 'generate_upload_url', value: 'generate_upload_url' },
        { label: 'redirect_function_upgrade_traffic', value: 'redirect_function_upgrade_traffic' },
        { label: 'rollback_function_upgrade_traffic', value: 'rollback_function_upgrade_traffic' },
        { label: 'setup_function_upgrade_config', value: 'setup_function_upgrade_config' }
    ]}
>
<TabItem value="abort_function_upgrade">

Aborts generation upgrade process for a function with the given name from the specified project. Deletes all 2nd Gen copy related configuration and resources which were created during the upgrade process.

```sql
EXEC google.cloudfunctions.functions.abort_function_upgrade 
@locationsId='{{ locationsId }}' --required, 
@functionsId='{{ functionsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="commit_function_upgrade">

Finalizes the upgrade after which function upgrade can not be rolled back. This is the last step of the multi step process to upgrade 1st Gen functions to 2nd Gen. Deletes all original 1st Gen related configuration and resources.

```sql
EXEC google.cloudfunctions.functions.commit_function_upgrade 
@locationsId='{{ locationsId }}' --required, 
@functionsId='{{ functionsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="commit_function_upgrade_as_gen2">

Commits a function upgrade from GCF Gen1 to GCF Gen2. This action deletes the Gen1 function, leaving the Gen2 function active and manageable by the GCFv2 API.

```sql
EXEC google.cloudfunctions.functions.commit_function_upgrade_as_gen2 
@locationsId='{{ locationsId }}' --required, 
@functionsId='{{ functionsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="detach_function">

Detaches 2nd Gen function to Cloud Run function.

```sql
EXEC google.cloudfunctions.functions.detach_function 
@locationsId='{{ locationsId }}' --required, 
@functionsId='{{ functionsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="generate_download_url">

Returns a signed URL for downloading deployed function source code. The URL is only valid for a limited period and should be used within 30 minutes of generation. For more information about the signed URL usage see: https://cloud.google.com/storage/docs/access-control/signed-urls

```sql
EXEC google.cloudfunctions.functions.generate_download_url 
@locationsId='{{ locationsId }}' --required, 
@functionsId='{{ functionsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="generate_upload_url">

Returns a signed URL for uploading a function source code. For more information about the signed URL usage see: https://cloud.google.com/storage/docs/access-control/signed-urls. Once the function source code upload is complete, the used signed URL should be provided in CreateFunction or UpdateFunction request as a reference to the function source code. When uploading source code to the generated signed URL, please follow these restrictions: * Source file type should be a zip file. * No credentials should be attached - the signed URLs provide access to the target bucket using internal service identity; if credentials were attached, the identity from the credentials would be used, but that identity does not have permissions to upload files to the URL. When making a HTTP PUT request, specify this header: * `content-type: application/zip` Do not specify this header: * `Authorization: Bearer YOUR_TOKEN`

```sql
EXEC google.cloudfunctions.functions.generate_upload_url 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"environment": "{{ environment }}", 
"kmsKeyName": "{{ kmsKeyName }}"
}'
;
```
</TabItem>
<TabItem value="redirect_function_upgrade_traffic">

Changes the traffic target of a function from the original 1st Gen function to the 2nd Gen copy. This is the second step of the multi step process to upgrade 1st Gen functions to 2nd Gen. After this operation, all new traffic will be served by 2nd Gen copy.

```sql
EXEC google.cloudfunctions.functions.redirect_function_upgrade_traffic 
@locationsId='{{ locationsId }}' --required, 
@functionsId='{{ functionsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="rollback_function_upgrade_traffic">

Reverts the traffic target of a function from the 2nd Gen copy to the original 1st Gen function. After this operation, all new traffic would be served by the 1st Gen.

```sql
EXEC google.cloudfunctions.functions.rollback_function_upgrade_traffic 
@locationsId='{{ locationsId }}' --required, 
@functionsId='{{ functionsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="setup_function_upgrade_config">

Creates a 2nd Gen copy of the function configuration based on the 1st Gen function with the given name. This is the first step of the multi step process to upgrade 1st Gen functions to 2nd Gen. Only 2nd Gen configuration is setup as part of this request and traffic continues to be served by 1st Gen.

```sql
EXEC google.cloudfunctions.functions.setup_function_upgrade_config 
@locationsId='{{ locationsId }}' --required, 
@functionsId='{{ functionsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"buildConfigOverrides": "{{ buildConfigOverrides }}", 
"serviceConfigOverrides": "{{ serviceConfigOverrides }}", 
"triggerServiceAccount": "{{ triggerServiceAccount }}"
}'
;
```
</TabItem>
</Tabs>
