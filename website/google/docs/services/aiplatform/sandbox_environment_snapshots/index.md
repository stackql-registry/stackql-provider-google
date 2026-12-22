--- 
title: sandbox_environment_snapshots
hide_title: false
hide_table_of_contents: false
keywords:
  - sandbox_environment_snapshots
  - aiplatform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the sandbox_environment_snapshots resource in the google aiplatform service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>sandbox_environment_snapshots</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="sandbox_environment_snapshots" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.aiplatform.sandbox_environment_snapshots" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' },
        { label: 'reasoning_engines_sandbox_environment_snapshots_get', value: 'reasoning_engines_sandbox_environment_snapshots_get' },
        { label: 'reasoning_engines_sandbox_environment_snapshots_list', value: 'reasoning_engines_sandbox_environment_snapshots_list' }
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
    <td>Identifier. The resource name of the SandboxEnvironmentSnapshot. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/reasoningEngines/&#123;reasoning_engine&#125;/sandboxEnvironmentSnapshots/&#123;sandbox_environment_snapshot&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when this SandboxEnvironmentSnapshot was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The display name of the SandboxEnvironmentSnapshot.</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Optional. Timestamp in UTC of when this SandboxEnvironmentSnapshot is considered expired. This is *always* provided on output, regardless of what `expiration` was sent on input.</td>
</tr>
<tr>
    <td><CopyableCode code="owner" /></td>
    <td><code>string</code></td>
    <td>Optional. Owner information for this sandbox snapshot. Different owners will have isolations on snapshot storage and identity. If not set, snapshot will be created as the default owner.</td>
</tr>
<tr>
    <td><CopyableCode code="parentSnapshot" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the parent SandboxEnvironmentSnapshot. Empty if this is a root Snapshot (the first snapshot from a newly created sandbox). Can be used to reconstruct the whole ancestry tree of snapshots.</td>
</tr>
<tr>
    <td><CopyableCode code="postSnapshotAction" /></td>
    <td><code>string</code></td>
    <td>Optional. Input only. Action to take on the source SandboxEnvironment after the snapshot is taken. This field is only used in CreateSandboxEnvironmentSnapshotRequest and it is not stored in the resource. (POST_SNAPSHOT_ACTION_UNSPECIFIED, RUNNING, PAUSE)</td>
</tr>
<tr>
    <td><CopyableCode code="sizeBytes" /></td>
    <td><code>string (int64)</code></td>
    <td>Optional. Output only. Size of the snapshot data in bytes.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceSandboxEnvironment" /></td>
    <td><code>string</code></td>
    <td>Required. The resource name of the source SandboxEnvironment this snapshot was taken from.</td>
</tr>
<tr>
    <td><CopyableCode code="ttl" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Optional. Input only. The TTL for the sandbox environment snapshot. The expiration time is computed: now + TTL.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when this SandboxEnvironment was most recently updated.</td>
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
    <td>Identifier. The resource name of the SandboxEnvironmentSnapshot. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/reasoningEngines/&#123;reasoning_engine&#125;/sandboxEnvironmentSnapshots/&#123;sandbox_environment_snapshot&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when this SandboxEnvironmentSnapshot was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The display name of the SandboxEnvironmentSnapshot.</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Optional. Timestamp in UTC of when this SandboxEnvironmentSnapshot is considered expired. This is *always* provided on output, regardless of what `expiration` was sent on input.</td>
</tr>
<tr>
    <td><CopyableCode code="owner" /></td>
    <td><code>string</code></td>
    <td>Optional. Owner information for this sandbox snapshot. Different owners will have isolations on snapshot storage and identity. If not set, snapshot will be created as the default owner.</td>
</tr>
<tr>
    <td><CopyableCode code="parentSnapshot" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the parent SandboxEnvironmentSnapshot. Empty if this is a root Snapshot (the first snapshot from a newly created sandbox). Can be used to reconstruct the whole ancestry tree of snapshots.</td>
</tr>
<tr>
    <td><CopyableCode code="postSnapshotAction" /></td>
    <td><code>string</code></td>
    <td>Optional. Input only. Action to take on the source SandboxEnvironment after the snapshot is taken. This field is only used in CreateSandboxEnvironmentSnapshotRequest and it is not stored in the resource. (POST_SNAPSHOT_ACTION_UNSPECIFIED, RUNNING, PAUSE)</td>
</tr>
<tr>
    <td><CopyableCode code="sizeBytes" /></td>
    <td><code>string (int64)</code></td>
    <td>Optional. Output only. Size of the snapshot data in bytes.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceSandboxEnvironment" /></td>
    <td><code>string</code></td>
    <td>Required. The resource name of the source SandboxEnvironment this snapshot was taken from.</td>
