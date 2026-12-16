--- 
title: data_sources
hide_title: false
hide_table_of_contents: false
keywords:
  - data_sources
  - backupdr
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the data_sources resource in the google backupdr service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>data_sources</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="data_sources" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.backupdr.data_sources" /></td></tr>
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
    <td>Output only. Identifier. Name of the datasource to create. It must have the format`"projects/&#123;project&#125;/locations/&#123;location&#125;/backupVaults/&#123;backupvault&#125;/dataSources/&#123;datasource&#125;"`. `&#123;datasource&#125;` cannot be changed after creation. It must be between 3-63 characters long and must be unique within the backup vault.</td>
</tr>
<tr>
    <td><CopyableCode code="backupBlockedByVaultAccessRestriction" /></td>
    <td><code>boolean</code></td>
    <td>Output only. This field is set to true if the backup is blocked by vault access restriction.</td>
</tr>
<tr>
    <td><CopyableCode code="backupConfigInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Details of how the resource is configured for backup. (id: BackupConfigInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="backupCount" /></td>
    <td><code>string (int64)</code></td>
    <td>Number of backups in the data source.</td>
</tr>
<tr>
    <td><CopyableCode code="configState" /></td>
    <td><code>string</code></td>
    <td>Output only. The backup configuration state. (BACKUP_CONFIG_STATE_UNSPECIFIED, ACTIVE, PASSIVE, PAUSED)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the instance was created.</td>
</tr>
<tr>
    <td><CopyableCode code="dataSourceBackupApplianceApplication" /></td>
    <td><code>object</code></td>
    <td>The backed up resource is a backup appliance application. (id: DataSourceBackupApplianceApplication)</td>
</tr>
<tr>
    <td><CopyableCode code="dataSourceGcpResource" /></td>
    <td><code>object</code></td>
    <td>The backed up resource is a Google Cloud resource. The word 'DataSource' was included in the names to indicate that this is the representation of the Google Cloud resource used within the DataSource object. (id: DataSourceGcpResource)</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Server specified ETag for the ManagementServer resource to prevent simultaneous updates from overwiting each other.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Resource labels to represent user provided metadata. No labels currently defined:</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The DataSource resource instance state. (STATE_UNSPECIFIED, CREATING, ACTIVE, DELETING, ERROR)</td>
</tr>
<tr>
    <td><CopyableCode code="totalStoredBytes" /></td>
    <td><code>string (int64)</code></td>
    <td>The number of bytes (metadata and data) stored in this datasource.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the instance was updated.</td>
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
    <td>Output only. Identifier. Name of the datasource to create. It must have the format`"projects/&#123;project&#125;/locations/&#123;location&#125;/backupVaults/&#123;backupvault&#125;/dataSources/&#123;datasource&#125;"`. `&#123;datasource&#125;` cannot be changed after creation. It must be between 3-63 characters long and must be unique within the backup vault.</td>
</tr>
<tr>
    <td><CopyableCode code="backupBlockedByVaultAccessRestriction" /></td>
    <td><code>boolean</code></td>
    <td>Output only. This field is set to true if the backup is blocked by vault access restriction.</td>
</tr>
<tr>
    <td><CopyableCode code="backupConfigInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Details of how the resource is configured for backup. (id: BackupConfigInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="backupCount" /></td>
    <td><code>string (int64)</code></td>
    <td>Number of backups in the data source.</td>
</tr>
<tr>
    <td><CopyableCode code="configState" /></td>
    <td><code>string</code></td>
    <td>Output only. The backup configuration state. (BACKUP_CONFIG_STATE_UNSPECIFIED, ACTIVE, PASSIVE, PAUSED)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the instance was created.</td>
</tr>
<tr>
    <td><CopyableCode code="dataSourceBackupApplianceApplication" /></td>
    <td><code>object</code></td>
    <td>The backed up resource is a backup appliance application. (id: DataSourceBackupApplianceApplication)</td>
