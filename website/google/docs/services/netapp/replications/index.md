--- 
title: replications
hide_title: false
hide_table_of_contents: false
keywords:
  - replications
  - netapp
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the replications resource in the google netapp service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>replications</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="replications" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.netapp.replications" /></td></tr>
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
    <td>Identifier. The resource name of the Replication. Format: `projects/&#123;project_id&#125;/locations/&#123;location&#125;/volumes/&#123;volume_id&#125;/replications/&#123;replication_id&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="clusterLocation" /></td>
    <td><code>string</code></td>
    <td>Optional. Location of the user cluster.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Replication create time.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>A description about this replication relationship.</td>
</tr>
<tr>
    <td><CopyableCode code="destinationVolume" /></td>
    <td><code>string</code></td>
    <td>Output only. Full name of destination volume resource. Example : "projects/&#123;project&#125;/locations/&#123;location&#125;/volumes/&#123;volume_id&#125;"</td>
</tr>
<tr>
    <td><CopyableCode code="destinationVolumeParameters" /></td>
    <td><code>object</code></td>
    <td>Required. Input only. Destination volume parameters (id: DestinationVolumeParameters)</td>
</tr>
<tr>
    <td><CopyableCode code="healthy" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Condition of the relationship. Can be one of the following: - true: The replication relationship is healthy. It has not missed the most recent scheduled transfer. - false: The replication relationship is not healthy. It has missed the most recent scheduled transfer.</td>
</tr>
<tr>
    <td><CopyableCode code="hybridPeeringDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. Hybrid peering details. (id: HybridPeeringDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="hybridReplicationType" /></td>
    <td><code>string</code></td>
    <td>Output only. Type of the hybrid replication. (HYBRID_REPLICATION_TYPE_UNSPECIFIED, MIGRATION, CONTINUOUS_REPLICATION, ONPREM_REPLICATION, REVERSE_ONPREM_REPLICATION)</td>
</tr>
<tr>
    <td><CopyableCode code="hybridReplicationUserCommands" /></td>
    <td><code>object</code></td>
    <td>Output only. Copy pastable snapmirror commands to be executed on onprem cluster by the customer. (id: UserCommands)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Resource labels to represent user provided metadata.</td>
</tr>
<tr>
    <td><CopyableCode code="mirrorState" /></td>
    <td><code>string</code></td>
    <td>Output only. Indicates the state of mirroring. (MIRROR_STATE_UNSPECIFIED, PREPARING, MIRRORED, STOPPED, TRANSFERRING, BASELINE_TRANSFERRING, ABORTED, EXTERNALLY_MANAGED, PENDING_PEERING)</td>
</tr>
<tr>
    <td><CopyableCode code="replicationSchedule" /></td>
    <td><code>string</code></td>
    <td>Required. Indicates the schedule for replication. (REPLICATION_SCHEDULE_UNSPECIFIED, EVERY_10_MINUTES, HOURLY, DAILY)</td>
</tr>
<tr>
    <td><CopyableCode code="role" /></td>
    <td><code>string</code></td>
    <td>Output only. Indicates whether this points to source or destination. (REPLICATION_ROLE_UNSPECIFIED, SOURCE, DESTINATION)</td>
</tr>
<tr>
    <td><CopyableCode code="sourceVolume" /></td>
    <td><code>string</code></td>
    <td>Output only. Full name of source volume resource. Example : "projects/&#123;project&#125;/locations/&#123;location&#125;/volumes/&#123;volume_id&#125;"</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the replication. (STATE_UNSPECIFIED, CREATING, READY, UPDATING, DELETING, ERROR, PENDING_CLUSTER_PEERING, PENDING_SVM_PEERING, PENDING_REMOTE_RESYNC, EXTERNALLY_MANAGED_REPLICATION)</td>
</tr>
<tr>
    <td><CopyableCode code="stateDetails" /></td>
    <td><code>string</code></td>
    <td>Output only. State details of the replication.</td>
</tr>
<tr>
    <td><CopyableCode code="transferStats" /></td>
    <td><code>object</code></td>
    <td>Output only. Replication transfer statistics. (id: TransferStats)</td>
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
    <td>Identifier. The resource name of the Replication. Format: `projects/&#123;project_id&#125;/locations/&#123;location&#125;/volumes/&#123;volume_id&#125;/replications/&#123;replication_id&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="clusterLocation" /></td>
    <td><code>string</code></td>
    <td>Optional. Location of the user cluster.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Replication create time.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>A description about this replication relationship.</td>
