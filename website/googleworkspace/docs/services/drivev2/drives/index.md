--- 
title: drives
hide_title: false
hide_table_of_contents: false
keywords:
  - drives
  - drivev2
  - googleworkspace
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the drives resource in the googleworkspace drivev2 service using SQL"
custom_edit_url: null
image: /img/stackql-googleworkspace-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>drives</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="drives" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="googleworkspace.drivev2.drives" /></td></tr>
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
    <td>Output only. The ID of this shared drive which is also the ID of the top level folder of this shared drive.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The name of this shared drive.</td>
</tr>
<tr>
    <td><CopyableCode code="backgroundImageFile" /></td>
    <td><code>object</code></td>
    <td>An image file and cropping parameters from which a background image for this shared drive is set. This is a write only field; it can only be set on `drive.drives.update` requests that don't set `themeId`. When specified, all fields of the `backgroundImageFile` must be set.</td>
</tr>
<tr>
    <td><CopyableCode code="backgroundImageLink" /></td>
    <td><code>string</code></td>
    <td>Output only. A short-lived link to this shared drive's background image.</td>
</tr>
<tr>
    <td><CopyableCode code="capabilities" /></td>
    <td><code>object</code></td>
    <td>Output only. Capabilities the current user has on this shared drive.</td>
</tr>
<tr>
    <td><CopyableCode code="colorRgb" /></td>
    <td><code>string</code></td>
    <td>The color of this shared drive as an RGB hex string. It can only be set on a `drive.drives.update` request that does not set `themeId`.</td>
</tr>
<tr>
    <td><CopyableCode code="createdDate" /></td>
    <td><code>string (date-time)</code></td>
    <td>The time at which the shared drive was created (RFC 3339 date-time).</td>
