--- 
title: previews
hide_title: false
hide_table_of_contents: false
keywords:
  - previews
  - config
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the previews resource in the google config service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>previews</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="previews" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.config.previews" /></td></tr>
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
    <td>Identifier. Resource name of the preview. Resource name can be user provided or server generated ID if unspecified. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/previews/&#123;preview&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Optional. Arbitrary key-value metadata storage e.g. to help client tools identify preview during automation. See https://google.aip.dev/148#annotations for details on format and size limitations.</td>
</tr>
<tr>
    <td><CopyableCode code="artifactsGcsBucket" /></td>
    <td><code>string</code></td>
    <td>User-defined location of Cloud Build logs, artifacts, and in Google Cloud Storage. Format: `gs://&#123;bucket&#125;/&#123;folder&#125;` A default bucket will be bootstrapped if the field is not set or empty Default Bucket Format: `gs://--blueprint-config` Constraints: - The bucket needs to be in the same project as the deployment - The path cannot be within the path of `gcs_source` If omitted and deployment resource ref provided has artifacts_gcs_bucket defined, that artifact bucket is used.</td>
</tr>
<tr>
    <td><CopyableCode code="build" /></td>
    <td><code>string</code></td>
    <td>Output only. Cloud Build instance UUID associated with this preview.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time the preview was created.</td>
</tr>
<tr>
    <td><CopyableCode code="deployment" /></td>
    <td><code>string</code></td>
    <td>Optional. Deployment reference. If specified, the preview will be performed using the provided deployment's current state and use any relevant fields from the deployment unless explicitly specified in the preview create request.</td>
</tr>
<tr>
    <td><CopyableCode code="errorCode" /></td>
    <td><code>string</code></td>
    <td>Output only. Code describing any errors that may have occurred. (ERROR_CODE_UNSPECIFIED, CLOUD_BUILD_PERMISSION_DENIED, BUCKET_CREATION_PERMISSION_DENIED, BUCKET_CREATION_FAILED, DEPLOYMENT_LOCK_ACQUIRE_FAILED, PREVIEW_BUILD_API_FAILED, PREVIEW_BUILD_RUN_FAILED, EXTERNAL_VALUE_SOURCE_IMPORT_FAILED)</td>
</tr>
<tr>
    <td><CopyableCode code="errorLogs" /></td>
    <td><code>string</code></td>
    <td>Output only. Link to the error log file, which contains the full list of the errors encountered during a preview. Format: `gs://&#123;bucket&#125;/&#123;object&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="errorStatus" /></td>
    <td><code>object</code></td>
    <td>Output only. Additional information regarding the current state. (id: Status)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User-defined labels for the preview.</td>
</tr>
<tr>
    <td><CopyableCode code="logs" /></td>
    <td><code>string</code></td>
    <td>Output only. Location of preview logs in `gs://&#123;bucket&#125;/&#123;object&#125;` format.</td>
</tr>
<tr>
    <td><CopyableCode code="previewArtifacts" /></td>
    <td><code>object</code></td>
    <td>Output only. Artifacts from preview. (id: PreviewArtifacts)</td>
</tr>
<tr>
    <td><CopyableCode code="previewMode" /></td>
    <td><code>string</code></td>
    <td>Optional. Current mode of preview. (PREVIEW_MODE_UNSPECIFIED, DEFAULT, DELETE)</td>
