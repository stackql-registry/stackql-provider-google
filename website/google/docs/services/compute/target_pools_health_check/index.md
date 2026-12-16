--- 
title: target_pools_health_check
hide_title: false
hide_table_of_contents: false
keywords:
  - target_pools_health_check
  - compute
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the target_pools_health_check resource in the google compute service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>target_pools_health_check</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="target_pools_health_check" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.compute.target_pools_health_check" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get_health"
    values={[
        { label: 'get_health', value: 'get_health' }
    ]}
>
<TabItem value="get_health">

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
    <td><CopyableCode code="healthStatus" /></td>
    <td><code>array</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of resource. Alwayscompute#targetPoolInstanceHealth when checking the health of an instance. (default: compute#targetPoolInstanceHealth)</td>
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
    <td><a href="#get_health"><CopyableCode code="get_health" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-target_pool"><code>target_pool</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Gets the most recent health check results for each IP for the<br />instance that is referenced by the given target pool.</td>
</tr>
<tr>
    <td><a href="#add_health_check"><CopyableCode code="add_health_check" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-target_pool"><code>target_pool</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Adds health check URLs to a target pool.</td>
</tr>
<tr>
    <td><a href="#remove_health_check"><CopyableCode code="remove_health_check" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-target_pool"><code>target_pool</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Removes health check URL from a target pool.</td>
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
<tr id="parameter-target_pool">
    <td><CopyableCode code="target_pool" /></td>
    <td><code>string</code></td>
    <td> (wire: targetPool)</td>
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
    defaultValue="get_health"
    values={[
        { label: 'get_health', value: 'get_health' }
    ]}
>
<TabItem value="get_health">

Gets the most recent health check results for each IP for the<br />instance that is referenced by the given target pool.

```sql
SELECT
healthStatus,
kind
FROM google.compute.target_pools_health_check
WHERE region = '{{ region }}' -- required
AND target_pool = '{{ target_pool }}' -- required
AND project = '{{ project }}' -- required
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="add_health_check"
    values={[
        { label: 'add_health_check', value: 'add_health_check' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="add_health_check">

Adds health check URLs to a target pool.

```sql
INSERT INTO google.compute.target_pools_health_check (
data__healthChecks,
region,
target_pool,
project,
request_id
)
SELECT 
'{{ healthChecks }}',
'{{ region }}',
'{{ target_pool }}',
'{{ project }}',
'{{ request_id }}'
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
zone
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: target_pools_health_check
  props:
    - name: region
      value: "{{ region }}"
      description: Required parameter for the target_pools_health_check resource.
    - name: target_pool
      value: "{{ target_pool }}"
      description: Required parameter for the target_pools_health_check resource.
    - name: project
      value: "{{ project }}"
      description: Required parameter for the target_pools_health_check resource.
    - name: healthChecks
      description: |
        The HttpHealthCheck to add to the target pool.
      value:
        - healthCheck: "{{ healthCheck }}"
    - name: request_id
      value: "{{ request_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="remove_health_check"
    values={[
        { label: 'remove_health_check', value: 'remove_health_check' }
    ]}
>
<TabItem value="remove_health_check">

Removes health check URL from a target pool.

```sql
DELETE FROM google.compute.target_pools_health_check
WHERE region = '{{ region }}' --required
AND target_pool = '{{ target_pool }}' --required
AND project = '{{ project }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>
