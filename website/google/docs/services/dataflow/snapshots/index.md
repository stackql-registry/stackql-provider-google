--- 
title: snapshots
hide_title: false
hide_table_of_contents: false
keywords:
  - snapshots
  - dataflow
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the snapshots resource in the google dataflow service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>snapshots</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="snapshots" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dataflow.snapshots" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_jobs_snapshots_list"
    values={[
        { label: 'projects_locations_jobs_snapshots_list', value: 'projects_locations_jobs_snapshots_list' },
        { label: 'projects_locations_snapshots_get', value: 'projects_locations_snapshots_get' },
        { label: 'projects_locations_snapshots_list', value: 'projects_locations_snapshots_list' },
        { label: 'projects_snapshots_get', value: 'projects_snapshots_get' },
        { label: 'projects_snapshots_list', value: 'projects_snapshots_list' }
    ]}
>
<TabItem value="projects_locations_jobs_snapshots_list">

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
    <td><CopyableCode code="snapshots" /></td>
    <td><code>array</code></td>
    <td>Returned snapshots.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_snapshots_get">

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
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>The unique ID of this snapshot.</td>
</tr>
<tr>
    <td><CopyableCode code="creationTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time this snapshot was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>User specified description of the snapshot. Maybe empty.</td>
</tr>
<tr>
    <td><CopyableCode code="diskSizeBytes" /></td>
    <td><code>string (int64)</code></td>
    <td>The disk byte size of the snapshot. Only available for snapshots in READY state.</td>
</tr>
<tr>
    <td><CopyableCode code="projectId" /></td>
    <td><code>string</code></td>
    <td>The project this snapshot belongs to.</td>
</tr>
<tr>
    <td><CopyableCode code="pubsubMetadata" /></td>
    <td><code>array</code></td>
    <td>Pub/Sub snapshot metadata.</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>Cloud region where this snapshot lives in, e.g., "us-central1".</td>
</tr>
<tr>
    <td><CopyableCode code="sourceJobId" /></td>
    <td><code>string</code></td>
    <td>The job this snapshot was created from.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>State of the snapshot. (UNKNOWN_SNAPSHOT_STATE, PENDING, RUNNING, READY, FAILED, DELETED)</td>
</tr>
<tr>
    <td><CopyableCode code="ttl" /></td>
    <td><code>string (google-duration)</code></td>
    <td>The time after which this snapshot will be automatically deleted.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_snapshots_list">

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
    <td><CopyableCode code="snapshots" /></td>
    <td><code>array</code></td>
    <td>Returned snapshots.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_snapshots_get">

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
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>The unique ID of this snapshot.</td>
</tr>
<tr>
    <td><CopyableCode code="creationTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time this snapshot was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>User specified description of the snapshot. Maybe empty.</td>
</tr>
<tr>
    <td><CopyableCode code="diskSizeBytes" /></td>
    <td><code>string (int64)</code></td>
    <td>The disk byte size of the snapshot. Only available for snapshots in READY state.</td>
</tr>
<tr>
    <td><CopyableCode code="projectId" /></td>
    <td><code>string</code></td>
    <td>The project this snapshot belongs to.</td>
</tr>
<tr>
    <td><CopyableCode code="pubsubMetadata" /></td>
    <td><code>array</code></td>
    <td>Pub/Sub snapshot metadata.</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>Cloud region where this snapshot lives in, e.g., "us-central1".</td>
</tr>
<tr>
    <td><CopyableCode code="sourceJobId" /></td>
    <td><code>string</code></td>
    <td>The job this snapshot was created from.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>State of the snapshot. (UNKNOWN_SNAPSHOT_STATE, PENDING, RUNNING, READY, FAILED, DELETED)</td>
</tr>
<tr>
    <td><CopyableCode code="ttl" /></td>
    <td><code>string (google-duration)</code></td>
    <td>The time after which this snapshot will be automatically deleted.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_snapshots_list">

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
    <td><CopyableCode code="snapshots" /></td>
    <td><code>array</code></td>
    <td>Returned snapshots.</td>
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
    <td><a href="#projects_locations_jobs_snapshots_list"><CopyableCode code="projects_locations_jobs_snapshots_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-location"><code>location</code></a>, <a href="#parameter-job_id"><code>job_id</code></a>, <a href="#parameter-projectId"><code>projectId</code></a></td>
    <td></td>
    <td>Lists snapshots.</td>
</tr>
<tr>
    <td><a href="#projects_locations_snapshots_get"><CopyableCode code="projects_locations_snapshots_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-location"><code>location</code></a>, <a href="#parameter-snapshot_id"><code>snapshot_id</code></a>, <a href="#parameter-projectId"><code>projectId</code></a></td>
    <td></td>
    <td>Gets information about a snapshot.</td>
</tr>
<tr>
    <td><a href="#projects_locations_snapshots_list"><CopyableCode code="projects_locations_snapshots_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-location"><code>location</code></a>, <a href="#parameter-projectId"><code>projectId</code></a></td>
    <td><a href="#parameter-job_id"><code>job_id</code></a></td>
    <td>Lists snapshots.</td>