</tr>
<tr>
    <td><CopyableCode code="destinationVolume" /></td>
    <td><code>string</code></td>
    <td>Output only. Full name of destination volume resource. Example : "projects/&#123;project&#125;/locations/&#123;location&#125;/volumes/&#123;volume_id&#125;"</td>
</tr>
<tr>
    <td><CopyableCode code="destinationVolumeParameters" /></td>
    <td><code>object</code></td>
    <td>Required. Input only. Destination volume parameters (id: DestinationVolumeParameters)</td>
</tr>
<tr>
    <td><CopyableCode code="healthy" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Condition of the relationship. Can be one of the following: - true: The replication relationship is healthy. It has not missed the most recent scheduled transfer. - false: The replication relationship is not healthy. It has missed the most recent scheduled transfer.</td>
</tr>
<tr>
    <td><CopyableCode code="hybridPeeringDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. Hybrid peering details. (id: HybridPeeringDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="hybridReplicationType" /></td>
    <td><code>string</code></td>
    <td>Output only. Type of the hybrid replication. (HYBRID_REPLICATION_TYPE_UNSPECIFIED, MIGRATION, CONTINUOUS_REPLICATION, ONPREM_REPLICATION, REVERSE_ONPREM_REPLICATION)</td>
</tr>
<tr>
    <td><CopyableCode code="hybridReplicationUserCommands" /></td>
    <td><code>object</code></td>
    <td>Output only. Copy pastable snapmirror commands to be executed on onprem cluster by the customer. (id: UserCommands)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Resource labels to represent user provided metadata.</td>
</tr>
<tr>
    <td><CopyableCode code="mirrorState" /></td>
    <td><code>string</code></td>
    <td>Output only. Indicates the state of mirroring. (MIRROR_STATE_UNSPECIFIED, PREPARING, MIRRORED, STOPPED, TRANSFERRING, BASELINE_TRANSFERRING, ABORTED, EXTERNALLY_MANAGED, PENDING_PEERING)</td>
</tr>
<tr>
    <td><CopyableCode code="replicationSchedule" /></td>
    <td><code>string</code></td>
    <td>Required. Indicates the schedule for replication. (REPLICATION_SCHEDULE_UNSPECIFIED, EVERY_10_MINUTES, HOURLY, DAILY)</td>
</tr>
<tr>
    <td><CopyableCode code="role" /></td>
    <td><code>string</code></td>
    <td>Output only. Indicates whether this points to source or destination. (REPLICATION_ROLE_UNSPECIFIED, SOURCE, DESTINATION)</td>
</tr>
<tr>
    <td><CopyableCode code="sourceVolume" /></td>
    <td><code>string</code></td>
    <td>Output only. Full name of source volume resource. Example : "projects/&#123;project&#125;/locations/&#123;location&#125;/volumes/&#123;volume_id&#125;"</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the replication. (STATE_UNSPECIFIED, CREATING, READY, UPDATING, DELETING, ERROR, PENDING_CLUSTER_PEERING, PENDING_SVM_PEERING, PENDING_REMOTE_RESYNC, EXTERNALLY_MANAGED_REPLICATION)</td>
</tr>
<tr>
    <td><CopyableCode code="stateDetails" /></td>
    <td><code>string</code></td>
    <td>Output only. State details of the replication.</td>
