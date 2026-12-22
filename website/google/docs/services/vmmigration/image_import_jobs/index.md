--- 
title: image_import_jobs
hide_title: false
hide_table_of_contents: false
keywords:
  - image_import_jobs
  - vmmigration
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the image_import_jobs resource in the google vmmigration service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>image_import_jobs</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="image_import_jobs" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.vmmigration.image_import_jobs" /></td></tr>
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
    <td>Output only. The resource path of the ImageImportJob.</td>
</tr>
<tr>
    <td><CopyableCode code="cloudStorageUri" /></td>
    <td><code>string</code></td>
    <td>Output only. The path to the Cloud Storage file from which the image should be imported.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the image import was created (as an API call, not when it was actually created in the target).</td>
</tr>
<tr>
    <td><CopyableCode code="createdResources" /></td>
    <td><code>array</code></td>
    <td>Output only. The resource paths of the resources created by the image import job.</td>
</tr>
<tr>
    <td><CopyableCode code="diskImageTargetDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. Target details used to import a disk image. (id: DiskImageTargetDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="endTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the image import was ended.</td>
</tr>
<tr>
    <td><CopyableCode code="errors" /></td>
    <td><code>array</code></td>
    <td>Output only. Provides details on the error that led to the image import state in case of an error.</td>
</tr>
<tr>
    <td><CopyableCode code="machineImageTargetDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. Target details used to import a machine image. (id: MachineImageTargetDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the image import. (STATE_UNSPECIFIED, PENDING, RUNNING, SUCCEEDED, FAILED, CANCELLING, CANCELLED)</td>
</tr>
<tr>
    <td><CopyableCode code="steps" /></td>
    <td><code>array</code></td>
    <td>Output only. The image import steps list representing its progress.</td>
</tr>
<tr>
    <td><CopyableCode code="warnings" /></td>
    <td><code>array</code></td>
    <td>Output only. Warnings that occurred during the image import.</td>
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
    <td>Output only. The resource path of the ImageImportJob.</td>
</tr>
<tr>
    <td><CopyableCode code="cloudStorageUri" /></td>
    <td><code>string</code></td>
    <td>Output only. The path to the Cloud Storage file from which the image should be imported.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the image import was created (as an API call, not when it was actually created in the target).</td>
</tr>
<tr>
    <td><CopyableCode code="createdResources" /></td>
    <td><code>array</code></td>
    <td>Output only. The resource paths of the resources created by the image import job.</td>
</tr>
<tr>
    <td><CopyableCode code="diskImageTargetDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. Target details used to import a disk image. (id: DiskImageTargetDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="endTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the image import was ended.</td>
</tr>
<tr>
    <td><CopyableCode code="errors" /></td>
    <td><code>array</code></td>
    <td>Output only. Provides details on the error that led to the image import state in case of an error.</td>
</tr>
<tr>
    <td><CopyableCode code="machineImageTargetDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. Target details used to import a machine image. (id: MachineImageTargetDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the image import. (STATE_UNSPECIFIED, PENDING, RUNNING, SUCCEEDED, FAILED, CANCELLING, CANCELLED)</td>
</tr>
<tr>
    <td><CopyableCode code="steps" /></td>
    <td><code>array</code></td>
    <td>Output only. The image import steps list representing its progress.</td>
</tr>
<tr>
    <td><CopyableCode code="warnings" /></td>
    <td><code>array</code></td>
    <td>Output only. Warnings that occurred during the image import.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-image_imports_id"><code>image_imports_id</code></a>, <a href="#parameter-image_import_jobs_id"><code>image_import_jobs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single ImageImportJob.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-image_imports_id"><code>image_imports_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists ImageImportJobs in a given project.</td>
</tr>
<tr>
    <td><a href="#cancel"><CopyableCode code="cancel" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-imageImportsId"><code>imageImportsId</code></a>, <a href="#parameter-imageImportJobsId"><code>imageImportJobsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Initiates the cancellation of a running ImageImportJob.</td>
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
<tr id="parameter-imageImportJobsId">
    <td><CopyableCode code="imageImportJobsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-imageImportsId">
    <td><CopyableCode code="imageImportsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-image_import_jobs_id">
    <td><CopyableCode code="image_import_jobs_id" /></td>
    <td><code>string</code></td>
    <td> (wire: imageImportJobsId)</td>
</tr>
<tr id="parameter-image_imports_id">
    <td><CopyableCode code="image_imports_id" /></td>
    <td><code>string</code></td>
    <td> (wire: imageImportsId)</td>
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

Gets details of a single ImageImportJob.

```sql
SELECT
name,
cloudStorageUri,
createTime,
createdResources,
diskImageTargetDetails,
endTime,
errors,
machineImageTargetDetails,
state,
steps,
warnings
FROM google.vmmigration.image_import_jobs
WHERE locations_id = '{{ locations_id }}' -- required
AND image_imports_id = '{{ image_imports_id }}' -- required
AND image_import_jobs_id = '{{ image_import_jobs_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists ImageImportJobs in a given project.

```sql
SELECT
name,
cloudStorageUri,
createTime,
createdResources,
diskImageTargetDetails,
endTime,
errors,
machineImageTargetDetails,
state,
steps,
warnings
FROM google.vmmigration.image_import_jobs
WHERE locations_id = '{{ locations_id }}' -- required
AND image_imports_id = '{{ image_imports_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="cancel"
    values={[
        { label: 'cancel', value: 'cancel' }
    ]}
>
<TabItem value="cancel">

Initiates the cancellation of a running ImageImportJob.

```sql
EXEC google.vmmigration.image_import_jobs.cancel 
@locationsId='{{ locationsId }}' --required, 
@imageImportsId='{{ imageImportsId }}' --required, 
@imageImportJobsId='{{ imageImportJobsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
