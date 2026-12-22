--- 
title: deployments
hide_title: false
hide_table_of_contents: false
keywords:
  - deployments
  - prod_tt_sasportal
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the deployments resource in the google prod_tt_sasportal service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>deployments</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="deployments" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.prod_tt_sasportal.deployments" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="customers_deployments_get"
    values={[
        { label: 'customers_deployments_get', value: 'customers_deployments_get' },
        { label: 'customers_nodes_deployments_list', value: 'customers_nodes_deployments_list' },
        { label: 'nodes_deployments_get', value: 'nodes_deployments_get' },
        { label: 'nodes_nodes_deployments_list', value: 'nodes_nodes_deployments_list' },
        { label: 'customers_deployments_list', value: 'customers_deployments_list' },
        { label: 'deployments_get', value: 'deployments_get' },
        { label: 'nodes_deployments_list', value: 'nodes_deployments_list' }
    ]}
>
<TabItem value="customers_deployments_get">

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
    <td>The deployment's display name.</td>
</tr>
<tr>
    <td><CopyableCode code="frns" /></td>
    <td><code>array</code></td>
    <td>Output only. The FCC Registration Numbers (FRNs) copied from its direct parent.</td>
</tr>
<tr>
    <td><CopyableCode code="sasUserIds" /></td>
    <td><code>array</code></td>
    <td>User ID used by the devices belonging to this deployment. Each deployment should be associated with one unique user ID.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="customers_nodes_deployments_list">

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
    <td>The deployment's display name.</td>
</tr>
<tr>
    <td><CopyableCode code="frns" /></td>
    <td><code>array</code></td>
    <td>Output only. The FCC Registration Numbers (FRNs) copied from its direct parent.</td>
</tr>
<tr>
    <td><CopyableCode code="sasUserIds" /></td>
    <td><code>array</code></td>
    <td>User ID used by the devices belonging to this deployment. Each deployment should be associated with one unique user ID.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="nodes_deployments_get">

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
    <td>The deployment's display name.</td>
</tr>
<tr>
    <td><CopyableCode code="frns" /></td>
    <td><code>array</code></td>
    <td>Output only. The FCC Registration Numbers (FRNs) copied from its direct parent.</td>
</tr>
<tr>
    <td><CopyableCode code="sasUserIds" /></td>
    <td><code>array</code></td>
    <td>User ID used by the devices belonging to this deployment. Each deployment should be associated with one unique user ID.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="nodes_nodes_deployments_list">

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
    <td>The deployment's display name.</td>
</tr>
<tr>
    <td><CopyableCode code="frns" /></td>
    <td><code>array</code></td>
    <td>Output only. The FCC Registration Numbers (FRNs) copied from its direct parent.</td>
</tr>
<tr>
    <td><CopyableCode code="sasUserIds" /></td>
    <td><code>array</code></td>
    <td>User ID used by the devices belonging to this deployment. Each deployment should be associated with one unique user ID.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="customers_deployments_list">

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
    <td>The deployment's display name.</td>
</tr>
<tr>
    <td><CopyableCode code="frns" /></td>
    <td><code>array</code></td>
    <td>Output only. The FCC Registration Numbers (FRNs) copied from its direct parent.</td>
</tr>
<tr>
    <td><CopyableCode code="sasUserIds" /></td>
    <td><code>array</code></td>
    <td>User ID used by the devices belonging to this deployment. Each deployment should be associated with one unique user ID.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="deployments_get">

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
    <td>The deployment's display name.</td>
</tr>
<tr>
    <td><CopyableCode code="frns" /></td>
    <td><code>array</code></td>
    <td>Output only. The FCC Registration Numbers (FRNs) copied from its direct parent.</td>
</tr>
<tr>
    <td><CopyableCode code="sasUserIds" /></td>
    <td><code>array</code></td>
    <td>User ID used by the devices belonging to this deployment. Each deployment should be associated with one unique user ID.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="nodes_deployments_list">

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
    <td>The deployment's display name.</td>
</tr>
<tr>
    <td><CopyableCode code="frns" /></td>
    <td><code>array</code></td>
    <td>Output only. The FCC Registration Numbers (FRNs) copied from its direct parent.</td>