</tr>
<tr>
    <td><CopyableCode code="providerConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. This field specifies the provider configurations. (id: ProviderConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="serviceAccount" /></td>
    <td><code>string</code></td>
    <td>Required. User-specified Service Account (SA) credentials to be used when previewing resources. Format: `projects/&#123;projectID&#125;/serviceAccounts/&#123;serviceAccount&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Current state of the preview. (STATE_UNSPECIFIED, CREATING, SUCCEEDED, APPLYING, STALE, DELETING, FAILED, DELETED)</td>
</tr>
<tr>
    <td><CopyableCode code="terraformBlueprint" /></td>
    <td><code>object</code></td>
    <td>The terraform blueprint to preview. (id: TerraformBlueprint)</td>
</tr>
<tr>
    <td><CopyableCode code="tfErrors" /></td>
    <td><code>array</code></td>
    <td>Output only. Summary of errors encountered during Terraform preview. It has a size limit of 10, i.e. only top 10 errors will be summarized here.</td>
</tr>
<tr>
    <td><CopyableCode code="tfVersion" /></td>
    <td><code>string</code></td>
    <td>Output only. The current Terraform version set on the preview. It is in the format of "Major.Minor.Patch", for example, "1.3.10".</td>
</tr>
<tr>
    <td><CopyableCode code="tfVersionConstraint" /></td>
    <td><code>string</code></td>
    <td>The user-specified Terraform version constraint. Example: "=1.3.10".</td>
</tr>
<tr>
    <td><CopyableCode code="workerPool" /></td>
    <td><code>string</code></td>
    <td>The user-specified Worker Pool resource in which the Cloud Build job will execute. Format projects/&#123;project&#125;/locations/&#123;location&#125;/workerPools/&#123;workerPoolId&#125; If this field is unspecified, the default Cloud Build worker pool will be used. If omitted and deployment resource ref provided has worker_pool defined, that worker pool is used.</td>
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
    <td>Identifier. Resource name of the preview. Resource name can be user provided or server generated ID if unspecified. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/previews/&#123;preview&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Optional. Arbitrary key-value metadata storage e.g. to help client tools identify preview during automation. See https://google.aip.dev/148#annotations for details on format and size limitations.</td>
</tr>
<tr>
    <td><CopyableCode code="artifactsGcsBucket" /></td>
    <td><code>string</code></td>
    <td>User-defined location of Cloud Build logs, artifacts, and in Google Cloud Storage. Format: `gs://&#123;bucket&#125;/&#123;folder&#125;` A default bucket will be bootstrapped if the field is not set or empty Default Bucket Format: `gs://--blueprint-config` Constraints: - The bucket needs to be in the same project as the deployment - The path cannot be within the path of `gcs_source` If omitted and deployment resource ref provided has artifacts_gcs_bucket defined, that artifact bucket is used.</td>
</tr>
<tr>
    <td><CopyableCode code="build" /></td>
    <td><code>string</code></td>
    <td>Output only. Cloud Build instance UUID associated with this preview.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time the preview was created.</td>
</tr>
<tr>
    <td><CopyableCode code="deployment" /></td>
    <td><code>string</code></td>
    <td>Optional. Deployment reference. If specified, the preview will be performed using the provided deployment's current state and use any relevant fields from the deployment unless explicitly specified in the preview create request.</td>
</tr>
<tr>
    <td><CopyableCode code="errorCode" /></td>
    <td><code>string</code></td>
    <td>Output only. Code describing any errors that may have occurred. (ERROR_CODE_UNSPECIFIED, CLOUD_BUILD_PERMISSION_DENIED, BUCKET_CREATION_PERMISSION_DENIED, BUCKET_CREATION_FAILED, DEPLOYMENT_LOCK_ACQUIRE_FAILED, PREVIEW_BUILD_API_FAILED, PREVIEW_BUILD_RUN_FAILED, EXTERNAL_VALUE_SOURCE_IMPORT_FAILED)</td>
</tr>
<tr>
    <td><CopyableCode code="errorLogs" /></td>
    <td><code>string</code></td>
    <td>Output only. Link to the error log file, which contains the full list of the errors encountered during a preview. Format: `gs://&#123;bucket&#125;/&#123;object&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="errorStatus" /></td>
    <td><code>object</code></td>
    <td>Output only. Additional information regarding the current state. (id: Status)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User-defined labels for the preview.</td>
</tr>
<tr>
    <td><CopyableCode code="logs" /></td>
    <td><code>string</code></td>
    <td>Output only. Location of preview logs in `gs://&#123;bucket&#125;/&#123;object&#125;` format.</td>
