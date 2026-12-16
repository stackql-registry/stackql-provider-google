--- 
title: storage_pools
hide_title: false
hide_table_of_contents: false
keywords:
  - storage_pools
  - netapp
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the storage_pools resource in the google netapp service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>storage_pools</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="storage_pools" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.netapp.storage_pools" /></td></tr>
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
    <td>Identifier. Name of the storage pool</td>
</tr>
<tr>
    <td><CopyableCode code="activeDirectory" /></td>
    <td><code>string</code></td>
    <td>Optional. Specifies the Active Directory to be used for creating a SMB volume.</td>
</tr>
<tr>
    <td><CopyableCode code="allowAutoTiering" /></td>
    <td><code>boolean</code></td>
    <td>Optional. True if the storage pool supports Auto Tiering enabled volumes. Default is false. Auto-tiering can be enabled after storage pool creation but it can't be disabled once enabled.</td>
</tr>
<tr>
    <td><CopyableCode code="availableThroughputMibps" /></td>
    <td><code>number (double)</code></td>
    <td>Output only. Available throughput of the storage pool (in MiB/s).</td>
</tr>
<tr>
    <td><CopyableCode code="capacityGib" /></td>
    <td><code>string (int64)</code></td>
    <td>Required. Capacity in GIB of the pool</td>
</tr>
<tr>
    <td><CopyableCode code="coldTierSizeUsedGib" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. Total cold tier data rounded down to the nearest GiB used by the storage pool.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create time of the storage pool</td>
</tr>
<tr>
    <td><CopyableCode code="customPerformanceEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. True if using Independent Scaling of capacity and performance (Hyperdisk) By default set to false</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description of the storage pool</td>
</tr>
<tr>
    <td><CopyableCode code="enableHotTierAutoResize" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Flag indicating that the hot-tier threshold will be auto-increased by 10% of the hot-tier when it hits 100%. Default is true. The increment will kick in only if the new size after increment is still less than or equal to storage pool size.</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionType" /></td>
    <td><code>string</code></td>
    <td>Output only. Specifies the current pool encryption key source. (ENCRYPTION_TYPE_UNSPECIFIED, SERVICE_MANAGED, CLOUD_KMS)</td>
</tr>
<tr>
    <td><CopyableCode code="globalAccessAllowed" /></td>
    <td><code>boolean</code></td>
    <td>Deprecated. Used to allow SO pool to access AD or DNS server from other regions.</td>
</tr>
<tr>
    <td><CopyableCode code="hotTierSizeGib" /></td>
    <td><code>string (int64)</code></td>
    <td>Optional. Total hot tier capacity for the Storage Pool. It is applicable only to Flex service level. It should be less than the minimum storage pool size and cannot be more than the current storage pool size. It cannot be decreased once set.</td>
</tr>
<tr>
    <td><CopyableCode code="hotTierSizeUsedGib" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. Total hot tier data rounded down to the nearest GiB used by the storage pool.</td>
</tr>
<tr>
    <td><CopyableCode code="kmsConfig" /></td>
    <td><code>string</code></td>
    <td>Optional. Specifies the KMS config to be used for volume encryption.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels as key value pairs</td>
</tr>
<tr>
    <td><CopyableCode code="ldapEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Flag indicating if the pool is NFS LDAP enabled or not.</td>
</tr>
<tr>
    <td><CopyableCode code="mode" /></td>
    <td><code>string</code></td>
    <td>Optional. Mode of the storage pool. This field is used to control whether the user can perform ONTAP operations on the storage pool using the GCNV ONTAP Mode APIs. If not specified during creation, it defaults to `DEFAULT`. (MODE_UNSPECIFIED, DEFAULT, ONTAP)</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>Required. VPC Network name. Format: projects/&#123;project&#125;/global/networks/&#123;network&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="psaRange" /></td>
    <td><code>string</code></td>
    <td>Optional. This field is not implemented. The values provided in this field are ignored.</td>
</tr>
<tr>
    <td><CopyableCode code="qosType" /></td>
    <td><code>string</code></td>
    <td>Optional. QoS (Quality of Service) Type of the storage pool (QOS_TYPE_UNSPECIFIED, AUTO, MANUAL)</td>
