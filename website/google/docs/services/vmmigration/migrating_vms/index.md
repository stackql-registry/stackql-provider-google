--- 
title: migrating_vms
hide_title: false
hide_table_of_contents: false
keywords:
  - migrating_vms
  - vmmigration
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the migrating_vms resource in the google vmmigration service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>migrating_vms</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="migrating_vms" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.vmmigration.migrating_vms" /></td></tr>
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
    <td>Output only. The identifier of the MigratingVm.</td>
</tr>
<tr>
    <td><CopyableCode code="awsSourceVmDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. Details of the VM from an AWS source. (id: AwsSourceVmDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="azureSourceVmDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. Details of the VM from an Azure source. (id: AzureSourceVmDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="computeEngineDisksTargetDefaults" /></td>
    <td><code>object</code></td>
    <td>Details of the target Persistent Disks in Compute Engine. (id: ComputeEngineDisksTargetDefaults)</td>
</tr>
<tr>
    <td><CopyableCode code="computeEngineTargetDefaults" /></td>
    <td><code>object</code></td>
    <td>Details of the target VM in Compute Engine. (id: ComputeEngineTargetDefaults)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the migrating VM was created (this refers to this resource and not to the time it was installed in the source).</td>
</tr>
<tr>
    <td><CopyableCode code="currentSyncInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Details of the current running replication cycle. (id: ReplicationCycle)</td>
</tr>
<tr>
    <td><CopyableCode code="cutoverForecast" /></td>
    <td><code>object</code></td>
    <td>Output only. Provides details of future CutoverJobs of a MigratingVm. Set to empty when cutover forecast is unavailable. (id: CutoverForecast)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>The description attached to the migrating VM by the user.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>The display name attached to the MigratingVm by the user.</td>
</tr>
<tr>
    <td><CopyableCode code="error" /></td>
    <td><code>object</code></td>
    <td>Output only. Provides details on the state of the Migrating VM in case of an error in replication. (id: Status)</td>
</tr>
<tr>
    <td><CopyableCode code="expiration" /></td>
    <td><code>object</code></td>
    <td>Output only. Provides details about the expiration state of the migrating VM. (id: Expiration)</td>
</tr>
<tr>
    <td><CopyableCode code="group" /></td>
    <td><code>string</code></td>
    <td>Output only. The group this migrating vm is included in, if any. The group is represented by the full path of the appropriate Group resource.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>The labels of the migrating VM.</td>
</tr>
<tr>
    <td><CopyableCode code="lastReplicationCycle" /></td>
    <td><code>object</code></td>
    <td>Output only. Details of the last replication cycle. This will be updated whenever a replication cycle is finished and is not to be confused with last_sync which is only updated on successful replication cycles. (id: ReplicationCycle)</td>
</tr>
<tr>
    <td><CopyableCode code="lastSync" /></td>
    <td><code>object</code></td>
    <td>Output only. The most updated snapshot created time in the source that finished replication. (id: ReplicationSync)</td>
</tr>
<tr>
    <td><CopyableCode code="policy" /></td>
    <td><code>object</code></td>
    <td>The replication schedule policy. (id: SchedulePolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="recentCloneJobs" /></td>
    <td><code>array</code></td>
    <td>Output only. The recent clone jobs performed on the migrating VM. This field holds the vm's last completed clone job and the vm's running clone job, if one exists. Note: To have this field populated you need to explicitly request it via the "view" parameter of the Get/List request.</td>
</tr>
<tr>
    <td><CopyableCode code="recentCutoverJobs" /></td>
    <td><code>array</code></td>
    <td>Output only. The recent cutover jobs performed on the migrating VM. This field holds the vm's last completed cutover job and the vm's running cutover job, if one exists. Note: To have this field populated you need to explicitly request it via the "view" parameter of the Get/List request.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceVmId" /></td>
    <td><code>string</code></td>
    <td>The unique ID of the VM in the source. The VM's name in vSphere can be changed, so this is not the VM's name but rather its moRef id. This id is of the form vm-.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the MigratingVm. (STATE_UNSPECIFIED, PENDING, READY, FIRST_SYNC, ACTIVE, CUTTING_OVER, CUTOVER, FINAL_SYNC, PAUSED, FINALIZING, FINALIZED, ERROR, EXPIRED, FINALIZED_EXPIRED)</td>
</tr>
<tr>
    <td><CopyableCode code="stateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last time the migrating VM state was updated.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last time the migrating VM resource was updated.</td>
</tr>
<tr>
    <td><CopyableCode code="vmwareSourceVmDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. Details of the VM from a Vmware source. (id: VmwareSourceVmDetails)</td>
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
    <td>Output only. The identifier of the MigratingVm.</td>
</tr>
<tr>
    <td><CopyableCode code="awsSourceVmDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. Details of the VM from an AWS source. (id: AwsSourceVmDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="azureSourceVmDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. Details of the VM from an Azure source. (id: AzureSourceVmDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="computeEngineDisksTargetDefaults" /></td>
    <td><code>object</code></td>
    <td>Details of the target Persistent Disks in Compute Engine. (id: ComputeEngineDisksTargetDefaults)</td>
</tr>
<tr>
    <td><CopyableCode code="computeEngineTargetDefaults" /></td>
    <td><code>object</code></td>
    <td>Details of the target VM in Compute Engine. (id: ComputeEngineTargetDefaults)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the migrating VM was created (this refers to this resource and not to the time it was installed in the source).</td>
</tr>
<tr>
    <td><CopyableCode code="currentSyncInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Details of the current running replication cycle. (id: ReplicationCycle)</td>
</tr>
<tr>
    <td><CopyableCode code="cutoverForecast" /></td>
    <td><code>object</code></td>
    <td>Output only. Provides details of future CutoverJobs of a MigratingVm. Set to empty when cutover forecast is unavailable. (id: CutoverForecast)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>The description attached to the migrating VM by the user.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>The display name attached to the MigratingVm by the user.</td>
</tr>
<tr>
    <td><CopyableCode code="error" /></td>
    <td><code>object</code></td>
    <td>Output only. Provides details on the state of the Migrating VM in case of an error in replication. (id: Status)</td>
</tr>
<tr>
    <td><CopyableCode code="expiration" /></td>
    <td><code>object</code></td>
    <td>Output only. Provides details about the expiration state of the migrating VM. (id: Expiration)</td>
</tr>
<tr>
    <td><CopyableCode code="group" /></td>
    <td><code>string</code></td>
    <td>Output only. The group this migrating vm is included in, if any. The group is represented by the full path of the appropriate Group resource.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>The labels of the migrating VM.</td>
</tr>
<tr>
    <td><CopyableCode code="lastReplicationCycle" /></td>
    <td><code>object</code></td>
    <td>Output only. Details of the last replication cycle. This will be updated whenever a replication cycle is finished and is not to be confused with last_sync which is only updated on successful replication cycles. (id: ReplicationCycle)</td>
</tr>
<tr>
    <td><CopyableCode code="lastSync" /></td>
    <td><code>object</code></td>
    <td>Output only. The most updated snapshot created time in the source that finished replication. (id: ReplicationSync)</td>
</tr>
<tr>
    <td><CopyableCode code="policy" /></td>
    <td><code>object</code></td>
    <td>The replication schedule policy. (id: SchedulePolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="recentCloneJobs" /></td>
    <td><code>array</code></td>
    <td>Output only. The recent clone jobs performed on the migrating VM. This field holds the vm's last completed clone job and the vm's running clone job, if one exists. Note: To have this field populated you need to explicitly request it via the "view" parameter of the Get/List request.</td>
</tr>
<tr>
    <td><CopyableCode code="recentCutoverJobs" /></td>
    <td><code>array</code></td>
    <td>Output only. The recent cutover jobs performed on the migrating VM. This field holds the vm's last completed cutover job and the vm's running cutover job, if one exists. Note: To have this field populated you need to explicitly request it via the "view" parameter of the Get/List request.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceVmId" /></td>
    <td><code>string</code></td>
    <td>The unique ID of the VM in the source. The VM's name in vSphere can be changed, so this is not the VM's name but rather its moRef id. This id is of the form vm-.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the MigratingVm. (STATE_UNSPECIFIED, PENDING, READY, FIRST_SYNC, ACTIVE, CUTTING_OVER, CUTOVER, FINAL_SYNC, PAUSED, FINALIZING, FINALIZED, ERROR, EXPIRED, FINALIZED_EXPIRED)</td>
</tr>
<tr>
    <td><CopyableCode code="stateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last time the migrating VM state was updated.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last time the migrating VM resource was updated.</td>
</tr>
<tr>
    <td><CopyableCode code="vmwareSourceVmDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. Details of the VM from a Vmware source. (id: VmwareSourceVmDetails)</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-sources_id"><code>sources_id</code></a>, <a href="#parameter-migrating_vms_id"><code>migrating_vms_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-view"><code>view</code></a></td>
    <td>Gets details of a single MigratingVm.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-sources_id"><code>sources_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-view"><code>view</code></a></td>
    <td>Lists MigratingVms in a given Source.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-sources_id"><code>sources_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-migrating_vm_id"><code>migrating_vm_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a new MigratingVm in a given Source.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-sources_id"><code>sources_id</code></a>, <a href="#parameter-migrating_vms_id"><code>migrating_vms_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the parameters of a single MigratingVm.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-sources_id"><code>sources_id</code></a>, <a href="#parameter-migrating_vms_id"><code>migrating_vms_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a single MigratingVm.</td>
</tr>
<tr>
    <td><a href="#batch_create"><CopyableCode code="batch_create" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-sourcesId"><code>sourcesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a batch of MigratingVms in a given Source, or across Sources in a given project and location.</td>
</tr>
<tr>
    <td><a href="#batch_finalize_migrations"><CopyableCode code="batch_finalize_migrations" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-sourcesId"><code>sourcesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Finalizes migration for a batch of MigratingVms in a given Source, or across Sources in a given project and location. Only applicable after cutover is done.</td>
</tr>
<tr>
    <td><a href="#batch_start_migrations"><CopyableCode code="batch_start_migrations" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-sourcesId"><code>sourcesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Starts migration for a batch of MigratingVms in a given Source, or across Sources in a given project and location.</td>
</tr>
<tr>
    <td><a href="#extend_migration"><CopyableCode code="extend_migration" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-sourcesId"><code>sourcesId</code></a>, <a href="#parameter-migratingVmsId"><code>migratingVmsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Extend the migrating VM time to live.</td>
</tr>
<tr>
    <td><a href="#finalize_migration"><CopyableCode code="finalize_migration" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-sourcesId"><code>sourcesId</code></a>, <a href="#parameter-migratingVmsId"><code>migratingVmsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Marks a migration as completed, deleting migration resources that are no longer being used. Only applicable after cutover is done.</td>
</tr>
<tr>
    <td><a href="#pause_migration"><CopyableCode code="pause_migration" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-sourcesId"><code>sourcesId</code></a>, <a href="#parameter-migratingVmsId"><code>migratingVmsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Pauses a migration for a VM. If cycle tasks are running they will be cancelled, preserving source task data. Further replication cycles will not be triggered while the VM is paused.</td>
</tr>
<tr>
    <td><a href="#resume_migration"><CopyableCode code="resume_migration" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-sourcesId"><code>sourcesId</code></a>, <a href="#parameter-migratingVmsId"><code>migratingVmsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Resumes a migration for a VM. When called on a paused migration, will start the process of uploading data and creating snapshots; when called on a completed cut-over migration, will update the migration to active state and start the process of uploading data and creating snapshots.</td>
</tr>
<tr>
    <td><a href="#start_migration"><CopyableCode code="start_migration" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-sourcesId"><code>sourcesId</code></a>, <a href="#parameter-migratingVmsId"><code>migratingVmsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Starts migration for a VM. Starts the process of uploading data and creating snapshots, in replication cycles scheduled by the policy.</td>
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
<tr id="parameter-migratingVmsId">
    <td><CopyableCode code="migratingVmsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-migrating_vms_id">
    <td><CopyableCode code="migrating_vms_id" /></td>
    <td><code>string</code></td>
    <td> (wire: migratingVmsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-sourcesId">
    <td><CopyableCode code="sourcesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-sources_id">
    <td><CopyableCode code="sources_id" /></td>
    <td><code>string</code></td>
    <td> (wire: sourcesId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-migrating_vm_id">
    <td><CopyableCode code="migrating_vm_id" /></td>
    <td><code>string</code></td>
    <td> (wire: migratingVmId)</td>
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

Gets details of a single MigratingVm.

```sql
SELECT
name,
awsSourceVmDetails,
azureSourceVmDetails,
computeEngineDisksTargetDefaults,
computeEngineTargetDefaults,
createTime,
currentSyncInfo,
cutoverForecast,
description,
displayName,
error,
expiration,
group,
labels,
lastReplicationCycle,
lastSync,
policy,
recentCloneJobs,
recentCutoverJobs,
sourceVmId,
state,
stateTime,
updateTime,
vmwareSourceVmDetails
FROM google.vmmigration.migrating_vms
WHERE locations_id = '{{ locations_id }}' -- required
AND sources_id = '{{ sources_id }}' -- required
AND migrating_vms_id = '{{ migrating_vms_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND view = '{{ view }}'
;
```
</TabItem>
<TabItem value="list">

Lists MigratingVms in a given Source.

```sql
SELECT
name,
awsSourceVmDetails,
azureSourceVmDetails,
computeEngineDisksTargetDefaults,
computeEngineTargetDefaults,
createTime,
currentSyncInfo,
cutoverForecast,
description,
displayName,
error,
expiration,
group,
labels,
lastReplicationCycle,
lastSync,
policy,
recentCloneJobs,
recentCutoverJobs,
sourceVmId,
state,
stateTime,
updateTime,
vmwareSourceVmDetails
FROM google.vmmigration.migrating_vms
WHERE locations_id = '{{ locations_id }}' -- required
AND sources_id = '{{ sources_id }}' -- required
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


## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a new MigratingVm in a given Source.

```sql
INSERT INTO google.vmmigration.migrating_vms (
data__computeEngineDisksTargetDefaults,
data__computeEngineTargetDefaults,
data__description,
data__displayName,
data__labels,
data__policy,
data__sourceVmId,
locations_id,
sources_id,
projectsId,
migrating_vm_id,
request_id
)
SELECT 
'{{ computeEngineDisksTargetDefaults }}',
'{{ computeEngineTargetDefaults }}',
'{{ description }}',
'{{ displayName }}',
'{{ labels }}',
'{{ policy }}',
'{{ sourceVmId }}',
'{{ locations_id }}',
'{{ sources_id }}',
'{{ projectsId }}',
'{{ migrating_vm_id }}',
'{{ request_id }}'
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
- name: migrating_vms
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the migrating_vms resource.
    - name: sources_id
      value: "{{ sources_id }}"
      description: Required parameter for the migrating_vms resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the migrating_vms resource.
    - name: computeEngineDisksTargetDefaults
      description: |
        Details of the target Persistent Disks in Compute Engine.
      value:
        disks:
          - additionalLabels: "{{ additionalLabels }}"
            diskName: "{{ diskName }}"
            diskType: "{{ diskType }}"
            encryption:
              kmsKey: "{{ kmsKey }}"
            sourceDiskNumber: {{ sourceDiskNumber }}
            vmAttachmentDetails:
              deviceName: "{{ deviceName }}"
        disksTargetDefaults: "{{ disksTargetDefaults }}"
        targetProject: "{{ targetProject }}"
        vmTargetDefaults:
          additionalLicenses:
            - "{{ additionalLicenses }}"
          bootDiskDefaults:
            deviceName: "{{ deviceName }}"
            diskName: "{{ diskName }}"
            diskType: "{{ diskType }}"
            encryption:
              kmsKey: "{{ kmsKey }}"
            image:
              sourceImage: "{{ sourceImage }}"
          computeScheduling:
            minNodeCpus: {{ minNodeCpus }}
            nodeAffinities:
              - key: "{{ key }}"
                operator: "{{ operator }}"
                values: "{{ values }}"
            onHostMaintenance: "{{ onHostMaintenance }}"
            restartType: "{{ restartType }}"
          enableIntegrityMonitoring: {{ enableIntegrityMonitoring }}
          enableVtpm: {{ enableVtpm }}
          encryption:
            kmsKey: "{{ kmsKey }}"
          hostname: "{{ hostname }}"
          labels: "{{ labels }}"
          machineType: "{{ machineType }}"
          machineTypeSeries: "{{ machineTypeSeries }}"
          metadata: "{{ metadata }}"
          networkInterfaces:
            - externalIp: "{{ externalIp }}"
              internalIp: "{{ internalIp }}"
              network: "{{ network }}"
              networkTier: "{{ networkTier }}"
              subnetwork: "{{ subnetwork }}"
          networkTags:
            - "{{ networkTags }}"
          secureBoot: {{ secureBoot }}
          serviceAccount: "{{ serviceAccount }}"
          vmName: "{{ vmName }}"
        zone: "{{ zone }}"
    - name: computeEngineTargetDefaults
      description: |
        Details of the target VM in Compute Engine.
      value:
        adaptationModifiers:
          - modifier: "{{ modifier }}"
            value: "{{ value }}"
        additionalLicenses:
          - "{{ additionalLicenses }}"
        appliedLicense:
          osLicense: "{{ osLicense }}"
          type: "{{ type }}"
        bootConversion: "{{ bootConversion }}"
        bootOption: "{{ bootOption }}"
        computeScheduling:
          minNodeCpus: {{ minNodeCpus }}
          nodeAffinities:
            - key: "{{ key }}"
              operator: "{{ operator }}"
              values: "{{ values }}"
          onHostMaintenance: "{{ onHostMaintenance }}"
          restartType: "{{ restartType }}"
        diskReplicaZones:
          - "{{ diskReplicaZones }}"
        diskType: "{{ diskType }}"
        disks:
          - additionalLabels: "{{ additionalLabels }}"
            diskName: "{{ diskName }}"
            diskType: "{{ diskType }}"
            encryption:
              kmsKey: "{{ kmsKey }}"
            sourceDiskNumber: {{ sourceDiskNumber }}
            vmAttachmentDetails:
              deviceName: "{{ deviceName }}"
        enableIntegrityMonitoring: {{ enableIntegrityMonitoring }}
        enableVtpm: {{ enableVtpm }}
        encryption:
          kmsKey: "{{ kmsKey }}"
        hostname: "{{ hostname }}"
        labels: "{{ labels }}"
        licenseType: "{{ licenseType }}"
        machineType: "{{ machineType }}"
        machineTypeSeries: "{{ machineTypeSeries }}"
        metadata: "{{ metadata }}"
        networkInterfaces:
          - externalIp: "{{ externalIp }}"
            internalIp: "{{ internalIp }}"
            network: "{{ network }}"
            networkTier: "{{ networkTier }}"
            subnetwork: "{{ subnetwork }}"
        networkTags:
          - "{{ networkTags }}"
        secureBoot: {{ secureBoot }}
        serviceAccount: "{{ serviceAccount }}"
        storagePool: "{{ storagePool }}"
        targetProject: "{{ targetProject }}"
        vmName: "{{ vmName }}"
        zone: "{{ zone }}"
    - name: description
      value: "{{ description }}"
      description: |
        The description attached to the migrating VM by the user.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        The display name attached to the MigratingVm by the user.
    - name: labels
      value: "{{ labels }}"
      description: |
        The labels of the migrating VM.
    - name: policy
      description: |
        The replication schedule policy.
      value:
        idleDuration: "{{ idleDuration }}"
        skipOsAdaptation: {{ skipOsAdaptation }}
    - name: sourceVmId
      value: "{{ sourceVmId }}"
      description: |
        The unique ID of the VM in the source. The VM's name in vSphere can be changed, so this is not the VM's name but rather its moRef id. This id is of the form vm-.
    - name: migrating_vm_id
      value: "{{ migrating_vm_id }}"
    - name: request_id
      value: "{{ request_id }}"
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

Updates the parameters of a single MigratingVm.

```sql
UPDATE google.vmmigration.migrating_vms
SET 
data__computeEngineDisksTargetDefaults = '{{ computeEngineDisksTargetDefaults }}',
data__computeEngineTargetDefaults = '{{ computeEngineTargetDefaults }}',
data__description = '{{ description }}',
data__displayName = '{{ displayName }}',
data__labels = '{{ labels }}',
data__policy = '{{ policy }}',
data__sourceVmId = '{{ sourceVmId }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND sources_id = '{{ sources_id }}' --required
AND migrating_vms_id = '{{ migrating_vms_id }}' --required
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

Deletes a single MigratingVm.

```sql
DELETE FROM google.vmmigration.migrating_vms
WHERE locations_id = '{{ locations_id }}' --required
AND sources_id = '{{ sources_id }}' --required
AND migrating_vms_id = '{{ migrating_vms_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="batch_create"
    values={[
        { label: 'batch_create', value: 'batch_create' },
        { label: 'batch_finalize_migrations', value: 'batch_finalize_migrations' },
        { label: 'batch_start_migrations', value: 'batch_start_migrations' },
        { label: 'extend_migration', value: 'extend_migration' },
        { label: 'finalize_migration', value: 'finalize_migration' },
        { label: 'pause_migration', value: 'pause_migration' },
        { label: 'resume_migration', value: 'resume_migration' },
        { label: 'start_migration', value: 'start_migration' }
    ]}
>
<TabItem value="batch_create">

Creates a batch of MigratingVms in a given Source, or across Sources in a given project and location.

```sql
EXEC google.vmmigration.migrating_vms.batch_create 
@locationsId='{{ locationsId }}' --required, 
@sourcesId='{{ sourcesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"requestId": "{{ requestId }}", 
"requests": "{{ requests }}"
}'
;
```
</TabItem>
<TabItem value="batch_finalize_migrations">

Finalizes migration for a batch of MigratingVms in a given Source, or across Sources in a given project and location. Only applicable after cutover is done.

```sql
EXEC google.vmmigration.migrating_vms.batch_finalize_migrations 
@locationsId='{{ locationsId }}' --required, 
@sourcesId='{{ sourcesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"requestId": "{{ requestId }}", 
"requests": "{{ requests }}"
}'
;
```
</TabItem>
<TabItem value="batch_start_migrations">

Starts migration for a batch of MigratingVms in a given Source, or across Sources in a given project and location.

```sql
EXEC google.vmmigration.migrating_vms.batch_start_migrations 
@locationsId='{{ locationsId }}' --required, 
@sourcesId='{{ sourcesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"requestId": "{{ requestId }}", 
"requests": "{{ requests }}"
}'
;
```
</TabItem>
<TabItem value="extend_migration">

Extend the migrating VM time to live.

```sql
EXEC google.vmmigration.migrating_vms.extend_migration 
@locationsId='{{ locationsId }}' --required, 
@sourcesId='{{ sourcesId }}' --required, 
@migratingVmsId='{{ migratingVmsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="finalize_migration">

Marks a migration as completed, deleting migration resources that are no longer being used. Only applicable after cutover is done.

```sql
EXEC google.vmmigration.migrating_vms.finalize_migration 
@locationsId='{{ locationsId }}' --required, 
@sourcesId='{{ sourcesId }}' --required, 
@migratingVmsId='{{ migratingVmsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"migratingVm": "{{ migratingVm }}"
}'
;
```
</TabItem>
<TabItem value="pause_migration">

Pauses a migration for a VM. If cycle tasks are running they will be cancelled, preserving source task data. Further replication cycles will not be triggered while the VM is paused.

```sql
EXEC google.vmmigration.migrating_vms.pause_migration 
@locationsId='{{ locationsId }}' --required, 
@sourcesId='{{ sourcesId }}' --required, 
@migratingVmsId='{{ migratingVmsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="resume_migration">

Resumes a migration for a VM. When called on a paused migration, will start the process of uploading data and creating snapshots; when called on a completed cut-over migration, will update the migration to active state and start the process of uploading data and creating snapshots.

```sql
EXEC google.vmmigration.migrating_vms.resume_migration 
@locationsId='{{ locationsId }}' --required, 
@sourcesId='{{ sourcesId }}' --required, 
@migratingVmsId='{{ migratingVmsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="start_migration">

Starts migration for a VM. Starts the process of uploading data and creating snapshots, in replication cycles scheduled by the policy.

```sql
EXEC google.vmmigration.migrating_vms.start_migration 
@locationsId='{{ locationsId }}' --required, 
@sourcesId='{{ sourcesId }}' --required, 
@migratingVmsId='{{ migratingVmsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"migratingVm": "{{ migratingVm }}"
}'
;
```
</TabItem>
</Tabs>