</tr>
<tr>
    <td><CopyableCode code="previewArtifacts" /></td>
    <td><code>object</code></td>
    <td>Output only. Artifacts from preview. (id: PreviewArtifacts)</td>
</tr>
<tr>
    <td><CopyableCode code="previewMode" /></td>
    <td><code>string</code></td>
    <td>Optional. Current mode of preview. (PREVIEW_MODE_UNSPECIFIED, DEFAULT, DELETE)</td>
</tr>
<tr>
    <td><CopyableCode code="providerConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. This field specifies the provider configurations. (id: ProviderConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="serviceAccount" /></td>
    <td><code>string</code></td>
    <td>Required. User-specified Service Account (SA) credentials to be used when previewing resources. Format: `projects/&#123;projectID&#125;/serviceAccounts/&#123;serviceAccount&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Current state of the preview. (STATE_UNSPECIFIED, CREATING, SUCCEEDED, APPLYING, STALE, DELETING, FAILED, DELETED)</td>
</tr>
<tr>
    <td><CopyableCode code="terraformBlueprint" /></td>
    <td><code>object</code></td>
    <td>The terraform blueprint to preview. (id: TerraformBlueprint)</td>
</tr>
<tr>
    <td><CopyableCode code="tfErrors" /></td>
    <td><code>array</code></td>
    <td>Output only. Summary of errors encountered during Terraform preview. It has a size limit of 10, i.e. only top 10 errors will be summarized here.</td>
</tr>
<tr>
    <td><CopyableCode code="tfVersion" /></td>
    <td><code>string</code></td>
    <td>Output only. The current Terraform version set on the preview. It is in the format of "Major.Minor.Patch", for example, "1.3.10".</td>
</tr>
<tr>
    <td><CopyableCode code="tfVersionConstraint" /></td>
    <td><code>string</code></td>
    <td>The user-specified Terraform version constraint. Example: "=1.3.10".</td>
</tr>
<tr>
    <td><CopyableCode code="workerPool" /></td>
    <td><code>string</code></td>
    <td>The user-specified Worker Pool resource in which the Cloud Build job will execute. Format projects/&#123;project&#125;/locations/&#123;location&#125;/workerPools/&#123;workerPoolId&#125; If this field is unspecified, the default Cloud Build worker pool will be used. If omitted and deployment resource ref provided has worker_pool defined, that worker pool is used.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-previews_id"><code>previews_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details about a Preview.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists Previews in a given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-preview_id"><code>preview_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a Preview.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-previews_id"><code>previews_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a Preview.</td>
</tr>
<tr>
    <td><a href="#export"><CopyableCode code="export" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-previewsId"><code>previewsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Export Preview results.</td>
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
<tr id="parameter-previewsId">
    <td><CopyableCode code="previewsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-previews_id">
    <td><CopyableCode code="previews_id" /></td>
    <td><code>string</code></td>
    <td> (wire: previewsId)</td>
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
<tr id="parameter-preview_id">
    <td><CopyableCode code="preview_id" /></td>
    <td><code>string</code></td>
    <td> (wire: previewId)</td>
</tr>
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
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

Gets details about a Preview.

```sql
SELECT
name,
annotations,
artifactsGcsBucket,
build,
createTime,
deployment,
errorCode,
errorLogs,
errorStatus,
labels,
logs,
previewArtifacts,
previewMode,
providerConfig,
serviceAccount,
state,
terraformBlueprint,
tfErrors,
tfVersion,
tfVersionConstraint,
workerPool
FROM google.config.previews
WHERE locations_id = '{{ locations_id }}' -- required
AND previews_id = '{{ previews_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists Previews in a given project and location.

