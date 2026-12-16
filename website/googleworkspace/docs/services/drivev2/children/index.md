--- 
title: children
hide_title: false
hide_table_of_contents: false
keywords:
  - children
  - drivev2
  - googleworkspace
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the children resource in the googleworkspace drivev2 service using SQL"
custom_edit_url: null
image: /img/stackql-googleworkspace-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>children</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="children" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="googleworkspace.drivev2.children" /></td></tr>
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
    <td>The ID of the child.</td>
</tr>
<tr>
    <td><CopyableCode code="childLink" /></td>
    <td><code>string</code></td>
    <td>Output only. A link to the child.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. This is always `drive#childReference`. (default: drive#childReference)</td>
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
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>The ID of the child.</td>
</tr>
<tr>
    <td><CopyableCode code="childLink" /></td>
    <td><code>string</code></td>
    <td>Output only. A link to the child.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. This is always `drive#childReference`. (default: drive#childReference)</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>Output only. A link back to this reference.</td>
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
    <td><a href="#parameter-folder_id"><code>folder_id</code></a>, <a href="#parameter-child_id"><code>child_id</code></a></td>
    <td></td>
    <td>Gets a specific child reference.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folder_id"><code>folder_id</code></a></td>
    <td><a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-q"><code>q</code></a></td>
    <td>Lists a folder's children.</td>
</tr>
<tr>
    <td><a href="#insert"><CopyableCode code="insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-folder_id"><code>folder_id</code></a></td>
    <td><a href="#parameter-enforce_single_parent"><code>enforce_single_parent</code></a>, <a href="#parameter-supports_all_drives"><code>supports_all_drives</code></a>, <a href="#parameter-supports_team_drives"><code>supports_team_drives</code></a></td>
    <td>Inserts a file into a folder.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-folder_id"><code>folder_id</code></a>, <a href="#parameter-child_id"><code>child_id</code></a></td>
    <td><a href="#parameter-enforce_single_parent"><code>enforce_single_parent</code></a></td>
    <td>Removes a child from a folder.</td>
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
<tr id="parameter-child_id">
    <td><CopyableCode code="child_id" /></td>
    <td><code>string</code></td>
    <td> (wire: childId)</td>
</tr>
<tr id="parameter-folder_id">
    <td><CopyableCode code="folder_id" /></td>
    <td><code>string</code></td>
    <td> (wire: folderId)</td>
</tr>
<tr id="parameter-enforce_single_parent">
    <td><CopyableCode code="enforce_single_parent" /></td>
    <td><code>boolean</code></td>
    <td> (wire: enforceSingleParent)</td>
</tr>
<tr id="parameter-max_results">
    <td><CopyableCode code="max_results" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: maxResults)</td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-q">
    <td><CopyableCode code="q" /></td>
    <td><code>string</code></td>
    <td></td>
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

Gets a specific child reference.

```sql
SELECT
id,
childLink,
kind,
selfLink
FROM googleworkspace.drivev2.children
WHERE folder_id = '{{ folder_id }}' -- required
AND child_id = '{{ child_id }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists a folder's children.

```sql
SELECT
id,
childLink,
kind,
selfLink
FROM googleworkspace.drivev2.children
WHERE folder_id = '{{ folder_id }}' -- required
AND max_results = '{{ max_results }}'
AND order_by = '{{ order_by }}'
AND page_token = '{{ page_token }}'
AND q = '{{ q }}'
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

Inserts a file into a folder.

```sql
INSERT INTO googleworkspace.drivev2.children (
data__childLink,
data__id,
data__kind,
data__selfLink,
folder_id,
enforce_single_parent,
supports_all_drives,
supports_team_drives
)
SELECT 
'{{ childLink }}',
'{{ id }}',
'{{ kind }}',
'{{ selfLink }}',
'{{ folder_id }}',
'{{ enforce_single_parent }}',
'{{ supports_all_drives }}',
'{{ supports_team_drives }}'
RETURNING
id,
childLink,
kind,
selfLink
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: children
  props:
    - name: folder_id
      value: "{{ folder_id }}"
      description: Required parameter for the children resource.
    - name: childLink
      value: "{{ childLink }}"
      description: |
        Output only. A link to the child.
    - name: id
      value: "{{ id }}"
      description: |
        The ID of the child.
    - name: kind
      value: "{{ kind }}"
      description: |
        Output only. This is always \`drive#childReference\`.
      default: drive#childReference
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

Removes a child from a folder.

```sql
DELETE FROM googleworkspace.drivev2.children
WHERE folder_id = '{{ folder_id }}' --required
AND child_id = '{{ child_id }}' --required
AND enforce_single_parent = '{{ enforce_single_parent }}'
;
```
</TabItem>
</Tabs>
