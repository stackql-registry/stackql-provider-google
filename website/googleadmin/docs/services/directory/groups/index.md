--- 
title: groups
hide_title: false
hide_table_of_contents: false
keywords:
  - groups
  - directory
  - googleadmin
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the groups resource in the googleadmin directory service using SQL"
custom_edit_url: null
image: /img/stackql-googleadmin-provider-featured-image.png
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
<tr><td><b>Id</b></td><td><CopyableCode code="googleadmin.directory.groups" /></td></tr>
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
    <td>Read-only. The unique ID of a group. A group `id` can be used as a group request URI's `groupKey`.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The group's display name.</td>
</tr>
<tr>
    <td><CopyableCode code="adminCreated" /></td>
    <td><code>boolean</code></td>
    <td>Read-only. Value is `true` if this group was created by an administrator rather than a user.</td>
</tr>
<tr>
    <td><CopyableCode code="aliases" /></td>
    <td><code>array</code></td>
    <td>Read-only. The list of a group's alias email addresses. To add, update, or remove a group's aliases, use the `groups.aliases` methods. If edited in a group's POST or PUT request, the edit is ignored.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>An extended description to help users determine the purpose of a group. For example, you can include information about who should join the group, the types of messages to send to the group, links to FAQs about the group, or related groups. Maximum length is `4,096` characters.</td>
</tr>
<tr>
    <td><CopyableCode code="directMembersCount" /></td>
    <td><code>string (int64)</code></td>
    <td>The number of users that are direct members of the group. If a group is a member (child) of this group (the parent), members of the child group are not counted in the `directMembersCount` property of the parent group.</td>
