--- 
title: backups
hide_title: false
hide_table_of_contents: false
keywords:
  - backups
  - netapp
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the backups resource in the google netapp service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>backups</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="backups" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.netapp.backups" /></td></tr>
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
    <td>Identifier. The resource name of the backup. Format: `projects/&#123;project_id&#125;/locations/&#123;location&#125;/backupVaults/&#123;backup_vault_id&#125;/backups/&#123;backup_id&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="backupRegion" /></td>
    <td><code>string</code></td>
    <td>Output only. Region in which backup is stored. Format: `projects/&#123;project_id&#125;/locations/&#123;location&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="backupType" /></td>
    <td><code>string</code></td>
    <td>Output only. Type of backup, manually created or created by a backup policy. (TYPE_UNSPECIFIED, MANUAL, SCHEDULED)</td>
</tr>
<tr>
    <td><CopyableCode code="chainStorageBytes" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. Total size of all backups in a chain in bytes = baseline backup size + sum(incremental backup size)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the backup was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>A description of the backup with 2048 characters or less. Requests with longer descriptions will be rejected.</td>
</tr>
<tr>
    <td><CopyableCode code="enforcedRetentionEndTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time until which the backup is not deletable.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Resource labels to represent user provided metadata.</td>
</tr>
<tr>
    <td><CopyableCode code="ontapSource" /></td>
    <td><code>object</code></td>
    <td>Optional. Represents source details for ONTAP backups. Either source_volume or ontap_source should be provided. (id: OntapSource)</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use</td>
</tr>
<tr>
    <td><CopyableCode code="sourceSnapshot" /></td>
    <td><code>string</code></td>
    <td>If specified, backup will be created from the given snapshot. If not specified, there will be a new snapshot taken to initiate the backup creation. Format: `projects/&#123;project_id&#125;/locations/&#123;location&#125;/volumes/&#123;volume_id&#125;/snapshots/&#123;snapshot_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="sourceVolume" /></td>
    <td><code>string</code></td>
    <td>The resource name of the volume that this backup belongs to. You must provide either `source_volume` or `ontap_source`. Format: `projects/&#123;project_id&#125;/locations/&#123;location&#125;/volumes/&#123;volume_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The backup state. (STATE_UNSPECIFIED, CREATING, UPLOADING, READY, DELETING, ERROR, UPDATING)</td>
</tr>
<tr>
    <td><CopyableCode code="volumeRegion" /></td>
    <td><code>string</code></td>
    <td>Output only. Region of the volume from which the backup was created. Format: `projects/&#123;project_id&#125;/locations/&#123;location&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="volumeUsageBytes" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. Size of the file system when the backup was created. When creating a new volume from the backup, the volume capacity will have to be at least as big.</td>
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
    <td>Identifier. The resource name of the backup. Format: `projects/&#123;project_id&#125;/locations/&#123;location&#125;/backupVaults/&#123;backup_vault_id&#125;/backups/&#123;backup_id&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="backupRegion" /></td>
    <td><code>string</code></td>
    <td>Output only. Region in which backup is stored. Format: `projects/&#123;project_id&#125;/locations/&#123;location&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="backupType" /></td>
    <td><code>string</code></td>
    <td>Output only. Type of backup, manually created or created by a backup policy. (TYPE_UNSPECIFIED, MANUAL, SCHEDULED)</td>
</tr>
<tr>
    <td><CopyableCode code="chainStorageBytes" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. Total size of all backups in a chain in bytes = baseline backup size + sum(incremental backup size)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the backup was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>A description of the backup with 2048 characters or less. Requests with longer descriptions will be rejected.</td>
</tr>
<tr>
    <td><CopyableCode code="enforcedRetentionEndTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time until which the backup is not deletable.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Resource labels to represent user provided metadata.</td>
</tr>
<tr>
    <td><CopyableCode code="ontapSource" /></td>
    <td><code>object</code></td>
    <td>Optional. Represents source details for ONTAP backups. Either source_volume or ontap_source should be provided. (id: OntapSource)</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use</td>
</tr>
<tr>
    <td><CopyableCode code="sourceSnapshot" /></td>
    <td><code>string</code></td>
    <td>If specified, backup will be created from the given snapshot. If not specified, there will be a new snapshot taken to initiate the backup creation. Format: `projects/&#123;project_id&#125;/locations/&#123;location&#125;/volumes/&#123;volume_id&#125;/snapshots/&#123;snapshot_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="sourceVolume" /></td>
    <td><code>string</code></td>
    <td>The resource name of the volume that this backup belongs to. You must provide either `source_volume` or `ontap_source`. Format: `projects/&#123;project_id&#125;/locations/&#123;location&#125;/volumes/&#123;volume_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The backup state. (STATE_UNSPECIFIED, CREATING, UPLOADING, READY, DELETING, ERROR, UPDATING)</td>
</tr>
<tr>
    <td><CopyableCode code="volumeRegion" /></td>
    <td><code>string</code></td>
    <td>Output only. Region of the volume from which the backup was created. Format: `projects/&#123;project_id&#125;/locations/&#123;location&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="volumeUsageBytes" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. Size of the file system when the backup was created. When creating a new volume from the backup, the volume capacity will have to be at least as big.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-backup_vaults_id"><code>backup_vaults_id</code></a>, <a href="#parameter-backups_id"><code>backups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Returns the description of the specified backup</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-backup_vaults_id"><code>backup_vaults_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Returns descriptions of all backups for a backupVault.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-backup_vaults_id"><code>backup_vaults_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-backup_id"><code>backup_id</code></a></td>
    <td>Creates a backup from the volume specified in the request The backup can be created from the given snapshot if specified in the request. If no snapshot specified, there'll be a new snapshot taken to initiate the backup creation.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-backup_vaults_id"><code>backup_vaults_id</code></a>, <a href="#parameter-backups_id"><code>backups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Update backup with full spec.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-backup_vaults_id"><code>backup_vaults_id</code></a>, <a href="#parameter-backups_id"><code>backups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Warning! This operation will permanently delete the backup.</td>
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
<tr id="parameter-backup_vaults_id">
    <td><CopyableCode code="backup_vaults_id" /></td>
    <td><code>string</code></td>
    <td> (wire: backupVaultsId)</td>