</tr>
<tr>
    <td><CopyableCode code="replicaZone" /></td>
    <td><code>string</code></td>
    <td>Optional. Specifies the replica zone for regional storagePool.</td>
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
    <td><CopyableCode code="scaleType" /></td>
    <td><code>string</code></td>
    <td>Optional. The scale type of the storage pool. Defaults to `SCALE_TYPE_DEFAULT` if not specified. (SCALE_TYPE_UNSPECIFIED, SCALE_TYPE_DEFAULT, SCALE_TYPE_SCALEOUT)</td>
</tr>
<tr>
    <td><CopyableCode code="serviceLevel" /></td>
    <td><code>string</code></td>
    <td>Required. Service level of the storage pool (SERVICE_LEVEL_UNSPECIFIED, PREMIUM, EXTREME, STANDARD, FLEX)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the storage pool (STATE_UNSPECIFIED, READY, CREATING, DELETING, UPDATING, RESTORING, DISABLED, ERROR)</td>
</tr>
<tr>
    <td><CopyableCode code="stateDetails" /></td>
    <td><code>string</code></td>
    <td>Output only. State details of the storage pool</td>
</tr>
<tr>
    <td><CopyableCode code="totalIops" /></td>
    <td><code>string (int64)</code></td>
    <td>Optional. Custom Performance Total IOPS of the pool if not provided, it will be calculated based on the total_throughput_mibps</td>
</tr>
<tr>
    <td><CopyableCode code="totalThroughputMibps" /></td>
    <td><code>string (int64)</code></td>
    <td>Optional. Custom Performance Total Throughput of the pool (in MiBps)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Optional. Type of the storage pool. This field is used to control whether the pool supports `FILE` based volumes only or `UNIFIED` (both `FILE` and `BLOCK`) volumes. If not specified during creation, it defaults to `FILE`. (STORAGE_POOL_TYPE_UNSPECIFIED, FILE, UNIFIED)</td>
</tr>
<tr>
    <td><CopyableCode code="volumeCapacityGib" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. Allocated size of all volumes in GIB in the storage pool</td>
</tr>
<tr>
    <td><CopyableCode code="volumeCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Volume count of the storage pool</td>
</tr>
<tr>
    <td><CopyableCode code="zone" /></td>
    <td><code>string</code></td>
    <td>Optional. Specifies the active zone for regional storagePool.</td>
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
    <td>Identifier. Name of the storage pool</td>
</tr>
<tr>
    <td><CopyableCode code="activeDirectory" /></td>
    <td><code>string</code></td>
    <td>Optional. Specifies the Active Directory to be used for creating a SMB volume.</td>
</tr>
<tr>
    <td><CopyableCode code="allowAutoTiering" /></td>
    <td><code>boolean</code></td>
    <td>Optional. True if the storage pool supports Auto Tiering enabled volumes. Default is false. Auto-tiering can be enabled after storage pool creation but it can't be disabled once enabled.</td>
</tr>
<tr>
    <td><CopyableCode code="availableThroughputMibps" /></td>
    <td><code>number (double)</code></td>
    <td>Output only. Available throughput of the storage pool (in MiB/s).</td>
</tr>
<tr>
    <td><CopyableCode code="capacityGib" /></td>
    <td><code>string (int64)</code></td>
    <td>Required. Capacity in GIB of the pool</td>
</tr>
<tr>
    <td><CopyableCode code="coldTierSizeUsedGib" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. Total cold tier data rounded down to the nearest GiB used by the storage pool.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create time of the storage pool</td>
</tr>
<tr>
    <td><CopyableCode code="customPerformanceEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. True if using Independent Scaling of capacity and performance (Hyperdisk) By default set to false</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description of the storage pool</td>
</tr>
<tr>
    <td><CopyableCode code="enableHotTierAutoResize" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Flag indicating that the hot-tier threshold will be auto-increased by 10% of the hot-tier when it hits 100%. Default is true. The increment will kick in only if the new size after increment is still less than or equal to storage pool size.</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionType" /></td>
    <td><code>string</code></td>
    <td>Output only. Specifies the current pool encryption key source. (ENCRYPTION_TYPE_UNSPECIFIED, SERVICE_MANAGED, CLOUD_KMS)</td>
