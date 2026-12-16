--- 
title: permissions
hide_title: false
hide_table_of_contents: false
keywords:
  - permissions
  - drivev2
  - googleworkspace
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the permissions resource in the googleworkspace drivev2 service using SQL"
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
<tr><td><b>Id</b></td><td><CopyableCode code="googleworkspace.drivev2.permissions" /></td></tr>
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
    <td>The ID of the user this permission refers to, and identical to the `permissionId` in the About and Files resources. When making a `drive.permissions.insert` request, exactly one of the `id` or `value` fields must be specified unless the permission type is `anyone`, in which case both `id` and `value` are ignored.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. The name for this permission.</td>
</tr>
<tr>
    <td><CopyableCode code="additionalRoles" /></td>
    <td><code>array</code></td>
    <td>Additional roles for this user. Only `commenter` is currently allowed, though more may be supported in the future.</td>
</tr>
<tr>
    <td><CopyableCode code="authKey" /></td>
    <td><code>string</code></td>
    <td>Output only. Deprecated.</td>
</tr>
<tr>
    <td><CopyableCode code="deleted" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether the account associated with this permission has been deleted. This field only pertains to user and group permissions.</td>
</tr>
<tr>
    <td><CopyableCode code="domain" /></td>
    <td><code>string</code></td>
    <td>Output only. The domain name of the entity this permission refers to. This is an output-only field which is present when the permission type is `user`, `group` or `domain`.</td>
</tr>
<tr>
    <td><CopyableCode code="emailAddress" /></td>
    <td><code>string</code></td>
    <td>Output only. The email address of the user or group this permission refers to. This is an output-only field which is present when the permission type is `user` or `group`.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. The ETag of the permission.</td>
</tr>
<tr>
    <td><CopyableCode code="expirationDate" /></td>
    <td><code>string (date-time)</code></td>
    <td>The time at which this permission will expire (RFC 3339 date-time). Expiration dates have the following restrictions: - They can only be set on user and group permissions - The date must be in the future - The date cannot be more than a year in the future - The date can only be set on drive.permissions.update or drive.permissions.patch requests</td>
