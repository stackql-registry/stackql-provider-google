--- 
title: changes
hide_title: false
hide_table_of_contents: false
keywords:
  - changes
  - drivev2
  - googleworkspace
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the changes resource in the googleworkspace drivev2 service using SQL"
custom_edit_url: null
image: /img/stackql-googleworkspace-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>changes</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="changes" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="googleworkspace.drivev2.changes" /></td></tr>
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
    <td><code>string (int64)</code></td>
    <td>The ID of the change.</td>
</tr>
<tr>
    <td><CopyableCode code="changeType" /></td>
    <td><code>string</code></td>
    <td>The type of the change. Possible values are `file` and `drive`.</td>
</tr>
<tr>
    <td><CopyableCode code="deleted" /></td>
    <td><code>boolean</code></td>
    <td>Whether the file or shared drive has been removed from this list of changes, for example by deletion or loss of access.</td>
</tr>
<tr>
    <td><CopyableCode code="drive" /></td>
    <td><code>object</code></td>
    <td>The updated state of the shared drive. Present if the changeType is drive, the user is still a member of the shared drive, and the shared drive has not been deleted. (id: Drive)</td>
</tr>
<tr>
    <td><CopyableCode code="driveId" /></td>
    <td><code>string</code></td>
    <td>The ID of the shared drive associated with this change.</td>
</tr>
<tr>
    <td><CopyableCode code="file" /></td>
    <td><code>object</code></td>
    <td>The updated state of the file. Present if the type is file and the file has not been removed from this list of changes. (id: File)</td>