</tr>
<tr>
    <td><a href="#projects_snapshots_get"><CopyableCode code="projects_snapshots_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-snapshot_id"><code>snapshot_id</code></a>, <a href="#parameter-projectId"><code>projectId</code></a></td>
    <td><a href="#parameter-location"><code>location</code></a></td>
    <td>Gets information about a snapshot.</td>
</tr>
<tr>
    <td><a href="#projects_snapshots_list"><CopyableCode code="projects_snapshots_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projectId"><code>projectId</code></a></td>
    <td><a href="#parameter-job_id"><code>job_id</code></a>, <a href="#parameter-location"><code>location</code></a></td>
    <td>Lists snapshots.</td>
</tr>
<tr>
    <td><a href="#projects_locations_snapshots_delete"><CopyableCode code="projects_locations_snapshots_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-location"><code>location</code></a>, <a href="#parameter-snapshot_id"><code>snapshot_id</code></a>, <a href="#parameter-projectId"><code>projectId</code></a></td>
    <td></td>
    <td>Deletes a snapshot.</td>
</tr>
<tr>
    <td><a href="#projects_delete_snapshots"><CopyableCode code="projects_delete_snapshots" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-projectId"><code>projectId</code></a></td>
    <td><a href="#parameter-location"><code>location</code></a>, <a href="#parameter-snapshot_id"><code>snapshot_id</code></a></td>
    <td>Deletes a snapshot.</td>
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
<tr id="parameter-job_id">
    <td><CopyableCode code="job_id" /></td>
    <td><code>string</code></td>
    <td> (wire: jobId)</td>
</tr>
<tr id="parameter-location">
    <td><CopyableCode code="location" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-projectId">
    <td><CopyableCode code="projectId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-snapshot_id">
    <td><CopyableCode code="snapshot_id" /></td>
    <td><code>string</code></td>
    <td> (wire: snapshotId)</td>
</tr>
<tr id="parameter-job_id">
    <td><CopyableCode code="job_id" /></td>
    <td><code>string</code></td>
    <td> (wire: jobId)</td>
</tr>
<tr id="parameter-location">
    <td><CopyableCode code="location" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-snapshot_id">
    <td><CopyableCode code="snapshot_id" /></td>
    <td><code>string</code></td>
    <td> (wire: snapshotId)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_jobs_snapshots_list"
    values={[
        { label: 'projects_locations_jobs_snapshots_list', value: 'projects_locations_jobs_snapshots_list' },
        { label: 'projects_locations_snapshots_get', value: 'projects_locations_snapshots_get' },
        { label: 'projects_locations_snapshots_list', value: 'projects_locations_snapshots_list' },
        { label: 'projects_snapshots_get', value: 'projects_snapshots_get' },
        { label: 'projects_snapshots_list', value: 'projects_snapshots_list' }
    ]}
>
<TabItem value="projects_locations_jobs_snapshots_list">

Lists snapshots.

```sql
SELECT
snapshots
FROM google.dataflow.snapshots
WHERE location = '{{ location }}' -- required
AND job_id = '{{ job_id }}' -- required
AND projectId = '{{ projectId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_snapshots_get">

Gets information about a snapshot.

```sql
SELECT
id,
creationTime,
description,
diskSizeBytes,
projectId,
pubsubMetadata,
region,
sourceJobId,
state,
ttl
FROM google.dataflow.snapshots
WHERE location = '{{ location }}' -- required
AND snapshot_id = '{{ snapshot_id }}' -- required
AND projectId = '{{ projectId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_snapshots_list">

Lists snapshots.

```sql
SELECT
snapshots
FROM google.dataflow.snapshots
WHERE location = '{{ location }}' -- required
AND projectId = '{{ projectId }}' -- required
AND job_id = '{{ job_id }}'
;
```
</TabItem>
<TabItem value="projects_snapshots_get">

Gets information about a snapshot.

```sql
SELECT
id,
creationTime,
description,
diskSizeBytes,
projectId,
pubsubMetadata,
region,
sourceJobId,
state,
ttl
FROM google.dataflow.snapshots
WHERE snapshot_id = '{{ snapshot_id }}' -- required
AND projectId = '{{ projectId }}' -- required
AND location = '{{ location }}'
;
```
</TabItem>
<TabItem value="projects_snapshots_list">

Lists snapshots.

```sql
SELECT
snapshots
FROM google.dataflow.snapshots
WHERE projectId = '{{ projectId }}' -- required
AND job_id = '{{ job_id }}'
AND location = '{{ location }}'
;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_snapshots_delete"
    values={[
        { label: 'projects_locations_snapshots_delete', value: 'projects_locations_snapshots_delete' },
        { label: 'projects_delete_snapshots', value: 'projects_delete_snapshots' }
    ]}
>
<TabItem value="projects_locations_snapshots_delete">

Deletes a snapshot.

```sql
DELETE FROM google.dataflow.snapshots
WHERE location = '{{ location }}' --required
AND snapshot_id = '{{ snapshot_id }}' --required
AND projectId = '{{ projectId }}' --required
;
```
</TabItem>
<TabItem value="projects_delete_snapshots">

Deletes a snapshot.

```sql
DELETE FROM google.dataflow.snapshots
WHERE projectId = '{{ projectId }}' --required
AND location = '{{ location }}'
AND snapshot_id = '{{ snapshot_id }}'
;
```
</TabItem>
</Tabs>
