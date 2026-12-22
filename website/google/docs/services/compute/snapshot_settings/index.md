--- 
title: snapshot_settings
hide_title: false
hide_table_of_contents: false
keywords:
  - snapshot_settings
  - compute
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the snapshot_settings resource in the google compute service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>snapshot_settings</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="snapshot_settings" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.compute.snapshot_settings" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="region_snapshot_settings_get"
    values={[
        { label: 'region_snapshot_settings_get', value: 'region_snapshot_settings_get' },
        { label: 'get', value: 'get' }
    ]}
>
<TabItem value="region_snapshot_settings_get">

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
    <td><CopyableCode code="accessLocation" /></td>
    <td><code>object</code></td>
    <td>(Regional snapshots use only)Policy of which location is allowed to access snapshot. (id: SnapshotSettingsAccessLocation)</td>
</tr>
<tr>
    <td><CopyableCode code="storageLocation" /></td>
    <td><code>object</code></td>
    <td>Policy of which storage location is going to be resolved, and additional data that particularizes how the policy is going to be carried out. (id: SnapshotSettingsStorageLocationSettings)</td>
</tr>
</tbody>
</table>
</TabItem>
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
    <td><CopyableCode code="accessLocation" /></td>
    <td><code>object</code></td>
    <td>(Regional snapshots use only)Policy of which location is allowed to access snapshot. (id: SnapshotSettingsAccessLocation)</td>
</tr>
<tr>
    <td><CopyableCode code="storageLocation" /></td>
    <td><code>object</code></td>
    <td>Policy of which storage location is going to be resolved, and additional data that particularizes how the policy is going to be carried out. (id: SnapshotSettingsStorageLocationSettings)</td>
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
    <td><a href="#region_snapshot_settings_get"><CopyableCode code="region_snapshot_settings_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Get region snapshot settings.</td>
</tr>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Get snapshot settings.</td>
</tr>
<tr>
    <td><a href="#region_snapshot_settings_patch"><CopyableCode code="region_snapshot_settings_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Patch region snapshot settings.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Patch snapshot settings.</td>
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
<tr id="parameter-project">
    <td><CopyableCode code="project" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE project = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-region">
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td></td>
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
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="region_snapshot_settings_get"
    values={[
        { label: 'region_snapshot_settings_get', value: 'region_snapshot_settings_get' },
        { label: 'get', value: 'get' }
    ]}
>
<TabItem value="region_snapshot_settings_get">

Get region snapshot settings.

```sql
SELECT
accessLocation,
storageLocation
FROM google.compute.snapshot_settings
WHERE region = '{{ region }}' -- required
AND project = '{{ project }}' -- required
;
```
</TabItem>
<TabItem value="get">

Get snapshot settings.

```sql
SELECT
accessLocation,
storageLocation
FROM google.compute.snapshot_settings
WHERE project = '{{ project }}' -- required
;
```
</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="region_snapshot_settings_patch"
    values={[
        { label: 'region_snapshot_settings_patch', value: 'region_snapshot_settings_patch' },
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="region_snapshot_settings_patch">

Patch region snapshot settings.

```sql
UPDATE google.compute.snapshot_settings
SET 
data__accessLocation = '{{ accessLocation }}',
data__storageLocation = '{{ storageLocation }}'
WHERE 
region = '{{ region }}' --required
AND project = '{{ project }}' --required
AND request_id = '{{ request_id}}'
AND update_mask = '{{ update_mask}}'
RETURNING
id,
name,
clientOperationId,
creationTimestamp,
description,
endTime,
error,
getHealthOperationMetadata,
getVersionOperationMetadata,
httpErrorMessage,
httpErrorStatusCode,
insertTime,
instancesBulkInsertOperationMetadata,
kind,
operationGroupId,
operationType,
progress,
region,
selfLink,
setCommonInstanceMetadataOperationMetadata,
startTime,
status,
statusMessage,
targetId,
targetLink,
user,
warnings,
zone;
```
</TabItem>
<TabItem value="patch">

Patch snapshot settings.

```sql
UPDATE google.compute.snapshot_settings
SET 
data__accessLocation = '{{ accessLocation }}',
data__storageLocation = '{{ storageLocation }}'
WHERE 
project = '{{ project }}' --required
AND request_id = '{{ request_id}}'
AND update_mask = '{{ update_mask}}'
RETURNING
id,
name,
clientOperationId,
creationTimestamp,
description,
endTime,
error,
getHealthOperationMetadata,
getVersionOperationMetadata,
httpErrorMessage,
httpErrorStatusCode,
insertTime,
instancesBulkInsertOperationMetadata,
kind,
operationGroupId,
operationType,
progress,
region,
selfLink,
setCommonInstanceMetadataOperationMetadata,
startTime,
status,
statusMessage,
targetId,
targetLink,
user,
warnings,
zone;
```
</TabItem>
</Tabs>
