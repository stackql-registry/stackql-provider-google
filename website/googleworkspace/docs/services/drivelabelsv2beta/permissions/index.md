--- 
title: permissions
hide_title: false
hide_table_of_contents: false
keywords:
  - permissions
  - drivelabelsv2beta
  - googleworkspace
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the permissions resource in the googleworkspace drivelabelsv2beta service using SQL"
custom_edit_url: null
image: /img/stackql-googleworkspace-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>permissions</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="permissions" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="googleworkspace.drivelabelsv2beta.permissions" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' }
    ]}
>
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
    <td>Resource name of this permission.</td>
</tr>
<tr>
    <td><CopyableCode code="audience" /></td>
    <td><code>string</code></td>
    <td>Audience to grant a role to. The magic value of `audiences/default` may be used to apply the role to the default audience in the context of the organization that owns the label.</td>
</tr>
<tr>
    <td><CopyableCode code="email" /></td>
    <td><code>string</code></td>
    <td>Specifies the email address for a user or group principal. Not populated for audience principals. User and group permissions may only be inserted using an email address. On update requests, if email address is specified, no principal should be specified.</td>
</tr>
<tr>
    <td><CopyableCode code="group" /></td>
    <td><code>string</code></td>
    <td>Group resource name.</td>
</tr>
<tr>
    <td><CopyableCode code="person" /></td>
    <td><code>string</code></td>
    <td>Person resource name.</td>
</tr>
<tr>
    <td><CopyableCode code="role" /></td>
    <td><code>string</code></td>
    <td>The role the principal should have. (LABEL_ROLE_UNSPECIFIED, READER, APPLIER, ORGANIZER, EDITOR)</td>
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
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-labels_id"><code>labels_id</code></a>, <a href="#parameter-revisions_id"><code>revisions_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-use_admin_access"><code>use_admin_access</code></a></td>
    <td>Lists a label's permissions.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-labels_id"><code>labels_id</code></a>, <a href="#parameter-revisions_id"><code>revisions_id</code></a></td>
    <td><a href="#parameter-use_admin_access"><code>use_admin_access</code></a></td>
    <td>Updates a label's permissions. If a permission for the indicated principal doesn't exist, a label permission is created, otherwise the existing permission is updated. Permissions affect the label resource as a whole, aren't revisioned, and don't require publishing.</td>
</tr>
<tr>
    <td><a href="#batch_update"><CopyableCode code="batch_update" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-labels_id"><code>labels_id</code></a>, <a href="#parameter-revisions_id"><code>revisions_id</code></a></td>
    <td></td>
    <td>Updates label permissions. If a permission for the indicated principal doesn't exist, a label permission is created, otherwise the existing permission is updated. Permissions affect the label resource as a whole, aren't revisioned, and don't require publishing.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-labels_id"><code>labels_id</code></a>, <a href="#parameter-revisions_id"><code>revisions_id</code></a>, <a href="#parameter-permissions_id"><code>permissions_id</code></a></td>
    <td><a href="#parameter-use_admin_access"><code>use_admin_access</code></a></td>
    <td>Deletes a label's permission. Permissions affect the label resource as a whole, aren't revisioned, and don't require publishing.</td>
</tr>
<tr>
    <td><a href="#batch_delete"><CopyableCode code="batch_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-labels_id"><code>labels_id</code></a>, <a href="#parameter-revisions_id"><code>revisions_id</code></a></td>
    <td></td>
    <td>Deletes label permissions. Permissions affect the label resource as a whole, aren't revisioned, and don't require publishing.</td>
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
<tr id="parameter-labels_id">
    <td><CopyableCode code="labels_id" /></td>
    <td><code>string</code></td>
    <td> (wire: labelsId)</td>
</tr>
<tr id="parameter-permissions_id">
    <td><CopyableCode code="permissions_id" /></td>
    <td><code>string</code></td>
    <td> (wire: permissionsId)</td>