</tr>
<tr>
    <td><CopyableCode code="ttl" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Optional. Input only. The TTL for the sandbox environment snapshot. The expiration time is computed: now + TTL.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when this SandboxEnvironment was most recently updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="reasoning_engines_sandbox_environment_snapshots_get">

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
    <td>Identifier. The resource name of the SandboxEnvironmentSnapshot. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/reasoningEngines/&#123;reasoning_engine&#125;/sandboxEnvironmentSnapshots/&#123;sandbox_environment_snapshot&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when this SandboxEnvironmentSnapshot was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The display name of the SandboxEnvironmentSnapshot.</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Optional. Timestamp in UTC of when this SandboxEnvironmentSnapshot is considered expired. This is *always* provided on output, regardless of what `expiration` was sent on input.</td>
</tr>
<tr>
    <td><CopyableCode code="owner" /></td>
    <td><code>string</code></td>
    <td>Optional. Owner information for this sandbox snapshot. Different owners will have isolations on snapshot storage and identity. If not set, snapshot will be created as the default owner.</td>
</tr>
<tr>
    <td><CopyableCode code="parentSnapshot" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the parent SandboxEnvironmentSnapshot. Empty if this is a root Snapshot (the first snapshot from a newly created sandbox). Can be used to reconstruct the whole ancestry tree of snapshots.</td>
</tr>
<tr>
    <td><CopyableCode code="postSnapshotAction" /></td>
    <td><code>string</code></td>
    <td>Optional. Input only. Action to take on the source SandboxEnvironment after the snapshot is taken. This field is only used in CreateSandboxEnvironmentSnapshotRequest and it is not stored in the resource. (POST_SNAPSHOT_ACTION_UNSPECIFIED, RUNNING, PAUSE)</td>
</tr>
<tr>
    <td><CopyableCode code="sizeBytes" /></td>
    <td><code>string (int64)</code></td>
    <td>Optional. Output only. Size of the snapshot data in bytes.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceSandboxEnvironment" /></td>
    <td><code>string</code></td>
    <td>Required. The resource name of the source SandboxEnvironment this snapshot was taken from.</td>
</tr>
<tr>
    <td><CopyableCode code="ttl" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Optional. Input only. The TTL for the sandbox environment snapshot. The expiration time is computed: now + TTL.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when this SandboxEnvironment was most recently updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="reasoning_engines_sandbox_environment_snapshots_list">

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
    <td>Identifier. The resource name of the SandboxEnvironmentSnapshot. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/reasoningEngines/&#123;reasoning_engine&#125;/sandboxEnvironmentSnapshots/&#123;sandbox_environment_snapshot&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when this SandboxEnvironmentSnapshot was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The display name of the SandboxEnvironmentSnapshot.</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Optional. Timestamp in UTC of when this SandboxEnvironmentSnapshot is considered expired. This is *always* provided on output, regardless of what `expiration` was sent on input.</td>
</tr>
<tr>
    <td><CopyableCode code="owner" /></td>
    <td><code>string</code></td>
    <td>Optional. Owner information for this sandbox snapshot. Different owners will have isolations on snapshot storage and identity. If not set, snapshot will be created as the default owner.</td>
</tr>
<tr>
    <td><CopyableCode code="parentSnapshot" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the parent SandboxEnvironmentSnapshot. Empty if this is a root Snapshot (the first snapshot from a newly created sandbox). Can be used to reconstruct the whole ancestry tree of snapshots.</td>
</tr>
<tr>
    <td><CopyableCode code="postSnapshotAction" /></td>
    <td><code>string</code></td>
    <td>Optional. Input only. Action to take on the source SandboxEnvironment after the snapshot is taken. This field is only used in CreateSandboxEnvironmentSnapshotRequest and it is not stored in the resource. (POST_SNAPSHOT_ACTION_UNSPECIFIED, RUNNING, PAUSE)</td>
</tr>
<tr>
    <td><CopyableCode code="sizeBytes" /></td>
    <td><code>string (int64)</code></td>
    <td>Optional. Output only. Size of the snapshot data in bytes.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceSandboxEnvironment" /></td>
    <td><code>string</code></td>
    <td>Required. The resource name of the source SandboxEnvironment this snapshot was taken from.</td>
</tr>
<tr>
    <td><CopyableCode code="ttl" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Optional. Input only. The TTL for the sandbox environment snapshot. The expiration time is computed: now + TTL.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when this SandboxEnvironment was most recently updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-reasoning_engines_id"><code>reasoning_engines_id</code></a>, <a href="#parameter-sandbox_environment_snapshots_id"><code>sandbox_environment_snapshots_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of the specific SandboxEnvironmentSnapshot.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-reasoning_engines_id"><code>reasoning_engines_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists SandboxEnvironmentSnapshots in a given reasoning engine.</td>
</tr>
<tr>
    <td><a href="#reasoning_engines_sandbox_environment_snapshots_get"><CopyableCode code="reasoning_engines_sandbox_environment_snapshots_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-reasoning_engines_id"><code>reasoning_engines_id</code></a>, <a href="#parameter-sandbox_environment_snapshots_id"><code>sandbox_environment_snapshots_id</code></a></td>
    <td></td>
    <td>Gets details of the specific SandboxEnvironmentSnapshot.</td>
