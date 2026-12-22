--- 
title: customer_nodes
hide_title: false
hide_table_of_contents: false
keywords:
  - customer_nodes
  - prod_tt_sasportal
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the customer_nodes resource in the google prod_tt_sasportal service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>customer_nodes</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="customer_nodes" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.prod_tt_sasportal.customer_nodes" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="customers_nodes_nodes_list"
    values={[
        { label: 'customers_nodes_nodes_list', value: 'customers_nodes_nodes_list' },
        { label: 'customers_nodes_list', value: 'customers_nodes_list' }
    ]}
>
<TabItem value="customers_nodes_nodes_list">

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
<TabItem value="customers_nodes_list">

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
    <td><a href="#customers_nodes_nodes_list"><CopyableCode code="customers_nodes_nodes_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-customers_id"><code>customers_id</code></a>, <a href="#parameter-nodes_id"><code>nodes_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists nodes.</td>
</tr>
<tr>
    <td><a href="#customers_nodes_list"><CopyableCode code="customers_nodes_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-customers_id"><code>customers_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists nodes.</td>
</tr>
<tr>
    <td><a href="#customers_nodes_nodes_create"><CopyableCode code="customers_nodes_nodes_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-customers_id"><code>customers_id</code></a>, <a href="#parameter-nodes_id"><code>nodes_id</code></a></td>
    <td></td>
    <td>Creates a new node.</td>
</tr>
<tr>
    <td><a href="#customers_nodes_create"><CopyableCode code="customers_nodes_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-customers_id"><code>customers_id</code></a></td>
    <td></td>
    <td>Creates a new node.</td>
</tr>
<tr>
    <td><a href="#customers_nodes_delete"><CopyableCode code="customers_nodes_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-customers_id"><code>customers_id</code></a>, <a href="#parameter-nodes_id"><code>nodes_id</code></a></td>
    <td></td>
    <td>Deletes a node.</td>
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
<tr id="parameter-customers_id">
    <td><CopyableCode code="customers_id" /></td>
    <td><code>string</code></td>
    <td> (wire: customersId)</td>
</tr>
<tr id="parameter-nodes_id">
    <td><CopyableCode code="nodes_id" /></td>
    <td><code>string</code></td>
    <td> (wire: nodesId)</td>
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
    defaultValue="customers_nodes_nodes_list"
    values={[
        { label: 'customers_nodes_nodes_list', value: 'customers_nodes_nodes_list' },
        { label: 'customers_nodes_list', value: 'customers_nodes_list' }
    ]}
>
<TabItem value="customers_nodes_nodes_list">

Lists nodes.

```sql
SELECT
name,
displayName,
sasUserIds
FROM google.prod_tt_sasportal.customer_nodes
WHERE customers_id = '{{ customers_id }}' -- required
AND nodes_id = '{{ nodes_id }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="customers_nodes_list">

Lists nodes.

```sql
SELECT
name,
displayName,
sasUserIds
FROM google.prod_tt_sasportal.customer_nodes
WHERE customers_id = '{{ customers_id }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="customers_nodes_nodes_create"
    values={[
        { label: 'customers_nodes_nodes_create', value: 'customers_nodes_nodes_create' },
        { label: 'customers_nodes_create', value: 'customers_nodes_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="customers_nodes_nodes_create">

Creates a new node.

```sql
INSERT INTO google.prod_tt_sasportal.customer_nodes (
data__displayName,
data__name,
data__sasUserIds,
customers_id,
nodes_id
)
SELECT 
'{{ displayName }}',
'{{ name }}',
'{{ sasUserIds }}',
'{{ customers_id }}',
'{{ nodes_id }}'
RETURNING
name,
displayName,
sasUserIds
;
```
</TabItem>
<TabItem value="customers_nodes_create">

Creates a new node.

```sql
INSERT INTO google.prod_tt_sasportal.customer_nodes (
data__displayName,
data__name,
data__sasUserIds,
customers_id
)
SELECT 
'{{ displayName }}',
'{{ name }}',
'{{ sasUserIds }}',
'{{ customers_id }}'
RETURNING
name,
displayName,
sasUserIds
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: customer_nodes
  props:
    - name: customers_id
      value: "{{ customers_id }}"
      description: Required parameter for the customer_nodes resource.
    - name: nodes_id
      value: "{{ nodes_id }}"
      description: Required parameter for the customer_nodes resource.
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


## `DELETE` examples

<Tabs
    defaultValue="customers_nodes_delete"
    values={[
        { label: 'customers_nodes_delete', value: 'customers_nodes_delete' }
    ]}
>
<TabItem value="customers_nodes_delete">

Deletes a node.

```sql
DELETE FROM google.prod_tt_sasportal.customer_nodes
WHERE customers_id = '{{ customers_id }}' --required
AND nodes_id = '{{ nodes_id }}' --required
;
```
</TabItem>
</Tabs>
