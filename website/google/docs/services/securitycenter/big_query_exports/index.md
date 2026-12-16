--- 
title: big_query_exports
hide_title: false
hide_table_of_contents: false
keywords:
  - big_query_exports
  - securitycenter
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the big_query_exports resource in the google securitycenter service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>big_query_exports</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="big_query_exports" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.securitycenter.big_query_exports" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="folders_big_query_exports_get"
    values={[
        { label: 'folders_big_query_exports_get', value: 'folders_big_query_exports_get' },
        { label: 'organizations_big_query_exports_get', value: 'organizations_big_query_exports_get' },
        { label: 'projects_big_query_exports_get', value: 'projects_big_query_exports_get' },
        { label: 'folders_big_query_exports_list', value: 'folders_big_query_exports_list' },
        { label: 'organizations_big_query_exports_list', value: 'organizations_big_query_exports_list' },
        { label: 'projects_big_query_exports_list', value: 'projects_big_query_exports_list' }
    ]}
>
<TabItem value="folders_big_query_exports_get">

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
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="dataset" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="deletionNotificationsEnabled" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="mostRecentEditor" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="principal" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td></td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_big_query_exports_get">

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
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="dataset" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="deletionNotificationsEnabled" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="mostRecentEditor" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="principal" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td></td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_big_query_exports_get">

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
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="dataset" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="deletionNotificationsEnabled" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="mostRecentEditor" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="principal" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td></td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="folders_big_query_exports_list">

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
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="dataset" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="deletionNotificationsEnabled" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="mostRecentEditor" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="principal" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td></td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_big_query_exports_list">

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
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="dataset" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="deletionNotificationsEnabled" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="mostRecentEditor" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="principal" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td></td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_big_query_exports_list">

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
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="dataset" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="deletionNotificationsEnabled" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="mostRecentEditor" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="principal" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td></td>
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
    <td><a href="#folders_big_query_exports_get"><CopyableCode code="folders_big_query_exports_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-big_query_exports_id"><code>big_query_exports_id</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#organizations_big_query_exports_get"><CopyableCode code="organizations_big_query_exports_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-big_query_exports_id"><code>big_query_exports_id</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_big_query_exports_get"><CopyableCode code="projects_big_query_exports_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-big_query_exports_id"><code>big_query_exports_id</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#folders_big_query_exports_list"><CopyableCode code="folders_big_query_exports_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#organizations_big_query_exports_list"><CopyableCode code="organizations_big_query_exports_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_big_query_exports_list"><CopyableCode code="projects_big_query_exports_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#folders_big_query_exports_create"><CopyableCode code="folders_big_query_exports_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a></td>
    <td><a href="#parameter-big_query_export_id"><code>big_query_export_id</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#organizations_big_query_exports_create"><CopyableCode code="organizations_big_query_exports_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-big_query_export_id"><code>big_query_export_id</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_big_query_exports_create"><CopyableCode code="projects_big_query_exports_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a></td>
    <td><a href="#parameter-big_query_export_id"><code>big_query_export_id</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#folders_big_query_exports_patch"><CopyableCode code="folders_big_query_exports_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-big_query_exports_id"><code>big_query_exports_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#organizations_big_query_exports_patch"><CopyableCode code="organizations_big_query_exports_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-big_query_exports_id"><code>big_query_exports_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_big_query_exports_patch"><CopyableCode code="projects_big_query_exports_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-big_query_exports_id"><code>big_query_exports_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#folders_big_query_exports_delete"><CopyableCode code="folders_big_query_exports_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-big_query_exports_id"><code>big_query_exports_id</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#organizations_big_query_exports_delete"><CopyableCode code="organizations_big_query_exports_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-big_query_exports_id"><code>big_query_exports_id</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_big_query_exports_delete"><CopyableCode code="projects_big_query_exports_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-big_query_exports_id"><code>big_query_exports_id</code></a></td>
    <td></td>
    <td></td>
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
<tr id="parameter-big_query_exports_id">
    <td><CopyableCode code="big_query_exports_id" /></td>
    <td><code>string</code></td>
    <td> (wire: bigQueryExportsId)</td>
