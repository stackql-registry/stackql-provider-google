--- 
title: instances_latest_recovery_time
hide_title: false
hide_table_of_contents: false
keywords:
  - instances_latest_recovery_time
  - sqladmin
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the instances_latest_recovery_time resource in the google sqladmin service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>instances_latest_recovery_time</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="instances_latest_recovery_time" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.sqladmin.instances_latest_recovery_time" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get_latest_recovery_time"
    values={[
        { label: 'get_latest_recovery_time', value: 'get_latest_recovery_time' }
    ]}
>
<TabItem value="get_latest_recovery_time">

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
    <td><CopyableCode code="earliestRecoveryTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Timestamp, identifies the earliest recovery time of the source instance.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>This is always `sql#getLatestRecoveryTime`.</td>
</tr>
<tr>
    <td><CopyableCode code="latestRecoveryTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Timestamp, identifies the latest recovery time of the source instance.</td>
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
    <td><a href="#get_latest_recovery_time"><CopyableCode code="get_latest_recovery_time" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-instance"><code>instance</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-location"><code>location</code></a>, <a href="#parameter-source_instance_deletion_time"><code>source_instance_deletion_time</code></a></td>
    <td>Get Latest Recovery Time for a given instance.</td>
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
<tr id="parameter-location">
    <td><CopyableCode code="location" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-source_instance_deletion_time">
    <td><CopyableCode code="source_instance_deletion_time" /></td>
    <td><code>string (google-datetime)</code></td>
    <td> (wire: sourceInstanceDeletionTime)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get_latest_recovery_time"
    values={[
        { label: 'get_latest_recovery_time', value: 'get_latest_recovery_time' }
    ]}
>
<TabItem value="get_latest_recovery_time">

Get Latest Recovery Time for a given instance.

```sql
SELECT
earliestRecoveryTime,
kind,
latestRecoveryTime
FROM google.sqladmin.instances_latest_recovery_time
WHERE instance = '{{ instance }}' -- required
AND project = '{{ project }}' -- required
AND location = '{{ location }}'
AND source_instance_deletion_time = '{{ source_instance_deletion_time }}'
;
```
</TabItem>
</Tabs>
