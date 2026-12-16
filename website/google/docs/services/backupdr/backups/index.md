--- 
title: backups
hide_title: false
hide_table_of_contents: false
keywords:
  - backups
  - backupdr
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the backups resource in the google backupdr service using SQL"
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
<tr><td><b>Id</b></td><td><CopyableCode code="google.backupdr.backups" /></td></tr>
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
    <td>Output only. Identifier. Name of the backup to create. It must have the format`"projects//locations//backupVaults//dataSources/&#123;datasource&#125;/backups/&#123;backup&#125;"`. `&#123;backup&#125;` cannot be changed after creation. It must be between 3-63 characters long and must be unique within the datasource.</td>
</tr>
<tr>
    <td><CopyableCode code="alloyDbBackupProperties" /></td>
    <td><code>object</code></td>
    <td>Output only. AlloyDB specific backup properties. (id: AlloyDbClusterBackupProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="backupApplianceBackupProperties" /></td>
    <td><code>object</code></td>
    <td>Output only. Backup Appliance specific backup properties. (id: BackupApplianceBackupProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="backupApplianceLocks" /></td>
    <td><code>array</code></td>
    <td>Optional. The list of BackupLocks taken by the accessor Backup Appliance.</td>
</tr>
<tr>
    <td><CopyableCode code="backupRetentionInheritance" /></td>
    <td><code>string</code></td>
    <td>Output only. Setting for how the enforced retention end time is inherited. This value is copied from this backup's BackupVault. (BACKUP_RETENTION_INHERITANCE_UNSPECIFIED, INHERIT_VAULT_RETENTION, MATCH_BACKUP_EXPIRE_TIME)</td>
</tr>
<tr>
    <td><CopyableCode code="backupType" /></td>
    <td><code>string</code></td>
    <td>Output only. Type of the backup, unspecified, scheduled or ondemand. (BACKUP_TYPE_UNSPECIFIED, SCHEDULED, ON_DEMAND, ON_DEMAND_OPERATIONAL)</td>
</tr>
<tr>
    <td><CopyableCode code="cloudSqlInstanceBackupProperties" /></td>
    <td><code>object</code></td>
    <td>Output only. Cloud SQL specific backup properties. (id: CloudSqlInstanceBackupProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="computeInstanceBackupProperties" /></td>
    <td><code>object</code></td>
    <td>Output only. Compute Engine specific backup properties. (id: ComputeInstanceBackupProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="consistencyTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The point in time when this backup was captured from the source.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the instance was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Output only. The description of the Backup instance (2048 characters or less).</td>
</tr>
<tr>
    <td><CopyableCode code="diskBackupProperties" /></td>
    <td><code>object</code></td>
    <td>Output only. Disk specific backup properties. (id: DiskBackupProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="enforcedRetentionEndTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Optional. The backup can not be deleted before this time.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. Server specified ETag to prevent updates from overwriting each other.</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Optional. When this backup is automatically expired.</td>
</tr>
<tr>
    <td><CopyableCode code="filestoreInstanceBackupProperties" /></td>
    <td><code>object</code></td>
    <td>Output only. Filestore specific backup properties. (id: FilestoreInstanceBackupProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="gcpBackupPlanInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Configuration for a Google Cloud resource. (id: GCPBackupPlanInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="gcpResource" /></td>
    <td><code>object</code></td>
    <td>Output only. Unique identifier of the GCP resource that is being backed up. (id: BackupGcpResource)</td>
</tr>
<tr>
    <td><CopyableCode code="kmsKeyVersions" /></td>
    <td><code>array</code></td>
    <td>Optional. Output only. The list of KMS key versions used to encrypt the backup.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Resource labels to represent user provided metadata. No labels currently defined.</td>
</tr>
<tr>
    <td><CopyableCode code="netappVolumeBackupProperties" /></td>
    <td><code>object</code></td>
    <td>Output only. NetApp Volume specific backup properties. (id: NetAppVolumeBackupProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="resourceSizeBytes" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. source resource size in bytes at the time of the backup.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceLocks" /></td>
    <td><code>array</code></td>
    <td>Output only. The list of BackupLocks taken by the service to prevent the deletion of the backup.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The Backup resource instance state. (STATE_UNSPECIFIED, CREATING, ACTIVE, DELETING, ERROR, UPLOADING)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the instance was updated.</td>
</tr>
<tr>
    <td><CopyableCode code="verificationSummary" /></td>
    <td><code>object</code></td>
    <td>Output only. The restore verification status of the backup. (id: VerificationSummary)</td>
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
    <td>Output only. Identifier. Name of the backup to create. It must have the format`"projects//locations//backupVaults//dataSources/&#123;datasource&#125;/backups/&#123;backup&#125;"`. `&#123;backup&#125;` cannot be changed after creation. It must be between 3-63 characters long and must be unique within the datasource.</td>
</tr>
<tr>
    <td><CopyableCode code="alloyDbBackupProperties" /></td>
    <td><code>object</code></td>
    <td>Output only. AlloyDB specific backup properties. (id: AlloyDbClusterBackupProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="backupApplianceBackupProperties" /></td>
    <td><code>object</code></td>
    <td>Output only. Backup Appliance specific backup properties. (id: BackupApplianceBackupProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="backupApplianceLocks" /></td>
    <td><code>array</code></td>
    <td>Optional. The list of BackupLocks taken by the accessor Backup Appliance.</td>
</tr>
<tr>
    <td><CopyableCode code="backupRetentionInheritance" /></td>
    <td><code>string</code></td>
    <td>Output only. Setting for how the enforced retention end time is inherited. This value is copied from this backup's BackupVault. (BACKUP_RETENTION_INHERITANCE_UNSPECIFIED, INHERIT_VAULT_RETENTION, MATCH_BACKUP_EXPIRE_TIME)</td>
</tr>
<tr>
    <td><CopyableCode code="backupType" /></td>
    <td><code>string</code></td>
    <td>Output only. Type of the backup, unspecified, scheduled or ondemand. (BACKUP_TYPE_UNSPECIFIED, SCHEDULED, ON_DEMAND, ON_DEMAND_OPERATIONAL)</td>
</tr>
<tr>
    <td><CopyableCode code="cloudSqlInstanceBackupProperties" /></td>
    <td><code>object</code></td>
    <td>Output only. Cloud SQL specific backup properties. (id: CloudSqlInstanceBackupProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="computeInstanceBackupProperties" /></td>
    <td><code>object</code></td>
    <td>Output only. Compute Engine specific backup properties. (id: ComputeInstanceBackupProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="consistencyTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The point in time when this backup was captured from the source.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the instance was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Output only. The description of the Backup instance (2048 characters or less).</td>
</tr>
<tr>
    <td><CopyableCode code="diskBackupProperties" /></td>
    <td><code>object</code></td>
    <td>Output only. Disk specific backup properties. (id: DiskBackupProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="enforcedRetentionEndTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Optional. The backup can not be deleted before this time.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. Server specified ETag to prevent updates from overwriting each other.</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Optional. When this backup is automatically expired.</td>
</tr>
<tr>
    <td><CopyableCode code="filestoreInstanceBackupProperties" /></td>
    <td><code>object</code></td>
    <td>Output only. Filestore specific backup properties. (id: FilestoreInstanceBackupProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="gcpBackupPlanInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Configuration for a Google Cloud resource. (id: GCPBackupPlanInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="gcpResource" /></td>
    <td><code>object</code></td>
    <td>Output only. Unique identifier of the GCP resource that is being backed up. (id: BackupGcpResource)</td>
</tr>
<tr>
    <td><CopyableCode code="kmsKeyVersions" /></td>
    <td><code>array</code></td>
    <td>Optional. Output only. The list of KMS key versions used to encrypt the backup.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Resource labels to represent user provided metadata. No labels currently defined.</td>
</tr>
<tr>
    <td><CopyableCode code="netappVolumeBackupProperties" /></td>
    <td><code>object</code></td>
    <td>Output only. NetApp Volume specific backup properties. (id: NetAppVolumeBackupProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="resourceSizeBytes" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. source resource size in bytes at the time of the backup.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceLocks" /></td>
    <td><code>array</code></td>
    <td>Output only. The list of BackupLocks taken by the service to prevent the deletion of the backup.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The Backup resource instance state. (STATE_UNSPECIFIED, CREATING, ACTIVE, DELETING, ERROR, UPLOADING)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the instance was updated.</td>
</tr>
<tr>
    <td><CopyableCode code="verificationSummary" /></td>
    <td><code>object</code></td>
    <td>Output only. The restore verification status of the backup. (id: VerificationSummary)</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-backup_vaults_id"><code>backup_vaults_id</code></a>, <a href="#parameter-data_sources_id"><code>data_sources_id</code></a>, <a href="#parameter-backups_id"><code>backups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-view"><code>view</code></a></td>
    <td>Gets details of a Backup.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-backup_vaults_id"><code>backup_vaults_id</code></a>, <a href="#parameter-data_sources_id"><code>data_sources_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-view"><code>view</code></a></td>
    <td>Lists Backups in a given project and location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-backup_vaults_id"><code>backup_vaults_id</code></a>, <a href="#parameter-data_sources_id"><code>data_sources_id</code></a>, <a href="#parameter-backups_id"><code>backups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the settings of a Backup.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-backup_vaults_id"><code>backup_vaults_id</code></a>, <a href="#parameter-data_sources_id"><code>data_sources_id</code></a>, <a href="#parameter-backups_id"><code>backups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a Backup.</td>
</tr>
<tr>
    <td><a href="#restore"><CopyableCode code="restore" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-backupVaultsId"><code>backupVaultsId</code></a>, <a href="#parameter-dataSourcesId"><code>dataSourcesId</code></a>, <a href="#parameter-backupsId"><code>backupsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Restore from a Backup</td>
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
<tr id="parameter-backupVaultsId">
    <td><CopyableCode code="backupVaultsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-backup_vaults_id">
    <td><CopyableCode code="backup_vaults_id" /></td>
    <td><code>string</code></td>
    <td> (wire: backupVaultsId)</td>
</tr>
<tr id="parameter-backupsId">
    <td><CopyableCode code="backupsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-backups_id">
    <td><CopyableCode code="backups_id" /></td>
    <td><code>string</code></td>
    <td> (wire: backupsId)</td>
</tr>
<tr id="parameter-dataSourcesId">
    <td><CopyableCode code="dataSourcesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-data_sources_id">
    <td><CopyableCode code="data_sources_id" /></td>
    <td><code>string</code></td>
    <td> (wire: dataSourcesId)</td>
</tr>
<tr id="parameter-locationsId">
    <td><CopyableCode code="locationsId" /></td>
    <td><code>string</code></td>
    <td></td>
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
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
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

Gets details of a Backup.

```sql
SELECT
name,
alloyDbBackupProperties,
backupApplianceBackupProperties,
backupApplianceLocks,
backupRetentionInheritance,
backupType,
cloudSqlInstanceBackupProperties,
computeInstanceBackupProperties,
consistencyTime,
createTime,
description,
diskBackupProperties,
enforcedRetentionEndTime,
etag,
expireTime,
filestoreInstanceBackupProperties,
gcpBackupPlanInfo,
gcpResource,
kmsKeyVersions,
labels,
netappVolumeBackupProperties,
resourceSizeBytes,
satisfiesPzi,
satisfiesPzs,
serviceLocks,
state,
updateTime,
verificationSummary
FROM google.backupdr.backups
WHERE locations_id = '{{ locations_id }}' -- required
AND backup_vaults_id = '{{ backup_vaults_id }}' -- required
AND data_sources_id = '{{ data_sources_id }}' -- required
AND backups_id = '{{ backups_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND view = '{{ view }}'
;
```
</TabItem>
<TabItem value="list">

Lists Backups in a given project and location.

```sql
SELECT
name,
alloyDbBackupProperties,
backupApplianceBackupProperties,
backupApplianceLocks,
backupRetentionInheritance,
backupType,
cloudSqlInstanceBackupProperties,
computeInstanceBackupProperties,
consistencyTime,
createTime,
description,
diskBackupProperties,
enforcedRetentionEndTime,
etag,
expireTime,
filestoreInstanceBackupProperties,
gcpBackupPlanInfo,
gcpResource,
kmsKeyVersions,
labels,
netappVolumeBackupProperties,
resourceSizeBytes,
satisfiesPzi,
satisfiesPzs,
serviceLocks,
state,
updateTime,
verificationSummary
FROM google.backupdr.backups
WHERE locations_id = '{{ locations_id }}' -- required
AND backup_vaults_id = '{{ backup_vaults_id }}' -- required
AND data_sources_id = '{{ data_sources_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND view = '{{ view }}'
;
```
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

Updates the settings of a Backup.

```sql
UPDATE google.backupdr.backups
SET 
data__backupApplianceLocks = '{{ backupApplianceLocks }}',
data__enforcedRetentionEndTime = '{{ enforcedRetentionEndTime }}',
data__etag = '{{ etag }}',
data__expireTime = '{{ expireTime }}',
data__labels = '{{ labels }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND backup_vaults_id = '{{ backup_vaults_id }}' --required
AND data_sources_id = '{{ data_sources_id }}' --required
AND backups_id = '{{ backups_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id}}'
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

Deletes a Backup.

```sql
DELETE FROM google.backupdr.backups
WHERE locations_id = '{{ locations_id }}' --required
AND backup_vaults_id = '{{ backup_vaults_id }}' --required
AND data_sources_id = '{{ data_sources_id }}' --required
AND backups_id = '{{ backups_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="restore"
    values={[
        { label: 'restore', value: 'restore' }
    ]}
>
<TabItem value="restore">

Restore from a Backup

```sql
EXEC google.backupdr.backups.restore 
@locationsId='{{ locationsId }}' --required, 
@backupVaultsId='{{ backupVaultsId }}' --required, 
@dataSourcesId='{{ dataSourcesId }}' --required, 
@backupsId='{{ backupsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"clearOverridesFieldMask": "{{ clearOverridesFieldMask }}", 
"computeInstanceRestoreProperties": "{{ computeInstanceRestoreProperties }}", 
"computeInstanceTargetEnvironment": "{{ computeInstanceTargetEnvironment }}", 
"diskRestoreProperties": "{{ diskRestoreProperties }}", 
"diskTargetEnvironment": "{{ diskTargetEnvironment }}", 
"regionDiskTargetEnvironment": "{{ regionDiskTargetEnvironment }}", 
"requestId": "{{ requestId }}"
}'
;
```
</TabItem>
</Tabs>
