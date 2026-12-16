--- 
title: operations
hide_title: false
hide_table_of_contents: false
keywords:
  - operations
  - sqladmin
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the operations resource in the google sqladmin service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>operations</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="operations" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.sqladmin.operations" /></td></tr>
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
    <td>An identifier that uniquely identifies the operation. You can use this identifier to retrieve the Operations resource that has information about the operation.</td>
</tr>
<tr>
    <td><CopyableCode code="acquireSsrsLeaseContext" /></td>
    <td><code>object</code></td>
    <td>The context for acquire SSRS lease operation, if applicable. (id: AcquireSsrsLeaseContext)</td>
</tr>
<tr>
    <td><CopyableCode code="apiWarning" /></td>
    <td><code>object</code></td>
    <td>An Admin API warning message. (id: ApiWarning)</td>
</tr>
<tr>
    <td><CopyableCode code="backupContext" /></td>
    <td><code>object</code></td>
    <td>The context for backup operation, if applicable. (id: BackupContext)</td>
</tr>
<tr>
    <td><CopyableCode code="endTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time this operation finished in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.</td>
</tr>
<tr>
    <td><CopyableCode code="error" /></td>
    <td><code>object</code></td>
    <td>If errors occurred during processing of this operation, this field will be populated. (id: OperationErrors)</td>
</tr>
<tr>
    <td><CopyableCode code="exportContext" /></td>
    <td><code>object</code></td>
    <td>The context for export operation, if applicable. (id: ExportContext)</td>
</tr>
<tr>
    <td><CopyableCode code="importContext" /></td>
    <td><code>object</code></td>
    <td>The context for import operation, if applicable. (id: ImportContext)</td>
</tr>
<tr>
    <td><CopyableCode code="insertTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time this operation was enqueued in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>This is always `sql#operation`.</td>
</tr>
<tr>
    <td><CopyableCode code="operationType" /></td>
    <td><code>string</code></td>
    <td>The type of the operation. Valid values are: * `CREATE` * `DELETE` * `UPDATE` * `RESTART` * `IMPORT` * `EXPORT` * `BACKUP_VOLUME` * `RESTORE_VOLUME` * `CREATE_USER` * `DELETE_USER` * `CREATE_DATABASE` * `DELETE_DATABASE` (SQL_OPERATION_TYPE_UNSPECIFIED, IMPORT, EXPORT, CREATE, UPDATE, DELETE, RESTART, BACKUP, SNAPSHOT, BACKUP_VOLUME, DELETE_VOLUME, RESTORE_VOLUME, INJECT_USER, CLONE, STOP_REPLICA, START_REPLICA, PROMOTE_REPLICA, CREATE_REPLICA, CREATE_USER, DELETE_USER, UPDATE_USER, CREATE_DATABASE, DELETE_DATABASE, UPDATE_DATABASE, FAILOVER, DELETE_BACKUP, RECREATE_REPLICA, TRUNCATE_LOG, DEMOTE_MASTER, MAINTENANCE, ENABLE_PRIVATE_IP, DEFER_MAINTENANCE, CREATE_CLONE, RESCHEDULE_MAINTENANCE, START_EXTERNAL_SYNC, LOG_CLEANUP, AUTO_RESTART, REENCRYPT, SWITCHOVER, UPDATE_BACKUP, ACQUIRE_SSRS_LEASE, RELEASE_SSRS_LEASE, RECONFIGURE_OLD_PRIMARY, CLUSTER_MAINTENANCE, SELF_SERVICE_MAINTENANCE, SWITCHOVER_TO_REPLICA, MAJOR_VERSION_UPGRADE, ADVANCED_BACKUP, MANAGE_BACKUP, ENHANCED_BACKUP, REPAIR_READ_POOL, CREATE_READ_POOL, PRE_CHECK_MAJOR_VERSION_UPGRADE, SETUP_MIGRATION, CREATE_BLUE_GREEN_DEPLOYMENT, SWITCHOVER_BLUE_GREEN_DEPLOYMENT, DELETE_BLUE_GREEN_DEPLOYMENT)</td>