</tr>
<tr>
    <td><a href="#reasoning_engines_sandbox_environment_snapshots_list"><CopyableCode code="reasoning_engines_sandbox_environment_snapshots_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-reasoning_engines_id"><code>reasoning_engines_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists SandboxEnvironmentSnapshots in a given reasoning engine.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-reasoning_engines_id"><code>reasoning_engines_id</code></a>, <a href="#parameter-sandbox_environment_snapshots_id"><code>sandbox_environment_snapshots_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes the specific SandboxEnvironmentSnapshot.</td>
</tr>
<tr>
    <td><a href="#reasoning_engines_sandbox_environment_snapshots_delete"><CopyableCode code="reasoning_engines_sandbox_environment_snapshots_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-reasoning_engines_id"><code>reasoning_engines_id</code></a>, <a href="#parameter-sandbox_environment_snapshots_id"><code>sandbox_environment_snapshots_id</code></a></td>
    <td></td>
    <td>Deletes the specific SandboxEnvironmentSnapshot.</td>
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
<tr id="parameter-reasoning_engines_id">
    <td><CopyableCode code="reasoning_engines_id" /></td>
    <td><code>string</code></td>
    <td> (wire: reasoningEnginesId)</td>
</tr>
<tr id="parameter-sandbox_environment_snapshots_id">
    <td><CopyableCode code="sandbox_environment_snapshots_id" /></td>
    <td><code>string</code></td>
    <td> (wire: sandboxEnvironmentSnapshotsId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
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
        { label: 'list', value: 'list' },
        { label: 'reasoning_engines_sandbox_environment_snapshots_get', value: 'reasoning_engines_sandbox_environment_snapshots_get' },
        { label: 'reasoning_engines_sandbox_environment_snapshots_list', value: 'reasoning_engines_sandbox_environment_snapshots_list' }
    ]}
>
<TabItem value="get">

Gets details of the specific SandboxEnvironmentSnapshot.

```sql
SELECT
name,
createTime,
displayName,
expireTime,
owner,
parentSnapshot,
postSnapshotAction,
sizeBytes,
sourceSandboxEnvironment,
ttl,
updateTime
FROM google.aiplatform.sandbox_environment_snapshots
WHERE locations_id = '{{ locations_id }}' -- required
AND reasoning_engines_id = '{{ reasoning_engines_id }}' -- required
AND sandbox_environment_snapshots_id = '{{ sandbox_environment_snapshots_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists SandboxEnvironmentSnapshots in a given reasoning engine.

```sql
SELECT
name,
createTime,
displayName,
expireTime,
owner,
parentSnapshot,
postSnapshotAction,
sizeBytes,
sourceSandboxEnvironment,
ttl,
updateTime
FROM google.aiplatform.sandbox_environment_snapshots
WHERE locations_id = '{{ locations_id }}' -- required
AND reasoning_engines_id = '{{ reasoning_engines_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="reasoning_engines_sandbox_environment_snapshots_get">

Gets details of the specific SandboxEnvironmentSnapshot.

```sql
SELECT
name,
createTime,
displayName,
expireTime,
owner,
parentSnapshot,
postSnapshotAction,
sizeBytes,
sourceSandboxEnvironment,
ttl,
updateTime
FROM google.aiplatform.sandbox_environment_snapshots
WHERE reasoning_engines_id = '{{ reasoning_engines_id }}' -- required
AND sandbox_environment_snapshots_id = '{{ sandbox_environment_snapshots_id }}' -- required
;
```
</TabItem>
<TabItem value="reasoning_engines_sandbox_environment_snapshots_list">

Lists SandboxEnvironmentSnapshots in a given reasoning engine.

```sql
SELECT
name,
createTime,
displayName,
expireTime,
owner,
parentSnapshot,
postSnapshotAction,
sizeBytes,
sourceSandboxEnvironment,
ttl,
updateTime
FROM google.aiplatform.sandbox_environment_snapshots
WHERE reasoning_engines_id = '{{ reasoning_engines_id }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' },
        { label: 'reasoning_engines_sandbox_environment_snapshots_delete', value: 'reasoning_engines_sandbox_environment_snapshots_delete' }
    ]}
>
<TabItem value="delete">

Deletes the specific SandboxEnvironmentSnapshot.

```sql
DELETE FROM google.aiplatform.sandbox_environment_snapshots
WHERE locations_id = '{{ locations_id }}' --required
AND reasoning_engines_id = '{{ reasoning_engines_id }}' --required
AND sandbox_environment_snapshots_id = '{{ sandbox_environment_snapshots_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="reasoning_engines_sandbox_environment_snapshots_delete">

Deletes the specific SandboxEnvironmentSnapshot.

```sql
DELETE FROM google.aiplatform.sandbox_environment_snapshots
WHERE reasoning_engines_id = '{{ reasoning_engines_id }}' --required
AND sandbox_environment_snapshots_id = '{{ sandbox_environment_snapshots_id }}' --required
;
```
</TabItem>
</Tabs>