</tr>
<tr id="parameter-folders_id">
    <td><CopyableCode code="folders_id" /></td>
    <td><code>string</code></td>
    <td> (wire: foldersId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-projects_id">
    <td><CopyableCode code="projects_id" /></td>
    <td><code>string</code></td>
    <td> (wire: projectsId)</td>
</tr>
<tr id="parameter-big_query_export_id">
    <td><CopyableCode code="big_query_export_id" /></td>
    <td><code>string</code></td>
    <td> (wire: bigQueryExportId)</td>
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
    defaultValue="folders_big_query_exports_get"
    values={[
        { label: 'folders_big_query_exports_get', value: 'folders_big_query_exports_get' },
        { label: 'organizations_big_query_exports_get', value: 'organizations_big_query_exports_get' },
        { label: 'projects_big_query_exports_get', value: 'projects_big_query_exports_get' },
        { label: 'folders_big_query_exports_list', value: 'folders_big_query_exports_list' },
        { label: 'organizations_big_query_exports_list', value: 'organizations_big_query_exports_list' },
        { label: 'projects_big_query_exports_list', value: 'projects_big_query_exports_list' }
    ]}
>
<TabItem value="folders_big_query_exports_get">

Successful response

```sql
SELECT
name,
createTime,
dataset,
deletionNotificationsEnabled,
description,
filter,
mostRecentEditor,
principal,
updateTime
FROM google.securitycenter.big_query_exports
WHERE folders_id = '{{ folders_id }}' -- required
AND big_query_exports_id = '{{ big_query_exports_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_big_query_exports_get">

Successful response

```sql
SELECT
name,
createTime,
dataset,
deletionNotificationsEnabled,
description,
filter,
mostRecentEditor,
principal,
updateTime
FROM google.securitycenter.big_query_exports
WHERE organizations_id = '{{ organizations_id }}' -- required
AND big_query_exports_id = '{{ big_query_exports_id }}' -- required
;
```
</TabItem>
<TabItem value="projects_big_query_exports_get">

Successful response

```sql
SELECT
name,
createTime,
dataset,
deletionNotificationsEnabled,
description,
filter,
mostRecentEditor,
principal,
updateTime
FROM google.securitycenter.big_query_exports
WHERE projects_id = '{{ projects_id }}' -- required
AND big_query_exports_id = '{{ big_query_exports_id }}' -- required
;
```
</TabItem>
<TabItem value="folders_big_query_exports_list">

Successful response

```sql
SELECT
name,
createTime,
dataset,
deletionNotificationsEnabled,
description,
filter,
mostRecentEditor,
principal,
updateTime
FROM google.securitycenter.big_query_exports
WHERE folders_id = '{{ folders_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="organizations_big_query_exports_list">

Successful response

```sql
SELECT
name,
createTime,
dataset,
deletionNotificationsEnabled,
description,
filter,
mostRecentEditor,
principal,
updateTime
FROM google.securitycenter.big_query_exports
WHERE organizations_id = '{{ organizations_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_big_query_exports_list">

Successful response

```sql
SELECT
name,
createTime,
dataset,
deletionNotificationsEnabled,
description,
filter,
mostRecentEditor,
principal,
updateTime
FROM google.securitycenter.big_query_exports
WHERE projects_id = '{{ projects_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="folders_big_query_exports_create"
    values={[
        { label: 'folders_big_query_exports_create', value: 'folders_big_query_exports_create' },
        { label: 'organizations_big_query_exports_create', value: 'organizations_big_query_exports_create' },
        { label: 'projects_big_query_exports_create', value: 'projects_big_query_exports_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="folders_big_query_exports_create">

No description available.

```sql
INSERT INTO google.securitycenter.big_query_exports (
data__dataset,
data__deletionNotificationsEnabled,
data__description,
data__filter,
data__name,
folders_id,
big_query_export_id
)
SELECT 
'{{ dataset }}',
{{ deletionNotificationsEnabled }},
'{{ description }}',
'{{ filter }}',
'{{ name }}',
'{{ folders_id }}',
'{{ big_query_export_id }}'
RETURNING
name,
createTime,
dataset,
deletionNotificationsEnabled,
description,
filter,
mostRecentEditor,
principal,
updateTime
;
```
</TabItem>
<TabItem value="organizations_big_query_exports_create">

No description available.

```sql
INSERT INTO google.securitycenter.big_query_exports (
data__dataset,
data__deletionNotificationsEnabled,
data__description,
data__filter,
data__name,
organizations_id,
big_query_export_id
)
SELECT 
'{{ dataset }}',
{{ deletionNotificationsEnabled }},
'{{ description }}',
'{{ filter }}',
'{{ name }}',
'{{ organizations_id }}',
'{{ big_query_export_id }}'
RETURNING
name,
createTime,
dataset,
deletionNotificationsEnabled,
description,
filter,
mostRecentEditor,
principal,
updateTime
;
```
</TabItem>
<TabItem value="projects_big_query_exports_create">

No description available.

```sql
INSERT INTO google.securitycenter.big_query_exports (
data__dataset,
data__deletionNotificationsEnabled,
data__description,
data__filter,
data__name,
projects_id,
big_query_export_id
)
SELECT 
'{{ dataset }}',
{{ deletionNotificationsEnabled }},
'{{ description }}',
'{{ filter }}',
'{{ name }}',
'{{ projects_id }}',
'{{ big_query_export_id }}'
RETURNING
name,
createTime,
dataset,
deletionNotificationsEnabled,
description,
filter,
mostRecentEditor,
principal,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: big_query_exports
  props:
    - name: folders_id
      value: "{{ folders_id }}"
      description: Required parameter for the big_query_exports resource.
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the big_query_exports resource.
    - name: projects_id
      value: "{{ projects_id }}"
      description: Required parameter for the big_query_exports resource.
    - name: dataset
      value: "{{ dataset }}"
    - name: deletionNotificationsEnabled
      value: {{ deletionNotificationsEnabled }}
    - name: description
      value: "{{ description }}"
    - name: filter
      value: "{{ filter }}"
    - name: name
      value: "{{ name }}"
    - name: big_query_export_id
      value: "{{ big_query_export_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="folders_big_query_exports_patch"
    values={[
        { label: 'folders_big_query_exports_patch', value: 'folders_big_query_exports_patch' },
        { label: 'organizations_big_query_exports_patch', value: 'organizations_big_query_exports_patch' },
        { label: 'projects_big_query_exports_patch', value: 'projects_big_query_exports_patch' }
    ]}
>
<TabItem value="folders_big_query_exports_patch">

No description available.

```sql
UPDATE google.securitycenter.big_query_exports
SET 
data__dataset = '{{ dataset }}',
data__deletionNotificationsEnabled = {{ deletionNotificationsEnabled }},
data__description = '{{ description }}',
data__filter = '{{ filter }}',
data__name = '{{ name }}'
WHERE 
folders_id = '{{ folders_id }}' --required
AND big_query_exports_id = '{{ big_query_exports_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
createTime,
dataset,
deletionNotificationsEnabled,
description,
filter,
mostRecentEditor,
principal,
updateTime;
```
</TabItem>
<TabItem value="organizations_big_query_exports_patch">

No description available.

```sql
UPDATE google.securitycenter.big_query_exports
SET 
data__dataset = '{{ dataset }}',
data__deletionNotificationsEnabled = {{ deletionNotificationsEnabled }},
data__description = '{{ description }}',
data__filter = '{{ filter }}',
data__name = '{{ name }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND big_query_exports_id = '{{ big_query_exports_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
createTime,
dataset,
deletionNotificationsEnabled,
description,
filter,
mostRecentEditor,
principal,
updateTime;
```
</TabItem>
<TabItem value="projects_big_query_exports_patch">

No description available.

```sql
UPDATE google.securitycenter.big_query_exports
SET 
data__dataset = '{{ dataset }}',
data__deletionNotificationsEnabled = {{ deletionNotificationsEnabled }},
data__description = '{{ description }}',
data__filter = '{{ filter }}',
data__name = '{{ name }}'
WHERE 
projects_id = '{{ projects_id }}' --required
AND big_query_exports_id = '{{ big_query_exports_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
createTime,
dataset,
deletionNotificationsEnabled,
description,
filter,
mostRecentEditor,
principal,
updateTime;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="folders_big_query_exports_delete"
    values={[
        { label: 'folders_big_query_exports_delete', value: 'folders_big_query_exports_delete' },
        { label: 'organizations_big_query_exports_delete', value: 'organizations_big_query_exports_delete' },
        { label: 'projects_big_query_exports_delete', value: 'projects_big_query_exports_delete' }
    ]}
>
<TabItem value="folders_big_query_exports_delete">

No description available.

```sql
DELETE FROM google.securitycenter.big_query_exports
WHERE folders_id = '{{ folders_id }}' --required
AND big_query_exports_id = '{{ big_query_exports_id }}' --required
;
```
</TabItem>
<TabItem value="organizations_big_query_exports_delete">

No description available.

```sql
DELETE FROM google.securitycenter.big_query_exports
WHERE organizations_id = '{{ organizations_id }}' --required
AND big_query_exports_id = '{{ big_query_exports_id }}' --required
;
```
</TabItem>
<TabItem value="projects_big_query_exports_delete">

No description available.

```sql
DELETE FROM google.securitycenter.big_query_exports
WHERE projects_id = '{{ projects_id }}' --required
AND big_query_exports_id = '{{ big_query_exports_id }}' --required
;
```
</TabItem>
</Tabs>