</tr>
<tr id="parameter-backups_id">
    <td><CopyableCode code="backups_id" /></td>
    <td><code>string</code></td>
    <td> (wire: backupsId)</td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-backup_id">
    <td><CopyableCode code="backup_id" /></td>
    <td><code>string</code></td>
    <td> (wire: backupId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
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

Returns the description of the specified backup

```sql
SELECT
name,
backupRegion,
backupType,
chainStorageBytes,
createTime,
description,
enforcedRetentionEndTime,
labels,
ontapSource,
satisfiesPzi,
satisfiesPzs,
sourceSnapshot,
sourceVolume,
state,
volumeRegion,
volumeUsageBytes
FROM google.netapp.backups
WHERE locations_id = '{{ locations_id }}' -- required
AND backup_vaults_id = '{{ backup_vaults_id }}' -- required
AND backups_id = '{{ backups_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Returns descriptions of all backups for a backupVault.

```sql
SELECT
name,
backupRegion,
backupType,
chainStorageBytes,
createTime,
description,
enforcedRetentionEndTime,
labels,
ontapSource,
satisfiesPzi,
satisfiesPzs,
sourceSnapshot,
sourceVolume,
state,
volumeRegion,
volumeUsageBytes
FROM google.netapp.backups
WHERE locations_id = '{{ locations_id }}' -- required
AND backup_vaults_id = '{{ backup_vaults_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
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

Creates a backup from the volume specified in the request The backup can be created from the given snapshot if specified in the request. If no snapshot specified, there'll be a new snapshot taken to initiate the backup creation.

```sql
INSERT INTO google.netapp.backups (
data__description,
data__labels,
data__name,
data__ontapSource,
data__sourceSnapshot,
data__sourceVolume,
locations_id,
backup_vaults_id,
projectsId,
backup_id
)
SELECT 
'{{ description }}',
'{{ labels }}',
'{{ name }}',
'{{ ontapSource }}',
'{{ sourceSnapshot }}',
'{{ sourceVolume }}',
'{{ locations_id }}',
'{{ backup_vaults_id }}',
'{{ projectsId }}',
'{{ backup_id }}'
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
- name: backups
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the backups resource.
    - name: backup_vaults_id
      value: "{{ backup_vaults_id }}"
      description: Required parameter for the backups resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the backups resource.
    - name: description
      value: "{{ description }}"
      description: |
        A description of the backup with 2048 characters or less. Requests with longer descriptions will be rejected.
    - name: labels
      value: "{{ labels }}"
      description: |
        Resource labels to represent user provided metadata.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name of the backup. Format: \`projects/{project_id}/locations/{location}/backupVaults/{backup_vault_id}/backups/{backup_id}\`.
    - name: ontapSource
      description: |
        Optional. Represents source details for ONTAP backups. Either source_volume or ontap_source should be provided.
      value:
        snapshotUuid: "{{ snapshotUuid }}"
        storagePool: "{{ storagePool }}"
        volumeUuid: "{{ volumeUuid }}"
    - name: sourceSnapshot
      value: "{{ sourceSnapshot }}"
      description: |
        If specified, backup will be created from the given snapshot. If not specified, there will be a new snapshot taken to initiate the backup creation. Format: \`projects/{project_id}/locations/{location}/volumes/{volume_id}/snapshots/{snapshot_id}\`
    - name: sourceVolume
      value: "{{ sourceVolume }}"
      description: |
        The resource name of the volume that this backup belongs to. You must provide either \`source_volume\` or \`ontap_source\`. Format: \`projects/{project_id}/locations/{location}/volumes/{volume_id}\`
    - name: backup_id
      value: "{{ backup_id }}"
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

Update backup with full spec.

```sql
UPDATE google.netapp.backups
SET 
data__description = '{{ description }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__ontapSource = '{{ ontapSource }}',
data__sourceSnapshot = '{{ sourceSnapshot }}',
data__sourceVolume = '{{ sourceVolume }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND backup_vaults_id = '{{ backup_vaults_id }}' --required
AND backups_id = '{{ backups_id }}' --required
AND projectsId = '{{ projectsId }}' --required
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

Warning! This operation will permanently delete the backup.

```sql
DELETE FROM google.netapp.backups
WHERE locations_id = '{{ locations_id }}' --required
AND backup_vaults_id = '{{ backup_vaults_id }}' --required
AND backups_id = '{{ backups_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
