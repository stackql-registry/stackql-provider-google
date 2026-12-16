--- 
title: clusters
hide_title: false
hide_table_of_contents: false
keywords:
  - clusters
  - vmwareengine
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the clusters resource in the google vmwareengine service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>clusters</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="clusters" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.vmwareengine.clusters" /></td></tr>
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
    <td>Output only. Identifier. The resource name of this cluster. Resource names are schemeless URIs that follow the conventions in https://cloud.google.com/apis/design/resource_names. For example: `projects/my-project/locations/us-central1-a/privateClouds/my-cloud/clusters/my-cluster`</td>
</tr>
<tr>
    <td><CopyableCode code="autoscalingSettings" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration of the autoscaling applied to this cluster. (id: AutoscalingSettings)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Creation time of this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="datastoreMountConfig" /></td>
    <td><code>array</code></td>
    <td>Output only. Configuration of a mounted datastore.</td>
</tr>
<tr>
    <td><CopyableCode code="management" /></td>
    <td><code>boolean</code></td>
    <td>Output only. True if the cluster is a management cluster; false otherwise. There can only be one management cluster in a private cloud and it has to be the first one.</td>
</tr>
<tr>
    <td><CopyableCode code="nodeTypeConfigs" /></td>
    <td><code>object</code></td>
    <td>Required. The map of cluster node types in this cluster, where the key is canonical identifier of the node type (corresponds to the `NodeType`).</td>
</tr>
<tr>
    <td><CopyableCode code="placementGroup" /></td>
    <td><code>string</code></td>
    <td>Optional. The identifier of the placement group for cluster nodes. A placement group is an internal Google identifier for a group of resources that are physically located within the same fault domain. If provided, nodes for this cluster are placed within the specified placement group. If this field is omitted, the system selects an appropriate placement group.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the resource. (STATE_UNSPECIFIED, ACTIVE, CREATING, UPDATING, DELETING, REPAIRING)</td>
</tr>
<tr>
    <td><CopyableCode code="stretchedClusterConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration of a stretched cluster. Required for clusters that belong to a STRETCHED private cloud. (id: StretchedClusterConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. System-generated unique identifier for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Last update time of this resource.</td>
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
    <td>Output only. Identifier. The resource name of this cluster. Resource names are schemeless URIs that follow the conventions in https://cloud.google.com/apis/design/resource_names. For example: `projects/my-project/locations/us-central1-a/privateClouds/my-cloud/clusters/my-cluster`</td>
</tr>
<tr>
    <td><CopyableCode code="autoscalingSettings" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration of the autoscaling applied to this cluster. (id: AutoscalingSettings)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Creation time of this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="datastoreMountConfig" /></td>
    <td><code>array</code></td>
    <td>Output only. Configuration of a mounted datastore.</td>
</tr>
<tr>
    <td><CopyableCode code="management" /></td>
    <td><code>boolean</code></td>
    <td>Output only. True if the cluster is a management cluster; false otherwise. There can only be one management cluster in a private cloud and it has to be the first one.</td>
</tr>
<tr>
    <td><CopyableCode code="nodeTypeConfigs" /></td>
    <td><code>object</code></td>
    <td>Required. The map of cluster node types in this cluster, where the key is canonical identifier of the node type (corresponds to the `NodeType`).</td>
</tr>
<tr>
    <td><CopyableCode code="placementGroup" /></td>
    <td><code>string</code></td>
    <td>Optional. The identifier of the placement group for cluster nodes. A placement group is an internal Google identifier for a group of resources that are physically located within the same fault domain. If provided, nodes for this cluster are placed within the specified placement group. If this field is omitted, the system selects an appropriate placement group.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the resource. (STATE_UNSPECIFIED, ACTIVE, CREATING, UPDATING, DELETING, REPAIRING)</td>
