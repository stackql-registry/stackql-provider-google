--- 
title: node
hide_title: false
hide_table_of_contents: false
keywords:
  - node
  - prod_tt_sasportal
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the node resource in the google prod_tt_sasportal service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>node</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="node" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.prod_tt_sasportal.node" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="nodes_nodes_get"
    values={[
        { label: 'nodes_nodes_get', value: 'nodes_nodes_get' },
        { label: 'nodes_get', value: 'nodes_get' }
    ]}
>
<TabItem value="nodes_nodes_get">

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
<TabItem value="nodes_get">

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
    <td><a href="#nodes_nodes_get"><CopyableCode code="nodes_nodes_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-nodes_id"><code>nodes_id</code></a>, <a href="#parameter-nodes_id_1"><code>nodes_id_1</code></a></td>
    <td></td>
    <td>Returns a requested node.</td>
</tr>
<tr>
    <td><a href="#nodes_get"><CopyableCode code="nodes_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-nodes_id"><code>nodes_id</code></a></td>
    <td></td>
    <td>Returns a requested node.</td>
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
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="nodes_nodes_get"
    values={[
        { label: 'nodes_nodes_get', value: 'nodes_nodes_get' },
        { label: 'nodes_get', value: 'nodes_get' }
    ]}
>
<TabItem value="nodes_nodes_get">

Returns a requested node.

```sql
SELECT
name,
displayName,
sasUserIds
FROM google.prod_tt_sasportal.node
WHERE nodes_id = '{{ nodes_id }}' -- required
AND nodes_id_1 = '{{ nodes_id_1 }}' -- required
;
```
</TabItem>
<TabItem value="nodes_get">

Returns a requested node.

```sql
SELECT
name,
displayName,
sasUserIds
FROM google.prod_tt_sasportal.node
WHERE nodes_id = '{{ nodes_id }}' -- required
;
```
</TabItem>
</Tabs>