</tr>
<tr id="parameter-revisions_id">
    <td><CopyableCode code="revisions_id" /></td>
    <td><code>string</code></td>
    <td> (wire: revisionsId)</td>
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
<tr id="parameter-use_admin_access">
    <td><CopyableCode code="use_admin_access" /></td>
    <td><code>boolean</code></td>
    <td> (wire: useAdminAccess)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="list">

Lists a label's permissions.

```sql
SELECT
name,
audience,
email,
group,
person,
role
FROM googleworkspace.drivelabelsv2beta.permissions
WHERE labels_id = '{{ labels_id }}' -- required
AND revisions_id = '{{ revisions_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND use_admin_access = '{{ use_admin_access }}'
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

Updates a label's permissions. If a permission for the indicated principal doesn't exist, a label permission is created, otherwise the existing permission is updated. Permissions affect the label resource as a whole, aren't revisioned, and don't require publishing.

```sql
INSERT INTO googleworkspace.drivelabelsv2beta.permissions (
data__audience,
data__email,
data__group,
data__name,
data__person,
data__role,
labels_id,
revisions_id,
use_admin_access
)
SELECT 
'{{ audience }}',
'{{ email }}',
'{{ group }}',
'{{ name }}',
'{{ person }}',
'{{ role }}',
'{{ labels_id }}',
'{{ revisions_id }}',
'{{ use_admin_access }}'
RETURNING
name,
audience,
email,
group,
person,
role
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: permissions
  props:
    - name: labels_id
      value: "{{ labels_id }}"
      description: Required parameter for the permissions resource.
    - name: revisions_id
      value: "{{ revisions_id }}"
      description: Required parameter for the permissions resource.
    - name: audience
      value: "{{ audience }}"
      description: |
        Audience to grant a role to. The magic value of \`audiences/default\` may be used to apply the role to the default audience in the context of the organization that owns the label.
    - name: email
      value: "{{ email }}"
      description: |
        Specifies the email address for a user or group principal. Not populated for audience principals. User and group permissions may only be inserted using an email address. On update requests, if email address is specified, no principal should be specified.
    - name: group
      value: "{{ group }}"
      description: |
        Group resource name.
    - name: name
      value: "{{ name }}"
      description: |
        Resource name of this permission.
    - name: person
      value: "{{ person }}"
      description: |
        Person resource name.
    - name: role
      value: "{{ role }}"
      description: |
        The role the principal should have.
      valid_values: ['LABEL_ROLE_UNSPECIFIED', 'READER', 'APPLIER', 'ORGANIZER', 'EDITOR']
    - name: use_admin_access
      value: {{ use_admin_access }}
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="batch_update"
    values={[
        { label: 'batch_update', value: 'batch_update' }
    ]}
>
<TabItem value="batch_update">

Updates label permissions. If a permission for the indicated principal doesn't exist, a label permission is created, otherwise the existing permission is updated. Permissions affect the label resource as a whole, aren't revisioned, and don't require publishing.

```sql
UPDATE googleworkspace.drivelabelsv2beta.permissions
SET 
data__requests = '{{ requests }}',
data__useAdminAccess = {{ useAdminAccess }}
WHERE 
labels_id = '{{ labels_id }}' --required
AND revisions_id = '{{ revisions_id }}' --required
RETURNING
permissions;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' },
        { label: 'batch_delete', value: 'batch_delete' }
    ]}
>
<TabItem value="delete">

Deletes a label's permission. Permissions affect the label resource as a whole, aren't revisioned, and don't require publishing.

```sql
DELETE FROM googleworkspace.drivelabelsv2beta.permissions
WHERE labels_id = '{{ labels_id }}' --required
AND revisions_id = '{{ revisions_id }}' --required
AND permissions_id = '{{ permissions_id }}' --required
AND use_admin_access = '{{ use_admin_access }}'
;
```
</TabItem>
<TabItem value="batch_delete">

Deletes label permissions. Permissions affect the label resource as a whole, aren't revisioned, and don't require publishing.

```sql
DELETE FROM googleworkspace.drivelabelsv2beta.permissions
WHERE labels_id = '{{ labels_id }}' --required
AND revisions_id = '{{ revisions_id }}' --required
;
```
</TabItem>
</Tabs>