</tr>
<tr>
    <td><CopyableCode code="globalAccessAllowed" /></td>
    <td><code>boolean</code></td>
    <td>Deprecated. Used to allow SO pool to access AD or DNS server from other regions.</td>
</tr>
<tr>
    <td><CopyableCode code="hotTierSizeGib" /></td>
    <td><code>string (int64)</code></td>
    <td>Optional. Total hot tier capacity for the Storage Pool. It is applicable only to Flex service level. It should be less than the minimum storage pool size and cannot be more than the current storage pool size. It cannot be decreased once set.</td>
</tr>
<tr>
    <td><CopyableCode code="hotTierSizeUsedGib" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. Total hot tier data rounded down to the nearest GiB used by the storage pool.</td>
</tr>
<tr>
    <td><CopyableCode code="kmsConfig" /></td>
    <td><code>string</code></td>
    <td>Optional. Specifies the KMS config to be used for volume encryption.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels as key value pairs</td>
</tr>
<tr>
    <td><CopyableCode code="ldapEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Flag indicating if the pool is NFS LDAP enabled or not.</td>
</tr>
<tr>
    <td><CopyableCode code="mode" /></td>
    <td><code>string</code></td>
    <td>Optional. Mode of the storage pool. This field is used to control whether the user can perform ONTAP operations on the storage pool using the GCNV ONTAP Mode APIs. If not specified during creation, it defaults to `DEFAULT`. (MODE_UNSPECIFIED, DEFAULT, ONTAP)</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>Required. VPC Network name. Format: projects/&#123;project&#125;/global/networks/&#123;network&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="psaRange" /></td>
    <td><code>string</code></td>
    <td>Optional. This field is not implemented. The values provided in this field are ignored.</td>
</tr>
<tr>
    <td><CopyableCode code="qosType" /></td>
    <td><code>string</code></td>
    <td>Optional. QoS (Quality of Service) Type of the storage pool (QOS_TYPE_UNSPECIFIED, AUTO, MANUAL)</td>
</tr>
<tr>
    <td><CopyableCode code="replicaZone" /></td>
    <td><code>string</code></td>
    <td>Optional. Specifies the replica zone for regional storagePool.</td>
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
    <td><CopyableCode code="scaleType" /></td>
    <td><code>string</code></td>
    <td>Optional. The scale type of the storage pool. Defaults to `SCALE_TYPE_DEFAULT` if not specified. (SCALE_TYPE_UNSPECIFIED, SCALE_TYPE_DEFAULT, SCALE_TYPE_SCALEOUT)</td>
</tr>
<tr>
    <td><CopyableCode code="serviceLevel" /></td>
    <td><code>string</code></td>
    <td>Required. Service level of the storage pool (SERVICE_LEVEL_UNSPECIFIED, PREMIUM, EXTREME, STANDARD, FLEX)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the storage pool (STATE_UNSPECIFIED, READY, CREATING, DELETING, UPDATING, RESTORING, DISABLED, ERROR)</td>
</tr>
<tr>
    <td><CopyableCode code="stateDetails" /></td>
    <td><code>string</code></td>
    <td>Output only. State details of the storage pool</td>
</tr>
<tr>
    <td><CopyableCode code="totalIops" /></td>
    <td><code>string (int64)</code></td>
    <td>Optional. Custom Performance Total IOPS of the pool if not provided, it will be calculated based on the total_throughput_mibps</td>
</tr>
<tr>
    <td><CopyableCode code="totalThroughputMibps" /></td>
    <td><code>string (int64)</code></td>
    <td>Optional. Custom Performance Total Throughput of the pool (in MiBps)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Optional. Type of the storage pool. This field is used to control whether the pool supports `FILE` based volumes only or `UNIFIED` (both `FILE` and `BLOCK`) volumes. If not specified during creation, it defaults to `FILE`. (STORAGE_POOL_TYPE_UNSPECIFIED, FILE, UNIFIED)</td>
</tr>
<tr>
    <td><CopyableCode code="volumeCapacityGib" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. Allocated size of all volumes in GIB in the storage pool</td>
