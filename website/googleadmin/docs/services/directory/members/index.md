--- 
title: members
hide_title: false
hide_table_of_contents: false
keywords:
  - members
  - directory
  - googleadmin
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the members resource in the googleadmin directory service using SQL"
custom_edit_url: null
image: /img/stackql-googleadmin-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>members</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="members" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="googleadmin.directory.members" /></td></tr>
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
    <td>The unique ID of the group member. A member `id` can be used as a member request URI's `memberKey`.</td>
</tr>
<tr>
    <td><CopyableCode code="delivery_settings" /></td>
    <td><code>string</code></td>
    <td>Defines mail delivery preferences of member. This field is only supported by `insert`, `update`, and `get` methods.</td>
</tr>
<tr>
    <td><CopyableCode code="email" /></td>
    <td><code>string</code></td>
    <td>The member's email address. A member can be a user or another group. This property is required when adding a member to a group. The `email` must be unique and cannot be an alias of another group. If the email address is changed, the API automatically reflects the email address changes.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>ETag of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>The type of the API resource. For Members resources, the value is `admin#directory#member`. (default: admin#directory#member)</td>
</tr>
<tr>
    <td><CopyableCode code="role" /></td>
    <td><code>string</code></td>
    <td>The member's role in a group. The API returns an error for cycles in group memberships. For example, if `group1` is a member of `group2`, `group2` cannot be a member of `group1`. For more information about a member's role, see the [administration help center](https://support.google.com/a/answer/167094).</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>Status of member (Immutable)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>The type of group member.</td>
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
    <td>The unique ID of the group member. A member `id` can be used as a member request URI's `memberKey`.</td>
</tr>
<tr>
    <td><CopyableCode code="delivery_settings" /></td>
    <td><code>string</code></td>
    <td>Defines mail delivery preferences of member. This field is only supported by `insert`, `update`, and `get` methods.</td>
</tr>
<tr>
    <td><CopyableCode code="email" /></td>
    <td><code>string</code></td>
    <td>The member's email address. A member can be a user or another group. This property is required when adding a member to a group. The `email` must be unique and cannot be an alias of another group. If the email address is changed, the API automatically reflects the email address changes.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>ETag of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>The type of the API resource. For Members resources, the value is `admin#directory#member`. (default: admin#directory#member)</td>
</tr>
<tr>
    <td><CopyableCode code="role" /></td>
    <td><code>string</code></td>
    <td>The member's role in a group. The API returns an error for cycles in group memberships. For example, if `group1` is a member of `group2`, `group2` cannot be a member of `group1`. For more information about a member's role, see the [administration help center](https://support.google.com/a/answer/167094).</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>Status of member (Immutable)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>The type of group member.</td>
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
    <td><a href="#parameter-group_key"><code>group_key</code></a>, <a href="#parameter-member_key"><code>member_key</code></a></td>
    <td></td>
    <td>Retrieves a group member's properties.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-group_key"><code>group_key</code></a></td>
    <td><a href="#parameter-include_derived_membership"><code>include_derived_membership</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-roles"><code>roles</code></a></td>
    <td>Retrieves a paginated list of all members in a group. This method times out after 60 minutes. For more information, see [Troubleshoot error codes](https://developers.google.com/workspace/admin/directory/v1/guides/troubleshoot-error-codes).</td>
</tr>
<tr>
    <td><a href="#insert"><CopyableCode code="insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-group_key"><code>group_key</code></a></td>
    <td></td>
    <td>Adds a user to the specified group.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-group_key"><code>group_key</code></a>, <a href="#parameter-member_key"><code>member_key</code></a></td>
    <td></td>
    <td>Updates the membership properties of a user in the specified group. This method supports [patch semantics](https://developers.google.com/workspace/admin/directory/v1/guides/performance#patch).</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-group_key"><code>group_key</code></a>, <a href="#parameter-member_key"><code>member_key</code></a></td>
    <td></td>
    <td>Updates the membership of a user in the specified group.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-group_key"><code>group_key</code></a>, <a href="#parameter-member_key"><code>member_key</code></a></td>
    <td></td>
    <td>Removes a member from a group.</td>
</tr>
<tr>
    <td><a href="#has_member"><CopyableCode code="has_member" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-groupKey"><code>groupKey</code></a>, <a href="#parameter-memberKey"><code>memberKey</code></a></td>
    <td></td>
    <td>Checks whether the given user is a member of the group. Membership can be direct or nested, but if nested, the `memberKey` and `groupKey` must be entities in the same domain or an `Invalid input` error is returned. To check for nested memberships that include entities outside of the group's domain, use the [`checkTransitiveMembership()`](https://cloud.google.com/identity/docs/reference/rest/v1/groups.memberships/checkTransitiveMembership) method in the Cloud Identity Groups API.</td>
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
<tr id="parameter-groupKey">
    <td><CopyableCode code="groupKey" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-group_key">
    <td><CopyableCode code="group_key" /></td>
    <td><code>string</code></td>
    <td> (wire: groupKey)</td>
</tr>
<tr id="parameter-memberKey">
    <td><CopyableCode code="memberKey" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-member_key">
    <td><CopyableCode code="member_key" /></td>
    <td><code>string</code></td>
    <td> (wire: memberKey)</td>
</tr>
<tr id="parameter-include_derived_membership">
    <td><CopyableCode code="include_derived_membership" /></td>
    <td><code>boolean</code></td>
    <td> (wire: includeDerivedMembership)</td>
</tr>
<tr id="parameter-max_results">
    <td><CopyableCode code="max_results" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: maxResults)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-roles">
    <td><CopyableCode code="roles" /></td>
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

Retrieves a group member's properties.

```sql
SELECT
id,
delivery_settings,
email,
etag,
kind,
role,
status,
type
FROM googleadmin.directory.members
WHERE group_key = '{{ group_key }}' -- required
AND member_key = '{{ member_key }}' -- required
;
```
</TabItem>
<TabItem value="list">

Retrieves a paginated list of all members in a group. This method times out after 60 minutes. For more information, see [Troubleshoot error codes](https://developers.google.com/workspace/admin/directory/v1/guides/troubleshoot-error-codes).

```sql
SELECT
id,
delivery_settings,
email,
etag,
kind,
role,
status,
type
FROM googleadmin.directory.members
WHERE group_key = '{{ group_key }}' -- required
AND include_derived_membership = '{{ include_derived_membership }}'
AND max_results = '{{ max_results }}'
AND page_token = '{{ page_token }}'
AND roles = '{{ roles }}'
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

Adds a user to the specified group.

```sql
INSERT INTO googleadmin.directory.members (
data__delivery_settings,
data__email,
data__etag,
data__id,
data__kind,
data__role,
data__status,
data__type,
group_key
)
SELECT 
'{{ delivery_settings }}',
'{{ email }}',
'{{ etag }}',
'{{ id }}',
'{{ kind }}',
'{{ role }}',
'{{ status }}',
'{{ type }}',
'{{ group_key }}'
RETURNING
id,
delivery_settings,
email,
etag,
kind,
role,
status,
type
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: members
  props:
    - name: group_key
      value: "{{ group_key }}"
      description: Required parameter for the members resource.
    - name: delivery_settings
      value: "{{ delivery_settings }}"
      description: |
        Defines mail delivery preferences of member. This field is only supported by \`insert\`, \`update\`, and \`get\` methods.
    - name: email
      value: "{{ email }}"
      description: |
        The member's email address. A member can be a user or another group. This property is required when adding a member to a group. The \`email\` must be unique and cannot be an alias of another group. If the email address is changed, the API automatically reflects the email address changes.
    - name: etag
      value: "{{ etag }}"
      description: |
        ETag of the resource.
    - name: id
      value: "{{ id }}"
      description: |
        The unique ID of the group member. A member \`id\` can be used as a member request URI's \`memberKey\`.
    - name: kind
      value: "{{ kind }}"
      description: |
        The type of the API resource. For Members resources, the value is \`admin#directory#member\`.
      default: admin#directory#member
    - name: role
      value: "{{ role }}"
      description: |
        The member's role in a group. The API returns an error for cycles in group memberships. For example, if \`group1\` is a member of \`group2\`, \`group2\` cannot be a member of \`group1\`. For more information about a member's role, see the [administration help center](https://support.google.com/a/answer/167094).
    - name: status
      value: "{{ status }}"
      description: |
        Status of member (Immutable)
    - name: type
      value: "{{ type }}"
      description: |
        The type of group member.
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

Updates the membership properties of a user in the specified group. This method supports [patch semantics](https://developers.google.com/workspace/admin/directory/v1/guides/performance#patch).

```sql
UPDATE googleadmin.directory.members
SET 
data__delivery_settings = '{{ delivery_settings }}',
data__email = '{{ email }}',
data__etag = '{{ etag }}',
data__id = '{{ id }}',
data__kind = '{{ kind }}',
data__role = '{{ role }}',
data__status = '{{ status }}',
data__type = '{{ type }}'
WHERE 
group_key = '{{ group_key }}' --required
AND member_key = '{{ member_key }}' --required
RETURNING
id,
delivery_settings,
email,
etag,
kind,
role,
status,
type;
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

Updates the membership of a user in the specified group.

```sql
REPLACE googleadmin.directory.members
SET 
data__delivery_settings = '{{ delivery_settings }}',
data__email = '{{ email }}',
data__etag = '{{ etag }}',
data__id = '{{ id }}',
data__kind = '{{ kind }}',
data__role = '{{ role }}',
data__status = '{{ status }}',
data__type = '{{ type }}'
WHERE 
group_key = '{{ group_key }}' --required
AND member_key = '{{ member_key }}' --required
RETURNING
id,
delivery_settings,
email,
etag,
kind,
role,
status,
type;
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

Removes a member from a group.

```sql
DELETE FROM googleadmin.directory.members
WHERE group_key = '{{ group_key }}' --required
AND member_key = '{{ member_key }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="has_member"
    values={[
        { label: 'has_member', value: 'has_member' }
    ]}
>
<TabItem value="has_member">

Checks whether the given user is a member of the group. Membership can be direct or nested, but if nested, the `memberKey` and `groupKey` must be entities in the same domain or an `Invalid input` error is returned. To check for nested memberships that include entities outside of the group's domain, use the [`checkTransitiveMembership()`](https://cloud.google.com/identity/docs/reference/rest/v1/groups.memberships/checkTransitiveMembership) method in the Cloud Identity Groups API.

```sql
EXEC googleadmin.directory.members.has_member 
@groupKey='{{ groupKey }}' --required, 
@memberKey='{{ memberKey }}' --required
;
```
</TabItem>
</Tabs>