</tr>
<tr>
    <td><CopyableCode code="sasUserIds" /></td>
    <td><code>array</code></td>
    <td>User ID used by the devices belonging to this deployment. Each deployment should be associated with one unique user ID.</td>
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
    <td><a href="#customers_deployments_get"><CopyableCode code="customers_deployments_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-customers_id"><code>customers_id</code></a>, <a href="#parameter-deployments_id"><code>deployments_id</code></a></td>
    <td></td>
    <td>Returns a requested deployment.</td>
</tr>
<tr>
    <td><a href="#customers_nodes_deployments_list"><CopyableCode code="customers_nodes_deployments_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-customers_id"><code>customers_id</code></a>, <a href="#parameter-nodes_id"><code>nodes_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists deployments.</td>
</tr>
<tr>
    <td><a href="#nodes_deployments_get"><CopyableCode code="nodes_deployments_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-nodes_id"><code>nodes_id</code></a>, <a href="#parameter-deployments_id"><code>deployments_id</code></a></td>
    <td></td>
    <td>Returns a requested deployment.</td>
</tr>
<tr>
    <td><a href="#nodes_nodes_deployments_list"><CopyableCode code="nodes_nodes_deployments_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-nodes_id"><code>nodes_id</code></a>, <a href="#parameter-nodes_id_1"><code>nodes_id_1</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists deployments.</td>
</tr>
<tr>
    <td><a href="#customers_deployments_list"><CopyableCode code="customers_deployments_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-customers_id"><code>customers_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists deployments.</td>
</tr>
<tr>
    <td><a href="#deployments_get"><CopyableCode code="deployments_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-deployments_id"><code>deployments_id</code></a></td>
    <td></td>
    <td>Returns a requested deployment.</td>
</tr>
<tr>
    <td><a href="#nodes_deployments_list"><CopyableCode code="nodes_deployments_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-nodes_id"><code>nodes_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists deployments.</td>
</tr>
<tr>
    <td><a href="#customers_nodes_deployments_create"><CopyableCode code="customers_nodes_deployments_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-customers_id"><code>customers_id</code></a>, <a href="#parameter-nodes_id"><code>nodes_id</code></a></td>
    <td></td>
    <td>Creates a new deployment.</td>
</tr>
<tr>
    <td><a href="#nodes_nodes_deployments_create"><CopyableCode code="nodes_nodes_deployments_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-nodes_id"><code>nodes_id</code></a>, <a href="#parameter-nodes_id_1"><code>nodes_id_1</code></a></td>
    <td></td>
    <td>Creates a new deployment.</td>
</tr>
<tr>
    <td><a href="#customers_deployments_create"><CopyableCode code="customers_deployments_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-customers_id"><code>customers_id</code></a></td>
    <td></td>
    <td>Creates a new deployment.</td>
</tr>
<tr>
    <td><a href="#customers_deployments_patch"><CopyableCode code="customers_deployments_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-customers_id"><code>customers_id</code></a>, <a href="#parameter-deployments_id"><code>deployments_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates an existing deployment.</td>
</tr>
<tr>
    <td><a href="#nodes_deployments_patch"><CopyableCode code="nodes_deployments_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-nodes_id"><code>nodes_id</code></a>, <a href="#parameter-deployments_id"><code>deployments_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates an existing deployment.</td>
</tr>
<tr>
    <td><a href="#customers_deployments_delete"><CopyableCode code="customers_deployments_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-customers_id"><code>customers_id</code></a>, <a href="#parameter-deployments_id"><code>deployments_id</code></a></td>
    <td></td>
    <td>Deletes a deployment.</td>
</tr>
<tr>
    <td><a href="#nodes_deployments_delete"><CopyableCode code="nodes_deployments_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-nodes_id"><code>nodes_id</code></a>, <a href="#parameter-deployments_id"><code>deployments_id</code></a></td>
    <td></td>
    <td>Deletes a deployment.</td>
</tr>
<tr>
    <td><a href="#customers_deployments_move"><CopyableCode code="customers_deployments_move" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-customersId"><code>customersId</code></a>, <a href="#parameter-deploymentsId"><code>deploymentsId</code></a></td>
    <td></td>
    <td>Moves a deployment under another node or customer.</td>