</tr>
<tr>
    <td><CopyableCode code="volumeCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Volume count of the storage pool</td>
</tr>
<tr>
    <td><CopyableCode code="zone" /></td>
    <td><code>string</code></td>
    <td>Optional. Specifies the active zone for regional storagePool.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-storage_pools_id"><code>storage_pools_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Returns the description of the specified storage pool by poolId.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Returns descriptions of all storage pools owned by the caller.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-storage_pool_id"><code>storage_pool_id</code></a></td>
    <td>Creates a new storage pool.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-storage_pools_id"><code>storage_pools_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the storage pool properties with the full spec</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-storage_pools_id"><code>storage_pools_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Warning! This operation will permanently delete the storage pool.</td>
</tr>
<tr>
    <td><a href="#restore_volume"><CopyableCode code="restore_volume" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-storagePoolsId"><code>storagePoolsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Restores a backup to an ONTAP-mode volume.</td>
</tr>
<tr>
    <td><a href="#switch"><CopyableCode code="switch" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-storagePoolsId"><code>storagePoolsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>This operation will switch the active/replica zone for a regional storagePool.</td>
</tr>
<tr>
    <td><a href="#validate_directory_service"><CopyableCode code="validate_directory_service" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-storagePoolsId"><code>storagePoolsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>ValidateDirectoryService does a connectivity check for a directory service policy attached to the storage pool.</td>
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
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-storagePoolsId">
    <td><CopyableCode code="storagePoolsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-storage_pools_id">
    <td><CopyableCode code="storage_pools_id" /></td>
    <td><code>string</code></td>
    <td> (wire: storagePoolsId)</td>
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
<tr id="parameter-storage_pool_id">
    <td><CopyableCode code="storage_pool_id" /></td>
    <td><code>string</code></td>
    <td> (wire: storagePoolId)</td>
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

Returns the description of the specified storage pool by poolId.

```sql
SELECT
name,
activeDirectory,
allowAutoTiering,
availableThroughputMibps,
capacityGib,
coldTierSizeUsedGib,
createTime,
customPerformanceEnabled,
description,
enableHotTierAutoResize,
encryptionType,
globalAccessAllowed,
hotTierSizeGib,
hotTierSizeUsedGib,
kmsConfig,
labels,
ldapEnabled,
mode,
network,
psaRange,
qosType,
replicaZone,
satisfiesPzi,
satisfiesPzs,
scaleType,
serviceLevel,
state,
stateDetails,
totalIops,
totalThroughputMibps,
type,
volumeCapacityGib,
volumeCount,
zone
FROM google.netapp.storage_pools
WHERE locations_id = '{{ locations_id }}' -- required
AND storage_pools_id = '{{ storage_pools_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Returns descriptions of all storage pools owned by the caller.

```sql
SELECT
name,
activeDirectory,
allowAutoTiering,
availableThroughputMibps,
capacityGib,
coldTierSizeUsedGib,
createTime,
customPerformanceEnabled,
description,
enableHotTierAutoResize,
encryptionType,
globalAccessAllowed,
hotTierSizeGib,
hotTierSizeUsedGib,
kmsConfig,
labels,
ldapEnabled,
mode,
network,
psaRange,
qosType,
replicaZone,
satisfiesPzi,
satisfiesPzs,
scaleType,
serviceLevel,
state,
stateDetails,
totalIops,
totalThroughputMibps,
type,
volumeCapacityGib,
volumeCount,
zone
FROM google.netapp.storage_pools
WHERE locations_id = '{{ locations_id }}' -- required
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

Creates a new storage pool.