</tr>
<tr>
    <td><CopyableCode code="inheritedPermissionsDisabled" /></td>
    <td><code>boolean</code></td>
    <td>When true, only organizers, owners, and users with permissions added directly on the item can access it.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. This is always `drive#permission`. (default: drive#permission)</td>
</tr>
<tr>
    <td><CopyableCode code="pendingOwner" /></td>
    <td><code>boolean</code></td>
    <td>Whether the account associated with this permission is a pending owner. Only populated for `user` type permissions for files that are not in a shared drive.</td>
</tr>
<tr>
    <td><CopyableCode code="permissionDetails" /></td>
    <td><code>array</code></td>
    <td>Output only. Details of whether the permissions on this item are inherited or directly on this item.</td>
</tr>
<tr>
    <td><CopyableCode code="photoLink" /></td>
    <td><code>string</code></td>
    <td>Output only. A link to the profile photo, if available.</td>
</tr>
<tr>
    <td><CopyableCode code="role" /></td>
    <td><code>string</code></td>
    <td>The primary role for this user. While new values may be supported in the future, the following are currently allowed: * `owner` * `organizer` * `fileOrganizer` * `writer` * `reader`</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>Output only. A link back to this permission.</td>
</tr>
<tr>
    <td><CopyableCode code="teamDrivePermissionDetails" /></td>
    <td><code>array</code></td>
    <td>Output only. Deprecated: Use `permissionDetails` instead.</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>The account type. Allowed values are: * `user` * `group` * `domain` * `anyone`</td>
</tr>
<tr>
    <td><CopyableCode code="value" /></td>
    <td><code>string</code></td>
    <td>The email address or domain name for the entity. This is used during inserts and is not populated in responses. When making a `drive.permissions.insert` request, exactly one of the `id` or `value` fields must be specified unless the permission type is `anyone`, in which case both `id` and `value` are ignored.</td>
</tr>
<tr>
    <td><CopyableCode code="view" /></td>
    <td><code>string</code></td>
    <td>Indicates the view for this permission. Only populated for permissions that belong to a view. published and metadata are the only supported values. - published: The permission's role is published_reader. - metadata: The item is only visible to the metadata view because the item has limited access and the scope has at least read access to the parent. Note: The metadata view is currently only supported on folders. </td>
</tr>
<tr>
    <td><CopyableCode code="withLink" /></td>
    <td><code>boolean</code></td>
    <td>Whether the link is required for this permission.</td>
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
    <td>The ID of the user this permission refers to, and identical to the `permissionId` in the About and Files resources. When making a `drive.permissions.insert` request, exactly one of the `id` or `value` fields must be specified unless the permission type is `anyone`, in which case both `id` and `value` are ignored.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. The name for this permission.</td>
</tr>
<tr>
    <td><CopyableCode code="additionalRoles" /></td>
    <td><code>array</code></td>
    <td>Additional roles for this user. Only `commenter` is currently allowed, though more may be supported in the future.</td>
</tr>
<tr>
    <td><CopyableCode code="authKey" /></td>
    <td><code>string</code></td>
    <td>Output only. Deprecated.</td>
</tr>
<tr>
    <td><CopyableCode code="deleted" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether the account associated with this permission has been deleted. This field only pertains to user and group permissions.</td>
</tr>
<tr>
    <td><CopyableCode code="domain" /></td>
    <td><code>string</code></td>
    <td>Output only. The domain name of the entity this permission refers to. This is an output-only field which is present when the permission type is `user`, `group` or `domain`.</td>
</tr>
<tr>
    <td><CopyableCode code="emailAddress" /></td>
    <td><code>string</code></td>
    <td>Output only. The email address of the user or group this permission refers to. This is an output-only field which is present when the permission type is `user` or `group`.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. The ETag of the permission.</td>
</tr>
<tr>
    <td><CopyableCode code="expirationDate" /></td>
    <td><code>string (date-time)</code></td>
    <td>The time at which this permission will expire (RFC 3339 date-time). Expiration dates have the following restrictions: - They can only be set on user and group permissions - The date must be in the future - The date cannot be more than a year in the future - The date can only be set on drive.permissions.update or drive.permissions.patch requests</td>
</tr>
<tr>
    <td><CopyableCode code="inheritedPermissionsDisabled" /></td>
    <td><code>boolean</code></td>
    <td>When true, only organizers, owners, and users with permissions added directly on the item can access it.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. This is always `drive#permission`. (default: drive#permission)</td>
</tr>
<tr>
    <td><CopyableCode code="pendingOwner" /></td>
    <td><code>boolean</code></td>
    <td>Whether the account associated with this permission is a pending owner. Only populated for `user` type permissions for files that are not in a shared drive.</td>
</tr>
<tr>
    <td><CopyableCode code="permissionDetails" /></td>
    <td><code>array</code></td>
    <td>Output only. Details of whether the permissions on this item are inherited or directly on this item.</td>
</tr>
<tr>
    <td><CopyableCode code="photoLink" /></td>
    <td><code>string</code></td>
    <td>Output only. A link to the profile photo, if available.</td>
</tr>
<tr>
    <td><CopyableCode code="role" /></td>
    <td><code>string</code></td>
    <td>The primary role for this user. While new values may be supported in the future, the following are currently allowed: * `owner` * `organizer` * `fileOrganizer` * `writer` * `reader`</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>Output only. A link back to this permission.</td>
</tr>
<tr>
    <td><CopyableCode code="teamDrivePermissionDetails" /></td>
    <td><code>array</code></td>
    <td>Output only. Deprecated: Use `permissionDetails` instead.</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>The account type. Allowed values are: * `user` * `group` * `domain` * `anyone`</td>
</tr>
<tr>
    <td><CopyableCode code="value" /></td>
    <td><code>string</code></td>
    <td>The email address or domain name for the entity. This is used during inserts and is not populated in responses. When making a `drive.permissions.insert` request, exactly one of the `id` or `value` fields must be specified unless the permission type is `anyone`, in which case both `id` and `value` are ignored.</td>
</tr>
<tr>
    <td><CopyableCode code="view" /></td>
    <td><code>string</code></td>
    <td>Indicates the view for this permission. Only populated for permissions that belong to a view. published and metadata are the only supported values. - published: The permission's role is published_reader. - metadata: The item is only visible to the metadata view because the item has limited access and the scope has at least read access to the parent. Note: The metadata view is currently only supported on folders. </td>
</tr>
<tr>
    <td><CopyableCode code="withLink" /></td>
    <td><code>boolean</code></td>
    <td>Whether the link is required for this permission.</td>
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
    <td><a href="#parameter-file_id"><code>file_id</code></a>, <a href="#parameter-permission_id"><code>permission_id</code></a></td>
    <td><a href="#parameter-supports_all_drives"><code>supports_all_drives</code></a>, <a href="#parameter-supports_team_drives"><code>supports_team_drives</code></a>, <a href="#parameter-use_domain_admin_access"><code>use_domain_admin_access</code></a></td>
    <td>Gets a permission by ID.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-file_id"><code>file_id</code></a></td>
    <td><a href="#parameter-include_permissions_for_view"><code>include_permissions_for_view</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-supports_all_drives"><code>supports_all_drives</code></a>, <a href="#parameter-supports_team_drives"><code>supports_team_drives</code></a>, <a href="#parameter-use_domain_admin_access"><code>use_domain_admin_access</code></a></td>
    <td>Lists a file's or shared drive's permissions.</td>
</tr>
<tr>
    <td><a href="#insert"><CopyableCode code="insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-file_id"><code>file_id</code></a></td>
    <td><a href="#parameter-email_message"><code>email_message</code></a>, <a href="#parameter-enforce_expansive_access"><code>enforce_expansive_access</code></a>, <a href="#parameter-enforce_single_parent"><code>enforce_single_parent</code></a>, <a href="#parameter-move_to_new_owners_root"><code>move_to_new_owners_root</code></a>, <a href="#parameter-send_notification_emails"><code>send_notification_emails</code></a>, <a href="#parameter-supports_all_drives"><code>supports_all_drives</code></a>, <a href="#parameter-supports_team_drives"><code>supports_team_drives</code></a>, <a href="#parameter-use_domain_admin_access"><code>use_domain_admin_access</code></a></td>
    <td>Inserts a permission for a file or shared drive. **Warning:** Concurrent permissions operations on the same file are not supported; only the last update is applied.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-file_id"><code>file_id</code></a>, <a href="#parameter-permission_id"><code>permission_id</code></a></td>
    <td><a href="#parameter-enforce_expansive_access"><code>enforce_expansive_access</code></a>, <a href="#parameter-remove_expiration"><code>remove_expiration</code></a>, <a href="#parameter-supports_all_drives"><code>supports_all_drives</code></a>, <a href="#parameter-supports_team_drives"><code>supports_team_drives</code></a>, <a href="#parameter-transfer_ownership"><code>transfer_ownership</code></a>, <a href="#parameter-use_domain_admin_access"><code>use_domain_admin_access</code></a></td>
    <td>Updates a permission using patch semantics. **Warning:** Concurrent permissions operations on the same file are not supported; only the last update is applied.</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-file_id"><code>file_id</code></a>, <a href="#parameter-permission_id"><code>permission_id</code></a></td>
    <td><a href="#parameter-enforce_expansive_access"><code>enforce_expansive_access</code></a>, <a href="#parameter-remove_expiration"><code>remove_expiration</code></a>, <a href="#parameter-supports_all_drives"><code>supports_all_drives</code></a>, <a href="#parameter-supports_team_drives"><code>supports_team_drives</code></a>, <a href="#parameter-transfer_ownership"><code>transfer_ownership</code></a>, <a href="#parameter-use_domain_admin_access"><code>use_domain_admin_access</code></a></td>
    <td>Updates a permission. **Warning:** Concurrent permissions operations on the same file are not supported; only the last update is applied.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-file_id"><code>file_id</code></a>, <a href="#parameter-permission_id"><code>permission_id</code></a></td>
    <td><a href="#parameter-enforce_expansive_access"><code>enforce_expansive_access</code></a>, <a href="#parameter-supports_all_drives"><code>supports_all_drives</code></a>, <a href="#parameter-supports_team_drives"><code>supports_team_drives</code></a>, <a href="#parameter-use_domain_admin_access"><code>use_domain_admin_access</code></a></td>
    <td>Deletes a permission from a file or shared drive. **Warning:** Concurrent permissions operations on the same file are not supported; only the last update is applied.</td>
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
<tr id="parameter-permission_id">
    <td><CopyableCode code="permission_id" /></td>
    <td><code>string</code></td>
    <td> (wire: permissionId)</td>
</tr>
<tr id="parameter-email_message">
    <td><CopyableCode code="email_message" /></td>
    <td><code>string</code></td>
    <td> (wire: emailMessage)</td>
</tr>
<tr id="parameter-enforce_expansive_access">
    <td><CopyableCode code="enforce_expansive_access" /></td>
    <td><code>boolean</code></td>
    <td> (wire: enforceExpansiveAccess)</td>
</tr>
<tr id="parameter-enforce_single_parent">
    <td><CopyableCode code="enforce_single_parent" /></td>
    <td><code>boolean</code></td>
    <td> (wire: enforceSingleParent)</td>
</tr>
<tr id="parameter-include_permissions_for_view">
    <td><CopyableCode code="include_permissions_for_view" /></td>
    <td><code>string</code></td>
    <td> (wire: includePermissionsForView)</td>
</tr>
<tr id="parameter-max_results">
    <td><CopyableCode code="max_results" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: maxResults)</td>
</tr>
<tr id="parameter-move_to_new_owners_root">
    <td><CopyableCode code="move_to_new_owners_root" /></td>
    <td><code>boolean</code></td>
    <td> (wire: moveToNewOwnersRoot)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-remove_expiration">
    <td><CopyableCode code="remove_expiration" /></td>
    <td><code>boolean</code></td>
    <td> (wire: removeExpiration)</td>
</tr>
<tr id="parameter-send_notification_emails">
    <td><CopyableCode code="send_notification_emails" /></td>
    <td><code>boolean</code></td>
    <td> (wire: sendNotificationEmails)</td>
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
<tr id="parameter-transfer_ownership">
    <td><CopyableCode code="transfer_ownership" /></td>
    <td><code>boolean</code></td>
    <td> (wire: transferOwnership)</td>
</tr>
<tr id="parameter-use_domain_admin_access">
    <td><CopyableCode code="use_domain_admin_access" /></td>
    <td><code>boolean</code></td>
    <td> (wire: useDomainAdminAccess)</td>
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

Gets a permission by ID.

```sql
SELECT
id,
name,
additionalRoles,
authKey,
deleted,
domain,
emailAddress,
etag,
expirationDate,
inheritedPermissionsDisabled,
kind,
pendingOwner,
permissionDetails,
photoLink,
role,
selfLink,
teamDrivePermissionDetails,
type,
value,
view,
withLink
FROM googleworkspace.drivev2.permissions
WHERE file_id = '{{ file_id }}' -- required
AND permission_id = '{{ permission_id }}' -- required
AND supports_all_drives = '{{ supports_all_drives }}'
AND supports_team_drives = '{{ supports_team_drives }}'
AND use_domain_admin_access = '{{ use_domain_admin_access }}'
;
```
</TabItem>
<TabItem value="list">

Lists a file's or shared drive's permissions.

```sql
SELECT
id,
name,
additionalRoles,
authKey,
deleted,
domain,
emailAddress,
etag,
expirationDate,
inheritedPermissionsDisabled,
kind,
pendingOwner,
permissionDetails,
photoLink,
role,
selfLink,
teamDrivePermissionDetails,
type,
value,
view,
withLink
FROM googleworkspace.drivev2.permissions
WHERE file_id = '{{ file_id }}' -- required
AND include_permissions_for_view = '{{ include_permissions_for_view }}'
AND max_results = '{{ max_results }}'
AND page_token = '{{ page_token }}'
AND supports_all_drives = '{{ supports_all_drives }}'
AND supports_team_drives = '{{ supports_team_drives }}'
AND use_domain_admin_access = '{{ use_domain_admin_access }}'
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

Inserts a permission for a file or shared drive. **Warning:** Concurrent permissions operations on the same file are not supported; only the last update is applied.

```sql
INSERT INTO googleworkspace.drivev2.permissions (
data__additionalRoles,
data__authKey,
data__deleted,
data__domain,
data__emailAddress,
data__etag,
data__expirationDate,
data__id,
data__inheritedPermissionsDisabled,
data__kind,
data__name,
data__pendingOwner,
data__photoLink,
data__role,
data__selfLink,
data__type,
data__value,
data__view,
data__withLink,
file_id,
email_message,
enforce_expansive_access,
enforce_single_parent,
move_to_new_owners_root,
send_notification_emails,
supports_all_drives,
supports_team_drives,
use_domain_admin_access
)
SELECT 
'{{ additionalRoles }}',
'{{ authKey }}',
{{ deleted }},
'{{ domain }}',
'{{ emailAddress }}',
'{{ etag }}',
'{{ expirationDate }}',
'{{ id }}',
{{ inheritedPermissionsDisabled }},
'{{ kind }}',
'{{ name }}',
{{ pendingOwner }},
'{{ photoLink }}',
'{{ role }}',
'{{ selfLink }}',
'{{ type }}',
'{{ value }}',
'{{ view }}',
{{ withLink }},
'{{ file_id }}',
'{{ email_message }}',
'{{ enforce_expansive_access }}',
'{{ enforce_single_parent }}',
'{{ move_to_new_owners_root }}',
'{{ send_notification_emails }}',
'{{ supports_all_drives }}',
'{{ supports_team_drives }}',
'{{ use_domain_admin_access }}'
RETURNING
id,
name,
additionalRoles,
authKey,
deleted,
domain,
emailAddress,
etag,
expirationDate,
inheritedPermissionsDisabled,
kind,
pendingOwner,
permissionDetails,
photoLink,
role,
selfLink,
teamDrivePermissionDetails,
type,
value,
view,
withLink
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: permissions
  props:
    - name: file_id
      value: "{{ file_id }}"
      description: Required parameter for the permissions resource.
    - name: additionalRoles
      value:
        - "{{ additionalRoles }}"
      description: |
        Additional roles for this user. Only \`commenter\` is currently allowed, though more may be supported in the future.
    - name: authKey
      value: "{{ authKey }}"
      description: |
        Output only. Deprecated.
    - name: deleted
      value: {{ deleted }}
      description: |
        Output only. Whether the account associated with this permission has been deleted. This field only pertains to user and group permissions.
    - name: domain
      value: "{{ domain }}"
      description: |
        Output only. The domain name of the entity this permission refers to. This is an output-only field which is present when the permission type is \`user\`, \`group\` or \`domain\`.
    - name: emailAddress
      value: "{{ emailAddress }}"
      description: |
        Output only. The email address of the user or group this permission refers to. This is an output-only field which is present when the permission type is \`user\` or \`group\`.
    - name: etag
      value: "{{ etag }}"
      description: |
        Output only. The ETag of the permission.
    - name: expirationDate
      value: "{{ expirationDate }}"
      description: |
        The time at which this permission will expire (RFC 3339 date-time). Expiration dates have the following restrictions: - They can only be set on user and group permissions - The date must be in the future - The date cannot be more than a year in the future - The date can only be set on drive.permissions.update or drive.permissions.patch requests
    - name: id
      value: "{{ id }}"
      description: |
        The ID of the user this permission refers to, and identical to the \`permissionId\` in the About and Files resources. When making a \`drive.permissions.insert\` request, exactly one of the \`id\` or \`value\` fields must be specified unless the permission type is \`anyone\`, in which case both \`id\` and \`value\` are ignored.
    - name: inheritedPermissionsDisabled
      value: {{ inheritedPermissionsDisabled }}
      description: |
        When true, only organizers, owners, and users with permissions added directly on the item can access it.
    - name: kind
      value: "{{ kind }}"
      description: |
        Output only. This is always \`drive#permission\`.
      default: drive#permission
    - name: name
      value: "{{ name }}"
      description: |
        Output only. The name for this permission.
    - name: pendingOwner
      value: {{ pendingOwner }}
      description: |
        Whether the account associated with this permission is a pending owner. Only populated for \`user\` type permissions for files that are not in a shared drive.
    - name: photoLink
      value: "{{ photoLink }}"
      description: |
        Output only. A link to the profile photo, if available.
    - name: role
      value: "{{ role }}"
      description: |
        The primary role for this user. While new values may be supported in the future, the following are currently allowed: * \`owner\` * \`organizer\` * \`fileOrganizer\` * \`writer\` * \`reader\`
    - name: selfLink
      value: "{{ selfLink }}"
      description: |
        Output only. A link back to this permission.
    - name: type
      value: "{{ type }}"
      description: |
        The account type. Allowed values are: * \`user\` * \`group\` * \`domain\` * \`anyone\`
    - name: value
      value: "{{ value }}"
      description: |
        The email address or domain name for the entity. This is used during inserts and is not populated in responses. When making a \`drive.permissions.insert\` request, exactly one of the \`id\` or \`value\` fields must be specified unless the permission type is \`anyone\`, in which case both \`id\` and \`value\` are ignored.
    - name: view
      value: "{{ view }}"
      description: |
        Indicates the view for this permission. Only populated for permissions that belong to a view. published and metadata are the only supported values. - published: The permission's role is published_reader. - metadata: The item is only visible to the metadata view because the item has limited access and the scope has at least read access to the parent. Note: The metadata view is currently only supported on folders.
    - name: withLink
      value: {{ withLink }}
      description: |
        Whether the link is required for this permission.
    - name: email_message
      value: "{{ email_message }}"
    - name: enforce_expansive_access
      value: {{ enforce_expansive_access }}
    - name: enforce_single_parent
      value: {{ enforce_single_parent }}
    - name: move_to_new_owners_root
      value: {{ move_to_new_owners_root }}
    - name: send_notification_emails
      value: {{ send_notification_emails }}
    - name: supports_all_drives
      value: {{ supports_all_drives }}
    - name: supports_team_drives
      value: {{ supports_team_drives }}
    - name: use_domain_admin_access
      value: {{ use_domain_admin_access }}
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

Updates a permission using patch semantics. **Warning:** Concurrent permissions operations on the same file are not supported; only the last update is applied.

```sql
UPDATE googleworkspace.drivev2.permissions
SET 
data__additionalRoles = '{{ additionalRoles }}',
data__authKey = '{{ authKey }}',
data__deleted = {{ deleted }},
data__domain = '{{ domain }}',
data__emailAddress = '{{ emailAddress }}',
data__etag = '{{ etag }}',
data__expirationDate = '{{ expirationDate }}',
data__id = '{{ id }}',
data__inheritedPermissionsDisabled = {{ inheritedPermissionsDisabled }},
data__kind = '{{ kind }}',
data__name = '{{ name }}',
data__pendingOwner = {{ pendingOwner }},
data__photoLink = '{{ photoLink }}',
data__role = '{{ role }}',
data__selfLink = '{{ selfLink }}',
data__type = '{{ type }}',
data__value = '{{ value }}',
data__view = '{{ view }}',
data__withLink = {{ withLink }}
WHERE 
file_id = '{{ file_id }}' --required
AND permission_id = '{{ permission_id }}' --required
AND enforce_expansive_access = {{ enforce_expansive_access}}
AND remove_expiration = {{ remove_expiration}}
AND supports_all_drives = {{ supports_all_drives}}
AND supports_team_drives = {{ supports_team_drives}}
AND transfer_ownership = {{ transfer_ownership}}
AND use_domain_admin_access = {{ use_domain_admin_access}}
RETURNING
id,
name,
additionalRoles,
authKey,
deleted,
domain,
emailAddress,
etag,
expirationDate,
inheritedPermissionsDisabled,
kind,
pendingOwner,
permissionDetails,
photoLink,
role,
selfLink,
teamDrivePermissionDetails,
type,
value,
view,
withLink;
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

Updates a permission. **Warning:** Concurrent permissions operations on the same file are not supported; only the last update is applied.

```sql
REPLACE googleworkspace.drivev2.permissions
SET 
data__additionalRoles = '{{ additionalRoles }}',
data__authKey = '{{ authKey }}',
data__deleted = {{ deleted }},
data__domain = '{{ domain }}',
data__emailAddress = '{{ emailAddress }}',
data__etag = '{{ etag }}',
data__expirationDate = '{{ expirationDate }}',
data__id = '{{ id }}',
data__inheritedPermissionsDisabled = {{ inheritedPermissionsDisabled }},
data__kind = '{{ kind }}',
data__name = '{{ name }}',
data__pendingOwner = {{ pendingOwner }},
data__photoLink = '{{ photoLink }}',
data__role = '{{ role }}',
data__selfLink = '{{ selfLink }}',
data__type = '{{ type }}',
data__value = '{{ value }}',
data__view = '{{ view }}',
data__withLink = {{ withLink }}
WHERE 
file_id = '{{ file_id }}' --required
AND permission_id = '{{ permission_id }}' --required
AND enforce_expansive_access = {{ enforce_expansive_access}}
AND remove_expiration = {{ remove_expiration}}
AND supports_all_drives = {{ supports_all_drives}}
AND supports_team_drives = {{ supports_team_drives}}
AND transfer_ownership = {{ transfer_ownership}}
AND use_domain_admin_access = {{ use_domain_admin_access}}
RETURNING
id,
name,
additionalRoles,
authKey,
deleted,
domain,
emailAddress,
etag,
expirationDate,
inheritedPermissionsDisabled,
kind,
pendingOwner,
permissionDetails,
photoLink,
role,
selfLink,
teamDrivePermissionDetails,
type,
value,
view,
withLink;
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

Deletes a permission from a file or shared drive. **Warning:** Concurrent permissions operations on the same file are not supported; only the last update is applied.

```sql
DELETE FROM googleworkspace.drivev2.permissions
WHERE file_id = '{{ file_id }}' --required
AND permission_id = '{{ permission_id }}' --required
AND enforce_expansive_access = '{{ enforce_expansive_access }}'
AND supports_all_drives = '{{ supports_all_drives }}'
AND supports_team_drives = '{{ supports_team_drives }}'
AND use_domain_admin_access = '{{ use_domain_admin_access }}'
;
```
</TabItem>
</Tabs>