</tr>
<tr>
    <td><CopyableCode code="hidden" /></td>
    <td><code>boolean</code></td>
    <td>Whether the shared drive is hidden from default view.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. This is always `drive#drive` (default: drive#drive)</td>
</tr>
<tr>
    <td><CopyableCode code="orgUnitId" /></td>
    <td><code>string</code></td>
    <td>Output only. The organizational unit of this shared drive. This field is only populated on `drives.list` responses when the `useDomainAdminAccess` parameter is set to `true`.</td>
</tr>
<tr>
    <td><CopyableCode code="restrictions" /></td>
    <td><code>object</code></td>
    <td>A set of restrictions that apply to this shared drive or items inside this shared drive.</td>
</tr>
<tr>
    <td><CopyableCode code="themeId" /></td>
    <td><code>string</code></td>
    <td>The ID of the theme from which the background image and color will be set. The set of possible `driveThemes` can be retrieved from a `drive.about.get` response. When not specified on a `drive.drives.insert` request, a random theme is chosen from which the background image and color are set. This is a write-only field; it can only be set on requests that don't set `colorRgb` or `backgroundImageFile`.</td>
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
    <td>Output only. The ID of this shared drive which is also the ID of the top level folder of this shared drive.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The name of this shared drive.</td>
</tr>
<tr>
    <td><CopyableCode code="backgroundImageFile" /></td>
    <td><code>object</code></td>
    <td>An image file and cropping parameters from which a background image for this shared drive is set. This is a write only field; it can only be set on `drive.drives.update` requests that don't set `themeId`. When specified, all fields of the `backgroundImageFile` must be set.</td>
</tr>
<tr>
    <td><CopyableCode code="backgroundImageLink" /></td>
    <td><code>string</code></td>
    <td>Output only. A short-lived link to this shared drive's background image.</td>
</tr>
<tr>
    <td><CopyableCode code="capabilities" /></td>
    <td><code>object</code></td>
    <td>Output only. Capabilities the current user has on this shared drive.</td>
</tr>
<tr>
    <td><CopyableCode code="colorRgb" /></td>
    <td><code>string</code></td>
    <td>The color of this shared drive as an RGB hex string. It can only be set on a `drive.drives.update` request that does not set `themeId`.</td>
</tr>
<tr>
    <td><CopyableCode code="createdDate" /></td>
    <td><code>string (date-time)</code></td>
    <td>The time at which the shared drive was created (RFC 3339 date-time).</td>
</tr>
<tr>
    <td><CopyableCode code="hidden" /></td>
    <td><code>boolean</code></td>
    <td>Whether the shared drive is hidden from default view.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. This is always `drive#drive` (default: drive#drive)</td>
</tr>
<tr>
    <td><CopyableCode code="orgUnitId" /></td>
    <td><code>string</code></td>
    <td>Output only. The organizational unit of this shared drive. This field is only populated on `drives.list` responses when the `useDomainAdminAccess` parameter is set to `true`.</td>
</tr>
<tr>
    <td><CopyableCode code="restrictions" /></td>
    <td><code>object</code></td>
    <td>A set of restrictions that apply to this shared drive or items inside this shared drive.</td>
</tr>
<tr>
    <td><CopyableCode code="themeId" /></td>
    <td><code>string</code></td>
    <td>The ID of the theme from which the background image and color will be set. The set of possible `driveThemes` can be retrieved from a `drive.about.get` response. When not specified on a `drive.drives.insert` request, a random theme is chosen from which the background image and color are set. This is a write-only field; it can only be set on requests that don't set `colorRgb` or `backgroundImageFile`.</td>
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
    <td><a href="#parameter-drive_id"><code>drive_id</code></a></td>
    <td><a href="#parameter-use_domain_admin_access"><code>use_domain_admin_access</code></a></td>
    <td>Gets a shared drive's metadata by ID.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td></td>
    <td><a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-q"><code>q</code></a>, <a href="#parameter-use_domain_admin_access"><code>use_domain_admin_access</code></a></td>
    <td> Lists the user's shared drives. This method accepts the `q` parameter, which is a search query combining one or more search terms. For more information, see the [Search for shared drives](https://developers.google.com/workspace/drive/api/guides/search-shareddrives) guide.</td>
</tr>
<tr>
    <td><a href="#insert"><CopyableCode code="insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td></td>
    <td>Creates a new shared drive.</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-drive_id"><code>drive_id</code></a></td>
    <td><a href="#parameter-use_domain_admin_access"><code>use_domain_admin_access</code></a></td>
    <td>Updates the metadata for a shared drive.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-drive_id"><code>drive_id</code></a></td>
    <td><a href="#parameter-allow_item_deletion"><code>allow_item_deletion</code></a>, <a href="#parameter-use_domain_admin_access"><code>use_domain_admin_access</code></a></td>
    <td>Permanently deletes a shared drive for which the user is an `organizer`. The shared drive cannot contain any untrashed items.</td>
</tr>
<tr>
    <td><a href="#hide"><CopyableCode code="hide" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-driveId"><code>driveId</code></a></td>
    <td></td>
    <td>Hides a shared drive from the default view.</td>
</tr>
<tr>
    <td><a href="#unhide"><CopyableCode code="unhide" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-driveId"><code>driveId</code></a></td>
    <td></td>
    <td>Restores a shared drive to the default view.</td>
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
<tr id="parameter-driveId">
    <td><CopyableCode code="driveId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-drive_id">
    <td><CopyableCode code="drive_id" /></td>
    <td><code>string</code></td>
    <td> (wire: driveId)</td>
</tr>
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
</tr>
<tr id="parameter-allow_item_deletion">
    <td><CopyableCode code="allow_item_deletion" /></td>
    <td><code>boolean</code></td>
    <td> (wire: allowItemDeletion)</td>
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
<tr id="parameter-q">
    <td><CopyableCode code="q" /></td>
    <td><code>string</code></td>
    <td></td>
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

Gets a shared drive's metadata by ID.

```sql
SELECT
id,
name,
backgroundImageFile,
backgroundImageLink,
capabilities,
colorRgb,
createdDate,
hidden,
kind,
orgUnitId,
restrictions,
themeId
FROM googleworkspace.drivev2.drives
WHERE drive_id = '{{ drive_id }}' -- required
AND use_domain_admin_access = '{{ use_domain_admin_access }}'
;
```
</TabItem>
<TabItem value="list">

 Lists the user's shared drives. This method accepts the `q` parameter, which is a search query combining one or more search terms. For more information, see the [Search for shared drives](https://developers.google.com/workspace/drive/api/guides/search-shareddrives) guide.

```sql
SELECT
id,
name,
backgroundImageFile,
backgroundImageLink,
capabilities,
colorRgb,
createdDate,
hidden,
kind,
orgUnitId,
restrictions,
themeId
FROM googleworkspace.drivev2.drives
WHERE max_results = '{{ max_results }}'
AND page_token = '{{ page_token }}'
AND q = '{{ q }}'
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

Creates a new shared drive.

```sql
INSERT INTO googleworkspace.drivev2.drives (
data__backgroundImageFile,
data__backgroundImageLink,
data__capabilities,
data__colorRgb,
data__createdDate,
data__hidden,
data__id,
data__kind,
data__name,
data__orgUnitId,
data__restrictions,
data__themeId,
request_id
)
SELECT 
'{{ backgroundImageFile }}',
'{{ backgroundImageLink }}',
'{{ capabilities }}',
'{{ colorRgb }}',
'{{ createdDate }}',
{{ hidden }},
'{{ id }}',
'{{ kind }}',
'{{ name }}',
'{{ orgUnitId }}',
'{{ restrictions }}',
'{{ themeId }}',
'{{ request_id }}'
RETURNING
id,
name,
backgroundImageFile,
backgroundImageLink,
capabilities,
colorRgb,
createdDate,
hidden,
kind,
orgUnitId,
restrictions,
themeId
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: drives
  props:
    - name: request_id
      value: "{{ request_id }}"
      description: Required parameter for the drives resource.
    - name: backgroundImageFile
      description: |
        An image file and cropping parameters from which a background image for this shared drive is set. This is a write only field; it can only be set on \`drive.drives.update\` requests that don't set \`themeId\`. When specified, all fields of the \`backgroundImageFile\` must be set.
      value:
        id: "{{ id }}"
        width: {{ width }}
        xCoordinate: {{ xCoordinate }}
        yCoordinate: {{ yCoordinate }}
    - name: backgroundImageLink
      value: "{{ backgroundImageLink }}"
      description: |
        Output only. A short-lived link to this shared drive's background image.
    - name: capabilities
      description: |
        Output only. Capabilities the current user has on this shared drive.
      value:
        canAddChildren: {{ canAddChildren }}
        canChangeCopyRequiresWriterPermissionRestriction: {{ canChangeCopyRequiresWriterPermissionRestriction }}
        canChangeDomainUsersOnlyRestriction: {{ canChangeDomainUsersOnlyRestriction }}
        canChangeDriveBackground: {{ canChangeDriveBackground }}
        canChangeDriveMembersOnlyRestriction: {{ canChangeDriveMembersOnlyRestriction }}
        canChangeSharingFoldersRequiresOrganizerPermissionRestriction: {{ canChangeSharingFoldersRequiresOrganizerPermissionRestriction }}
        canComment: {{ canComment }}
        canCopy: {{ canCopy }}
        canDeleteChildren: {{ canDeleteChildren }}
        canDeleteDrive: {{ canDeleteDrive }}
        canDownload: {{ canDownload }}
        canEdit: {{ canEdit }}
        canListChildren: {{ canListChildren }}
        canManageMembers: {{ canManageMembers }}
        canReadRevisions: {{ canReadRevisions }}
        canRename: {{ canRename }}
        canRenameDrive: {{ canRenameDrive }}
        canResetDriveRestrictions: {{ canResetDriveRestrictions }}
        canShare: {{ canShare }}
        canTrashChildren: {{ canTrashChildren }}
    - name: colorRgb
      value: "{{ colorRgb }}"
      description: |
        The color of this shared drive as an RGB hex string. It can only be set on a \`drive.drives.update\` request that does not set \`themeId\`.
    - name: createdDate
      value: "{{ createdDate }}"
      description: |
        The time at which the shared drive was created (RFC 3339 date-time).
    - name: hidden
      value: {{ hidden }}
      description: |
        Whether the shared drive is hidden from default view.
    - name: id
      value: "{{ id }}"
      description: |
        Output only. The ID of this shared drive which is also the ID of the top level folder of this shared drive.
    - name: kind
      value: "{{ kind }}"
      description: |
        Output only. This is always \`drive#drive\`
      default: drive#drive
    - name: name
      value: "{{ name }}"
      description: |
        The name of this shared drive.
    - name: orgUnitId
      value: "{{ orgUnitId }}"
      description: |
        Output only. The organizational unit of this shared drive. This field is only populated on \`drives.list\` responses when the \`useDomainAdminAccess\` parameter is set to \`true\`.
    - name: restrictions
      description: |
        A set of restrictions that apply to this shared drive or items inside this shared drive.
      value:
        adminManagedRestrictions: {{ adminManagedRestrictions }}
        copyRequiresWriterPermission: {{ copyRequiresWriterPermission }}
        domainUsersOnly: {{ domainUsersOnly }}
        driveMembersOnly: {{ driveMembersOnly }}
        sharingFoldersRequiresOrganizerPermission: {{ sharingFoldersRequiresOrganizerPermission }}
    - name: themeId
      value: "{{ themeId }}"
      description: |
        The ID of the theme from which the background image and color will be set. The set of possible \`driveThemes\` can be retrieved from a \`drive.about.get\` response. When not specified on a \`drive.drives.insert\` request, a random theme is chosen from which the background image and color are set. This is a write-only field; it can only be set on requests that don't set \`colorRgb\` or \`backgroundImageFile\`.
`}</CodeBlock>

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

Updates the metadata for a shared drive.

```sql
REPLACE googleworkspace.drivev2.drives
SET 
data__backgroundImageFile = '{{ backgroundImageFile }}',
data__backgroundImageLink = '{{ backgroundImageLink }}',
data__capabilities = '{{ capabilities }}',
data__colorRgb = '{{ colorRgb }}',
data__createdDate = '{{ createdDate }}',
data__hidden = {{ hidden }},
data__id = '{{ id }}',
data__kind = '{{ kind }}',
data__name = '{{ name }}',
data__orgUnitId = '{{ orgUnitId }}',
data__restrictions = '{{ restrictions }}',
data__themeId = '{{ themeId }}'
WHERE 
drive_id = '{{ drive_id }}' --required
AND use_domain_admin_access = {{ use_domain_admin_access}}
RETURNING
id,
name,
backgroundImageFile,
backgroundImageLink,
capabilities,
colorRgb,
createdDate,
hidden,
kind,
orgUnitId,
restrictions,
themeId;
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

Permanently deletes a shared drive for which the user is an `organizer`. The shared drive cannot contain any untrashed items.

```sql
DELETE FROM googleworkspace.drivev2.drives
WHERE drive_id = '{{ drive_id }}' --required
AND allow_item_deletion = '{{ allow_item_deletion }}'
AND use_domain_admin_access = '{{ use_domain_admin_access }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="hide"
    values={[
        { label: 'hide', value: 'hide' },
        { label: 'unhide', value: 'unhide' }
    ]}
>
<TabItem value="hide">

Hides a shared drive from the default view.

```sql
EXEC googleworkspace.drivev2.drives.hide 
@driveId='{{ driveId }}' --required
;
```
</TabItem>
<TabItem value="unhide">

Restores a shared drive to the default view.

```sql
EXEC googleworkspace.drivev2.drives.unhide 
@driveId='{{ driveId }}' --required
;
```
</TabItem>
</Tabs>
