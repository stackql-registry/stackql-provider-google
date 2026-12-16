--- 
title: nodes
hide_title: false
hide_table_of_contents: false
keywords:
  - nodes
  - prod_tt_sasportal
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the nodes resource in the google prod_tt_sasportal service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>nodes</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="nodes" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.prod_tt_sasportal.nodes" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="nodes_nodes_nodes_list"
    values={[
        { label: 'nodes_nodes_nodes_list', value: 'nodes_nodes_nodes_list' },
        { label: 'nodes_nodes_list', value: 'nodes_nodes_list' }
    ]}
>
<TabItem value="nodes_nodes_nodes_list">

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
    <td>Output only. Resource name.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>The node's display name.</td>
</tr>
<tr>
    <td><CopyableCode code="sasUserIds" /></td>
    <td><code>array</code></td>
    <td>User ids used by the devices belonging to this node.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="nodes_nodes_list">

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
    <td>Output only. Resource name.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>The node's display name.</td>
</tr>
<tr>
    <td><CopyableCode code="sasUserIds" /></td>
    <td><code>array</code></td>
    <td>User ids used by the devices belonging to this node.</td>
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
    <td><a href="#nodes_nodes_nodes_list"><CopyableCode code="nodes_nodes_nodes_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-nodes_id"><code>nodes_id</code></a>, <a href="#parameter-nodes_id_1"><code>nodes_id_1</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists nodes.</td>
</tr>
<tr>
    <td><a href="#nodes_nodes_list"><CopyableCode code="nodes_nodes_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-nodes_id"><code>nodes_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists nodes.</td>
</tr>
<tr>
    <td><a href="#nodes_nodes_nodes_create"><CopyableCode code="nodes_nodes_nodes_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-nodes_id"><code>nodes_id</code></a>, <a href="#parameter-nodes_id_1"><code>nodes_id_1</code></a></td>
    <td></td>
    <td>Creates a new node.</td>
</tr>
<tr>
    <td><a href="#nodes_nodes_create"><CopyableCode code="nodes_nodes_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-nodes_id"><code>nodes_id</code></a></td>
    <td></td>
    <td>Creates a new node.</td>
</tr>
<tr>
    <td><a href="#customers_nodes_patch"><CopyableCode code="customers_nodes_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-customers_id"><code>customers_id</code></a>, <a href="#parameter-nodes_id"><code>nodes_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates an existing node.</td>
</tr>
<tr>
    <td><a href="#nodes_nodes_patch"><CopyableCode code="nodes_nodes_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-nodes_id"><code>nodes_id</code></a>, <a href="#parameter-nodes_id_1"><code>nodes_id_1</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates an existing node.</td>
</tr>
<tr>
    <td><a href="#nodes_nodes_delete"><CopyableCode code="nodes_nodes_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-nodes_id"><code>nodes_id</code></a>, <a href="#parameter-nodes_id_1"><code>nodes_id_1</code></a></td>
    <td></td>
    <td>Deletes a node.</td>
</tr>
<tr>
    <td><a href="#customers_nodes_move"><CopyableCode code="customers_nodes_move" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-customersId"><code>customersId</code></a>, <a href="#parameter-nodesId"><code>nodesId</code></a></td>
    <td></td>
    <td>Moves a node under another node or customer.</td>
</tr>
<tr>
    <td><a href="#nodes_nodes_move"><CopyableCode code="nodes_nodes_move" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-nodesId"><code>nodesId</code></a>, <a href="#parameter-nodesId1"><code>nodesId1</code></a></td>
    <td></td>
    <td>Moves a node under another node or customer.</td>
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
<tr id="parameter-customersId">
    <td><CopyableCode code="customersId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-customers_id">
    <td><CopyableCode code="customers_id" /></td>
    <td><code>string</code></td>
    <td> (wire: customersId)</td>
</tr>
<tr id="parameter-nodesId">
    <td><CopyableCode code="nodesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-nodesId1">
    <td><CopyableCode code="nodesId1" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-nodes_id">
    <td><CopyableCode code="nodes_id" /></td>
    <td><code>string</code></td>
    <td> (wire: nodesId)</td>
</tr>
<tr id="parameter-nodes_id_1">
    <td><CopyableCode code="nodes_id_1" /></td>
    <td><code>string</code></td>
    <td> (wire: nodesId1)</td>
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
    defaultValue="nodes_nodes_nodes_list"
    values={[
        { label: 'nodes_nodes_nodes_list', value: 'nodes_nodes_nodes_list' },
        { label: 'nodes_nodes_list', value: 'nodes_nodes_list' }
    ]}