</tr>
<tr>
    <td><CopyableCode code="stretchedClusterConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration of a stretched cluster. Required for clusters that belong to a STRETCHED private cloud. (id: StretchedClusterConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. System-generated unique identifier for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Last update time of this resource.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-private_clouds_id"><code>private_clouds_id</code></a>, <a href="#parameter-clusters_id"><code>clusters_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Retrieves a `Cluster` resource by its resource name.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-private_clouds_id"><code>private_clouds_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists `Cluster` resources in a given private cloud.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-private_clouds_id"><code>private_clouds_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-cluster_id"><code>cluster_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Creates a new cluster in a given private cloud. Creating a new cluster provides additional nodes for use in the parent private cloud and requires sufficient [node quota](https://cloud.google.com/vmware-engine/quotas).</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-private_clouds_id"><code>private_clouds_id</code></a>, <a href="#parameter-clusters_id"><code>clusters_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Modifies a `Cluster` resource. Only fields specified in `updateMask` are applied. During operation processing, the resource is temporarily in the `ACTIVE` state before the operation fully completes. For that period of time, you can't update the resource. Use the operation status to determine when the processing fully completes.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-private_clouds_id"><code>private_clouds_id</code></a>, <a href="#parameter-clusters_id"><code>clusters_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a `Cluster` resource. To avoid unintended data loss, migrate or gracefully shut down any workloads running on the cluster before deletion. You cannot delete the management cluster of a private cloud using this method.</td>
</tr>
<tr>
    <td><a href="#mount_datastore"><CopyableCode code="mount_datastore" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-privateCloudsId"><code>privateCloudsId</code></a>, <a href="#parameter-clustersId"><code>clustersId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Mounts a `Datastore` on a cluster resource</td>
