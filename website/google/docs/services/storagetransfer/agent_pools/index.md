--- 
title: agent_pools
hide_title: false
hide_table_of_contents: false
keywords:
  - agent_pools
  - storagetransfer
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the agent_pools resource in the google storagetransfer service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>agent_pools</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="agent_pools" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.storagetransfer.agent_pools" /></td></tr>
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
    <td>Required. Specifies a unique string that identifies the agent pool. Format: `projects/&#123;project_id&#125;/agentPools/&#123;agent_pool_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="bandwidthLimit" /></td>
    <td><code>object</code></td>
    <td>Specifies the bandwidth limit details. If this field is unspecified, the default value is set as 'No Limit'. (id: BandwidthLimit)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Specifies the client-specified AgentPool description.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Specifies the state of the AgentPool. (STATE_UNSPECIFIED, CREATING, CREATED, DELETING)</td>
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
    <td>Required. Specifies a unique string that identifies the agent pool. Format: `projects/&#123;project_id&#125;/agentPools/&#123;agent_pool_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="bandwidthLimit" /></td>
    <td><code>object</code></td>
    <td>Specifies the bandwidth limit details. If this field is unspecified, the default value is set as 'No Limit'. (id: BandwidthLimit)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Specifies the client-specified AgentPool description.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Specifies the state of the AgentPool. (STATE_UNSPECIFIED, CREATING, CREATED, DELETING)</td>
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
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-agent_pools_id"><code>agent_pools_id</code></a></td>
    <td></td>
    <td>Gets an agent pool.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists agent pools.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a></td>
    <td><a href="#parameter-agent_pool_id"><code>agent_pool_id</code></a></td>
    <td>Creates an agent pool resource.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-agent_pools_id"><code>agent_pools_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates an existing agent pool resource.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-agent_pools_id"><code>agent_pools_id</code></a></td>
    <td></td>
    <td>Deletes an agent pool.</td>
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
<tr id="parameter-agent_pools_id">
    <td><CopyableCode code="agent_pools_id" /></td>
    <td><code>string</code></td>
    <td> (wire: agentPoolsId)</td>
</tr>
<tr id="parameter-projects_id">
    <td><CopyableCode code="projects_id" /></td>
    <td><code>string</code></td>
    <td> (wire: projectsId)</td>
</tr>
<tr id="parameter-agent_pool_id">
    <td><CopyableCode code="agent_pool_id" /></td>
    <td><code>string</code></td>
    <td> (wire: agentPoolId)</td>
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

Gets an agent pool.

```sql
SELECT
name,
bandwidthLimit,
displayName,
state
FROM google.storagetransfer.agent_pools
WHERE projects_id = '{{ projects_id }}' -- required
AND agent_pools_id = '{{ agent_pools_id }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists agent pools.

```sql
SELECT
name,
bandwidthLimit,
displayName,
state
FROM google.storagetransfer.agent_pools
WHERE projects_id = '{{ projects_id }}' -- required
AND filter = '{{ filter }}'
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

Creates an agent pool resource.

```sql
INSERT INTO google.storagetransfer.agent_pools (
data__bandwidthLimit,
data__displayName,
data__name,
projects_id,
agent_pool_id
)
SELECT 
'{{ bandwidthLimit }}',
'{{ displayName }}',
'{{ name }}',
'{{ projects_id }}',
'{{ agent_pool_id }}'
RETURNING
name,
bandwidthLimit,
displayName,
state
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: agent_pools
  props:
    - name: projects_id
      value: "{{ projects_id }}"
      description: Required parameter for the agent_pools resource.
    - name: bandwidthLimit
      description: |
        Specifies the bandwidth limit details. If this field is unspecified, the default value is set as 'No Limit'.
      value:
        limitMbps: "{{ limitMbps }}"
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Specifies the client-specified AgentPool description.
    - name: name
      value: "{{ name }}"
      description: |
        Required. Specifies a unique string that identifies the agent pool. Format: \`projects/{project_id}/agentPools/{agent_pool_id}\`
    - name: agent_pool_id
      value: "{{ agent_pool_id }}"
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

Updates an existing agent pool resource.

```sql
UPDATE google.storagetransfer.agent_pools
SET 
data__bandwidthLimit = '{{ bandwidthLimit }}',
data__displayName = '{{ displayName }}',
data__name = '{{ name }}'
WHERE 
projects_id = '{{ projects_id }}' --required
AND agent_pools_id = '{{ agent_pools_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
bandwidthLimit,
displayName,
state;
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

Deletes an agent pool.

```sql
DELETE FROM google.storagetransfer.agent_pools
WHERE projects_id = '{{ projects_id }}' --required
AND agent_pools_id = '{{ agent_pools_id }}' --required
;
```
</TabItem>
</Tabs>