</tr>
<tr>
    <td><CopyableCode code="preCheckMajorVersionUpgradeContext" /></td>
    <td><code>object</code></td>
    <td>This field is only populated when the operation_type is PRE_CHECK_MAJOR_VERSION_UPGRADE. The PreCheckMajorVersionUpgradeContext message itself contains the details for that pre-check, such as the target database version for the upgrade and the results of the check (including any warnings or errors found). (id: PreCheckMajorVersionUpgradeContext)</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>The URI of this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time this operation actually started in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.</td>
</tr>
<tr>
    <td><CopyableCode code="startWorkloadCaptureContext" /></td>
    <td><code>object</code></td>
    <td>The context for the `StartWorkloadCapture` operation, which contains details to start recording the workload (SQL queries) on a Cloud SQL instance. (id: StartWorkloadCaptureContext)</td>
</tr>
<tr>
    <td><CopyableCode code="startWorkloadReplayContext" /></td>
    <td><code>object</code></td>
    <td>The context for the `StartWorkloadReplay` operation, which contains details about starting the execution of a captured workload (recorded read and write SQL queries) on a replay instance (the Cloud SQL instance where the recorded SQL queries are executed). (id: StartWorkloadReplayContext)</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>The status of an operation. (SQL_OPERATION_STATUS_UNSPECIFIED, PENDING, RUNNING, DONE)</td>
</tr>
<tr>
    <td><CopyableCode code="stopWorkloadCaptureContext" /></td>
    <td><code>object</code></td>
    <td>The context for the `StopWorkloadCapture` operation, which contains details to stop recording the workload (SQL queries) on a Cloud SQL instance. (id: StopWorkloadCaptureContext)</td>
</tr>
<tr>
    <td><CopyableCode code="stopWorkloadReplayContext" /></td>
    <td><code>object</code></td>
    <td>The context for the `StopWorkloadReplay` operation, which contains details about stopping the execution of a captured workload (recorded read and write SQL queries) on a replay instance. (id: StopWorkloadReplayContext)</td>
</tr>
<tr>
    <td><CopyableCode code="subOperationType" /></td>
    <td><code>object</code></td>
    <td>Optional. The sub operation based on the operation type. (id: SqlSubOperationType)</td>
</tr>
<tr>
    <td><CopyableCode code="targetId" /></td>
    <td><code>string</code></td>
    <td>Name of the resource on which this operation runs.</td>
</tr>
<tr>
    <td><CopyableCode code="targetLink" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="targetProject" /></td>
    <td><code>string</code></td>
    <td>The project ID of the target instance related to this operation.</td>
</tr>
<tr>
    <td><CopyableCode code="user" /></td>
    <td><code>string</code></td>
    <td>The email address of the user who initiated this operation.</td>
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
    <td>An identifier that uniquely identifies the operation. You can use this identifier to retrieve the Operations resource that has information about the operation.</td>
</tr>
<tr>
    <td><CopyableCode code="acquireSsrsLeaseContext" /></td>
    <td><code>object</code></td>
    <td>The context for acquire SSRS lease operation, if applicable. (id: AcquireSsrsLeaseContext)</td>
</tr>
<tr>
    <td><CopyableCode code="apiWarning" /></td>
    <td><code>object</code></td>
    <td>An Admin API warning message. (id: ApiWarning)</td>
</tr>
<tr>
    <td><CopyableCode code="backupContext" /></td>
    <td><code>object</code></td>
    <td>The context for backup operation, if applicable. (id: BackupContext)</td>
</tr>
<tr>
    <td><CopyableCode code="endTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time this operation finished in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.</td>
</tr>
<tr>
    <td><CopyableCode code="error" /></td>
    <td><code>object</code></td>
    <td>If errors occurred during processing of this operation, this field will be populated. (id: OperationErrors)</td>
</tr>
<tr>
    <td><CopyableCode code="exportContext" /></td>
    <td><code>object</code></td>
    <td>The context for export operation, if applicable. (id: ExportContext)</td>
