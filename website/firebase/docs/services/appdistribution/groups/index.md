--- 
title: groups
hide_title: false
hide_table_of_contents: false
keywords:
  - groups
  - appdistribution
  - firebase
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the groups resource in the firebase appdistribution service using SQL"
custom_edit_url: null
image: /img/stackql-firebase-provider-featured-image.png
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
<tr><td><b>Id</b></td><td><CopyableCode code="firebase.appdistribution.groups" /></td></tr>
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
    <td>The name of the group resource. Format: `projects/&#123;project_number&#125;/groups/&#123;group_alias&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The display name of the group.</td>
</tr>
<tr>
    <td><CopyableCode code="inviteLinkCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. The number of invite links for this group.</td>
</tr>
<tr>
    <td><CopyableCode code="releaseCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. The number of releases this group is permitted to access.</td>
</tr>
<tr>
    <td><CopyableCode code="testerCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. The number of testers who are members of this group.</td>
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
    <td>The name of the group resource. Format: `projects/&#123;project_number&#125;/groups/&#123;group_alias&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The display name of the group.</td>
</tr>
<tr>
    <td><CopyableCode code="inviteLinkCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. The number of invite links for this group.</td>
</tr>
<tr>
    <td><CopyableCode code="releaseCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. The number of releases this group is permitted to access.</td>
</tr>
<tr>
    <td><CopyableCode code="testerCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. The number of testers who are members of this group.</td>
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
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-groups_id"><code>groups_id</code></a></td>
    <td></td>
    <td>Get a group.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>List groups.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a></td>
    <td><a href="#parameter-group_id"><code>group_id</code></a></td>
    <td>Create a group.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-groups_id"><code>groups_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Update a group.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-groups_id"><code>groups_id</code></a></td>
    <td></td>
    <td>Delete a group.</td>
</tr>
<tr>
    <td><a href="#batch_join"><CopyableCode code="batch_join" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a>, <a href="#parameter-groupsId"><code>groupsId</code></a></td>
    <td></td>
    <td>Batch adds members to a group. The testers will gain access to all releases that the groups have access to.</td>
</tr>
<tr>
    <td><a href="#batch_leave"><CopyableCode code="batch_leave" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a>, <a href="#parameter-groupsId"><code>groupsId</code></a></td>
    <td></td>
    <td>Batch removed members from a group. The testers will lose access to all releases that the groups have access to.</td>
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
<tr id="parameter-groupsId">
    <td><CopyableCode code="groupsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-groups_id">
    <td><CopyableCode code="groups_id" /></td>
    <td><code>string</code></td>
    <td> (wire: groupsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-projects_id">
    <td><CopyableCode code="projects_id" /></td>
    <td><code>string</code></td>
    <td> (wire: projectsId)</td>
</tr>
<tr id="parameter-group_id">
    <td><CopyableCode code="group_id" /></td>
    <td><code>string</code></td>
    <td> (wire: groupId)</td>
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

Get a group.

```sql
SELECT
name,
displayName,
inviteLinkCount,
releaseCount,
testerCount
FROM firebase.appdistribution.groups
WHERE projects_id = '{{ projects_id }}' -- required
AND groups_id = '{{ groups_id }}' -- required
;
```
</TabItem>
<TabItem value="list">

List groups.

```sql
SELECT
name,
displayName,
inviteLinkCount,
releaseCount,
testerCount
FROM firebase.appdistribution.groups
WHERE projects_id = '{{ projects_id }}' -- required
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

Create a group.

```sql
INSERT INTO firebase.appdistribution.groups (
data__displayName,
data__name,
projects_id,
group_id
)
SELECT 
'{{ displayName }}',
'{{ name }}',
'{{ projects_id }}',
'{{ group_id }}'
RETURNING
name,
displayName,
inviteLinkCount,
releaseCount,
testerCount
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: groups
  props:
    - name: projects_id
      value: "{{ projects_id }}"
      description: Required parameter for the groups resource.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Required. The display name of the group.
    - name: name
      value: "{{ name }}"
      description: |
        The name of the group resource. Format: \`projects/{project_number}/groups/{group_alias}\`
    - name: group_id
      value: "{{ group_id }}"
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

Update a group.

```sql
UPDATE firebase.appdistribution.groups
SET 
data__displayName = '{{ displayName }}',
data__name = '{{ name }}'
WHERE 
projects_id = '{{ projects_id }}' --required
AND groups_id = '{{ groups_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
displayName,
inviteLinkCount,
releaseCount,
testerCount;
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

Delete a group.

```sql
DELETE FROM firebase.appdistribution.groups
WHERE projects_id = '{{ projects_id }}' --required
AND groups_id = '{{ groups_id }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="batch_join"
    values={[
        { label: 'batch_join', value: 'batch_join' },
        { label: 'batch_leave', value: 'batch_leave' }
    ]}
>
<TabItem value="batch_join">

Batch adds members to a group. The testers will gain access to all releases that the groups have access to.

```sql
EXEC firebase.appdistribution.groups.batch_join 
@projectsId='{{ projectsId }}' --required, 
@groupsId='{{ groupsId }}' --required 
@@json=
'{
"createMissingTesters": {{ createMissingTesters }}, 
"emails": "{{ emails }}"
}'
;
```
</TabItem>
<TabItem value="batch_leave">

Batch removed members from a group. The testers will lose access to all releases that the groups have access to.

```sql
EXEC firebase.appdistribution.groups.batch_leave 
@projectsId='{{ projectsId }}' --required, 
@groupsId='{{ groupsId }}' --required 
@@json=
'{
"emails": "{{ emails }}"
}'
;
```
</TabItem>
</Tabs>
