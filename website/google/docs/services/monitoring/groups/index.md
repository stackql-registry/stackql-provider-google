--- 
title: groups
hide_title: false
hide_table_of_contents: false
keywords:
  - groups
  - monitoring
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the groups resource in the google monitoring service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>groups</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="groups" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.monitoring.groups" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_groups_get"
    values={[
        { label: 'projects_groups_get', value: 'projects_groups_get' },
        { label: 'projects_groups_list', value: 'projects_groups_list' }
    ]}
>
<TabItem value="projects_groups_get">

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
    <td>Output only. The name of this group. The format is: projects/[PROJECT_ID_OR_NUMBER]/groups/[GROUP_ID] When creating a group, this field is ignored and a new name is created consisting of the project specified in the call to CreateGroup and a unique [GROUP_ID] that is generated automatically.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>A user-assigned name for this group, used only for display purposes.</td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td>The filter used to determine which monitored resources belong to this group.</td>
</tr>
<tr>
    <td><CopyableCode code="isCluster" /></td>
    <td><code>boolean</code></td>
    <td>If true, the members of this group are considered to be a cluster. The system can perform additional analysis on groups that are clusters.</td>
</tr>
<tr>
    <td><CopyableCode code="parentName" /></td>
    <td><code>string</code></td>
    <td>The name of the group's parent, if it has one. The format is: projects/[PROJECT_ID_OR_NUMBER]/groups/[GROUP_ID] For groups with no parent, parent_name is the empty string, "".</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_groups_list">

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
    <td>Output only. The name of this group. The format is: projects/[PROJECT_ID_OR_NUMBER]/groups/[GROUP_ID] When creating a group, this field is ignored and a new name is created consisting of the project specified in the call to CreateGroup and a unique [GROUP_ID] that is generated automatically.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>A user-assigned name for this group, used only for display purposes.</td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td>The filter used to determine which monitored resources belong to this group.</td>
</tr>
<tr>
    <td><CopyableCode code="isCluster" /></td>
    <td><code>boolean</code></td>
    <td>If true, the members of this group are considered to be a cluster. The system can perform additional analysis on groups that are clusters.</td>
</tr>
<tr>
    <td><CopyableCode code="parentName" /></td>
    <td><code>string</code></td>
    <td>The name of the group's parent, if it has one. The format is: projects/[PROJECT_ID_OR_NUMBER]/groups/[GROUP_ID] For groups with no parent, parent_name is the empty string, "".</td>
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
    <td><a href="#projects_groups_get"><CopyableCode code="projects_groups_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-groups_id"><code>groups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a single group.</td>
</tr>
<tr>
    <td><a href="#projects_groups_list"><CopyableCode code="projects_groups_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-ancestors_of_group"><code>ancestors_of_group</code></a>, <a href="#parameter-children_of_group"><code>children_of_group</code></a>, <a href="#parameter-descendants_of_group"><code>descendants_of_group</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the existing groups.</td>
</tr>
<tr>
    <td><a href="#projects_groups_create"><CopyableCode code="projects_groups_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Creates a new group.</td>
</tr>
<tr>
    <td><a href="#projects_groups_update"><CopyableCode code="projects_groups_update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-groups_id"><code>groups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Updates an existing group. You can change any group attributes except name.</td>