</tr>
<tr>
    <td><a href="#nodes_deployments_move"><CopyableCode code="nodes_deployments_move" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-nodesId"><code>nodesId</code></a>, <a href="#parameter-deploymentsId"><code>deploymentsId</code></a></td>
    <td></td>
    <td>Moves a deployment under another node or customer.</td>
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
<tr id="parameter-deploymentsId">
    <td><CopyableCode code="deploymentsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-deployments_id">
    <td><CopyableCode code="deployments_id" /></td>
    <td><code>string</code></td>
    <td> (wire: deploymentsId)</td>
</tr>
<tr id="parameter-nodesId">
    <td><CopyableCode code="nodesId" /></td>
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
    defaultValue="customers_deployments_get"
    values={[
        { label: 'customers_deployments_get', value: 'customers_deployments_get' },
        { label: 'customers_nodes_deployments_list', value: 'customers_nodes_deployments_list' },
        { label: 'nodes_deployments_get', value: 'nodes_deployments_get' },
        { label: 'nodes_nodes_deployments_list', value: 'nodes_nodes_deployments_list' },
        { label: 'customers_deployments_list', value: 'customers_deployments_list' },
        { label: 'deployments_get', value: 'deployments_get' },
        { label: 'nodes_deployments_list', value: 'nodes_deployments_list' }
    ]}
>
<TabItem value="customers_deployments_get">

Returns a requested deployment.

```sql
SELECT
name,
displayName,
frns,
sasUserIds
FROM google.prod_tt_sasportal.deployments
WHERE customers_id = '{{ customers_id }}' -- required
AND deployments_id = '{{ deployments_id }}' -- required
;
```
</TabItem>
<TabItem value="customers_nodes_deployments_list">

Lists deployments.

```sql
SELECT
name,
displayName,
frns,
sasUserIds
FROM google.prod_tt_sasportal.deployments
WHERE customers_id = '{{ customers_id }}' -- required
AND nodes_id = '{{ nodes_id }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="nodes_deployments_get">

Returns a requested deployment.

```sql
SELECT
name,
displayName,
frns,
sasUserIds
FROM google.prod_tt_sasportal.deployments
WHERE nodes_id = '{{ nodes_id }}' -- required
AND deployments_id = '{{ deployments_id }}' -- required
;
```
</TabItem>
<TabItem value="nodes_nodes_deployments_list">

Lists deployments.

```sql
SELECT
name,
displayName,
frns,
sasUserIds
FROM google.prod_tt_sasportal.deployments
WHERE nodes_id = '{{ nodes_id }}' -- required
AND nodes_id_1 = '{{ nodes_id_1 }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="customers_deployments_list">

Lists deployments.