</tr>
<tr>
    <td><CopyableCode code="importContext" /></td>
    <td><code>object</code></td>
    <td>The context for import operation, if applicable. (id: ImportContext)</td>
</tr>
<tr>
    <td><CopyableCode code="insertTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time this operation was enqueued in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>This is always `sql#operation`.</td>
</tr>
<tr>
    <td><CopyableCode code="operationType" /></td>
    <td><code>string</code></td>
    <td>The type of the operation. Valid values are: * `CREATE` * `DELETE` * `UPDATE` * `RESTART` * `IMPORT` * `EXPORT` * `BACKUP_VOLUME` * `RESTORE_VOLUME` * `CREATE_USER` * `DELETE_USER` * `CREATE_DATABASE` * `DELETE_DATABASE` (SQL_OPERATION_TYPE_UNSPECIFIED, IMPORT, EXPORT, CREATE, UPDATE, DELETE, RESTART, BACKUP, SNAPSHOT, BACKUP_VOLUME, DELETE_VOLUME, RESTORE_VOLUME, INJECT_USER, CLONE, STOP_REPLICA, START_REPLICA, PROMOTE_REPLICA, CREATE_REPLICA, CREATE_USER, DELETE_USER, UPDATE_USER, CREATE_DATABASE, DELETE_DATABASE, UPDATE_DATABASE, FAILOVER, DELETE_BACKUP, RECREATE_REPLICA, TRUNCATE_LOG, DEMOTE_MASTER, MAINTENANCE, ENABLE_PRIVATE_IP, DEFER_MAINTENANCE, CREATE_CLONE, RESCHEDULE_MAINTENANCE, START_EXTERNAL_SYNC, LOG_CLEANUP, AUTO_RESTART, REENCRYPT, SWITCHOVER, UPDATE_BACKUP, ACQUIRE_SSRS_LEASE, RELEASE_SSRS_LEASE, RECONFIGURE_OLD_PRIMARY, CLUSTER_MAINTENANCE, SELF_SERVICE_MAINTENANCE, SWITCHOVER_TO_REPLICA, MAJOR_VERSION_UPGRADE, ADVANCED_BACKUP, MANAGE_BACKUP, ENHANCED_BACKUP, REPAIR_READ_POOL, CREATE_READ_POOL, PRE_CHECK_MAJOR_VERSION_UPGRADE, SETUP_MIGRATION, CREATE_BLUE_GREEN_DEPLOYMENT, SWITCHOVER_BLUE_GREEN_DEPLOYMENT, DELETE_BLUE_GREEN_DEPLOYMENT)</td>
</tr>
<tr>
    <td><CopyableCode code="preCheckMajorVersionUpgradeContext" /></td>
    <td><code>object</code></td>
    <td>This field is only populated when the operation_type is PRE_CHECK_MAJOR_VERSION_UPGRADE. The PreCheckMajorVersionUpgradeContext message itself contains the details for that pre-check, such as the target database version for the upgrade and the results of the check (including any warnings or errors found). (id: PreCheckMajorVersionUpgradeContext)</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>The URI of this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time this operation actually started in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.</td>
</tr>
<tr>
    <td><CopyableCode code="startWorkloadCaptureContext" /></td>
    <td><code>object</code></td>
    <td>The context for the `StartWorkloadCapture` operation, which contains details to start recording the workload (SQL queries) on a Cloud SQL instance. (id: StartWorkloadCaptureContext)</td>
</tr>
<tr>
    <td><CopyableCode code="startWorkloadReplayContext" /></td>
    <td><code>object</code></td>
    <td>The context for the `StartWorkloadReplay` operation, which contains details about starting the execution of a captured workload (recorded read and write SQL queries) on a replay instance (the Cloud SQL instance where the recorded SQL queries are executed). (id: StartWorkloadReplayContext)</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>The status of an operation. (SQL_OPERATION_STATUS_UNSPECIFIED, PENDING, RUNNING, DONE)</td>
</tr>
<tr>
    <td><CopyableCode code="stopWorkloadCaptureContext" /></td>
    <td><code>object</code></td>
    <td>The context for the `StopWorkloadCapture` operation, which contains details to stop recording the workload (SQL queries) on a Cloud SQL instance. (id: StopWorkloadCaptureContext)</td>