</tr>
<tr>
    <td><CopyableCode code="dataSourceGcpResource" /></td>
    <td><code>object</code></td>
    <td>The backed up resource is a Google Cloud resource. The word 'DataSource' was included in the names to indicate that this is the representation of the Google Cloud resource used within the DataSource object. (id: DataSourceGcpResource)</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Server specified ETag for the ManagementServer resource to prevent simultaneous updates from overwiting each other.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Resource labels to represent user provided metadata. No labels currently defined:</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The DataSource resource instance state. (STATE_UNSPECIFIED, CREATING, ACTIVE, DELETING, ERROR)</td>
</tr>
<tr>
    <td><CopyableCode code="totalStoredBytes" /></td>
    <td><code>string (int64)</code></td>
    <td>The number of bytes (metadata and data) stored in this datasource.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the instance was updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-backup_vaults_id"><code>backup_vaults_id</code></a>, <a href="#parameter-data_sources_id"><code>data_sources_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a DataSource.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-backup_vaults_id"><code>backup_vaults_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists DataSources in a given project and location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-backup_vaults_id"><code>backup_vaults_id</code></a>, <a href="#parameter-data_sources_id"><code>data_sources_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-allow_missing"><code>allow_missing</code></a>, <a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the settings of a DataSource.</td>
</tr>
<tr>
    <td><a href="#remove"><CopyableCode code="remove" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-backup_vaults_id"><code>backup_vaults_id</code></a>, <a href="#parameter-data_sources_id"><code>data_sources_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a DataSource. This is a custom method instead of a standard delete method because external clients will not delete DataSources except for BackupDR backup appliances.</td>
</tr>
<tr>
    <td><a href="#abandon_backup"><CopyableCode code="abandon_backup" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-backupVaultsId"><code>backupVaultsId</code></a>, <a href="#parameter-dataSourcesId"><code>dataSourcesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Internal only. Abandons a backup.</td>
</tr>
<tr>
    <td><a href="#fetch_access_token"><CopyableCode code="fetch_access_token" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-backupVaultsId"><code>backupVaultsId</code></a>, <a href="#parameter-dataSourcesId"><code>dataSourcesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Internal only. Fetch access token for a given data source.</td>
</tr>
<tr>
    <td><a href="#finalize_backup"><CopyableCode code="finalize_backup" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-backupVaultsId"><code>backupVaultsId</code></a>, <a href="#parameter-dataSourcesId"><code>dataSourcesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Internal only. Finalize a backup that was started by a call to InitiateBackup.</td>
</tr>
<tr>
    <td><a href="#initiate_backup"><CopyableCode code="initiate_backup" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-backupVaultsId"><code>backupVaultsId</code></a>, <a href="#parameter-dataSourcesId"><code>dataSourcesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Internal only. Initiates a backup.</td>
</tr>
<tr>
    <td><a href="#set_internal_status"><CopyableCode code="set_internal_status" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-backupVaultsId"><code>backupVaultsId</code></a>, <a href="#parameter-dataSourcesId"><code>dataSourcesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Sets the internal status of a DataSource.</td>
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
<tr id="parameter-allow_missing">
    <td><CopyableCode code="allow_missing" /></td>
    <td><code>boolean</code></td>
    <td> (wire: allowMissing)</td>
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

Gets details of a DataSource.

```sql
SELECT
name,
backupBlockedByVaultAccessRestriction,
backupConfigInfo,
backupCount,
configState,
createTime,
dataSourceBackupApplianceApplication,
dataSourceGcpResource,
etag,
labels,
state,
totalStoredBytes,
updateTime
FROM google.backupdr.data_sources
WHERE locations_id = '{{ locations_id }}' -- required
AND backup_vaults_id = '{{ backup_vaults_id }}' -- required
AND data_sources_id = '{{ data_sources_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists DataSources in a given project and location.

```sql
SELECT
name,
backupBlockedByVaultAccessRestriction,
backupConfigInfo,
backupCount,
configState,
createTime,
dataSourceBackupApplianceApplication,
dataSourceGcpResource,
etag,
labels,
state,
totalStoredBytes,
updateTime
FROM google.backupdr.data_sources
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