```sql
INSERT INTO google.netapp.storage_pools (
data__activeDirectory,
data__allowAutoTiering,
data__capacityGib,
data__customPerformanceEnabled,
data__description,
data__enableHotTierAutoResize,
data__globalAccessAllowed,
data__hotTierSizeGib,
data__kmsConfig,
data__labels,
data__ldapEnabled,
data__mode,
data__name,
data__network,
data__psaRange,
data__qosType,
data__replicaZone,
data__scaleType,
data__serviceLevel,
data__totalIops,
data__totalThroughputMibps,
data__type,
data__zone,
locations_id,
projectsId,
storage_pool_id
)
SELECT 
'{{ activeDirectory }}',
{{ allowAutoTiering }},
'{{ capacityGib }}',
{{ customPerformanceEnabled }},
'{{ description }}',
{{ enableHotTierAutoResize }},
{{ globalAccessAllowed }},
'{{ hotTierSizeGib }}',
'{{ kmsConfig }}',
'{{ labels }}',
{{ ldapEnabled }},
'{{ mode }}',
'{{ name }}',
'{{ network }}',
'{{ psaRange }}',
'{{ qosType }}',
'{{ replicaZone }}',
'{{ scaleType }}',
'{{ serviceLevel }}',
'{{ totalIops }}',
'{{ totalThroughputMibps }}',
'{{ type }}',
'{{ zone }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ storage_pool_id }}'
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
- name: storage_pools
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the storage_pools resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the storage_pools resource.
    - name: activeDirectory
      value: "{{ activeDirectory }}"
      description: |
        Optional. Specifies the Active Directory to be used for creating a SMB volume.
    - name: allowAutoTiering
      value: {{ allowAutoTiering }}
      description: |
        Optional. True if the storage pool supports Auto Tiering enabled volumes. Default is false. Auto-tiering can be enabled after storage pool creation but it can't be disabled once enabled.
    - name: capacityGib
      value: "{{ capacityGib }}"
      description: |
        Required. Capacity in GIB of the pool
    - name: customPerformanceEnabled
      value: {{ customPerformanceEnabled }}
      description: |
        Optional. True if using Independent Scaling of capacity and performance (Hyperdisk) By default set to false
    - name: description
      value: "{{ description }}"
      description: |
        Optional. Description of the storage pool
    - name: enableHotTierAutoResize
      value: {{ enableHotTierAutoResize }}
      description: |
        Optional. Flag indicating that the hot-tier threshold will be auto-increased by 10% of the hot-tier when it hits 100%. Default is true. The increment will kick in only if the new size after increment is still less than or equal to storage pool size.
    - name: globalAccessAllowed
      value: {{ globalAccessAllowed }}
      description: |
        Deprecated. Used to allow SO pool to access AD or DNS server from other regions.
    - name: hotTierSizeGib
      value: "{{ hotTierSizeGib }}"
      description: |
        Optional. Total hot tier capacity for the Storage Pool. It is applicable only to Flex service level. It should be less than the minimum storage pool size and cannot be more than the current storage pool size. It cannot be decreased once set.
    - name: kmsConfig
      value: "{{ kmsConfig }}"
      description: |
        Optional. Specifies the KMS config to be used for volume encryption.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Labels as key value pairs
    - name: ldapEnabled
      value: {{ ldapEnabled }}
      description: |
        Optional. Flag indicating if the pool is NFS LDAP enabled or not.
    - name: mode
      value: "{{ mode }}"
      description: |
        Optional. Mode of the storage pool. This field is used to control whether the user can perform ONTAP operations on the storage pool using the GCNV ONTAP Mode APIs. If not specified during creation, it defaults to \`DEFAULT\`.
      valid_values: ['MODE_UNSPECIFIED', 'DEFAULT', 'ONTAP']
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. Name of the storage pool
    - name: network
      value: "{{ network }}"
      description: |
        Required. VPC Network name. Format: projects/{project}/global/networks/{network}
    - name: psaRange
      value: "{{ psaRange }}"
      description: |
        Optional. This field is not implemented. The values provided in this field are ignored.
    - name: qosType
      value: "{{ qosType }}"
      description: |
        Optional. QoS (Quality of Service) Type of the storage pool
      valid_values: ['QOS_TYPE_UNSPECIFIED', 'AUTO', 'MANUAL']
    - name: replicaZone
      value: "{{ replicaZone }}"
      description: |
        Optional. Specifies the replica zone for regional storagePool.
    - name: scaleType
      value: "{{ scaleType }}"
      description: |
        Optional. The scale type of the storage pool. Defaults to \`SCALE_TYPE_DEFAULT\` if not specified.
      valid_values: ['SCALE_TYPE_UNSPECIFIED', 'SCALE_TYPE_DEFAULT', 'SCALE_TYPE_SCALEOUT']
    - name: serviceLevel
      value: "{{ serviceLevel }}"
      description: |
        Required. Service level of the storage pool
      valid_values: ['SERVICE_LEVEL_UNSPECIFIED', 'PREMIUM', 'EXTREME', 'STANDARD', 'FLEX']
    - name: totalIops
      value: "{{ totalIops }}"
      description: |
        Optional. Custom Performance Total IOPS of the pool if not provided, it will be calculated based on the total_throughput_mibps
    - name: totalThroughputMibps
      value: "{{ totalThroughputMibps }}"
      description: |
        Optional. Custom Performance Total Throughput of the pool (in MiBps)
    - name: type
      value: "{{ type }}"
      description: |
        Optional. Type of the storage pool. This field is used to control whether the pool supports \`FILE\` based volumes only or \`UNIFIED\` (both \`FILE\` and \`BLOCK\`) volumes. If not specified during creation, it defaults to \`FILE\`.
      valid_values: ['STORAGE_POOL_TYPE_UNSPECIFIED', 'FILE', 'UNIFIED']
    - name: zone
      value: "{{ zone }}"
      description: |
        Optional. Specifies the active zone for regional storagePool.
    - name: storage_pool_id
      value: "{{ storage_pool_id }}"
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

Updates the storage pool properties with the full spec

```sql
UPDATE google.netapp.storage_pools
SET 
data__activeDirectory = '{{ activeDirectory }}',
data__allowAutoTiering = {{ allowAutoTiering }},
data__capacityGib = '{{ capacityGib }}',
data__customPerformanceEnabled = {{ customPerformanceEnabled }},
data__description = '{{ description }}',
data__enableHotTierAutoResize = {{ enableHotTierAutoResize }},
data__globalAccessAllowed = {{ globalAccessAllowed }},
data__hotTierSizeGib = '{{ hotTierSizeGib }}',
data__kmsConfig = '{{ kmsConfig }}',
data__labels = '{{ labels }}',
data__ldapEnabled = {{ ldapEnabled }},
data__mode = '{{ mode }}',
data__name = '{{ name }}',
data__network = '{{ network }}',
data__psaRange = '{{ psaRange }}',
data__qosType = '{{ qosType }}',
data__replicaZone = '{{ replicaZone }}',
data__scaleType = '{{ scaleType }}',
data__serviceLevel = '{{ serviceLevel }}',
data__totalIops = '{{ totalIops }}',
data__totalThroughputMibps = '{{ totalThroughputMibps }}',
data__type = '{{ type }}',
data__zone = '{{ zone }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND storage_pools_id = '{{ storage_pools_id }}' --required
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

