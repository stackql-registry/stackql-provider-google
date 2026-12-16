--- 
title: permissions
hide_title: false
hide_table_of_contents: false
keywords:
  - permissions
  - drivev3
  - googleworkspace
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the permissions resource in the googleworkspace drivev3 service using SQL"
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
<tr><td><b>Id</b></td><td><CopyableCode code="googleworkspace.drivev3.permissions" /></td></tr>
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
    <td>Output only. The ID of this permission. This is a unique identifier for the grantee, and is published in the [User resource](https://developers.google.com/workspace/drive/api/reference/rest/v3/User) as `permissionId`. IDs should be treated as opaque values.</td>
</tr>
<tr>
    <td><CopyableCode code="allowFileDiscovery" /></td>
    <td><code>boolean</code></td>
    <td>Whether the permission allows the file to be discovered through search. This is only applicable for permissions of type `domain` or `anyone`.</td>
</tr>
<tr>
    <td><CopyableCode code="deleted" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether the account associated with this permission has been deleted. This field only pertains to permissions of type `user` or `group`.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Output only. The "pretty" name of the value of the permission. The following is a list of examples for each type of permission: * `user` - User's full name, as defined for their Google Account, such as "Dana A." * `group` - Name of the Google Group, such as "The Company Administrators." * `domain` - String domain name, such as "cymbalgroup.com." * `anyone` - No `displayName` is present.</td>
</tr>
<tr>
    <td><CopyableCode code="domain" /></td>
    <td><code>string</code></td>
    <td>Output only. The domain to which this permission refers.</td>
</tr>
<tr>
    <td><CopyableCode code="emailAddress" /></td>
    <td><code>string</code></td>
    <td>Output only. The email address of the user or group to which this permission refers.</td>
</tr>
<tr>
    <td><CopyableCode code="expirationTime" /></td>
    <td><code>string (date-time)</code></td>
    <td>The time at which this permission will expire (RFC 3339 date-time). Expiration times have the following restrictions: - They can only be set on user and group permissions - The time must be in the future - The time cannot be more than a year in the future</td>
</tr>
<tr>
    <td><CopyableCode code="inheritedPermissionsDisabled" /></td>
    <td><code>boolean</code></td>
    <td>When `true`, only organizers, owners, and users with permissions added directly on the item can access it.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#permission"`. (default: drive#permission)</td>
</tr>
<tr>
    <td><CopyableCode code="pendingOwner" /></td>
    <td><code>boolean</code></td>
    <td>Whether the account associated with this permission is a pending owner. Only populated for permissions of type `user` for files that aren't in a shared drive.</td>
</tr>
<tr>
    <td><CopyableCode code="permissionDetails" /></td>
    <td><code>array</code></td>
    <td>Output only. Details of whether the permissions on this item are inherited or are directly on this item.</td>
</tr>
<tr>
    <td><CopyableCode code="photoLink" /></td>
    <td><code>string</code></td>
    <td>Output only. A link to the user's profile photo, if available.</td>
</tr>
<tr>
    <td><CopyableCode code="role" /></td>
    <td><code>string</code></td>
    <td>The role granted by this permission. Supported values include: * `owner` * `organizer` * `fileOrganizer` * `writer` * `commenter` * `reader` For more information, see [Roles and permissions](https://developers.google.com/workspace/drive/api/guides/ref-roles).</td>
</tr>
<tr>
    <td><CopyableCode code="teamDrivePermissionDetails" /></td>
    <td><code>array</code></td>
    <td>Output only. Deprecated: Output only. Use `permissionDetails` instead.</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>The type of the grantee. Supported values include: * `user` * `group` * `domain` * `anyone` When creating a permission, if `type` is `user` or `group`, you must provide an `emailAddress` for the user or group. If `type` is `domain`, you must provide a `domain`. If `type` is `anyone`, no extra information is required.</td>
</tr>
<tr>
    <td><CopyableCode code="view" /></td>
    <td><code>string</code></td>
    <td>Indicates the view for this permission. Only populated for permissions that belong to a view. The only supported values are `published` and `metadata`: * `published`: The permission's role is `publishedReader`. * `metadata`: The item is only visible to the `metadata` view because the item has limited access and the scope has at least read access to the parent. The `metadata` view is only supported on folders. For more information, see [Views](https://developers.google.com/workspace/drive/api/guides/ref-roles#views).</td>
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
    <td>Output only. The ID of this permission. This is a unique identifier for the grantee, and is published in the [User resource](https://developers.google.com/workspace/drive/api/reference/rest/v3/User) as `permissionId`. IDs should be treated as opaque values.</td>
</tr>
<tr>
    <td><CopyableCode code="allowFileDiscovery" /></td>
    <td><code>boolean</code></td>
    <td>Whether the permission allows the file to be discovered through search. This is only applicable for permissions of type `domain` or `anyone`.</td>
</tr>
<tr>
    <td><CopyableCode code="deleted" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether the account associated with this permission has been deleted. This field only pertains to permissions of type `user` or `group`.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Output only. The "pretty" name of the value of the permission. The following is a list of examples for each type of permission: * `user` - User's full name, as defined for their Google Account, such as "Dana A." * `group` - Name of the Google Group, such as "The Company Administrators." * `domain` - String domain name, such as "cymbalgroup.com." * `anyone` - No `displayName` is present.</td>
</tr>
<tr>
    <td><CopyableCode code="domain" /></td>
    <td><code>string</code></td>
    <td>Output only. The domain to which this permission refers.</td>
</tr>
<tr>
    <td><CopyableCode code="emailAddress" /></td>
    <td><code>string</code></td>
    <td>Output only. The email address of the user or group to which this permission refers.</td>
</tr>
<tr>
    <td><CopyableCode code="expirationTime" /></td>
    <td><code>string (date-time)</code></td>
    <td>The time at which this permission will expire (RFC 3339 date-time). Expiration times have the following restrictions: - They can only be set on user and group permissions - The time must be in the future - The time cannot be more than a year in the future</td>
</tr>
<tr>
    <td><CopyableCode code="inheritedPermissionsDisabled" /></td>
    <td><code>boolean</code></td>
    <td>When `true`, only organizers, owners, and users with permissions added directly on the item can access it.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#permission"`. (default: drive#permission)</td>
</tr>
<tr>
    <td><CopyableCode code="pendingOwner" /></td>
    <td><code>boolean</code></td>
    <td>Whether the account associated with this permission is a pending owner. Only populated for permissions of type `user` for files that aren't in a shared drive.</td>
</tr>
<tr>
    <td><CopyableCode code="permissionDetails" /></td>
    <td><code>array</code></td>
    <td>Output only. Details of whether the permissions on this item are inherited or are directly on this item.</td>
</tr>
<tr>
    <td><CopyableCode code="photoLink" /></td>
    <td><code>string</code></td>
    <td>Output only. A link to the user's profile photo, if available.</td>
</tr>
<tr>
    <td><CopyableCode code="role" /></td>
    <td><code>string</code></td>
    <td>The role granted by this permission. Supported values include: * `owner` * `organizer` * `fileOrganizer` * `writer` * `commenter` * `reader` For more information, see [Roles and permissions](https://developers.google.com/workspace/drive/api/guides/ref-roles).</td>
</tr>
<tr>
    <td><CopyableCode code="teamDrivePermissionDetails" /></td>
    <td><code>array</code></td>
    <td>Output only. Deprecated: Output only. Use `permissionDetails` instead.</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>The type of the grantee. Supported values include: * `user` * `group` * `domain` * `anyone` When creating a permission, if `type` is `user` or `group`, you must provide an `emailAddress` for the user or group. If `type` is `domain`, you must provide a `domain`. If `type` is `anyone`, no extra information is required.</td>
</tr>
<tr>
    <td><CopyableCode code="view" /></td>
    <td><code>string</code></td>
    <td>Indicates the view for this permission. Only populated for permissions that belong to a view. The only supported values are `published` and `metadata`: * `published`: The permission's role is `publishedReader`. * `metadata`: The item is only visible to the `metadata` view because the item has limited access and the scope has at least read access to the parent. The `metadata` view is only supported on folders. For more information, see [Views](https://developers.google.com/workspace/drive/api/guides/ref-roles#views).</td>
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
    <td>Gets a permission by ID. For more information, see [Share files, folders, and drives](https://developers.google.com/workspace/drive/api/guides/manage-sharing).</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-file_id"><code>file_id</code></a></td>
    <td><a href="#parameter-include_permissions_for_view"><code>include_permissions_for_view</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-supports_all_drives"><code>supports_all_drives</code></a>, <a href="#parameter-supports_team_drives"><code>supports_team_drives</code></a>, <a href="#parameter-use_domain_admin_access"><code>use_domain_admin_access</code></a></td>
    <td>Lists a file's or shared drive's permissions. For more information, see [Share files, folders, and drives](https://developers.google.com/workspace/drive/api/guides/manage-sharing).</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-file_id"><code>file_id</code></a></td>
    <td><a href="#parameter-email_message"><code>email_message</code></a>, <a href="#parameter-enforce_expansive_access"><code>enforce_expansive_access</code></a>, <a href="#parameter-enforce_single_parent"><code>enforce_single_parent</code></a>, <a href="#parameter-move_to_new_owners_root"><code>move_to_new_owners_root</code></a>, <a href="#parameter-send_notification_email"><code>send_notification_email</code></a>, <a href="#parameter-supports_all_drives"><code>supports_all_drives</code></a>, <a href="#parameter-supports_team_drives"><code>supports_team_drives</code></a>, <a href="#parameter-transfer_ownership"><code>transfer_ownership</code></a>, <a href="#parameter-use_domain_admin_access"><code>use_domain_admin_access</code></a></td>
    <td>Creates a permission for a file or shared drive. For more information, see [Share files, folders, and drives](https://developers.google.com/workspace/drive/api/guides/manage-sharing). **Warning:** Concurrent permissions operations on the same file aren't supported; only the last update is applied.</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-file_id"><code>file_id</code></a>, <a href="#parameter-permission_id"><code>permission_id</code></a></td>
    <td><a href="#parameter-enforce_expansive_access"><code>enforce_expansive_access</code></a>, <a href="#parameter-remove_expiration"><code>remove_expiration</code></a>, <a href="#parameter-supports_all_drives"><code>supports_all_drives</code></a>, <a href="#parameter-supports_team_drives"><code>supports_team_drives</code></a>, <a href="#parameter-transfer_ownership"><code>transfer_ownership</code></a>, <a href="#parameter-use_domain_admin_access"><code>use_domain_admin_access</code></a></td>
    <td>Updates a permission with patch semantics. For more information, see [Share files, folders, and drives](https://developers.google.com/workspace/drive/api/guides/manage-sharing). **Warning:** Concurrent permissions operations on the same file aren't supported; only the last update is applied.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-file_id"><code>file_id</code></a>, <a href="#parameter-permission_id"><code>permission_id</code></a></td>
    <td><a href="#parameter-enforce_expansive_access"><code>enforce_expansive_access</code></a>, <a href="#parameter-supports_all_drives"><code>supports_all_drives</code></a>, <a href="#parameter-supports_team_drives"><code>supports_team_drives</code></a>, <a href="#parameter-use_domain_admin_access"><code>use_domain_admin_access</code></a></td>
    <td>Deletes a permission. For more information, see [Share files, folders, and drives](https://developers.google.com/workspace/drive/api/guides/manage-sharing). **Warning:** Concurrent permissions operations on the same file aren't supported; only the last update is applied.</td>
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
<tr id="parameter-move_to_new_owners_root">
    <td><CopyableCode code="move_to_new_owners_root" /></td>
    <td><code>boolean</code></td>
    <td> (wire: moveToNewOwnersRoot)</td>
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
<tr id="parameter-remove_expiration">
    <td><CopyableCode code="remove_expiration" /></td>
    <td><code>boolean</code></td>
    <td> (wire: removeExpiration)</td>
</tr>
<tr id="parameter-send_notification_email">
    <td><CopyableCode code="send_notification_email" /></td>
    <td><code>boolean</code></td>
    <td> (wire: sendNotificationEmail)</td>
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

Gets a permission by ID. For more information, see [Share files, folders, and drives](https://developers.google.com/workspace/drive/api/guides/manage-sharing).

```sql
SELECT
id,
allowFileDiscovery,
deleted,
displayName,
domain,
emailAddress,
expirationTime,
inheritedPermissionsDisabled,
kind,
pendingOwner,
permissionDetails,
photoLink,
role,
teamDrivePermissionDetails,
type,
view
FROM googleworkspace.drivev3.permissions
WHERE file_id = '{{ file_id }}' -- required
AND permission_id = '{{ permission_id }}' -- required
AND supports_all_drives = '{{ supports_all_drives }}'
AND supports_team_drives = '{{ supports_team_drives }}'
AND use_domain_admin_access = '{{ use_domain_admin_access }}'
;
```
</TabItem>
<TabItem value="list">

Lists a file's or shared drive's permissions. For more information, see [Share files, folders, and drives](https://developers.google.com/workspace/drive/api/guides/manage-sharing).

```sql
SELECT
id,
allowFileDiscovery,
deleted,
displayName,
domain,
emailAddress,
expirationTime,
inheritedPermissionsDisabled,
kind,
pendingOwner,
permissionDetails,
photoLink,
role,
teamDrivePermissionDetails,
type,
view
FROM googleworkspace.drivev3.permissions
WHERE file_id = '{{ file_id }}' -- required
AND include_permissions_for_view = '{{ include_permissions_for_view }}'
AND page_size = '{{ page_size }}'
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
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a permission for a file or shared drive. For more information, see [Share files, folders, and drives](https://developers.google.com/workspace/drive/api/guides/manage-sharing). **Warning:** Concurrent permissions operations on the same file aren't supported; only the last update is applied.

```sql
INSERT INTO googleworkspace.drivev3.permissions (
data__allowFileDiscovery,
data__deleted,
data__displayName,
data__expirationTime,
data__id,
data__inheritedPermissionsDisabled,
data__kind,
data__pendingOwner,
data__photoLink,
data__role,
data__type,
data__view,
file_id,
email_message,
enforce_expansive_access,
enforce_single_parent,
move_to_new_owners_root,
send_notification_email,
supports_all_drives,
supports_team_drives,
transfer_ownership,
use_domain_admin_access
)
SELECT 
{{ allowFileDiscovery }},
{{ deleted }},
'{{ displayName }}',
'{{ expirationTime }}',
'{{ id }}',
{{ inheritedPermissionsDisabled }},
'{{ kind }}',
{{ pendingOwner }},
'{{ photoLink }}',
'{{ role }}',
'{{ type }}',
'{{ view }}',
'{{ file_id }}',
'{{ email_message }}',
'{{ enforce_expansive_access }}',
'{{ enforce_single_parent }}',
'{{ move_to_new_owners_root }}',
'{{ send_notification_email }}',
'{{ supports_all_drives }}',
'{{ supports_team_drives }}',
'{{ transfer_ownership }}',
'{{ use_domain_admin_access }}'
RETURNING
id,
allowFileDiscovery,
deleted,
displayName,
domain,
emailAddress,
expirationTime,
inheritedPermissionsDisabled,
kind,
pendingOwner,
permissionDetails,
photoLink,
role,
teamDrivePermissionDetails,
type,
view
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
    - name: allowFileDiscovery
      value: {{ allowFileDiscovery }}
      description: |
        Whether the permission allows the file to be discovered through search. This is only applicable for permissions of type \`domain\` or \`anyone\`.
    - name: deleted
      value: {{ deleted }}
      description: |
        Output only. Whether the account associated with this permission has been deleted. This field only pertains to permissions of type \`user\` or \`group\`.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Output only. The "pretty" name of the value of the permission. The following is a list of examples for each type of permission: * \`user\` - User's full name, as defined for their Google Account, such as "Dana A." * \`group\` - Name of the Google Group, such as "The Company Administrators." * \`domain\` - String domain name, such as "cymbalgroup.com." * \`anyone\` - No \`displayName\` is present.
    - name: expirationTime
      value: "{{ expirationTime }}"
      description: |
        The time at which this permission will expire (RFC 3339 date-time). Expiration times have the following restrictions: - They can only be set on user and group permissions - The time must be in the future - The time cannot be more than a year in the future
    - name: id
      value: "{{ id }}"
      description: |
        Output only. The ID of this permission. This is a unique identifier for the grantee, and is published in the [User resource](https://developers.google.com/workspace/drive/api/reference/rest/v3/User) as \`permissionId\`. IDs should be treated as opaque values.
    - name: inheritedPermissionsDisabled
      value: {{ inheritedPermissionsDisabled }}
      description: |
        When \`true\`, only organizers, owners, and users with permissions added directly on the item can access it.
    - name: kind
      value: "{{ kind }}"
      description: |
        Output only. Identifies what kind of resource this is. Value: the fixed string \`"drive#permission"\`.
      default: drive#permission
    - name: pendingOwner
      value: {{ pendingOwner }}
      description: |
        Whether the account associated with this permission is a pending owner. Only populated for permissions of type \`user\` for files that aren't in a shared drive.
    - name: photoLink
      value: "{{ photoLink }}"
      description: |
        Output only. A link to the user's profile photo, if available.
    - name: role
      value: "{{ role }}"
      description: |
        The role granted by this permission. Supported values include: * \`owner\` * \`organizer\` * \`fileOrganizer\` * \`writer\` * \`commenter\` * \`reader\` For more information, see [Roles and permissions](https://developers.google.com/workspace/drive/api/guides/ref-roles).
    - name: type
      value: "{{ type }}"
      description: |
        The type of the grantee. Supported values include: * \`user\` * \`group\` * \`domain\` * \`anyone\` When creating a permission, if \`type\` is \`user\` or \`group\`, you must provide an \`emailAddress\` for the user or group. If \`type\` is \`domain\`, you must provide a \`domain\`. If \`type\` is \`anyone\`, no extra information is required.
    - name: view
      value: "{{ view }}"
      description: |
        Indicates the view for this permission. Only populated for permissions that belong to a view. The only supported values are \`published\` and \`metadata\`: * \`published\`: The permission's role is \`publishedReader\`. * \`metadata\`: The item is only visible to the \`metadata\` view because the item has limited access and the scope has at least read access to the parent. The \`metadata\` view is only supported on folders. For more information, see [Views](https://developers.google.com/workspace/drive/api/guides/ref-roles#views).
    - name: email_message
      value: "{{ email_message }}"
    - name: enforce_expansive_access
      value: {{ enforce_expansive_access }}
    - name: enforce_single_parent
      value: {{ enforce_single_parent }}
    - name: move_to_new_owners_root
      value: {{ move_to_new_owners_root }}
    - name: send_notification_email
      value: {{ send_notification_email }}
    - name: supports_all_drives
      value: {{ supports_all_drives }}
    - name: supports_team_drives
      value: {{ supports_team_drives }}
    - name: transfer_ownership
      value: {{ transfer_ownership }}
    - name: use_domain_admin_access
      value: {{ use_domain_admin_access }}
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="update"
    values={[
        { label: 'update', value: 'update' }
    ]}
>
<TabItem value="update">

Updates a permission with patch semantics. For more information, see [Share files, folders, and drives](https://developers.google.com/workspace/drive/api/guides/manage-sharing). **Warning:** Concurrent permissions operations on the same file aren't supported; only the last update is applied.

```sql
UPDATE googleworkspace.drivev3.permissions
SET 
data__allowFileDiscovery = {{ allowFileDiscovery }},
data__deleted = {{ deleted }},
data__displayName = '{{ displayName }}',
data__expirationTime = '{{ expirationTime }}',
data__id = '{{ id }}',
data__inheritedPermissionsDisabled = {{ inheritedPermissionsDisabled }},
data__kind = '{{ kind }}',
data__pendingOwner = {{ pendingOwner }},
data__photoLink = '{{ photoLink }}',
data__role = '{{ role }}',
data__type = '{{ type }}',
data__view = '{{ view }}'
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
allowFileDiscovery,
deleted,
displayName,
domain,
emailAddress,
expirationTime,
inheritedPermissionsDisabled,
kind,
pendingOwner,
permissionDetails,
photoLink,
role,
teamDrivePermissionDetails,
type,
view;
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

Deletes a permission. For more information, see [Share files, folders, and drives](https://developers.google.com/workspace/drive/api/guides/manage-sharing). **Warning:** Concurrent permissions operations on the same file aren't supported; only the last update is applied.

```sql
DELETE FROM googleworkspace.drivev3.permissions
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
