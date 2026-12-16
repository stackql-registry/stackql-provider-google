--- 
title: import_jobs
hide_title: false
hide_table_of_contents: false
keywords:
  - import_jobs
  - migrationcenter
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the import_jobs resource in the google migrationcenter service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>import_jobs</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="import_jobs" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.migrationcenter.import_jobs" /></td></tr>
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
    <td>Output only. The full name of the import job.</td>
</tr>
<tr>
    <td><CopyableCode code="assetSource" /></td>
    <td><code>string</code></td>
    <td>Required. Reference to a source.</td>
</tr>
<tr>
    <td><CopyableCode code="completeTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the import job was completed.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the import job was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. User-friendly display name. Maximum length is 256 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="executionReport" /></td>
    <td><code>object</code></td>
    <td>Output only. The report with the results of running the import job. (id: ExecutionReport)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Labels as key value pairs.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the import job. (IMPORT_JOB_STATE_UNSPECIFIED, IMPORT_JOB_STATE_PENDING, IMPORT_JOB_STATE_RUNNING, IMPORT_JOB_STATE_COMPLETED, IMPORT_JOB_STATE_FAILED, IMPORT_JOB_STATE_VALIDATING, IMPORT_JOB_STATE_FAILED_VALIDATION, IMPORT_JOB_STATE_READY)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the import job was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="validationReport" /></td>
    <td><code>object</code></td>
    <td>Output only. The report with the validation results of the import job. (id: ValidationReport)</td>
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
    <td>Output only. The full name of the import job.</td>
</tr>
<tr>
    <td><CopyableCode code="assetSource" /></td>
    <td><code>string</code></td>
    <td>Required. Reference to a source.</td>
</tr>
<tr>
    <td><CopyableCode code="completeTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the import job was completed.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the import job was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. User-friendly display name. Maximum length is 256 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="executionReport" /></td>
    <td><code>object</code></td>
    <td>Output only. The report with the results of running the import job. (id: ExecutionReport)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Labels as key value pairs.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the import job. (IMPORT_JOB_STATE_UNSPECIFIED, IMPORT_JOB_STATE_PENDING, IMPORT_JOB_STATE_RUNNING, IMPORT_JOB_STATE_COMPLETED, IMPORT_JOB_STATE_FAILED, IMPORT_JOB_STATE_VALIDATING, IMPORT_JOB_STATE_FAILED_VALIDATION, IMPORT_JOB_STATE_READY)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the import job was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="validationReport" /></td>
    <td><code>object</code></td>
    <td>Output only. The report with the validation results of the import job. (id: ValidationReport)</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-import_jobs_id"><code>import_jobs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-view"><code>view</code></a></td>
    <td>Gets the details of an import job.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-view"><code>view</code></a></td>
    <td>Lists all import jobs.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-import_job_id"><code>import_job_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates an import job.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-import_jobs_id"><code>import_jobs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates an import job.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-import_jobs_id"><code>import_jobs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-force"><code>force</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes an import job.</td>
</tr>
<tr>
    <td><a href="#run"><CopyableCode code="run" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-importJobsId"><code>importJobsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Runs an import job.</td>
</tr>
<tr>
    <td><a href="#validate"><CopyableCode code="validate" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-importJobsId"><code>importJobsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Validates an import job.</td>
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
<tr id="parameter-importJobsId">
    <td><CopyableCode code="importJobsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-import_jobs_id">
    <td><CopyableCode code="import_jobs_id" /></td>
    <td><code>string</code></td>
    <td> (wire: importJobsId)</td>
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
<tr id="parameter-force">
    <td><CopyableCode code="force" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr id="parameter-import_job_id">
    <td><CopyableCode code="import_job_id" /></td>
    <td><code>string</code></td>
    <td> (wire: importJobId)</td>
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
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
</tr>
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
<tr id="parameter-view">
    <td><CopyableCode code="view" /></td>
    <td><code>string</code></td>
    <td></td>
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

Gets the details of an import job.

```sql
SELECT
name,
assetSource,
completeTime,
createTime,
displayName,
executionReport,
labels,
state,
updateTime,
validationReport
FROM google.migrationcenter.import_jobs
WHERE locations_id = '{{ locations_id }}' -- required
AND import_jobs_id = '{{ import_jobs_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND view = '{{ view }}'
;
```
</TabItem>
<TabItem value="list">

Lists all import jobs.

```sql
SELECT
name,
assetSource,
completeTime,
createTime,
displayName,
executionReport,
labels,
state,
updateTime,
validationReport
FROM google.migrationcenter.import_jobs
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND view = '{{ view }}'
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

Creates an import job.

```sql
INSERT INTO google.migrationcenter.import_jobs (
data__assetSource,
data__displayName,
data__labels,
locations_id,
projectsId,
import_job_id,
request_id
)
SELECT 
'{{ assetSource }}',
'{{ displayName }}',
'{{ labels }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ import_job_id }}',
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
- name: import_jobs
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the import_jobs resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the import_jobs resource.
    - name: assetSource
      value: "{{ assetSource }}"
      description: |
        Required. Reference to a source.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Optional. User-friendly display name. Maximum length is 256 characters.
    - name: labels
      value: "{{ labels }}"
      description: |
        Labels as key value pairs.
    - name: import_job_id
      value: "{{ import_job_id }}"
    - name: request_id
      value: "{{ request_id }}"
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

Updates an import job.

```sql
UPDATE google.migrationcenter.import_jobs
SET 
data__assetSource = '{{ assetSource }}',
data__displayName = '{{ displayName }}',
data__labels = '{{ labels }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND import_jobs_id = '{{ import_jobs_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id}}'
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

Deletes an import job.

```sql
DELETE FROM google.migrationcenter.import_jobs
WHERE locations_id = '{{ locations_id }}' --required
AND import_jobs_id = '{{ import_jobs_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND force = '{{ force }}'
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="run"
    values={[
        { label: 'run', value: 'run' },
        { label: 'validate', value: 'validate' }
    ]}
>
<TabItem value="run">

Runs an import job.

```sql
EXEC google.migrationcenter.import_jobs.run 
@locationsId='{{ locationsId }}' --required, 
@importJobsId='{{ importJobsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"requestId": "{{ requestId }}"
}'
;
```
</TabItem>
<TabItem value="validate">

Validates an import job.

```sql
EXEC google.migrationcenter.import_jobs.validate 
@locationsId='{{ locationsId }}' --required, 
@importJobsId='{{ importJobsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"requestId": "{{ requestId }}"
}'
;
```
</TabItem>
</Tabs>