</tr>
<tr>
    <td><CopyableCode code="transferStats" /></td>
    <td><code>object</code></td>
    <td>Output only. Replication transfer statistics. (id: TransferStats)</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-volumes_id"><code>volumes_id</code></a>, <a href="#parameter-replications_id"><code>replications_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Describe a replication for a volume.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-volumes_id"><code>volumes_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Returns descriptions of all replications for a volume.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-volumes_id"><code>volumes_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-replication_id"><code>replication_id</code></a></td>
    <td>Create a new replication for a volume.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-volumes_id"><code>volumes_id</code></a>, <a href="#parameter-replications_id"><code>replications_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the settings of a specific replication.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-volumes_id"><code>volumes_id</code></a>, <a href="#parameter-replications_id"><code>replications_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a replication.</td>
</tr>
<tr>
    <td><a href="#establish_peering"><CopyableCode code="establish_peering" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-volumesId"><code>volumesId</code></a>, <a href="#parameter-replicationsId"><code>replicationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Establish replication peering.</td>
</tr>
<tr>
    <td><a href="#resume"><CopyableCode code="resume" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-volumesId"><code>volumesId</code></a>, <a href="#parameter-replicationsId"><code>replicationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Resume Cross Region Replication.</td>
</tr>
<tr>
    <td><a href="#reverse_direction"><CopyableCode code="reverse_direction" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-volumesId"><code>volumesId</code></a>, <a href="#parameter-replicationsId"><code>replicationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Reverses direction of replication. Source becomes destination and destination becomes source.</td>
</tr>
<tr>
    <td><a href="#stop"><CopyableCode code="stop" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-volumesId"><code>volumesId</code></a>, <a href="#parameter-replicationsId"><code>replicationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Stop Cross Region Replication.</td>
</tr>
<tr>
    <td><a href="#sync"><CopyableCode code="sync" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-volumesId"><code>volumesId</code></a>, <a href="#parameter-replicationsId"><code>replicationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Syncs the replication. This will invoke one time volume data transfer from source to destination.</td>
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
<tr id="parameter-replicationsId">
    <td><CopyableCode code="replicationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-replications_id">
    <td><CopyableCode code="replications_id" /></td>
    <td><code>string</code></td>
    <td> (wire: replicationsId)</td>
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
<tr id="parameter-replication_id">
    <td><CopyableCode code="replication_id" /></td>
    <td><code>string</code></td>
    <td> (wire: replicationId)</td>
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

Describe a replication for a volume.

```sql
SELECT
name,
clusterLocation,
createTime,
description,
destinationVolume,
destinationVolumeParameters,
healthy,
hybridPeeringDetails,
hybridReplicationType,
hybridReplicationUserCommands,
labels,
mirrorState,
replicationSchedule,
role,
sourceVolume,
state,
stateDetails,
transferStats
FROM google.netapp.replications
WHERE locations_id = '{{ locations_id }}' -- required
AND volumes_id = '{{ volumes_id }}' -- required
AND replications_id = '{{ replications_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Returns descriptions of all replications for a volume.

```sql
SELECT
name,
clusterLocation,
createTime,
description,
destinationVolume,
destinationVolumeParameters,
healthy,
hybridPeeringDetails,
hybridReplicationType,
hybridReplicationUserCommands,
labels,
mirrorState,
replicationSchedule,
role,
sourceVolume,
state,
stateDetails,
transferStats
FROM google.netapp.replications
WHERE locations_id = '{{ locations_id }}' -- required
AND volumes_id = '{{ volumes_id }}' -- required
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

Create a new replication for a volume.

