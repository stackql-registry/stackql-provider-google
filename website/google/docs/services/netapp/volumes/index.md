--- 
title: volumes
hide_title: false
hide_table_of_contents: false
keywords:
  - volumes
  - netapp
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the volumes resource in the google netapp service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>volumes</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="volumes" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.netapp.volumes" /></td></tr>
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
    <td>Identifier. Name of the volume</td>
</tr>
<tr>
    <td><CopyableCode code="activeDirectory" /></td>
    <td><code>string</code></td>
    <td>Output only. Specifies the ActiveDirectory name of a SMB volume.</td>
</tr>
<tr>
    <td><CopyableCode code="backupConfig" /></td>
    <td><code>object</code></td>
    <td>BackupConfig of the volume. (id: BackupConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="blockDevices" /></td>
    <td><code>array</code></td>
    <td>Optional. Block devices for the volume. Currently, only one block device is permitted per Volume.</td>
</tr>
<tr>
    <td><CopyableCode code="cacheParameters" /></td>
    <td><code>object</code></td>
    <td>Optional. Cache parameters for the volume. (id: CacheParameters)</td>
</tr>
<tr>
    <td><CopyableCode code="capacityGib" /></td>
    <td><code>string (int64)</code></td>
    <td>Required. Capacity in GIB of the volume</td>
</tr>
<tr>
    <td><CopyableCode code="cloneDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. If this volume is a clone, this field contains details about the clone. (id: CloneDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="coldTierSizeGib" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. Size of the volume cold tier data rounded down to the nearest GiB.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create time of the volume</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description of the volume</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionType" /></td>
    <td><code>string</code></td>
    <td>Output only. Specified the current volume encryption key source. (ENCRYPTION_TYPE_UNSPECIFIED, SERVICE_MANAGED, CLOUD_KMS)</td>
</tr>
<tr>
    <td><CopyableCode code="exportPolicy" /></td>
    <td><code>object</code></td>
    <td>Optional. Export policy of the volume (id: ExportPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="hasReplication" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Indicates whether the volume is part of a replication relationship.</td>
</tr>
<tr>
    <td><CopyableCode code="hotTierSizeUsedGib" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. Total hot tier data rounded down to the nearest GiB used by the Volume. This field is only used for flex Service Level</td>
</tr>
<tr>
    <td><CopyableCode code="hybridReplicationParameters" /></td>
    <td><code>object</code></td>
    <td>Optional. The Hybrid Replication parameters for the volume. (id: HybridReplicationParameters)</td>
</tr>
<tr>
    <td><CopyableCode code="kerberosEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Flag indicating if the volume is a kerberos volume or not, export policy rules control kerberos security modes (krb5, krb5i, krb5p).</td>
</tr>
<tr>
    <td><CopyableCode code="kmsConfig" /></td>
    <td><code>string</code></td>
    <td>Output only. Specifies the KMS config to be used for volume encryption.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels as key value pairs</td>
</tr>
<tr>
    <td><CopyableCode code="largeCapacity" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Flag indicating if the volume will be a large capacity volume or a regular volume. This field is used for legacy FILE pools. For Unified pools, use the `large_capacity_config` field instead. This field and `large_capacity_config` are mutually exclusive.</td>
</tr>
<tr>
    <td><CopyableCode code="largeCapacityConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Large capacity config for the volume. Enables and configures large capacity for volumes in Unified pools with File protocols. Not applicable for Block protocols in Unified pools. This field and the legacy `large_capacity` boolean field are mutually exclusive. (id: LargeCapacityConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="ldapEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Flag indicating if the volume is NFS LDAP enabled or not.</td>
</tr>
<tr>
    <td><CopyableCode code="mountOptions" /></td>
    <td><code>array</code></td>
    <td>Output only. Mount options of this volume</td>
</tr>
<tr>
    <td><CopyableCode code="multipleEndpoints" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Flag indicating if the volume will have an IP address per node for volumes supporting multiple IP endpoints. Only the volume with large_capacity will be allowed to have multiple endpoints.</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>Output only. VPC Network name. Format: projects/&#123;project&#125;/global/networks/&#123;network&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="protocols" /></td>
    <td><code>array</code></td>
    <td>Required. Protocols required for the volume</td>
</tr>
<tr>
    <td><CopyableCode code="psaRange" /></td>
    <td><code>string</code></td>
    <td>Output only. This field is not implemented. The values provided in this field are ignored.</td>
</tr>
<tr>
    <td><CopyableCode code="replicaZone" /></td>
    <td><code>string</code></td>
    <td>Output only. Specifies the replica zone for regional volume.</td>
</tr>
<tr>
    <td><CopyableCode code="restoreParameters" /></td>
    <td><code>object</code></td>
    <td>Optional. Specifies the source of the volume to be created from. (id: RestoreParameters)</td>
</tr>
<tr>
    <td><CopyableCode code="restrictedActions" /></td>
    <td><code>array</code></td>
    <td>Optional. List of actions that are restricted on this volume.</td>
</tr>
<tr>
    <td><CopyableCode code="securityStyle" /></td>
    <td><code>string</code></td>
    <td>Optional. Security Style of the Volume (SECURITY_STYLE_UNSPECIFIED, NTFS, UNIX)</td>
</tr>
<tr>
    <td><CopyableCode code="serviceLevel" /></td>
    <td><code>string</code></td>
    <td>Output only. Service level of the volume (SERVICE_LEVEL_UNSPECIFIED, PREMIUM, EXTREME, STANDARD, FLEX)</td>
</tr>
<tr>
    <td><CopyableCode code="shareName" /></td>
    <td><code>string</code></td>
    <td>Required. Share name of the volume</td>
</tr>
<tr>
    <td><CopyableCode code="smbSettings" /></td>
    <td><code>array</code></td>
    <td>Optional. SMB share settings for the volume.</td>
</tr>
<tr>
    <td><CopyableCode code="snapReserve" /></td>
    <td><code>number (double)</code></td>
    <td>Optional. Snap_reserve specifies percentage of volume storage reserved for snapshot storage. Default is 0 percent.</td>
</tr>
<tr>
    <td><CopyableCode code="snapshotDirectory" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Snapshot_directory if enabled (true) the volume will contain a read-only .snapshot directory which provides access to each of the volume's snapshots.</td>
</tr>
<tr>
    <td><CopyableCode code="snapshotPolicy" /></td>
    <td><code>object</code></td>
    <td>Optional. SnapshotPolicy for a volume. (id: SnapshotPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the volume (STATE_UNSPECIFIED, READY, CREATING, DELETING, UPDATING, RESTORING, DISABLED, ERROR, PREPARING, READ_ONLY)</td>
</tr>
<tr>
    <td><CopyableCode code="stateDetails" /></td>
    <td><code>string</code></td>
    <td>Output only. State details of the volume</td>
</tr>
<tr>
    <td><CopyableCode code="storagePool" /></td>
    <td><code>string</code></td>
    <td>Required. StoragePool name of the volume</td>
</tr>
<tr>
    <td><CopyableCode code="throughputMibps" /></td>
    <td><code>number (double)</code></td>
    <td>Optional. Throughput of the volume (in MiB/s)</td>
</tr>
<tr>
    <td><CopyableCode code="tieringPolicy" /></td>
    <td><code>object</code></td>
    <td>Tiering policy for the volume. (id: TieringPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="unixPermissions" /></td>
    <td><code>string</code></td>
    <td>Optional. Default unix style permission (e.g. 777) the mount point will be created with. Applicable for NFS protocol types only.</td>
</tr>
<tr>
    <td><CopyableCode code="usedGib" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. Used capacity in GIB of the volume. This is computed periodically and it does not represent the realtime usage.</td>
</tr>
<tr>
    <td><CopyableCode code="zone" /></td>
    <td><code>string</code></td>
    <td>Output only. Specifies the active zone for regional volume.</td>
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
    <td>Identifier. Name of the volume</td>
</tr>
<tr>
    <td><CopyableCode code="activeDirectory" /></td>
    <td><code>string</code></td>
    <td>Output only. Specifies the ActiveDirectory name of a SMB volume.</td>
</tr>
<tr>
    <td><CopyableCode code="backupConfig" /></td>
    <td><code>object</code></td>
    <td>BackupConfig of the volume. (id: BackupConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="blockDevices" /></td>
    <td><code>array</code></td>
    <td>Optional. Block devices for the volume. Currently, only one block device is permitted per Volume.</td>
</tr>
<tr>
    <td><CopyableCode code="cacheParameters" /></td>
    <td><code>object</code></td>
    <td>Optional. Cache parameters for the volume. (id: CacheParameters)</td>
</tr>
<tr>
    <td><CopyableCode code="capacityGib" /></td>
    <td><code>string (int64)</code></td>
    <td>Required. Capacity in GIB of the volume</td>
</tr>
<tr>
    <td><CopyableCode code="cloneDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. If this volume is a clone, this field contains details about the clone. (id: CloneDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="coldTierSizeGib" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. Size of the volume cold tier data rounded down to the nearest GiB.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create time of the volume</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description of the volume</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionType" /></td>
    <td><code>string</code></td>
    <td>Output only. Specified the current volume encryption key source. (ENCRYPTION_TYPE_UNSPECIFIED, SERVICE_MANAGED, CLOUD_KMS)</td>
</tr>
<tr>
    <td><CopyableCode code="exportPolicy" /></td>
    <td><code>object</code></td>
    <td>Optional. Export policy of the volume (id: ExportPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="hasReplication" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Indicates whether the volume is part of a replication relationship.</td>
</tr>
<tr>
    <td><CopyableCode code="hotTierSizeUsedGib" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. Total hot tier data rounded down to the nearest GiB used by the Volume. This field is only used for flex Service Level</td>
</tr>
<tr>
    <td><CopyableCode code="hybridReplicationParameters" /></td>
    <td><code>object</code></td>
    <td>Optional. The Hybrid Replication parameters for the volume. (id: HybridReplicationParameters)</td>
</tr>
<tr>
    <td><CopyableCode code="kerberosEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Flag indicating if the volume is a kerberos volume or not, export policy rules control kerberos security modes (krb5, krb5i, krb5p).</td>
</tr>
<tr>
    <td><CopyableCode code="kmsConfig" /></td>
    <td><code>string</code></td>
    <td>Output only. Specifies the KMS config to be used for volume encryption.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels as key value pairs</td>
</tr>
<tr>
    <td><CopyableCode code="largeCapacity" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Flag indicating if the volume will be a large capacity volume or a regular volume. This field is used for legacy FILE pools. For Unified pools, use the `large_capacity_config` field instead. This field and `large_capacity_config` are mutually exclusive.</td>
</tr>
<tr>
    <td><CopyableCode code="largeCapacityConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Large capacity config for the volume. Enables and configures large capacity for volumes in Unified pools with File protocols. Not applicable for Block protocols in Unified pools. This field and the legacy `large_capacity` boolean field are mutually exclusive. (id: LargeCapacityConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="ldapEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Flag indicating if the volume is NFS LDAP enabled or not.</td>
</tr>
<tr>
    <td><CopyableCode code="mountOptions" /></td>
    <td><code>array</code></td>
    <td>Output only. Mount options of this volume</td>
</tr>
<tr>
    <td><CopyableCode code="multipleEndpoints" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Flag indicating if the volume will have an IP address per node for volumes supporting multiple IP endpoints. Only the volume with large_capacity will be allowed to have multiple endpoints.</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>Output only. VPC Network name. Format: projects/&#123;project&#125;/global/networks/&#123;network&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="protocols" /></td>
    <td><code>array</code></td>
    <td>Required. Protocols required for the volume</td>
</tr>
<tr>
    <td><CopyableCode code="psaRange" /></td>
    <td><code>string</code></td>
    <td>Output only. This field is not implemented. The values provided in this field are ignored.</td>
</tr>
<tr>
    <td><CopyableCode code="replicaZone" /></td>
    <td><code>string</code></td>
    <td>Output only. Specifies the replica zone for regional volume.</td>
</tr>
<tr>
    <td><CopyableCode code="restoreParameters" /></td>
    <td><code>object</code></td>
    <td>Optional. Specifies the source of the volume to be created from. (id: RestoreParameters)</td>
</tr>
<tr>
    <td><CopyableCode code="restrictedActions" /></td>
    <td><code>array</code></td>
    <td>Optional. List of actions that are restricted on this volume.</td>
</tr>
<tr>
    <td><CopyableCode code="securityStyle" /></td>
    <td><code>string</code></td>
    <td>Optional. Security Style of the Volume (SECURITY_STYLE_UNSPECIFIED, NTFS, UNIX)</td>
</tr>
<tr>
    <td><CopyableCode code="serviceLevel" /></td>
    <td><code>string</code></td>
    <td>Output only. Service level of the volume (SERVICE_LEVEL_UNSPECIFIED, PREMIUM, EXTREME, STANDARD, FLEX)</td>
</tr>
<tr>
    <td><CopyableCode code="shareName" /></td>
    <td><code>string</code></td>
    <td>Required. Share name of the volume</td>
</tr>
<tr>
    <td><CopyableCode code="smbSettings" /></td>
    <td><code>array</code></td>
    <td>Optional. SMB share settings for the volume.</td>
</tr>
<tr>
    <td><CopyableCode code="snapReserve" /></td>
    <td><code>number (double)</code></td>
    <td>Optional. Snap_reserve specifies percentage of volume storage reserved for snapshot storage. Default is 0 percent.</td>
</tr>
<tr>
    <td><CopyableCode code="snapshotDirectory" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Snapshot_directory if enabled (true) the volume will contain a read-only .snapshot directory which provides access to each of the volume's snapshots.</td>
</tr>
<tr>
    <td><CopyableCode code="snapshotPolicy" /></td>
    <td><code>object</code></td>
    <td>Optional. SnapshotPolicy for a volume. (id: SnapshotPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the volume (STATE_UNSPECIFIED, READY, CREATING, DELETING, UPDATING, RESTORING, DISABLED, ERROR, PREPARING, READ_ONLY)</td>
</tr>
<tr>
    <td><CopyableCode code="stateDetails" /></td>
    <td><code>string</code></td>
    <td>Output only. State details of the volume</td>
</tr>
<tr>
    <td><CopyableCode code="storagePool" /></td>
    <td><code>string</code></td>
    <td>Required. StoragePool name of the volume</td>
</tr>
<tr>
    <td><CopyableCode code="throughputMibps" /></td>
    <td><code>number (double)</code></td>
    <td>Optional. Throughput of the volume (in MiB/s)</td>
</tr>
<tr>
    <td><CopyableCode code="tieringPolicy" /></td>
    <td><code>object</code></td>
    <td>Tiering policy for the volume. (id: TieringPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="unixPermissions" /></td>
    <td><code>string</code></td>
    <td>Optional. Default unix style permission (e.g. 777) the mount point will be created with. Applicable for NFS protocol types only.</td>
</tr>
<tr>
    <td><CopyableCode code="usedGib" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. Used capacity in GIB of the volume. This is computed periodically and it does not represent the realtime usage.</td>
</tr>
<tr>
    <td><CopyableCode code="zone" /></td>
    <td><code>string</code></td>
    <td>Output only. Specifies the active zone for regional volume.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-volumes_id"><code>volumes_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single Volume.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists Volumes in a given project.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-volume_id"><code>volume_id</code></a></td>
    <td>Creates a new Volume in a given project and location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-volumes_id"><code>volumes_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the parameters of a single Volume.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-volumes_id"><code>volumes_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-force"><code>force</code></a></td>
    <td>Deletes a single Volume.</td>
</tr>
<tr>
    <td><a href="#establish_peering"><CopyableCode code="establish_peering" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-volumesId"><code>volumesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Establish volume peering. This is used to establish cluster and svm peerings between the GCNV and OnPrem clusters.</td>
</tr>
<tr>
    <td><a href="#restore"><CopyableCode code="restore" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-volumesId"><code>volumesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Restore files from a backup to a volume.</td>
</tr>
<tr>
    <td><a href="#revert"><CopyableCode code="revert" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-volumesId"><code>volumesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Revert an existing volume to a specified snapshot. Warning! This operation will permanently revert all changes made after the snapshot was created.</td>
</tr>
<tr>
    <td><a href="#start_split"><CopyableCode code="start_split" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-volumesId"><code>volumesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Splits a clone volume from its source volume. This operation will only work for volumes which have clone_details set(clones). For volumes that are not clones, this operation will return an error.</td>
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
<tr id="parameter-volumesId">
    <td><CopyableCode code="volumesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-volumes_id">
    <td><CopyableCode code="volumes_id" /></td>
    <td><code>string</code></td>
    <td> (wire: volumesId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-force">
    <td><CopyableCode code="force" /></td>
    <td><code>boolean</code></td>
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
<tr id="parameter-volume_id">
    <td><CopyableCode code="volume_id" /></td>
    <td><code>string</code></td>
    <td> (wire: volumeId)</td>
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

Gets details of a single Volume.

```sql
SELECT
name,
activeDirectory,
backupConfig,
blockDevices,
cacheParameters,
capacityGib,
cloneDetails,
coldTierSizeGib,
createTime,
description,
encryptionType,
exportPolicy,
hasReplication,
hotTierSizeUsedGib,
hybridReplicationParameters,
kerberosEnabled,
kmsConfig,
labels,
largeCapacity,
largeCapacityConfig,
ldapEnabled,
mountOptions,
multipleEndpoints,
network,
protocols,
psaRange,
replicaZone,
restoreParameters,
restrictedActions,
securityStyle,
serviceLevel,
shareName,
smbSettings,
snapReserve,
snapshotDirectory,
snapshotPolicy,
state,
stateDetails,
storagePool,
throughputMibps,
tieringPolicy,
unixPermissions,
usedGib,
zone
FROM google.netapp.volumes
WHERE locations_id = '{{ locations_id }}' -- required
AND volumes_id = '{{ volumes_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists Volumes in a given project.

```sql
SELECT
name,
activeDirectory,
backupConfig,
blockDevices,
cacheParameters,
capacityGib,
cloneDetails,
coldTierSizeGib,
createTime,
description,
encryptionType,
exportPolicy,
hasReplication,
hotTierSizeUsedGib,
hybridReplicationParameters,
kerberosEnabled,
kmsConfig,
labels,
largeCapacity,
largeCapacityConfig,
ldapEnabled,
mountOptions,
multipleEndpoints,
network,
protocols,
psaRange,
replicaZone,
restoreParameters,
restrictedActions,
securityStyle,
serviceLevel,
shareName,
smbSettings,
snapReserve,
snapshotDirectory,
snapshotPolicy,
state,
stateDetails,
storagePool,
throughputMibps,
tieringPolicy,
unixPermissions,
usedGib,
zone
FROM google.netapp.volumes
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

Creates a new Volume in a given project and location.

```sql
INSERT INTO google.netapp.volumes (
data__backupConfig,
data__blockDevices,
data__cacheParameters,
data__capacityGib,
data__description,
data__exportPolicy,
data__hybridReplicationParameters,
data__kerberosEnabled,
data__labels,
data__largeCapacity,
data__largeCapacityConfig,
data__multipleEndpoints,
data__name,
data__protocols,
data__restoreParameters,
data__restrictedActions,
data__securityStyle,
data__shareName,
data__smbSettings,
data__snapReserve,
data__snapshotDirectory,
data__snapshotPolicy,
data__storagePool,
data__throughputMibps,
data__tieringPolicy,
data__unixPermissions,
locations_id,
projectsId,
volume_id
)
SELECT 
'{{ backupConfig }}',
'{{ blockDevices }}',
'{{ cacheParameters }}',
'{{ capacityGib }}',
'{{ description }}',
'{{ exportPolicy }}',
'{{ hybridReplicationParameters }}',
{{ kerberosEnabled }},
'{{ labels }}',
{{ largeCapacity }},
'{{ largeCapacityConfig }}',
{{ multipleEndpoints }},
'{{ name }}',
'{{ protocols }}',
'{{ restoreParameters }}',
'{{ restrictedActions }}',
'{{ securityStyle }}',
'{{ shareName }}',
'{{ smbSettings }}',
{{ snapReserve }},
{{ snapshotDirectory }},
'{{ snapshotPolicy }}',
'{{ storagePool }}',
{{ throughputMibps }},
'{{ tieringPolicy }}',
'{{ unixPermissions }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ volume_id }}'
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
- name: volumes
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the volumes resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the volumes resource.
    - name: backupConfig
      description: |
        BackupConfig of the volume.
      value:
        backupChainBytes: "{{ backupChainBytes }}"
        backupPolicies:
          - "{{ backupPolicies }}"
        backupVault: "{{ backupVault }}"
        scheduledBackupEnabled: {{ scheduledBackupEnabled }}
    - name: blockDevices
      description: |
        Optional. Block devices for the volume. Currently, only one block device is permitted per Volume.
      value:
        - hostGroups: "{{ hostGroups }}"
          identifier: "{{ identifier }}"
          name: "{{ name }}"
          osType: "{{ osType }}"
          sizeGib: "{{ sizeGib }}"
    - name: cacheParameters
      description: |
        Optional. Cache parameters for the volume.
      value:
        cacheConfig:
          cachePrePopulate:
            excludePathList:
              - "{{ excludePathList }}"
            pathList:
              - "{{ pathList }}"
            recursion: {{ recursion }}
          cachePrePopulateState: "{{ cachePrePopulateState }}"
          cifsChangeNotifyEnabled: {{ cifsChangeNotifyEnabled }}
          writebackEnabled: {{ writebackEnabled }}
        cacheState: "{{ cacheState }}"
        command: "{{ command }}"
        enableGlobalFileLock: {{ enableGlobalFileLock }}
        passphrase: "{{ passphrase }}"
        peerClusterName: "{{ peerClusterName }}"
        peerIpAddresses:
          - "{{ peerIpAddresses }}"
        peerSvmName: "{{ peerSvmName }}"
        peerVolumeName: "{{ peerVolumeName }}"
        peeringCommandExpiryTime: "{{ peeringCommandExpiryTime }}"
        stateDetails: "{{ stateDetails }}"
    - name: capacityGib
      value: "{{ capacityGib }}"
      description: |
        Required. Capacity in GIB of the volume
    - name: description
      value: "{{ description }}"
      description: |
        Optional. Description of the volume
    - name: exportPolicy
      description: |
        Optional. Export policy of the volume
      value:
        rules:
          - accessType: "{{ accessType }}"
            allowedClients: "{{ allowedClients }}"
            anonUid: "{{ anonUid }}"
            hasRootAccess: "{{ hasRootAccess }}"
            kerberos5ReadOnly: {{ kerberos5ReadOnly }}
            kerberos5ReadWrite: {{ kerberos5ReadWrite }}
            kerberos5iReadOnly: {{ kerberos5iReadOnly }}
            kerberos5iReadWrite: {{ kerberos5iReadWrite }}
            kerberos5pReadOnly: {{ kerberos5pReadOnly }}
            kerberos5pReadWrite: {{ kerberos5pReadWrite }}
            nfsv3: {{ nfsv3 }}
            nfsv4: {{ nfsv4 }}
            squashMode: "{{ squashMode }}"
    - name: hybridReplicationParameters
      description: |
        Optional. The Hybrid Replication parameters for the volume.
      value:
        clusterLocation: "{{ clusterLocation }}"
        description: "{{ description }}"
        hybridReplicationType: "{{ hybridReplicationType }}"
        labels: "{{ labels }}"
        largeVolumeConstituentCount: {{ largeVolumeConstituentCount }}
        peerClusterName: "{{ peerClusterName }}"
        peerIpAddresses:
          - "{{ peerIpAddresses }}"
        peerSvmName: "{{ peerSvmName }}"
        peerVolumeName: "{{ peerVolumeName }}"
        replication: "{{ replication }}"
        replicationSchedule: "{{ replicationSchedule }}"
    - name: kerberosEnabled
      value: {{ kerberosEnabled }}
      description: |
        Optional. Flag indicating if the volume is a kerberos volume or not, export policy rules control kerberos security modes (krb5, krb5i, krb5p).
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Labels as key value pairs
    - name: largeCapacity
      value: {{ largeCapacity }}
      description: |
        Optional. Flag indicating if the volume will be a large capacity volume or a regular volume. This field is used for legacy FILE pools. For Unified pools, use the \`large_capacity_config\` field instead. This field and \`large_capacity_config\` are mutually exclusive.
    - name: largeCapacityConfig
      description: |
        Optional. Large capacity config for the volume. Enables and configures large capacity for volumes in Unified pools with File protocols. Not applicable for Block protocols in Unified pools. This field and the legacy \`large_capacity\` boolean field are mutually exclusive.
      value:
        constituentCount: {{ constituentCount }}
    - name: multipleEndpoints
      value: {{ multipleEndpoints }}
      description: |
        Optional. Flag indicating if the volume will have an IP address per node for volumes supporting multiple IP endpoints. Only the volume with large_capacity will be allowed to have multiple endpoints.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. Name of the volume
    - name: protocols
      value:
        - "{{ protocols }}"
      description: |
        Required. Protocols required for the volume
    - name: restoreParameters
      description: |
        Optional. Specifies the source of the volume to be created from.
      value:
        sourceBackup: "{{ sourceBackup }}"
        sourceSnapshot: "{{ sourceSnapshot }}"
    - name: restrictedActions
      value:
        - "{{ restrictedActions }}"
      description: |
        Optional. List of actions that are restricted on this volume.
    - name: securityStyle
      value: "{{ securityStyle }}"
      description: |
        Optional. Security Style of the Volume
      valid_values: ['SECURITY_STYLE_UNSPECIFIED', 'NTFS', 'UNIX']
    - name: shareName
      value: "{{ shareName }}"
      description: |
        Required. Share name of the volume
    - name: smbSettings
      value:
        - "{{ smbSettings }}"
      description: |
        Optional. SMB share settings for the volume.
    - name: snapReserve
      value: {{ snapReserve }}
      description: |
        Optional. Snap_reserve specifies percentage of volume storage reserved for snapshot storage. Default is 0 percent.
    - name: snapshotDirectory
      value: {{ snapshotDirectory }}
      description: |
        Optional. Snapshot_directory if enabled (true) the volume will contain a read-only .snapshot directory which provides access to each of the volume's snapshots.
    - name: snapshotPolicy
      description: |
        Optional. SnapshotPolicy for a volume.
      value:
        dailySchedule:
          hour: {{ hour }}
          minute: {{ minute }}
          snapshotsToKeep: {{ snapshotsToKeep }}
        enabled: {{ enabled }}
        hourlySchedule:
          minute: {{ minute }}
          snapshotsToKeep: {{ snapshotsToKeep }}
        monthlySchedule:
          daysOfMonth: "{{ daysOfMonth }}"
          hour: {{ hour }}
          minute: {{ minute }}
          snapshotsToKeep: {{ snapshotsToKeep }}
        weeklySchedule:
          day: "{{ day }}"
          hour: {{ hour }}
          minute: {{ minute }}
          snapshotsToKeep: {{ snapshotsToKeep }}
    - name: storagePool
      value: "{{ storagePool }}"
      description: |
        Required. StoragePool name of the volume
    - name: throughputMibps
      value: {{ throughputMibps }}
      description: |
        Optional. Throughput of the volume (in MiB/s)
    - name: tieringPolicy
      description: |
        Tiering policy for the volume.
      value:
        coolingThresholdDays: {{ coolingThresholdDays }}
        hotTierBypassModeEnabled: {{ hotTierBypassModeEnabled }}
        tierAction: "{{ tierAction }}"
    - name: unixPermissions
      value: "{{ unixPermissions }}"
      description: |
        Optional. Default unix style permission (e.g. 777) the mount point will be created with. Applicable for NFS protocol types only.
    - name: volume_id
      value: "{{ volume_id }}"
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

Updates the parameters of a single Volume.

```sql
UPDATE google.netapp.volumes
SET 
data__backupConfig = '{{ backupConfig }}',
data__blockDevices = '{{ blockDevices }}',
data__cacheParameters = '{{ cacheParameters }}',
data__capacityGib = '{{ capacityGib }}',
data__description = '{{ description }}',
data__exportPolicy = '{{ exportPolicy }}',
data__hybridReplicationParameters = '{{ hybridReplicationParameters }}',
data__kerberosEnabled = {{ kerberosEnabled }},
data__labels = '{{ labels }}',
data__largeCapacity = {{ largeCapacity }},
data__largeCapacityConfig = '{{ largeCapacityConfig }}',
data__multipleEndpoints = {{ multipleEndpoints }},
data__name = '{{ name }}',
data__protocols = '{{ protocols }}',
data__restoreParameters = '{{ restoreParameters }}',
data__restrictedActions = '{{ restrictedActions }}',
data__securityStyle = '{{ securityStyle }}',
data__shareName = '{{ shareName }}',
data__smbSettings = '{{ smbSettings }}',
data__snapReserve = {{ snapReserve }},
data__snapshotDirectory = {{ snapshotDirectory }},
data__snapshotPolicy = '{{ snapshotPolicy }}',
data__storagePool = '{{ storagePool }}',
data__throughputMibps = {{ throughputMibps }},
data__tieringPolicy = '{{ tieringPolicy }}',
data__unixPermissions = '{{ unixPermissions }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND volumes_id = '{{ volumes_id }}' --required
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

Deletes a single Volume.

```sql
DELETE FROM google.netapp.volumes
WHERE locations_id = '{{ locations_id }}' --required
AND volumes_id = '{{ volumes_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND force = '{{ force }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="establish_peering"
    values={[
        { label: 'establish_peering', value: 'establish_peering' },
        { label: 'restore', value: 'restore' },
        { label: 'revert', value: 'revert' },
        { label: 'start_split', value: 'start_split' }
    ]}
>
<TabItem value="establish_peering">

Establish volume peering. This is used to establish cluster and svm peerings between the GCNV and OnPrem clusters.

```sql
EXEC google.netapp.volumes.establish_peering 
@locationsId='{{ locationsId }}' --required, 
@volumesId='{{ volumesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"peerClusterName": "{{ peerClusterName }}", 
"peerIpAddresses": "{{ peerIpAddresses }}", 
"peerSvmName": "{{ peerSvmName }}", 
"peerVolumeName": "{{ peerVolumeName }}"
}'
;
```
</TabItem>
<TabItem value="restore">

Restore files from a backup to a volume.

```sql
EXEC google.netapp.volumes.restore 
@locationsId='{{ locationsId }}' --required, 
@volumesId='{{ volumesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"backup": "{{ backup }}", 
"fileList": "{{ fileList }}", 
"restoreDestinationPath": "{{ restoreDestinationPath }}"
}'
;
```
</TabItem>
<TabItem value="revert">

Revert an existing volume to a specified snapshot. Warning! This operation will permanently revert all changes made after the snapshot was created.

```sql
EXEC google.netapp.volumes.revert 
@locationsId='{{ locationsId }}' --required, 
@volumesId='{{ volumesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"snapshotId": "{{ snapshotId }}"
}'
;
```
</TabItem>
<TabItem value="start_split">

Splits a clone volume from its source volume. This operation will only work for volumes which have clone_details set(clones). For volumes that are not clones, this operation will return an error.

```sql
EXEC google.netapp.volumes.start_split 
@locationsId='{{ locationsId }}' --required, 
@volumesId='{{ volumesId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