</tr>
<tr>
    <td><CopyableCode code="stopWorkloadReplayContext" /></td>
    <td><code>object</code></td>
    <td>The context for the `StopWorkloadReplay` operation, which contains details about stopping the execution of a captured workload (recorded read and write SQL queries) on a replay instance. (id: StopWorkloadReplayContext)</td>
</tr>
<tr>
    <td><CopyableCode code="subOperationType" /></td>
    <td><code>object</code></td>
    <td>Optional. The sub operation based on the operation type. (id: SqlSubOperationType)</td>
</tr>
<tr>
    <td><CopyableCode code="targetId" /></td>
    <td><code>string</code></td>
    <td>Name of the resource on which this operation runs.</td>
</tr>
<tr>
    <td><CopyableCode code="targetLink" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="targetProject" /></td>
    <td><code>string</code></td>
    <td>The project ID of the target instance related to this operation.</td>
</tr>
<tr>
    <td><CopyableCode code="user" /></td>
    <td><code>string</code></td>
    <td>The email address of the user who initiated this operation.</td>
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
    <td><a href="#parameter-operation"><code>operation</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-location"><code>location</code></a></td>
    <td>Retrieves an instance operation that has been performed on an instance.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-instance"><code>instance</code></a>, <a href="#parameter-location"><code>location</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all instance operations that have been performed on the given Cloud SQL instance in the reverse chronological order of the start time.</td>
</tr>
<tr>
    <td><a href="#cancel"><CopyableCode code="cancel" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-operation"><code>operation</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-location"><code>location</code></a></td>
    <td>Cancels an instance operation that has been performed on an instance.</td>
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
<tr id="parameter-operation">
    <td><CopyableCode code="operation" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-project">
    <td><CopyableCode code="project" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE project = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-instance">
    <td><CopyableCode code="instance" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-location">
    <td><CopyableCode code="location" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-max_results">
    <td><CopyableCode code="max_results" /></td>
    <td><code>integer (uint32)</code></td>
    <td> (wire: maxResults)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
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

Retrieves an instance operation that has been performed on an instance.

```sql
SELECT
name,
acquireSsrsLeaseContext,
apiWarning,
backupContext,
endTime,
error,
exportContext,
importContext,
insertTime,
kind,
operationType,
preCheckMajorVersionUpgradeContext,
selfLink,
startTime,
startWorkloadCaptureContext,
startWorkloadReplayContext,
status,
stopWorkloadCaptureContext,
stopWorkloadReplayContext,
subOperationType,
targetId,
targetLink,
targetProject,
user
FROM google.sqladmin.operations
WHERE operation = '{{ operation }}' -- required
AND project = '{{ project }}' -- required
AND location = '{{ location }}'
;
```
</TabItem>
<TabItem value="list">

Lists all instance operations that have been performed on the given Cloud SQL instance in the reverse chronological order of the start time.

```sql
SELECT
name,
acquireSsrsLeaseContext,
apiWarning,
backupContext,
endTime,
error,
exportContext,
importContext,
insertTime,
kind,
operationType,
preCheckMajorVersionUpgradeContext,
selfLink,
startTime,
startWorkloadCaptureContext,
startWorkloadReplayContext,
status,
stopWorkloadCaptureContext,
stopWorkloadReplayContext,
subOperationType,
targetId,
targetLink,
targetProject,
user
FROM google.sqladmin.operations
WHERE project = '{{ project }}' -- required
AND instance = '{{ instance }}'
AND location = '{{ location }}'
AND max_results = '{{ max_results }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="cancel"
    values={[
        { label: 'cancel', value: 'cancel' }
    ]}
>
<TabItem value="cancel">

Cancels an instance operation that has been performed on an instance.

```sql
EXEC google.sqladmin.operations.cancel 
@operation='{{ operation }}' --required, 
@project='{{ project }}' --required, 
@location='{{ location }}'
;
```
</TabItem>
</Tabs>
