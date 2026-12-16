--- 
title: groups
hide_title: false
hide_table_of_contents: false
keywords:
  - groups
  - cloudidentity
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the groups resource in the google cloudidentity service using SQL"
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
<tr><td><b>Id</b></td><td><CopyableCode code="google.cloudidentity.groups" /></td></tr>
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
    <td>Output only. The [resource name](https://cloud.google.com/apis/design/resource_names) of the `Group`. Shall be of the form `groups/&#123;group&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="additionalGroupKeys" /></td>
    <td><code>array</code></td>
    <td>Output only. Additional group keys associated with the Group.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the `Group` was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>An extended description to help users determine the purpose of a `Group`. Must not be longer than 4,096 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>The display name of the `Group`.</td>
</tr>
<tr>
    <td><CopyableCode code="dynamicGroupMetadata" /></td>
    <td><code>object</code></td>
    <td>Optional. Dynamic group metadata like queries and status. (id: DynamicGroupMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="externalIds" /></td>
    <td><code>array</code></td>
    <td>Optional. External identifiers associated with the `Group`. Allows external identity providers and directory sync tools link their native unique identifiers with this group. The only supported namespace is `system/external`.</td>
</tr>
<tr>
    <td><CopyableCode code="groupKey" /></td>
    <td><code>object</code></td>
    <td>A unique identifier for an entity in the Cloud Identity Groups API. An entity can represent either a group with an optional `namespace` or a user without a `namespace`. The combination of `id` and `namespace` must be unique; however, the same `id` can be used with different `namespace`s. (id: EntityKey)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Required. One or more label entries that apply to the Group. Labels contain a key with an empty value. Google Groups are the default type of group and have a label with a key of `cloudidentity.googleapis.com/groups.discussion_forum` and an empty value. Existing Google Groups can have an additional label with a key of `cloudidentity.googleapis.com/groups.security` and an empty value added to them. **This is an immutable change and the security label cannot be removed once added.** Dynamic groups have a label with a key of `cloudidentity.googleapis.com/groups.dynamic`. Identity-mapped groups for Cloud Search have a label with a key of `system/groups/external` and an empty value. Google Groups can be [locked](https://support.google.com/a?p=locked-groups). To lock a group, add a label with a key of `cloudidentity.googleapis.com/groups.locked` and an empty value. Doing so locks the group. To unlock the group, remove this label.</td>
</tr>
<tr>
    <td><CopyableCode code="parent" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The resource name of the entity under which this `Group` resides in the Cloud Identity resource hierarchy. Must be of the form `identitysources/&#123;identity_source&#125;` for external [identity-mapped groups](https://support.google.com/a/answer/9039510) or `customers/&#123;customer_id&#125;` for Google Groups. The `customer_id` must begin with "C" (for example, 'C046psxkn'). [Find your customer ID.] (https://support.google.com/cloudidentity/answer/10070793)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the `Group` was last updated.</td>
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
    <td>Output only. The [resource name](https://cloud.google.com/apis/design/resource_names) of the `Group`. Shall be of the form `groups/&#123;group&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="additionalGroupKeys" /></td>
    <td><code>array</code></td>
    <td>Output only. Additional group keys associated with the Group.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the `Group` was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>An extended description to help users determine the purpose of a `Group`. Must not be longer than 4,096 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>The display name of the `Group`.</td>
</tr>
<tr>
    <td><CopyableCode code="dynamicGroupMetadata" /></td>
    <td><code>object</code></td>
    <td>Optional. Dynamic group metadata like queries and status. (id: DynamicGroupMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="externalIds" /></td>
    <td><code>array</code></td>
    <td>Optional. External identifiers associated with the `Group`. Allows external identity providers and directory sync tools link their native unique identifiers with this group. The only supported namespace is `system/external`.</td>
</tr>
<tr>
    <td><CopyableCode code="groupKey" /></td>
    <td><code>object</code></td>
    <td>A unique identifier for an entity in the Cloud Identity Groups API. An entity can represent either a group with an optional `namespace` or a user without a `namespace`. The combination of `id` and `namespace` must be unique; however, the same `id` can be used with different `namespace`s. (id: EntityKey)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Required. One or more label entries that apply to the Group. Labels contain a key with an empty value. Google Groups are the default type of group and have a label with a key of `cloudidentity.googleapis.com/groups.discussion_forum` and an empty value. Existing Google Groups can have an additional label with a key of `cloudidentity.googleapis.com/groups.security` and an empty value added to them. **This is an immutable change and the security label cannot be removed once added.** Dynamic groups have a label with a key of `cloudidentity.googleapis.com/groups.dynamic`. Identity-mapped groups for Cloud Search have a label with a key of `system/groups/external` and an empty value. Google Groups can be [locked](https://support.google.com/a?p=locked-groups). To lock a group, add a label with a key of `cloudidentity.googleapis.com/groups.locked` and an empty value. Doing so locks the group. To unlock the group, remove this label.</td>
</tr>
<tr>
    <td><CopyableCode code="parent" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The resource name of the entity under which this `Group` resides in the Cloud Identity resource hierarchy. Must be of the form `identitysources/&#123;identity_source&#125;` for external [identity-mapped groups](https://support.google.com/a/answer/9039510) or `customers/&#123;customer_id&#125;` for Google Groups. The `customer_id` must begin with "C" (for example, 'C046psxkn'). [Find your customer ID.] (https://support.google.com/cloudidentity/answer/10070793)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the `Group` was last updated.</td>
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
    <td><a href="#parameter-groups_id"><code>groups_id</code></a></td>
    <td></td>
    <td>Retrieves a `Group`.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-parent"><code>parent</code></a>, <a href="#parameter-view"><code>view</code></a></td>
    <td>Lists the `Group` resources under a customer or namespace.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td></td>
    <td><a href="#parameter-initial_group_config"><code>initial_group_config</code></a></td>
    <td>Creates a Group.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-groups_id"><code>groups_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a `Group`.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-groups_id"><code>groups_id</code></a></td>
    <td></td>
    <td>Deletes a `Group`.</td>
</tr>
<tr>
    <td><a href="#lookup"><CopyableCode code="lookup" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td></td>
    <td><a href="#parameter-groupKey.id"><code>groupKey.id</code></a>, <a href="#parameter-groupKey.namespace"><code>groupKey.namespace</code></a></td>
    <td>Looks up the [resource name](https://cloud.google.com/apis/design/resource_names) of a `Group` by its `EntityKey`.</td>
</tr>
<tr>
    <td><a href="#search"><CopyableCode code="search" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td></td>
    <td><a href="#parameter-pageSize"><code>pageSize</code></a>, <a href="#parameter-pageToken"><code>pageToken</code></a>, <a href="#parameter-query"><code>query</code></a>, <a href="#parameter-view"><code>view</code></a></td>
    <td>Searches for `Group` resources matching a specified query.</td>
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
<tr id="parameter-groupKey.id">
    <td><CopyableCode code="groupKey.id" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-groupKey.namespace">
    <td><CopyableCode code="groupKey.namespace" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-initial_group_config">
    <td><CopyableCode code="initial_group_config" /></td>
    <td><code>string</code></td>
    <td> (wire: initialGroupConfig)</td>
</tr>
<tr id="parameter-pageSize">
    <td><CopyableCode code="pageSize" /></td>
    <td><code>integer (int32)</code></td>
    <td></td>
</tr>
<tr id="parameter-pageToken">
    <td><CopyableCode code="pageToken" /></td>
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
<tr id="parameter-parent">
    <td><CopyableCode code="parent" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-query">
    <td><CopyableCode code="query" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
<tr id="parameter-view">
    <td><CopyableCode code="view" /></td>
    <td><code>string</code></td>
    <td></td>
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

Retrieves a `Group`.

```sql
SELECT
name,
additionalGroupKeys,
createTime,
description,
displayName,
dynamicGroupMetadata,
externalIds,
groupKey,
labels,
parent,
updateTime
FROM google.cloudidentity.groups
WHERE groups_id = '{{ groups_id }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists the `Group` resources under a customer or namespace.

```sql
SELECT
name,
additionalGroupKeys,
createTime,
description,
displayName,
dynamicGroupMetadata,
externalIds,
groupKey,
labels,
parent,
updateTime
FROM google.cloudidentity.groups
WHERE page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND parent = '{{ parent }}'
AND view = '{{ view }}'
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

Creates a Group.

```sql
INSERT INTO google.cloudidentity.groups (
data__description,
data__displayName,
data__dynamicGroupMetadata,
data__externalIds,
data__groupKey,
data__labels,
data__parent,
initial_group_config
)
SELECT 
'{{ description }}',
'{{ displayName }}',
'{{ dynamicGroupMetadata }}',
'{{ externalIds }}',
'{{ groupKey }}',
'{{ labels }}',
'{{ parent }}',
'{{ initial_group_config }}'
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
- name: groups
  props:
    - name: description
      value: "{{ description }}"
      description: |
        An extended description to help users determine the purpose of a \`Group\`. Must not be longer than 4,096 characters.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        The display name of the \`Group\`.
    - name: dynamicGroupMetadata
      description: |
        Optional. Dynamic group metadata like queries and status.
      value:
        queries:
          - query: "{{ query }}"
            resourceType: "{{ resourceType }}"
        status:
          status: "{{ status }}"
          statusTime: "{{ statusTime }}"
    - name: externalIds
      description: |
        Optional. External identifiers associated with the \`Group\`. Allows external identity providers and directory sync tools link their native unique identifiers with this group. The only supported namespace is \`system/external\`.
      value:
        - id: "{{ id }}"
          namespace: "{{ namespace }}"
    - name: groupKey
      description: |
        A unique identifier for an entity in the Cloud Identity Groups API. An entity can represent either a group with an optional \`namespace\` or a user without a \`namespace\`. The combination of \`id\` and \`namespace\` must be unique; however, the same \`id\` can be used with different \`namespace\`s.
      value:
        id: "{{ id }}"
        namespace: "{{ namespace }}"
    - name: labels
      value: "{{ labels }}"
      description: |
        Required. One or more label entries that apply to the Group. Labels contain a key with an empty value. Google Groups are the default type of group and have a label with a key of \`cloudidentity.googleapis.com/groups.discussion_forum\` and an empty value. Existing Google Groups can have an additional label with a key of \`cloudidentity.googleapis.com/groups.security\` and an empty value added to them. **This is an immutable change and the security label cannot be removed once added.** Dynamic groups have a label with a key of \`cloudidentity.googleapis.com/groups.dynamic\`. Identity-mapped groups for Cloud Search have a label with a key of \`system/groups/external\` and an empty value. Google Groups can be [locked](https://support.google.com/a?p=locked-groups). To lock a group, add a label with a key of \`cloudidentity.googleapis.com/groups.locked\` and an empty value. Doing so locks the group. To unlock the group, remove this label.
    - name: parent
      value: "{{ parent }}"
      description: |
        Required. Immutable. The resource name of the entity under which this \`Group\` resides in the Cloud Identity resource hierarchy. Must be of the form \`identitysources/{identity_source}\` for external [identity-mapped groups](https://support.google.com/a/answer/9039510) or \`customers/{customer_id}\` for Google Groups. The \`customer_id\` must begin with "C" (for example, 'C046psxkn'). [Find your customer ID.] (https://support.google.com/cloudidentity/answer/10070793)
    - name: initial_group_config
      value: "{{ initial_group_config }}"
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

Updates a `Group`.

```sql
UPDATE google.cloudidentity.groups
SET 
data__description = '{{ description }}',
data__displayName = '{{ displayName }}',
data__dynamicGroupMetadata = '{{ dynamicGroupMetadata }}',
data__externalIds = '{{ externalIds }}',
data__groupKey = '{{ groupKey }}',
data__labels = '{{ labels }}',
data__parent = '{{ parent }}'
WHERE 
groups_id = '{{ groups_id }}' --required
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
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Deletes a `Group`.

```sql
DELETE FROM google.cloudidentity.groups
WHERE groups_id = '{{ groups_id }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="lookup"
    values={[
        { label: 'lookup', value: 'lookup' },
        { label: 'search', value: 'search' }
    ]}
>
<TabItem value="lookup">

Looks up the [resource name](https://cloud.google.com/apis/design/resource_names) of a `Group` by its `EntityKey`.

```sql
EXEC google.cloudidentity.groups.lookup 
@groupKey.id='{{ groupKey.id }}', 
@groupKey.namespace='{{ groupKey.namespace }}'
;
```
</TabItem>
<TabItem value="search">

Searches for `Group` resources matching a specified query.

```sql
EXEC google.cloudidentity.groups.search 
@pageSize='{{ pageSize }}', 
@pageToken='{{ pageToken }}', 
@query='{{ query }}', 
@view='{{ view }}'
;
```
</TabItem>
</Tabs>