```sql
SELECT
name,
displayName,
frns,
sasUserIds
FROM google.prod_tt_sasportal.deployments
WHERE customers_id = '{{ customers_id }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="deployments_get">

Returns a requested deployment.

```sql
SELECT
name,
displayName,
frns,
sasUserIds
FROM google.prod_tt_sasportal.deployments
WHERE deployments_id = '{{ deployments_id }}' -- required
;
```
</TabItem>
<TabItem value="nodes_deployments_list">

Lists deployments.

```sql
SELECT
name,
displayName,
frns,
sasUserIds
FROM google.prod_tt_sasportal.deployments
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
    defaultValue="customers_nodes_deployments_create"
    values={[
        { label: 'customers_nodes_deployments_create', value: 'customers_nodes_deployments_create' },
        { label: 'nodes_nodes_deployments_create', value: 'nodes_nodes_deployments_create' },
        { label: 'customers_deployments_create', value: 'customers_deployments_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="customers_nodes_deployments_create">

Creates a new deployment.

```sql
INSERT INTO google.prod_tt_sasportal.deployments (
data__displayName,
data__sasUserIds,
customers_id,
nodes_id
)
SELECT 
'{{ displayName }}',
'{{ sasUserIds }}',
'{{ customers_id }}',
'{{ nodes_id }}'
RETURNING
name,
displayName,
frns,
sasUserIds
;
```
</TabItem>
<TabItem value="nodes_nodes_deployments_create">

Creates a new deployment.

```sql
INSERT INTO google.prod_tt_sasportal.deployments (
data__displayName,
data__sasUserIds,
nodes_id,
nodes_id_1
)
SELECT 
'{{ displayName }}',
'{{ sasUserIds }}',
'{{ nodes_id }}',
'{{ nodes_id_1 }}'
RETURNING
name,
displayName,
frns,
sasUserIds
;
```
</TabItem>
<TabItem value="customers_deployments_create">

Creates a new deployment.

```sql
INSERT INTO google.prod_tt_sasportal.deployments (
data__displayName,
data__sasUserIds,
customers_id
)
SELECT 
'{{ displayName }}',
'{{ sasUserIds }}',
'{{ customers_id }}'
RETURNING
name,
displayName,
frns,
sasUserIds
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: deployments
  props:
    - name: customers_id
      value: "{{ customers_id }}"
      description: Required parameter for the deployments resource.
    - name: nodes_id
      value: "{{ nodes_id }}"
      description: Required parameter for the deployments resource.
    - name: nodes_id_1
      value: "{{ nodes_id_1 }}"
      description: Required parameter for the deployments resource.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        The deployment's display name.
    - name: sasUserIds
      value:
        - "{{ sasUserIds }}"
      description: |
        User ID used by the devices belonging to this deployment. Each deployment should be associated with one unique user ID.
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="customers_deployments_patch"
    values={[
        { label: 'customers_deployments_patch', value: 'customers_deployments_patch' },
        { label: 'nodes_deployments_patch', value: 'nodes_deployments_patch' }
    ]}
>
<TabItem value="customers_deployments_patch">

Updates an existing deployment.

```sql
UPDATE google.prod_tt_sasportal.deployments
SET 
data__displayName = '{{ displayName }}',
data__sasUserIds = '{{ sasUserIds }}'
WHERE 
customers_id = '{{ customers_id }}' --required
AND deployments_id = '{{ deployments_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
displayName,
frns,
sasUserIds;
```
</TabItem>
<TabItem value="nodes_deployments_patch">

Updates an existing deployment.

```sql
UPDATE google.prod_tt_sasportal.deployments
SET 
data__displayName = '{{ displayName }}',
data__sasUserIds = '{{ sasUserIds }}'
WHERE 
nodes_id = '{{ nodes_id }}' --required
AND deployments_id = '{{ deployments_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
displayName,
frns,
sasUserIds;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="customers_deployments_delete"
    values={[
        { label: 'customers_deployments_delete', value: 'customers_deployments_delete' },
        { label: 'nodes_deployments_delete', value: 'nodes_deployments_delete' }
    ]}
>
<TabItem value="customers_deployments_delete">

Deletes a deployment.

```sql
DELETE FROM google.prod_tt_sasportal.deployments
WHERE customers_id = '{{ customers_id }}' --required
AND deployments_id = '{{ deployments_id }}' --required
;
```
</TabItem>
<TabItem value="nodes_deployments_delete">

Deletes a deployment.

```sql
DELETE FROM google.prod_tt_sasportal.deployments
WHERE nodes_id = '{{ nodes_id }}' --required
AND deployments_id = '{{ deployments_id }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="customers_deployments_move"
    values={[
        { label: 'customers_deployments_move', value: 'customers_deployments_move' },
        { label: 'nodes_deployments_move', value: 'nodes_deployments_move' }
    ]}
>
<TabItem value="customers_deployments_move">

Moves a deployment under another node or customer.

```sql
EXEC google.prod_tt_sasportal.deployments.customers_deployments_move 
@customersId='{{ customersId }}' --required, 
@deploymentsId='{{ deploymentsId }}' --required 
@@json=
'{
"destination": "{{ destination }}"
}'
;
```
</TabItem>
<TabItem value="nodes_deployments_move">

Moves a deployment under another node or customer.

```sql
EXEC google.prod_tt_sasportal.deployments.nodes_deployments_move 
@nodesId='{{ nodesId }}' --required, 
@deploymentsId='{{ deploymentsId }}' --required 
@@json=
'{
"destination": "{{ destination }}"
}'
;
```
</TabItem>
</Tabs>
