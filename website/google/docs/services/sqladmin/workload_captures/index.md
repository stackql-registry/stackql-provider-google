--- 
title: workload_captures
hide_title: false
hide_table_of_contents: false
keywords:
  - workload_captures
  - sqladmin
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the workload_captures resource in the google sqladmin service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>workload_captures</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="workload_captures" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.sqladmin.workload_captures" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' }
    ]}
>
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
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>This is always `sql#workloadCapturesList`.</td>
</tr>
<tr>
    <td><CopyableCode code="workloadCaptures" /></td>
    <td><code>array</code></td>
    <td>List of captured workloads for the instance.</td>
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
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-instance"><code>instance</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Lists all captured workloads associated with the instance.</td>
</tr>
<tr>
    <td><a href="#start"><CopyableCode code="start" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-instance"><code>instance</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Starts capturing the SQL queries, transactions, and other operations executed on the primary instance. This traffic is securely stored and forms a "captured workload". This workload can be replayed later on a different instance to safely test performance impacts, database upgrades, configuration changes etc. before applying them to production.</td>
</tr>
<tr>
    <td><a href="#start_replay"><CopyableCode code="start_replay" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-instance"><code>instance</code></a>, <a href="#parameter-workloadId"><code>workloadId</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Starts executing a captured workload on a separate Cloud SQL instance provisioned for workload replay. This target instance simulates the production environment without affecting the primary instance.</td>
</tr>
<tr>
    <td><a href="#stop"><CopyableCode code="stop" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-instance"><code>instance</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Stops capturing the query traffic and related operations executed on the primary instance.</td>
</tr>
<tr>
    <td><a href="#stop_replay"><CopyableCode code="stop_replay" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-instance"><code>instance</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Stops an active workload replay on the target Cloud SQL replay instance.</td>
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
<tr id="parameter-instance">
    <td><CopyableCode code="instance" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-project">
    <td><CopyableCode code="project" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE project = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-workloadId">
    <td><CopyableCode code="workloadId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="list">

Lists all captured workloads associated with the instance.

```sql
SELECT
kind,
workloadCaptures
FROM google.sqladmin.workload_captures
WHERE instance = '{{ instance }}' -- required
AND project = '{{ project }}' -- required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="start"
    values={[
        { label: 'start', value: 'start' },
        { label: 'start_replay', value: 'start_replay' },
        { label: 'stop', value: 'stop' },
        { label: 'stop_replay', value: 'stop_replay' }
    ]}
>
<TabItem value="start">

Starts capturing the SQL queries, transactions, and other operations executed on the primary instance. This traffic is securely stored and forms a "captured workload". This workload can be replayed later on a different instance to safely test performance impacts, database upgrades, configuration changes etc. before applying them to production.

```sql
EXEC google.sqladmin.workload_captures.start 
@instance='{{ instance }}' --required, 
@project='{{ project }}' --required 
@@json=
'{
"startWorkloadCaptureContext": "{{ startWorkloadCaptureContext }}"
}'
;
```
</TabItem>
<TabItem value="start_replay">

Starts executing a captured workload on a separate Cloud SQL instance provisioned for workload replay. This target instance simulates the production environment without affecting the primary instance.

```sql
EXEC google.sqladmin.workload_captures.start_replay 
@instance='{{ instance }}' --required, 
@workloadId='{{ workloadId }}' --required, 
@project='{{ project }}' --required 
@@json=
'{
"startWorkloadReplayContext": "{{ startWorkloadReplayContext }}"
}'
;
```
</TabItem>
<TabItem value="stop">

Stops capturing the query traffic and related operations executed on the primary instance.

```sql
EXEC google.sqladmin.workload_captures.stop 
@instance='{{ instance }}' --required, 
@project='{{ project }}' --required 
@@json=
'{
"stopWorkloadCaptureContext": "{{ stopWorkloadCaptureContext }}"
}'
;
```
</TabItem>
<TabItem value="stop_replay">

Stops an active workload replay on the target Cloud SQL replay instance.

```sql
EXEC google.sqladmin.workload_captures.stop_replay 
@instance='{{ instance }}' --required, 
@project='{{ project }}' --required 
@@json=
'{
"stopWorkloadReplayContext": "{{ stopWorkloadReplayContext }}"
}'
;
```
</TabItem>
</Tabs>