</tr>
<tr>
    <td><CopyableCode code="email" /></td>
    <td><code>string</code></td>
    <td>The group's email address. If your account has multiple domains, select the appropriate domain for the email address. The `email` must be unique. This property is required when creating a group. Group email addresses are subject to the same character usage rules as usernames, see the [help center](https://support.google.com/a/answer/9193374) for details.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>ETag of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="externalIds" /></td>
    <td><code>array</code></td>
    <td>Optional. The list of external IDs for the group, such as an immutable identifier from an external identity provider or directory sync client. Each entry contains a namespace and an ID value.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>The type of the API resource. For Groups resources, the value is `admin#directory#group`. (default: admin#directory#group)</td>
</tr>
<tr>
    <td><CopyableCode code="nonEditableAliases" /></td>
    <td><code>array</code></td>
    <td>Read-only. The list of the group's non-editable alias email addresses that are outside of the account's primary domain or subdomains. These are functioning email addresses used by the group. This is a read-only property returned in the API's response for a group. If edited in a group's POST or PUT request, the edit is ignored.</td>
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
    <td>Read-only. The unique ID of a group. A group `id` can be used as a group request URI's `groupKey`.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The group's display name.</td>
</tr>
<tr>
    <td><CopyableCode code="adminCreated" /></td>
    <td><code>boolean</code></td>
    <td>Read-only. Value is `true` if this group was created by an administrator rather than a user.</td>
</tr>
<tr>
    <td><CopyableCode code="aliases" /></td>
    <td><code>array</code></td>
    <td>Read-only. The list of a group's alias email addresses. To add, update, or remove a group's aliases, use the `groups.aliases` methods. If edited in a group's POST or PUT request, the edit is ignored.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>An extended description to help users determine the purpose of a group. For example, you can include information about who should join the group, the types of messages to send to the group, links to FAQs about the group, or related groups. Maximum length is `4,096` characters.</td>
</tr>
<tr>
    <td><CopyableCode code="directMembersCount" /></td>
    <td><code>string (int64)</code></td>
    <td>The number of users that are direct members of the group. If a group is a member (child) of this group (the parent), members of the child group are not counted in the `directMembersCount` property of the parent group.</td>
</tr>
<tr>
    <td><CopyableCode code="email" /></td>
    <td><code>string</code></td>
    <td>The group's email address. If your account has multiple domains, select the appropriate domain for the email address. The `email` must be unique. This property is required when creating a group. Group email addresses are subject to the same character usage rules as usernames, see the [help center](https://support.google.com/a/answer/9193374) for details.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>ETag of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="externalIds" /></td>
    <td><code>array</code></td>
    <td>Optional. The list of external IDs for the group, such as an immutable identifier from an external identity provider or directory sync client. Each entry contains a namespace and an ID value.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>The type of the API resource. For Groups resources, the value is `admin#directory#group`. (default: admin#directory#group)</td>
</tr>
<tr>
    <td><CopyableCode code="nonEditableAliases" /></td>
    <td><code>array</code></td>
    <td>Read-only. The list of the group's non-editable alias email addresses that are outside of the account's primary domain or subdomains. These are functioning email addresses used by the group. This is a read-only property returned in the API's response for a group. If edited in a group's POST or PUT request, the edit is ignored.</td>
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
    <td><a href="#parameter-group_key"><code>group_key</code></a></td>
    <td></td>
    <td>Retrieves a group's properties.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-domain"><code>domain</code></a></td>
    <td><a href="#parameter-customer"><code>customer</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-query"><code>query</code></a>, <a href="#parameter-sort_order"><code>sort_order</code></a>, <a href="#parameter-user_key"><code>user_key</code></a></td>
    <td>Retrieves all groups of a domain or of a user given a userKey (paginated).</td>
</tr>
<tr>
    <td><a href="#insert"><CopyableCode code="insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td></td>
    <td></td>
    <td>Creates a group.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-group_key"><code>group_key</code></a></td>
    <td></td>
    <td>Updates a group's properties. This method supports [patch semantics](https://developers.google.com/workspace/admin/directory/v1/guides/performance#patch).</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-group_key"><code>group_key</code></a></td>
    <td></td>
    <td>Updates a group's properties.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-group_key"><code>group_key</code></a></td>
    <td></td>
    <td>Deletes a group.</td>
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
<tr id="parameter-domain">
    <td><CopyableCode code="domain" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-group_key">
    <td><CopyableCode code="group_key" /></td>
    <td><code>string</code></td>
    <td> (wire: groupKey)</td>
</tr>
<tr id="parameter-customer">
    <td><CopyableCode code="customer" /></td>
    <td><code>string</code></td>
    <td></td>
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
<tr id="parameter-query">
    <td><CopyableCode code="query" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-sort_order">
    <td><CopyableCode code="sort_order" /></td>
    <td><code>string</code></td>
    <td> (wire: sortOrder)</td>
</tr>
<tr id="parameter-user_key">
    <td><CopyableCode code="user_key" /></td>
    <td><code>string</code></td>
    <td> (wire: userKey)</td>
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

Retrieves a group's properties.

```sql
SELECT
id,
name,
adminCreated,
aliases,
description,
directMembersCount,
email,
etag,
externalIds,
kind,
nonEditableAliases
FROM googleadmin.directory.groups
WHERE group_key = '{{ group_key }}' -- required
;
```
</TabItem>
<TabItem value="list">

Retrieves all groups of a domain or of a user given a userKey (paginated).

```sql
SELECT
id,
name,
adminCreated,
aliases,
description,
directMembersCount,
email,
etag,
externalIds,
kind,
nonEditableAliases
FROM googleadmin.directory.groups
WHERE domain = '{{ domain }}' -- required
AND customer = '{{ customer }}'
AND max_results = '{{ max_results }}'
AND order_by = '{{ order_by }}'
AND page_token = '{{ page_token }}'
AND query = '{{ query }}'
AND sort_order = '{{ sort_order }}'
AND user_key = '{{ user_key }}'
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

Creates a group.

```sql
INSERT INTO googleadmin.directory.groups (
data__adminCreated,
data__aliases,
data__description,
data__directMembersCount,
data__email,
data__etag,
data__externalIds,
data__id,
data__kind,
data__name,
data__nonEditableAliases
)
SELECT 
{{ adminCreated }},
'{{ aliases }}',
'{{ description }}',
'{{ directMembersCount }}',
'{{ email }}',
'{{ etag }}',
'{{ externalIds }}',
'{{ id }}',
'{{ kind }}',
'{{ name }}',
'{{ nonEditableAliases }}'
RETURNING
id,
name,
adminCreated,
aliases,
description,
directMembersCount,
email,
etag,
externalIds,
kind,
nonEditableAliases
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: groups
  props:
    - name: adminCreated
      value: {{ adminCreated }}
      description: |
        Read-only. Value is \`true\` if this group was created by an administrator rather than a user.
    - name: aliases
      value:
        - "{{ aliases }}"
      description: |
        Read-only. The list of a group's alias email addresses. To add, update, or remove a group's aliases, use the \`groups.aliases\` methods. If edited in a group's POST or PUT request, the edit is ignored.
    - name: description
      value: "{{ description }}"
      description: |
        An extended description to help users determine the purpose of a group. For example, you can include information about who should join the group, the types of messages to send to the group, links to FAQs about the group, or related groups. Maximum length is \`4,096\` characters.
    - name: directMembersCount
      value: "{{ directMembersCount }}"
      description: |
        The number of users that are direct members of the group. If a group is a member (child) of this group (the parent), members of the child group are not counted in the \`directMembersCount\` property of the parent group.
    - name: email
      value: "{{ email }}"
      description: |
        The group's email address. If your account has multiple domains, select the appropriate domain for the email address. The \`email\` must be unique. This property is required when creating a group. Group email addresses are subject to the same character usage rules as usernames, see the [help center](https://support.google.com/a/answer/9193374) for details.
    - name: etag
      value: "{{ etag }}"
      description: |
        ETag of the resource.
    - name: externalIds
      description: |
        Optional. The list of external IDs for the group, such as an immutable identifier from an external identity provider or directory sync client. Each entry contains a namespace and an ID value.
      value:
        - id: "{{ id }}"
          namespace: "{{ namespace }}"
    - name: id
      value: "{{ id }}"
      description: |
        Read-only. The unique ID of a group. A group \`id\` can be used as a group request URI's \`groupKey\`.
    - name: kind
      value: "{{ kind }}"
      description: |
        The type of the API resource. For Groups resources, the value is \`admin#directory#group\`.
      default: admin#directory#group
    - name: name
      value: "{{ name }}"
      description: |
        The group's display name.
    - name: nonEditableAliases
      value:
        - "{{ nonEditableAliases }}"
      description: |
        Read-only. The list of the group's non-editable alias email addresses that are outside of the account's primary domain or subdomains. These are functioning email addresses used by the group. This is a read-only property returned in the API's response for a group. If edited in a group's POST or PUT request, the edit is ignored.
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

Updates a group's properties. This method supports [patch semantics](https://developers.google.com/workspace/admin/directory/v1/guides/performance#patch).

```sql
UPDATE googleadmin.directory.groups
SET 
data__adminCreated = {{ adminCreated }},
data__aliases = '{{ aliases }}',
data__description = '{{ description }}',
data__directMembersCount = '{{ directMembersCount }}',
data__email = '{{ email }}',
data__etag = '{{ etag }}',
data__externalIds = '{{ externalIds }}',
data__id = '{{ id }}',
data__kind = '{{ kind }}',
data__name = '{{ name }}',
data__nonEditableAliases = '{{ nonEditableAliases }}'
WHERE 
group_key = '{{ group_key }}' --required
RETURNING
id,
name,
adminCreated,
aliases,
description,
directMembersCount,
email,
etag,
externalIds,
kind,
nonEditableAliases;
```
</TabItem>
</Tabs>


## `REPLACE` examples

<Tabs
    defaultValue="update"
    values={[
        { label: 'update', value: 'update' }
    ]}
>
<TabItem value="update">

Updates a group's properties.

```sql
REPLACE googleadmin.directory.groups
SET 
data__adminCreated = {{ adminCreated }},
data__aliases = '{{ aliases }}',
data__description = '{{ description }}',
data__directMembersCount = '{{ directMembersCount }}',
data__email = '{{ email }}',
data__etag = '{{ etag }}',
data__externalIds = '{{ externalIds }}',
data__id = '{{ id }}',
data__kind = '{{ kind }}',
data__name = '{{ name }}',
data__nonEditableAliases = '{{ nonEditableAliases }}'
WHERE 
group_key = '{{ group_key }}' --required
RETURNING
id,
name,
adminCreated,
aliases,
description,
directMembersCount,
email,
etag,
externalIds,
kind,
nonEditableAliases;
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

Deletes a group.

```sql
DELETE FROM googleadmin.directory.groups
WHERE group_key = '{{ group_key }}' --required
;
```
</TabItem>
</Tabs>