</tr>
<tr>
    <td><CopyableCode code="fileId" /></td>
    <td><code>string</code></td>
    <td>The ID of the file associated with this change.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>This is always `drive#change`. (default: drive#change)</td>
</tr>
<tr>
    <td><CopyableCode code="modificationDate" /></td>
    <td><code>string (date-time)</code></td>
    <td>The time of this modification.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>A link back to this change.</td>
</tr>
<tr>
    <td><CopyableCode code="teamDrive" /></td>
    <td><code>object</code></td>
    <td>Deprecated: Use `drive` instead. (id: TeamDrive)</td>
</tr>
<tr>
    <td><CopyableCode code="teamDriveId" /></td>
    <td><code>string</code></td>
    <td>Deprecated: Use `driveId` instead.</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Deprecated: Use `changeType` instead.</td>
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
    <td><code>string (int64)</code></td>
    <td>The ID of the change.</td>
</tr>
<tr>
    <td><CopyableCode code="changeType" /></td>
    <td><code>string</code></td>
    <td>The type of the change. Possible values are `file` and `drive`.</td>
</tr>
<tr>
    <td><CopyableCode code="deleted" /></td>
    <td><code>boolean</code></td>
    <td>Whether the file or shared drive has been removed from this list of changes, for example by deletion or loss of access.</td>
</tr>
<tr>
    <td><CopyableCode code="drive" /></td>
    <td><code>object</code></td>
    <td>The updated state of the shared drive. Present if the changeType is drive, the user is still a member of the shared drive, and the shared drive has not been deleted. (id: Drive)</td>
</tr>
<tr>
    <td><CopyableCode code="driveId" /></td>
    <td><code>string</code></td>
    <td>The ID of the shared drive associated with this change.</td>
</tr>
<tr>
    <td><CopyableCode code="file" /></td>
    <td><code>object</code></td>
    <td>The updated state of the file. Present if the type is file and the file has not been removed from this list of changes. (id: File)</td>
</tr>
<tr>
    <td><CopyableCode code="fileId" /></td>
    <td><code>string</code></td>
    <td>The ID of the file associated with this change.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>This is always `drive#change`. (default: drive#change)</td>
</tr>
<tr>
    <td><CopyableCode code="modificationDate" /></td>
    <td><code>string (date-time)</code></td>
    <td>The time of this modification.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>A link back to this change.</td>
</tr>
<tr>
    <td><CopyableCode code="teamDrive" /></td>
    <td><code>object</code></td>
    <td>Deprecated: Use `drive` instead. (id: TeamDrive)</td>
</tr>
<tr>
    <td><CopyableCode code="teamDriveId" /></td>
    <td><code>string</code></td>
    <td>Deprecated: Use `driveId` instead.</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Deprecated: Use `changeType` instead.</td>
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
    <td><a href="#parameter-change_id"><code>change_id</code></a></td>
    <td><a href="#parameter-drive_id"><code>drive_id</code></a>, <a href="#parameter-supports_all_drives"><code>supports_all_drives</code></a>, <a href="#parameter-supports_team_drives"><code>supports_team_drives</code></a>, <a href="#parameter-team_drive_id"><code>team_drive_id</code></a></td>
    <td>Deprecated: Use `changes.getStartPageToken` and `changes.list` to retrieve recent changes.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td></td>
    <td><a href="#parameter-drive_id"><code>drive_id</code></a>, <a href="#parameter-include_corpus_removals"><code>include_corpus_removals</code></a>, <a href="#parameter-include_deleted"><code>include_deleted</code></a>, <a href="#parameter-include_items_from_all_drives"><code>include_items_from_all_drives</code></a>, <a href="#parameter-include_labels"><code>include_labels</code></a>, <a href="#parameter-include_permissions_for_view"><code>include_permissions_for_view</code></a>, <a href="#parameter-include_subscribed"><code>include_subscribed</code></a>, <a href="#parameter-include_team_drive_items"><code>include_team_drive_items</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-spaces"><code>spaces</code></a>, <a href="#parameter-start_change_id"><code>start_change_id</code></a>, <a href="#parameter-supports_all_drives"><code>supports_all_drives</code></a>, <a href="#parameter-supports_team_drives"><code>supports_team_drives</code></a>, <a href="#parameter-team_drive_id"><code>team_drive_id</code></a></td>
    <td>Lists the changes for a user or shared drive.</td>
</tr>
<tr>
    <td><a href="#watch"><CopyableCode code="watch" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td></td>
    <td><a href="#parameter-driveId"><code>driveId</code></a>, <a href="#parameter-includeCorpusRemovals"><code>includeCorpusRemovals</code></a>, <a href="#parameter-includeDeleted"><code>includeDeleted</code></a>, <a href="#parameter-includeItemsFromAllDrives"><code>includeItemsFromAllDrives</code></a>, <a href="#parameter-includeLabels"><code>includeLabels</code></a>, <a href="#parameter-includePermissionsForView"><code>includePermissionsForView</code></a>, <a href="#parameter-includeSubscribed"><code>includeSubscribed</code></a>, <a href="#parameter-includeTeamDriveItems"><code>includeTeamDriveItems</code></a>, <a href="#parameter-maxResults"><code>maxResults</code></a>, <a href="#parameter-pageToken"><code>pageToken</code></a>, <a href="#parameter-spaces"><code>spaces</code></a>, <a href="#parameter-startChangeId"><code>startChangeId</code></a>, <a href="#parameter-supportsAllDrives"><code>supportsAllDrives</code></a>, <a href="#parameter-supportsTeamDrives"><code>supportsTeamDrives</code></a>, <a href="#parameter-teamDriveId"><code>teamDriveId</code></a></td>
    <td>Subscribe to changes for a user.</td>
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
<tr id="parameter-change_id">
    <td><CopyableCode code="change_id" /></td>
    <td><code>string</code></td>
    <td> (wire: changeId)</td>
</tr>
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
<tr id="parameter-includeCorpusRemovals">
    <td><CopyableCode code="includeCorpusRemovals" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr id="parameter-includeDeleted">
    <td><CopyableCode code="includeDeleted" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr id="parameter-includeItemsFromAllDrives">
    <td><CopyableCode code="includeItemsFromAllDrives" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr id="parameter-includeLabels">
    <td><CopyableCode code="includeLabels" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-includePermissionsForView">
    <td><CopyableCode code="includePermissionsForView" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-includeSubscribed">
    <td><CopyableCode code="includeSubscribed" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr id="parameter-includeTeamDriveItems">
    <td><CopyableCode code="includeTeamDriveItems" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr id="parameter-include_corpus_removals">
    <td><CopyableCode code="include_corpus_removals" /></td>
    <td><code>boolean</code></td>
    <td> (wire: includeCorpusRemovals)</td>
</tr>
<tr id="parameter-include_deleted">
    <td><CopyableCode code="include_deleted" /></td>
    <td><code>boolean</code></td>
    <td> (wire: includeDeleted)</td>
</tr>
<tr id="parameter-include_items_from_all_drives">
    <td><CopyableCode code="include_items_from_all_drives" /></td>
    <td><code>boolean</code></td>
    <td> (wire: includeItemsFromAllDrives)</td>
</tr>
<tr id="parameter-include_labels">
    <td><CopyableCode code="include_labels" /></td>
    <td><code>string</code></td>
    <td> (wire: includeLabels)</td>
</tr>
<tr id="parameter-include_permissions_for_view">
    <td><CopyableCode code="include_permissions_for_view" /></td>
    <td><code>string</code></td>
    <td> (wire: includePermissionsForView)</td>
</tr>
<tr id="parameter-include_subscribed">
    <td><CopyableCode code="include_subscribed" /></td>
    <td><code>boolean</code></td>
    <td> (wire: includeSubscribed)</td>
</tr>
<tr id="parameter-include_team_drive_items">
    <td><CopyableCode code="include_team_drive_items" /></td>
    <td><code>boolean</code></td>
    <td> (wire: includeTeamDriveItems)</td>
</tr>
<tr id="parameter-maxResults">
    <td><CopyableCode code="maxResults" /></td>
    <td><code>integer (int32)</code></td>
    <td></td>
</tr>
<tr id="parameter-max_results">
    <td><CopyableCode code="max_results" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: maxResults)</td>
</tr>
<tr id="parameter-pageToken">
    <td><CopyableCode code="pageToken" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-spaces">
    <td><CopyableCode code="spaces" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-startChangeId">
    <td><CopyableCode code="startChangeId" /></td>
    <td><code>string (int64)</code></td>
    <td></td>
</tr>
<tr id="parameter-start_change_id">
    <td><CopyableCode code="start_change_id" /></td>
    <td><code>string (int64)</code></td>
    <td> (wire: startChangeId)</td>
</tr>
<tr id="parameter-supportsAllDrives">
    <td><CopyableCode code="supportsAllDrives" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr id="parameter-supportsTeamDrives">
    <td><CopyableCode code="supportsTeamDrives" /></td>
    <td><code>boolean</code></td>
    <td></td>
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
<tr id="parameter-teamDriveId">
    <td><CopyableCode code="teamDriveId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-team_drive_id">
    <td><CopyableCode code="team_drive_id" /></td>
    <td><code>string</code></td>
    <td> (wire: teamDriveId)</td>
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

Deprecated: Use `changes.getStartPageToken` and `changes.list` to retrieve recent changes.

```sql
SELECT
id,
changeType,
deleted,
drive,
driveId,
file,
fileId,
kind,
modificationDate,
selfLink,
teamDrive,
teamDriveId,
type
FROM googleworkspace.drivev2.changes
WHERE change_id = '{{ change_id }}' -- required
AND drive_id = '{{ drive_id }}'
AND supports_all_drives = '{{ supports_all_drives }}'
AND supports_team_drives = '{{ supports_team_drives }}'
AND team_drive_id = '{{ team_drive_id }}'
;
```
</TabItem>
<TabItem value="list">

Lists the changes for a user or shared drive.

```sql
SELECT
id,
changeType,
deleted,
drive,
driveId,
file,
fileId,
kind,
modificationDate,
selfLink,
teamDrive,
teamDriveId,
type
FROM googleworkspace.drivev2.changes
WHERE drive_id = '{{ drive_id }}'
AND include_corpus_removals = '{{ include_corpus_removals }}'
AND include_deleted = '{{ include_deleted }}'
AND include_items_from_all_drives = '{{ include_items_from_all_drives }}'
AND include_labels = '{{ include_labels }}'
AND include_permissions_for_view = '{{ include_permissions_for_view }}'
AND include_subscribed = '{{ include_subscribed }}'
AND include_team_drive_items = '{{ include_team_drive_items }}'
AND max_results = '{{ max_results }}'
AND page_token = '{{ page_token }}'
AND spaces = '{{ spaces }}'
AND start_change_id = '{{ start_change_id }}'
AND supports_all_drives = '{{ supports_all_drives }}'
AND supports_team_drives = '{{ supports_team_drives }}'
AND team_drive_id = '{{ team_drive_id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="watch"
    values={[
        { label: 'watch', value: 'watch' }
    ]}
>
<TabItem value="watch">

Subscribe to changes for a user.

```sql
EXEC googleworkspace.drivev2.changes.watch 
@driveId='{{ driveId }}', 
@includeCorpusRemovals={{ includeCorpusRemovals }}, 
@includeDeleted={{ includeDeleted }}, 
@includeItemsFromAllDrives={{ includeItemsFromAllDrives }}, 
@includeLabels='{{ includeLabels }}', 
@includePermissionsForView='{{ includePermissionsForView }}', 
@includeSubscribed={{ includeSubscribed }}, 
@includeTeamDriveItems={{ includeTeamDriveItems }}, 
@maxResults='{{ maxResults }}', 
@pageToken='{{ pageToken }}', 
@spaces='{{ spaces }}', 
@startChangeId='{{ startChangeId }}', 
@supportsAllDrives={{ supportsAllDrives }}, 
@supportsTeamDrives={{ supportsTeamDrives }}, 
@teamDriveId='{{ teamDriveId }}' 
@@json=
'{
"address": "{{ address }}", 
"expiration": "{{ expiration }}", 
"id": "{{ id }}", 
"kind": "{{ kind }}", 
"params": "{{ params }}", 
"payload": {{ payload }}, 
"resourceId": "{{ resourceId }}", 
"resourceUri": "{{ resourceUri }}", 
"token": "{{ token }}", 
"type": "{{ type }}"
}'
;
```
</TabItem>
</Tabs>
