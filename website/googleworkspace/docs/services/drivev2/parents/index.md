--- 
title: parents
hide_title: false
hide_table_of_contents: false
keywords:
  - parents
  - drivev2
  - googleworkspace
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the parents resource in the googleworkspace drivev2 service using SQL"
custom_edit_url: null
image: /img/stackql-googleworkspace-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>parents</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="parents" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="googleworkspace.drivev2.parents" /></td></tr>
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
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>The ID of the parent.</td>
</tr>
<tr>
    <td><CopyableCode code="isRoot" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether or not the parent is the root folder.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. This is always `drive#parentReference`. (default: drive#parentReference)</td>
</tr>
<tr>
    <td><CopyableCode code="parentLink" /></td>
    <td><code>string</code></td>
    <td>Output only. A link to the parent.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>Output only. A link back to this reference.</td>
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
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>The ETag of the list.</td>
</tr>
<tr>
    <td><CopyableCode code="items" /></td>
    <td><code>array</code></td>
    <td>The list of parents.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>This is always `drive#parentList`. (default: drive#parentList)</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>A link back to this list.</td>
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
    <td><a href="#parameter-file_id"><code>file_id</code></a>, <a href="#parameter-parent_id"><code>parent_id</code></a></td>
    <td></td>
    <td>Gets a specific parent reference.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-file_id"><code>file_id</code></a></td>
    <td></td>
    <td>Lists a file's parents.</td>
</tr>
<tr>
    <td><a href="#insert"><CopyableCode code="insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-file_id"><code>file_id</code></a></td>
    <td><a href="#parameter-enforce_single_parent"><code>enforce_single_parent</code></a>, <a href="#parameter-supports_all_drives"><code>supports_all_drives</code></a>, <a href="#parameter-supports_team_drives"><code>supports_team_drives</code></a></td>
    <td>Adds a parent folder for a file.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-file_id"><code>file_id</code></a>, <a href="#parameter-parent_id"><code>parent_id</code></a></td>
    <td><a href="#parameter-enforce_single_parent"><code>enforce_single_parent</code></a></td>
    <td>Removes a parent from a file.</td>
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
<tr id="parameter-file_id">
    <td><CopyableCode code="file_id" /></td>
    <td><code>string</code></td>
    <td> (wire: fileId)</td>
</tr>
<tr id="parameter-parent_id">
    <td><CopyableCode code="parent_id" /></td>
    <td><code>string</code></td>
    <td> (wire: parentId)</td>
</tr>
<tr id="parameter-enforce_single_parent">
    <td><CopyableCode code="enforce_single_parent" /></td>
    <td><code>boolean</code></td>
    <td> (wire: enforceSingleParent)</td>
</tr>
<tr id="parameter-supports_all_drives">
    <td><CopyableCode code="supports_all_drives" /></td>
    <td><code>boolean</code></td>
    <td> (wire: supportsAllDrives)</td>
</tr>
<tr id="parameter-supports_team_drives">
    <td><CopyableCode code="supports_team_drives" /></td>
    <td><code>boolean</code></td>
    <td> (wire: supportsTeamDrives)</td>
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

Gets a specific parent reference.

```sql
SELECT
id,
isRoot,
kind,
parentLink,
selfLink
FROM googleworkspace.drivev2.parents
WHERE file_id = '{{ file_id }}' -- required
AND parent_id = '{{ parent_id }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists a file's parents.

```sql
SELECT
etag,
items,
kind,
selfLink
FROM googleworkspace.drivev2.parents
WHERE file_id = '{{ file_id }}' -- required
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="insert"
    values={[
        { label: 'insert', value: 'insert' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="insert">

Adds a parent folder for a file.

```sql
INSERT INTO googleworkspace.drivev2.parents (
data__id,
data__isRoot,
data__kind,
data__parentLink,
data__selfLink,
file_id,
enforce_single_parent,
supports_all_drives,
supports_team_drives
)
SELECT 
'{{ id }}',
{{ isRoot }},
'{{ kind }}',
'{{ parentLink }}',
'{{ selfLink }}',
'{{ file_id }}',
'{{ enforce_single_parent }}',
'{{ supports_all_drives }}',
'{{ supports_team_drives }}'
RETURNING
id,
isRoot,
kind,
parentLink,
selfLink
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: parents
  props:
    - name: file_id
      value: "{{ file_id }}"
      description: Required parameter for the parents resource.
    - name: id
      value: "{{ id }}"
      description: |
        The ID of the parent.
    - name: isRoot
      value: {{ isRoot }}
      description: |
        Output only. Whether or not the parent is the root folder.
    - name: kind
      value: "{{ kind }}"
      description: |
        Output only. This is always \`drive#parentReference\`.
      default: drive#parentReference
    - name: parentLink
      value: "{{ parentLink }}"
      description: |
        Output only. A link to the parent.
    - name: selfLink
      value: "{{ selfLink }}"
      description: |
        Output only. A link back to this reference.
    - name: enforce_single_parent
      value: {{ enforce_single_parent }}
    - name: supports_all_drives
      value: {{ supports_all_drives }}
    - name: supports_team_drives
      value: {{ supports_team_drives }}
`}</CodeBlock>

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

Removes a parent from a file.

```sql
DELETE FROM googleworkspace.drivev2.parents
WHERE file_id = '{{ file_id }}' --required
AND parent_id = '{{ parent_id }}' --required
AND enforce_single_parent = '{{ enforce_single_parent }}'
;
```
</TabItem>
</Tabs>