</tr>
<tr>
    <td><a href="#projects_groups_delete"><CopyableCode code="projects_groups_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-groups_id"><code>groups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-recursive"><code>recursive</code></a></td>
    <td>Deletes an existing group.</td>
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
<tr id="parameter-groups_id">
    <td><CopyableCode code="groups_id" /></td>
    <td><code>string</code></td>
    <td> (wire: groupsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-ancestors_of_group">
    <td><CopyableCode code="ancestors_of_group" /></td>
    <td><code>string</code></td>
    <td> (wire: ancestorsOfGroup)</td>
</tr>
<tr id="parameter-children_of_group">
    <td><CopyableCode code="children_of_group" /></td>
    <td><code>string</code></td>
    <td> (wire: childrenOfGroup)</td>
</tr>
<tr id="parameter-descendants_of_group">
    <td><CopyableCode code="descendants_of_group" /></td>
    <td><code>string</code></td>
    <td> (wire: descendantsOfGroup)</td>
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
<tr id="parameter-recursive">
    <td><CopyableCode code="recursive" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr id="parameter-validate_only">
    <td><CopyableCode code="validate_only" /></td>
    <td><code>boolean</code></td>
    <td> (wire: validateOnly)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_groups_get"
    values={[
        { label: 'projects_groups_get', value: 'projects_groups_get' },
        { label: 'projects_groups_list', value: 'projects_groups_list' }
    ]}
>
<TabItem value="projects_groups_get">

Gets a single group.

```sql
SELECT
name,
displayName,
filter,
isCluster,
parentName
FROM google.monitoring.groups
WHERE groups_id = '{{ groups_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_groups_list">

Lists the existing groups.

```sql
SELECT
name,
displayName,
filter,
isCluster,
parentName
FROM google.monitoring.groups
WHERE projectsId = '{{ projectsId }}' -- required
AND ancestors_of_group = '{{ ancestors_of_group }}'
AND children_of_group = '{{ children_of_group }}'
AND descendants_of_group = '{{ descendants_of_group }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_groups_create"
    values={[
        { label: 'projects_groups_create', value: 'projects_groups_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_groups_create">

Creates a new group.

```sql
INSERT INTO google.monitoring.groups (
data__displayName,
data__filter,
data__isCluster,
data__name,
data__parentName,
projectsId,
validate_only
)
SELECT 
'{{ displayName }}',
'{{ filter }}',
{{ isCluster }},
'{{ name }}',
'{{ parentName }}',
'{{ projectsId }}',
'{{ validate_only }}'
RETURNING
name,
displayName,
filter,
isCluster,
parentName
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: groups
  props:
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the groups resource.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        A user-assigned name for this group, used only for display purposes.
    - name: filter
      value: "{{ filter }}"
      description: |
        The filter used to determine which monitored resources belong to this group.
    - name: isCluster
      value: {{ isCluster }}
      description: |
        If true, the members of this group are considered to be a cluster. The system can perform additional analysis on groups that are clusters.
    - name: name
      value: "{{ name }}"
      description: |
        Output only. The name of this group. The format is: projects/[PROJECT_ID_OR_NUMBER]/groups/[GROUP_ID] When creating a group, this field is ignored and a new name is created consisting of the project specified in the call to CreateGroup and a unique [GROUP_ID] that is generated automatically.
    - name: parentName
      value: "{{ parentName }}"
      description: |
        The name of the group's parent, if it has one. The format is: projects/[PROJECT_ID_OR_NUMBER]/groups/[GROUP_ID] For groups with no parent, parent_name is the empty string, "".
    - name: validate_only
      value: {{ validate_only }}
`}</CodeBlock>

</TabItem>
</Tabs>


## `REPLACE` examples

<Tabs
    defaultValue="projects_groups_update"
    values={[
        { label: 'projects_groups_update', value: 'projects_groups_update' }
    ]}
>
<TabItem value="projects_groups_update">

Updates an existing group. You can change any group attributes except name.

```sql
REPLACE google.monitoring.groups
SET 
data__displayName = '{{ displayName }}',
data__filter = '{{ filter }}',
data__isCluster = {{ isCluster }},
data__name = '{{ name }}',
data__parentName = '{{ parentName }}'
WHERE 
groups_id = '{{ groups_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND validate_only = {{ validate_only}}
RETURNING
name,
displayName,
filter,
isCluster,
parentName;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_groups_delete"
    values={[
        { label: 'projects_groups_delete', value: 'projects_groups_delete' }
    ]}
>
<TabItem value="projects_groups_delete">

Deletes an existing group.

```sql
DELETE FROM google.monitoring.groups
WHERE groups_id = '{{ groups_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND recursive = '{{ recursive }}'
;
```
</TabItem>
</Tabs>