Warning! This operation will permanently delete the storage pool.

```sql
DELETE FROM google.netapp.storage_pools
WHERE locations_id = '{{ locations_id }}' --required
AND storage_pools_id = '{{ storage_pools_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="restore_volume"
    values={[
        { label: 'restore_volume', value: 'restore_volume' },
        { label: 'switch', value: 'switch' },
        { label: 'validate_directory_service', value: 'validate_directory_service' }
    ]}
>
<TabItem value="restore_volume">

Restores a backup to an ONTAP-mode volume.

```sql
EXEC google.netapp.storage_pools.restore_volume 
@locationsId='{{ locationsId }}' --required, 
@storagePoolsId='{{ storagePoolsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"backupSource": "{{ backupSource }}", 
"ontapVolumeTarget": "{{ ontapVolumeTarget }}"
}'
;
```
</TabItem>
<TabItem value="switch">

This operation will switch the active/replica zone for a regional storagePool.

```sql
EXEC google.netapp.storage_pools.switch 
@locationsId='{{ locationsId }}' --required, 
@storagePoolsId='{{ storagePoolsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="validate_directory_service">

ValidateDirectoryService does a connectivity check for a directory service policy attached to the storage pool.

```sql
EXEC google.netapp.storage_pools.validate_directory_service 
@locationsId='{{ locationsId }}' --required, 
@storagePoolsId='{{ storagePoolsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"directoryServiceType": "{{ directoryServiceType }}"
}'
;
```
</TabItem>
</Tabs>