## `UPDATE` examples

<Tabs
    defaultValue="patch"
    values={[
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="patch">

Updates the settings of a DataSource.

```sql
UPDATE google.backupdr.data_sources
SET 
data__backupCount = '{{ backupCount }}',
data__dataSourceBackupApplianceApplication = '{{ dataSourceBackupApplianceApplication }}',
data__dataSourceGcpResource = '{{ dataSourceGcpResource }}',
data__etag = '{{ etag }}',
data__labels = '{{ labels }}',
data__totalStoredBytes = '{{ totalStoredBytes }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND backup_vaults_id = '{{ backup_vaults_id }}' --required
AND data_sources_id = '{{ data_sources_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND allow_missing = {{ allow_missing}}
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
    defaultValue="remove"
    values={[
        { label: 'remove', value: 'remove' }
    ]}
>
<TabItem value="remove">

Deletes a DataSource. This is a custom method instead of a standard delete method because external clients will not delete DataSources except for BackupDR backup appliances.

```sql
DELETE FROM google.backupdr.data_sources
WHERE locations_id = '{{ locations_id }}' --required
AND backup_vaults_id = '{{ backup_vaults_id }}' --required
AND data_sources_id = '{{ data_sources_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="abandon_backup"
    values={[
        { label: 'abandon_backup', value: 'abandon_backup' },
        { label: 'fetch_access_token', value: 'fetch_access_token' },
        { label: 'finalize_backup', value: 'finalize_backup' },
        { label: 'initiate_backup', value: 'initiate_backup' },
        { label: 'set_internal_status', value: 'set_internal_status' }
    ]}
>
<TabItem value="abandon_backup">

Internal only. Abandons a backup.

```sql
EXEC google.backupdr.data_sources.abandon_backup 
@locationsId='{{ locationsId }}' --required, 
@backupVaultsId='{{ backupVaultsId }}' --required, 
@dataSourcesId='{{ dataSourcesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"requestId": "{{ requestId }}"
}'
;
```
</TabItem>
<TabItem value="fetch_access_token">

Internal only. Fetch access token for a given data source.

```sql
EXEC google.backupdr.data_sources.fetch_access_token 
@locationsId='{{ locationsId }}' --required, 
@backupVaultsId='{{ backupVaultsId }}' --required, 
@dataSourcesId='{{ dataSourcesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"generationId": {{ generationId }}
}'
;
```
</TabItem>
<TabItem value="finalize_backup">

Internal only. Finalize a backup that was started by a call to InitiateBackup.

```sql
EXEC google.backupdr.data_sources.finalize_backup 
@locationsId='{{ locationsId }}' --required, 
@backupVaultsId='{{ backupVaultsId }}' --required, 
@dataSourcesId='{{ dataSourcesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"backupId": "{{ backupId }}", 
"consistencyTime": "{{ consistencyTime }}", 
"description": "{{ description }}", 
"recoveryRangeEndTime": "{{ recoveryRangeEndTime }}", 
"recoveryRangeStartTime": "{{ recoveryRangeStartTime }}", 
"requestId": "{{ requestId }}", 
"retentionDuration": "{{ retentionDuration }}"
}'
;
```
</TabItem>
<TabItem value="initiate_backup">

Internal only. Initiates a backup.

```sql
EXEC google.backupdr.data_sources.initiate_backup 
@locationsId='{{ locationsId }}' --required, 
@backupVaultsId='{{ backupVaultsId }}' --required, 
@dataSourcesId='{{ dataSourcesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"backupId": "{{ backupId }}", 
"requestId": "{{ requestId }}"
}'
;
```
</TabItem>
<TabItem value="set_internal_status">

Sets the internal status of a DataSource.

```sql
EXEC google.backupdr.data_sources.set_internal_status 
@locationsId='{{ locationsId }}' --required, 
@backupVaultsId='{{ backupVaultsId }}' --required, 
@dataSourcesId='{{ dataSourcesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"requestId": "{{ requestId }}", 
"value": "{{ value }}"
}'
;
```
</TabItem>
</Tabs>