```sql
INSERT INTO google.netapp.replications (
data__clusterLocation,
data__description,
data__destinationVolumeParameters,
data__labels,
data__name,
data__replicationSchedule,
locations_id,
volumes_id,
projectsId,
replication_id
)
SELECT 
'{{ clusterLocation }}',
'{{ description }}',
'{{ destinationVolumeParameters }}',
'{{ labels }}',
'{{ name }}',
'{{ replicationSchedule }}',
'{{ locations_id }}',
'{{ volumes_id }}',
'{{ projectsId }}',
'{{ replication_id }}'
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
- name: replications
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the replications resource.
    - name: volumes_id
      value: "{{ volumes_id }}"
      description: Required parameter for the replications resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the replications resource.
    - name: clusterLocation
      value: "{{ clusterLocation }}"
      description: |
        Optional. Location of the user cluster.
    - name: description
      value: "{{ description }}"
      description: |
        A description about this replication relationship.
    - name: destinationVolumeParameters
      description: |
        Required. Input only. Destination volume parameters
      value:
        description: "{{ description }}"
        shareName: "{{ shareName }}"
        storagePool: "{{ storagePool }}"
        tieringPolicy:
          coolingThresholdDays: {{ coolingThresholdDays }}
          hotTierBypassModeEnabled: {{ hotTierBypassModeEnabled }}
          tierAction: "{{ tierAction }}"
        volumeId: "{{ volumeId }}"
    - name: labels
      value: "{{ labels }}"
      description: |
        Resource labels to represent user provided metadata.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name of the Replication. Format: \`projects/{project_id}/locations/{location}/volumes/{volume_id}/replications/{replication_id}\`.
    - name: replicationSchedule
      value: "{{ replicationSchedule }}"
      description: |
        Required. Indicates the schedule for replication.
      valid_values: ['REPLICATION_SCHEDULE_UNSPECIFIED', 'EVERY_10_MINUTES', 'HOURLY', 'DAILY']
    - name: replication_id
      value: "{{ replication_id }}"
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

Updates the settings of a specific replication.

```sql
UPDATE google.netapp.replications
SET 
data__clusterLocation = '{{ clusterLocation }}',
data__description = '{{ description }}',
data__destinationVolumeParameters = '{{ destinationVolumeParameters }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__replicationSchedule = '{{ replicationSchedule }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND volumes_id = '{{ volumes_id }}' --required
AND replications_id = '{{ replications_id }}' --required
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

Deletes a replication.

```sql
DELETE FROM google.netapp.replications
WHERE locations_id = '{{ locations_id }}' --required
AND volumes_id = '{{ volumes_id }}' --required
AND replications_id = '{{ replications_id }}' --required
AND projectsId = '{{ projectsId }}' --required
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
        { label: 'resume', value: 'resume' },
        { label: 'reverse_direction', value: 'reverse_direction' },
        { label: 'stop', value: 'stop' },
        { label: 'sync', value: 'sync' }
    ]}
>
<TabItem value="establish_peering">

Establish replication peering.

```sql
EXEC google.netapp.replications.establish_peering 
@locationsId='{{ locationsId }}' --required, 
@volumesId='{{ volumesId }}' --required, 
@replicationsId='{{ replicationsId }}' --required, 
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
<TabItem value="resume">

Resume Cross Region Replication.

```sql
EXEC google.netapp.replications.resume 
@locationsId='{{ locationsId }}' --required, 
@volumesId='{{ volumesId }}' --required, 
@replicationsId='{{ replicationsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="reverse_direction">

Reverses direction of replication. Source becomes destination and destination becomes source.

```sql
EXEC google.netapp.replications.reverse_direction 
@locationsId='{{ locationsId }}' --required, 
@volumesId='{{ volumesId }}' --required, 
@replicationsId='{{ replicationsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="stop">

Stop Cross Region Replication.

```sql
EXEC google.netapp.replications.stop 
@locationsId='{{ locationsId }}' --required, 
@volumesId='{{ volumesId }}' --required, 
@replicationsId='{{ replicationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"force": {{ force }}
}'
;
```
</TabItem>
<TabItem value="sync">

Syncs the replication. This will invoke one time volume data transfer from source to destination.

```sql
EXEC google.netapp.replications.sync 
@locationsId='{{ locationsId }}' --required, 
@volumesId='{{ volumesId }}' --required, 
@replicationsId='{{ replicationsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