>
<TabItem value="nodes_nodes_nodes_list">

Lists nodes.

```sql
SELECT
name,
displayName,
sasUserIds
FROM google.prod_tt_sasportal.nodes
WHERE nodes_id = '{{ nodes_id }}' -- required
AND nodes_id_1 = '{{ nodes_id_1 }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="nodes_nodes_list">

Lists nodes.

```sql
SELECT
name,
displayName,
sasUserIds
FROM google.prod_tt_sasportal.nodes
WHERE nodes_id = '{{ nodes_id }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="nodes_nodes_nodes_create"
    values={[
        { label: 'nodes_nodes_nodes_create', value: 'nodes_nodes_nodes_create' },
        { label: 'nodes_nodes_create', value: 'nodes_nodes_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="nodes_nodes_nodes_create">

Creates a new node.

```sql
INSERT INTO google.prod_tt_sasportal.nodes (
data__displayName,
data__name,
data__sasUserIds,
nodes_id,
nodes_id_1
)
SELECT 
'{{ displayName }}',
'{{ name }}',
'{{ sasUserIds }}',
'{{ nodes_id }}',
'{{ nodes_id_1 }}'
RETURNING
name,
displayName,
sasUserIds
;
```
</TabItem>
<TabItem value="nodes_nodes_create">

Creates a new node.

```sql
INSERT INTO google.prod_tt_sasportal.nodes (
data__displayName,
data__name,
data__sasUserIds,
nodes_id
)
SELECT 
'{{ displayName }}',
'{{ name }}',
'{{ sasUserIds }}',
'{{ nodes_id }}'
RETURNING
name,
displayName,
sasUserIds
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: nodes
  props:
    - name: nodes_id
      value: "{{ nodes_id }}"
      description: Required parameter for the nodes resource.
    - name: nodes_id_1
      value: "{{ nodes_id_1 }}"
      description: Required parameter for the nodes resource.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        The node's display name.
    - name: name
      value: "{{ name }}"
      description: |
        Output only. Resource name.
    - name: sasUserIds
      value:
        - "{{ sasUserIds }}"
      description: |
        User ids used by the devices belonging to this node.
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="customers_nodes_patch"
    values={[
        { label: 'customers_nodes_patch', value: 'customers_nodes_patch' },
        { label: 'nodes_nodes_patch', value: 'nodes_nodes_patch' }
    ]}
>
<TabItem value="customers_nodes_patch">

Updates an existing node.

```sql
UPDATE google.prod_tt_sasportal.nodes
SET 
data__displayName = '{{ displayName }}',
data__name = '{{ name }}',
data__sasUserIds = '{{ sasUserIds }}'
WHERE 
customers_id = '{{ customers_id }}' --required
AND nodes_id = '{{ nodes_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
displayName,
sasUserIds;
```
</TabItem>
<TabItem value="nodes_nodes_patch">

Updates an existing node.

```sql
UPDATE google.prod_tt_sasportal.nodes
SET 
data__displayName = '{{ displayName }}',
data__name = '{{ name }}',
data__sasUserIds = '{{ sasUserIds }}'
WHERE 
nodes_id = '{{ nodes_id }}' --required
AND nodes_id_1 = '{{ nodes_id_1 }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
displayName,
sasUserIds;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="nodes_nodes_delete"
    values={[
        { label: 'nodes_nodes_delete', value: 'nodes_nodes_delete' }
    ]}
>
<TabItem value="nodes_nodes_delete">

Deletes a node.

```sql
DELETE FROM google.prod_tt_sasportal.nodes
WHERE nodes_id = '{{ nodes_id }}' --required
AND nodes_id_1 = '{{ nodes_id_1 }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="customers_nodes_move"
    values={[
        { label: 'customers_nodes_move', value: 'customers_nodes_move' },
        { label: 'nodes_nodes_move', value: 'nodes_nodes_move' }
    ]}
>
<TabItem value="customers_nodes_move">

Moves a node under another node or customer.

```sql
EXEC google.prod_tt_sasportal.nodes.customers_nodes_move 
@customersId='{{ customersId }}' --required, 
@nodesId='{{ nodesId }}' --required 
@@json=
'{
"destination": "{{ destination }}"
}'
;
```
</TabItem>
<TabItem value="nodes_nodes_move">

Moves a node under another node or customer.

```sql
EXEC google.prod_tt_sasportal.nodes.nodes_nodes_move 
@nodesId='{{ nodesId }}' --required, 
@nodesId1='{{ nodesId1 }}' --required 
@@json=
'{
"destination": "{{ destination }}"
}'
;
```
</TabItem>
</Tabs>