```sql
SELECT
name,
annotations,
artifactsGcsBucket,
build,
createTime,
deployment,
errorCode,
errorLogs,
errorStatus,
labels,
logs,
previewArtifacts,
previewMode,
providerConfig,
serviceAccount,
state,
terraformBlueprint,
tfErrors,
tfVersion,
tfVersionConstraint,
workerPool
FROM google.config.previews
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

Creates a Preview.

```sql
INSERT INTO google.config.previews (
data__annotations,
data__artifactsGcsBucket,
data__deployment,
data__labels,
data__name,
data__previewMode,
data__providerConfig,
data__serviceAccount,
data__terraformBlueprint,
data__tfVersionConstraint,
data__workerPool,
locations_id,
projectsId,
preview_id,
request_id
)
SELECT 
'{{ annotations }}',
'{{ artifactsGcsBucket }}',
'{{ deployment }}',
'{{ labels }}',
'{{ name }}',
'{{ previewMode }}',
'{{ providerConfig }}',
'{{ serviceAccount }}',
'{{ terraformBlueprint }}',
'{{ tfVersionConstraint }}',
'{{ workerPool }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ preview_id }}',
'{{ request_id }}'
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
- name: previews
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the previews resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the previews resource.
    - name: annotations
      value: "{{ annotations }}"
      description: |
        Optional. Arbitrary key-value metadata storage e.g. to help client tools identify preview during automation. See https://google.aip.dev/148#annotations for details on format and size limitations.
    - name: artifactsGcsBucket
      value: "{{ artifactsGcsBucket }}"
      description: |
        User-defined location of Cloud Build logs, artifacts, and in Google Cloud Storage. Format: \`gs://{bucket}/{folder}\` A default bucket will be bootstrapped if the field is not set or empty Default Bucket Format: \`gs://--blueprint-config\` Constraints: - The bucket needs to be in the same project as the deployment - The path cannot be within the path of \`gcs_source\` If omitted and deployment resource ref provided has artifacts_gcs_bucket defined, that artifact bucket is used.
    - name: deployment
      value: "{{ deployment }}"
      description: |
        Optional. Deployment reference. If specified, the preview will be performed using the provided deployment's current state and use any relevant fields from the deployment unless explicitly specified in the preview create request.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. User-defined labels for the preview.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. Resource name of the preview. Resource name can be user provided or server generated ID if unspecified. Format: \`projects/{project}/locations/{location}/previews/{preview}\`
    - name: previewMode
      value: "{{ previewMode }}"
      description: |
        Optional. Current mode of preview.
      valid_values: ['PREVIEW_MODE_UNSPECIFIED', 'DEFAULT', 'DELETE']
    - name: providerConfig
      description: |
        Optional. This field specifies the provider configurations.
      value:
        sourceType: "{{ sourceType }}"
    - name: serviceAccount
      value: "{{ serviceAccount }}"
      description: |
        Required. User-specified Service Account (SA) credentials to be used when previewing resources. Format: \`projects/{projectID}/serviceAccounts/{serviceAccount}\`
    - name: terraformBlueprint
      description: |
        The terraform blueprint to preview.
      value:
        externalValues: "{{ externalValues }}"
        gcsSource: "{{ gcsSource }}"
        gitSource:
          directory: "{{ directory }}"
          ref: "{{ ref }}"
          repo: "{{ repo }}"
        inputValues: "{{ inputValues }}"
    - name: tfVersionConstraint
      value: "{{ tfVersionConstraint }}"
      description: |
        The user-specified Terraform version constraint. Example: "=1.3.10".
    - name: workerPool
      value: "{{ workerPool }}"
      description: |
        The user-specified Worker Pool resource in which the Cloud Build job will execute. Format projects/{project}/locations/{location}/workerPools/{workerPoolId} If this field is unspecified, the default Cloud Build worker pool will be used. If omitted and deployment resource ref provided has worker_pool defined, that worker pool is used.
    - name: preview_id
      value: "{{ preview_id }}"
    - name: request_id
      value: "{{ request_id }}"
`}</CodeBlock>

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

Deletes a Preview.

```sql
DELETE FROM google.config.previews
WHERE locations_id = '{{ locations_id }}' --required
AND previews_id = '{{ previews_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="export"
    values={[
        { label: 'export', value: 'export' }
    ]}
>
<TabItem value="export">

Export Preview results.

```sql
EXEC google.config.previews.export 
@locationsId='{{ locationsId }}' --required, 
@previewsId='{{ previewsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