</tr>
<tr>
    <td><a href="#unmount_datastore"><CopyableCode code="unmount_datastore" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-privateCloudsId"><code>privateCloudsId</code></a>, <a href="#parameter-clustersId"><code>clustersId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Unmounts a `Datastore` on a cluster resource</td>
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
<tr id="parameter-clustersId">
    <td><CopyableCode code="clustersId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-clusters_id">
    <td><CopyableCode code="clusters_id" /></td>
    <td><code>string</code></td>
    <td> (wire: clustersId)</td>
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
<tr id="parameter-privateCloudsId">
    <td><CopyableCode code="privateCloudsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-private_clouds_id">
    <td><CopyableCode code="private_clouds_id" /></td>
    <td><code>string</code></td>
    <td> (wire: privateCloudsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-cluster_id">
    <td><CopyableCode code="cluster_id" /></td>
    <td><code>string</code></td>
    <td> (wire: clusterId)</td>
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
<tr id="parameter-validate_only">
    <td><CopyableCode code="validate_only" /></td>
    <td><code>boolean</code></td>
    <td> (wire: validateOnly)</td>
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

Retrieves a `Cluster` resource by its resource name.

```sql
SELECT
name,
autoscalingSettings,
createTime,
datastoreMountConfig,
management,
nodeTypeConfigs,
placementGroup,
state,
stretchedClusterConfig,
uid,
updateTime
FROM google.vmwareengine.clusters
WHERE locations_id = '{{ locations_id }}' -- required
AND private_clouds_id = '{{ private_clouds_id }}' -- required
AND clusters_id = '{{ clusters_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists `Cluster` resources in a given private cloud.

```sql
SELECT
name,
autoscalingSettings,
createTime,
datastoreMountConfig,
management,
nodeTypeConfigs,
placementGroup,
state,
stretchedClusterConfig,
uid,
updateTime
FROM google.vmwareengine.clusters
WHERE locations_id = '{{ locations_id }}' -- required
AND private_clouds_id = '{{ private_clouds_id }}' -- required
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

Creates a new cluster in a given private cloud. Creating a new cluster provides additional nodes for use in the parent private cloud and requires sufficient [node quota](https://cloud.google.com/vmware-engine/quotas).

```sql
INSERT INTO google.vmwareengine.clusters (
data__autoscalingSettings,
data__nodeTypeConfigs,
data__placementGroup,
data__stretchedClusterConfig,
locations_id,
private_clouds_id,
projectsId,
cluster_id,
request_id,
validate_only
)
SELECT 
'{{ autoscalingSettings }}',
'{{ nodeTypeConfigs }}',
'{{ placementGroup }}',
'{{ stretchedClusterConfig }}',
'{{ locations_id }}',
'{{ private_clouds_id }}',
'{{ projectsId }}',
'{{ cluster_id }}',
'{{ request_id }}',
'{{ validate_only }}'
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
- name: clusters
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the clusters resource.
    - name: private_clouds_id
      value: "{{ private_clouds_id }}"
      description: Required parameter for the clusters resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the clusters resource.
    - name: autoscalingSettings
      description: |
        Optional. Configuration of the autoscaling applied to this cluster.
      value:
        autoscalingPolicies: "{{ autoscalingPolicies }}"
        coolDownPeriod: "{{ coolDownPeriod }}"
        maxClusterNodeCount: {{ maxClusterNodeCount }}
        minClusterNodeCount: {{ minClusterNodeCount }}
    - name: nodeTypeConfigs
      value: "{{ nodeTypeConfigs }}"
      description: |
        Required. The map of cluster node types in this cluster, where the key is canonical identifier of the node type (corresponds to the \`NodeType\`).
    - name: placementGroup
      value: "{{ placementGroup }}"
      description: |
        Optional. The identifier of the placement group for cluster nodes. A placement group is an internal Google identifier for a group of resources that are physically located within the same fault domain. If provided, nodes for this cluster are placed within the specified placement group. If this field is omitted, the system selects an appropriate placement group.
    - name: stretchedClusterConfig
      description: |
        Optional. Configuration of a stretched cluster. Required for clusters that belong to a STRETCHED private cloud.
      value:
        preferredLocation: "{{ preferredLocation }}"
        preferredLocationPlacementGroup: "{{ preferredLocationPlacementGroup }}"
        secondaryLocation: "{{ secondaryLocation }}"
        secondaryLocationPlacementGroup: "{{ secondaryLocationPlacementGroup }}"
    - name: cluster_id
      value: "{{ cluster_id }}"
    - name: request_id
      value: "{{ request_id }}"
    - name: validate_only
      value: {{ validate_only }}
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

Modifies a `Cluster` resource. Only fields specified in `updateMask` are applied. During operation processing, the resource is temporarily in the `ACTIVE` state before the operation fully completes. For that period of time, you can't update the resource. Use the operation status to determine when the processing fully completes.

```sql
UPDATE google.vmwareengine.clusters
SET 
data__autoscalingSettings = '{{ autoscalingSettings }}',
data__nodeTypeConfigs = '{{ nodeTypeConfigs }}',
data__placementGroup = '{{ placementGroup }}',
data__stretchedClusterConfig = '{{ stretchedClusterConfig }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND private_clouds_id = '{{ private_clouds_id }}' --required
AND clusters_id = '{{ clusters_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id}}'
AND update_mask = '{{ update_mask}}'
AND validate_only = {{ validate_only}}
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

Deletes a `Cluster` resource. To avoid unintended data loss, migrate or gracefully shut down any workloads running on the cluster before deletion. You cannot delete the management cluster of a private cloud using this method.

```sql
DELETE FROM google.vmwareengine.clusters
WHERE locations_id = '{{ locations_id }}' --required
AND private_clouds_id = '{{ private_clouds_id }}' --required
AND clusters_id = '{{ clusters_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="mount_datastore"
    values={[
        { label: 'mount_datastore', value: 'mount_datastore' },
        { label: 'unmount_datastore', value: 'unmount_datastore' }
    ]}
>
<TabItem value="mount_datastore">

Mounts a `Datastore` on a cluster resource

```sql
EXEC google.vmwareengine.clusters.mount_datastore 
@locationsId='{{ locationsId }}' --required, 
@privateCloudsId='{{ privateCloudsId }}' --required, 
@clustersId='{{ clustersId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"datastoreMountConfig": "{{ datastoreMountConfig }}", 
"ignoreColocation": {{ ignoreColocation }}, 
"requestId": "{{ requestId }}", 
"validateOnly": {{ validateOnly }}
}'
;
```
</TabItem>
<TabItem value="unmount_datastore">

Unmounts a `Datastore` on a cluster resource

```sql
EXEC google.vmwareengine.clusters.unmount_datastore 
@locationsId='{{ locationsId }}' --required, 
@privateCloudsId='{{ privateCloudsId }}' --required, 
@clustersId='{{ clustersId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"datastore": "{{ datastore }}", 
"requestId": "{{ requestId }}", 
"validateOnly": {{ validateOnly }}
}'
;
```
</TabItem>
</Tabs>
