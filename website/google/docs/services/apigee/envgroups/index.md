--- 
title: envgroups
hide_title: false
hide_table_of_contents: false
keywords:
  - envgroups
  - apigee
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the envgroups resource in the google apigee service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>envgroups</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="envgroups" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.apigee.envgroups" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="organizations_envgroups_get"
    values={[
        { label: 'organizations_envgroups_get', value: 'organizations_envgroups_get' },
        { label: 'organizations_envgroups_list', value: 'organizations_envgroups_list' }
    ]}
>
<TabItem value="organizations_envgroups_get">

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
    <td>ID of the environment group.</td>
</tr>
<tr>
    <td><CopyableCode code="createdAt" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The time at which the environment group was created as milliseconds since epoch.</td>
</tr>
<tr>
    <td><CopyableCode code="hostnames" /></td>
    <td><code>array</code></td>
    <td>Required. Host names for this environment group.</td>
</tr>
<tr>
    <td><CopyableCode code="lastModifiedAt" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The time at which the environment group was last updated as milliseconds since epoch.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the environment group. Values other than ACTIVE means the resource is not ready to use. (STATE_UNSPECIFIED, CREATING, ACTIVE, DELETING, UPDATING)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_envgroups_list">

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
    <td>ID of the environment group.</td>
</tr>
<tr>
    <td><CopyableCode code="createdAt" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The time at which the environment group was created as milliseconds since epoch.</td>
</tr>
<tr>
    <td><CopyableCode code="hostnames" /></td>
    <td><code>array</code></td>
    <td>Required. Host names for this environment group.</td>
</tr>
<tr>
    <td><CopyableCode code="lastModifiedAt" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The time at which the environment group was last updated as milliseconds since epoch.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the environment group. Values other than ACTIVE means the resource is not ready to use. (STATE_UNSPECIFIED, CREATING, ACTIVE, DELETING, UPDATING)</td>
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
    <td><a href="#organizations_envgroups_get"><CopyableCode code="organizations_envgroups_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-envgroups_id"><code>envgroups_id</code></a></td>
    <td></td>
    <td>Gets an environment group.</td>
</tr>
<tr>
    <td><a href="#organizations_envgroups_list"><CopyableCode code="organizations_envgroups_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all environment groups.</td>
</tr>
<tr>
    <td><a href="#organizations_envgroups_create"><CopyableCode code="organizations_envgroups_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-name"><code>name</code></a></td>
    <td>Creates a new environment group.</td>
</tr>
<tr>
    <td><a href="#organizations_envgroups_patch"><CopyableCode code="organizations_envgroups_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-envgroups_id"><code>envgroups_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates an environment group.</td>
</tr>
<tr>
    <td><a href="#organizations_envgroups_delete"><CopyableCode code="organizations_envgroups_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-envgroups_id"><code>envgroups_id</code></a></td>
    <td></td>
    <td>Deletes an environment group.</td>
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
<tr id="parameter-envgroups_id">
    <td><CopyableCode code="envgroups_id" /></td>
    <td><code>string</code></td>
    <td> (wire: envgroupsId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-name">
    <td><CopyableCode code="name" /></td>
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
    defaultValue="organizations_envgroups_get"
    values={[
        { label: 'organizations_envgroups_get', value: 'organizations_envgroups_get' },
        { label: 'organizations_envgroups_list', value: 'organizations_envgroups_list' }
    ]}
>
<TabItem value="organizations_envgroups_get">

Gets an environment group.

```sql
SELECT
name,
createdAt,
hostnames,
lastModifiedAt,
state
FROM google.apigee.envgroups
WHERE organizations_id = '{{ organizations_id }}' -- required
AND envgroups_id = '{{ envgroups_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_envgroups_list">

Lists all environment groups.

```sql
SELECT
name,
createdAt,
hostnames,
lastModifiedAt,
state
FROM google.apigee.envgroups
WHERE organizations_id = '{{ organizations_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="organizations_envgroups_create"
    values={[
        { label: 'organizations_envgroups_create', value: 'organizations_envgroups_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="organizations_envgroups_create">

Creates a new environment group.

```sql
INSERT INTO google.apigee.envgroups (
data__hostnames,
data__name,
organizations_id,
name
)
SELECT 
'{{ hostnames }}',
'{{ name }}',
'{{ organizations_id }}',
'{{ name }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: envgroups
  props:
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the envgroups resource.
    - name: hostnames
      value:
        - "{{ hostnames }}"
      description: |
        Required. Host names for this environment group.
    - name: name
      value: "{{ name }}"
      description: |
        ID of the environment group.
    - name: name
      value: "{{ name }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="organizations_envgroups_patch"
    values={[
        { label: 'organizations_envgroups_patch', value: 'organizations_envgroups_patch' }
    ]}
>
<TabItem value="organizations_envgroups_patch">

Updates an environment group.

```sql
UPDATE google.apigee.envgroups
SET 
data__hostnames = '{{ hostnames }}',
data__name = '{{ name }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND envgroups_id = '{{ envgroups_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
done,
error,
metadata,
response;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="organizations_envgroups_delete"
    values={[
        { label: 'organizations_envgroups_delete', value: 'organizations_envgroups_delete' }
    ]}
>
<TabItem value="organizations_envgroups_delete">

Deletes an environment group.

```sql
DELETE FROM google.apigee.envgroups
WHERE organizations_id = '{{ organizations_id }}' --required
AND envgroups_id = '{{ envgroups_id }}' --required
;
```
</TabItem>
</Tabs>
