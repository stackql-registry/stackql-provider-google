--- 
title: node_groups
hide_title: false
hide_table_of_contents: false
keywords:
  - node_groups
  - dataproc
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the node_groups resource in the google dataproc service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>node_groups</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="node_groups" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dataproc.node_groups" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_regions_clusters_node_groups_get"
    values={[
        { label: 'projects_regions_clusters_node_groups_get', value: 'projects_regions_clusters_node_groups_get' }
    ]}
>
<TabItem value="projects_regions_clusters_node_groups_get">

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
    <td>The Node group resource name (https://aip.dev/122).</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Node group labels. Label keys must consist of from 1 to 63 characters and conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values can be empty. If specified, they must consist of from 1 to 63 characters and conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). The node group must have no more than 32 labels.</td>
</tr>
<tr>
    <td><CopyableCode code="nodeGroupConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. The node group instance group configuration. (id: InstanceGroupConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="roles" /></td>
    <td><code>array</code></td>
    <td>Required. Node group roles.</td>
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
    <td><a href="#projects_regions_clusters_node_groups_get"><CopyableCode code="projects_regions_clusters_node_groups_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-regions_id"><code>regions_id</code></a>, <a href="#parameter-clusters_id"><code>clusters_id</code></a>, <a href="#parameter-node_groups_id"><code>node_groups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets the resource representation for a node group in a cluster.</td>
</tr>
<tr>
    <td><a href="#projects_regions_clusters_node_groups_create"><CopyableCode code="projects_regions_clusters_node_groups_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-regions_id"><code>regions_id</code></a>, <a href="#parameter-clusters_id"><code>clusters_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-node_group_id"><code>node_group_id</code></a>, <a href="#parameter-parent_operation_id"><code>parent_operation_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a node group in a cluster. The returned Operation.metadata is NodeGroupOperationMetadata (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#nodegroupoperationmetadata).</td>
</tr>
<tr>
    <td><a href="#projects_regions_clusters_node_groups_repair"><CopyableCode code="projects_regions_clusters_node_groups_repair" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-regionsId"><code>regionsId</code></a>, <a href="#parameter-clustersId"><code>clustersId</code></a>, <a href="#parameter-nodeGroupsId"><code>nodeGroupsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Repair nodes in a node group.</td>
</tr>
<tr>
    <td><a href="#projects_regions_clusters_node_groups_resize"><CopyableCode code="projects_regions_clusters_node_groups_resize" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-regionsId"><code>regionsId</code></a>, <a href="#parameter-clustersId"><code>clustersId</code></a>, <a href="#parameter-nodeGroupsId"><code>nodeGroupsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Resizes a node group in a cluster. The returned Operation.metadata is NodeGroupOperationMetadata (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#nodegroupoperationmetadata).</td>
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
<tr id="parameter-nodeGroupsId">
    <td><CopyableCode code="nodeGroupsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-node_groups_id">
    <td><CopyableCode code="node_groups_id" /></td>
    <td><code>string</code></td>
    <td> (wire: nodeGroupsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-regionsId">
    <td><CopyableCode code="regionsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-regions_id">
    <td><CopyableCode code="regions_id" /></td>
    <td><code>string</code></td>
    <td> (wire: regionsId)</td>
</tr>
<tr id="parameter-node_group_id">
    <td><CopyableCode code="node_group_id" /></td>
    <td><code>string</code></td>
    <td> (wire: nodeGroupId)</td>
</tr>
<tr id="parameter-parent_operation_id">
    <td><CopyableCode code="parent_operation_id" /></td>
    <td><code>string</code></td>
    <td> (wire: parentOperationId)</td>
</tr>
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_regions_clusters_node_groups_get"
    values={[
        { label: 'projects_regions_clusters_node_groups_get', value: 'projects_regions_clusters_node_groups_get' }
    ]}
>
<TabItem value="projects_regions_clusters_node_groups_get">

Gets the resource representation for a node group in a cluster.

```sql
SELECT
name,
labels,
nodeGroupConfig,
roles
FROM google.dataproc.node_groups
WHERE regions_id = '{{ regions_id }}' -- required
AND clusters_id = '{{ clusters_id }}' -- required
AND node_groups_id = '{{ node_groups_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_regions_clusters_node_groups_create"
    values={[
        { label: 'projects_regions_clusters_node_groups_create', value: 'projects_regions_clusters_node_groups_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_regions_clusters_node_groups_create">

Creates a node group in a cluster. The returned Operation.metadata is NodeGroupOperationMetadata (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#nodegroupoperationmetadata).

```sql
INSERT INTO google.dataproc.node_groups (
data__labels,
data__name,
data__nodeGroupConfig,
data__roles,
regions_id,
clusters_id,
projectsId,
node_group_id,
parent_operation_id,
request_id
)
SELECT 
'{{ labels }}',
'{{ name }}',
'{{ nodeGroupConfig }}',
'{{ roles }}',
'{{ regions_id }}',
'{{ clusters_id }}',
'{{ projectsId }}',
'{{ node_group_id }}',
'{{ parent_operation_id }}',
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
- name: node_groups
  props:
    - name: regions_id
      value: "{{ regions_id }}"
      description: Required parameter for the node_groups resource.
    - name: clusters_id
      value: "{{ clusters_id }}"
      description: Required parameter for the node_groups resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the node_groups resource.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Node group labels. Label keys must consist of from 1 to 63 characters and conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values can be empty. If specified, they must consist of from 1 to 63 characters and conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). The node group must have no more than 32 labels.
    - name: name
      value: "{{ name }}"
      description: |
        The Node group resource name (https://aip.dev/122).
    - name: nodeGroupConfig
      description: |
        Optional. The node group instance group configuration.
      value:
        accelerators:
          - acceleratorCount: {{ acceleratorCount }}
            acceleratorTypeUri: "{{ acceleratorTypeUri }}"
        diskConfig:
          attachedDiskConfigs:
            - diskSizeGb: {{ diskSizeGb }}
              diskType: "{{ diskType }}"
              provisionedIops: "{{ provisionedIops }}"
              provisionedThroughput: "{{ provisionedThroughput }}"
              type: "{{ type }}"
          bootDiskProvisionedIops: "{{ bootDiskProvisionedIops }}"
          bootDiskProvisionedThroughput: "{{ bootDiskProvisionedThroughput }}"
          bootDiskSizeGb: {{ bootDiskSizeGb }}
          bootDiskType: "{{ bootDiskType }}"
          localSsdInterface: "{{ localSsdInterface }}"
          numLocalSsds: {{ numLocalSsds }}
        imageUri: "{{ imageUri }}"
        instanceFlexibilityPolicy:
          instanceMachineTypes: "{{ instanceMachineTypes }}"
          instanceSelectionList:
            - diskConfig:
                attachedDiskConfigs:
                  - diskSizeGb: {{ diskSizeGb }}
                    diskType: "{{ diskType }}"
                    provisionedIops: "{{ provisionedIops }}"
                    provisionedThroughput: "{{ provisionedThroughput }}"
                    type: "{{ type }}"
                bootDiskProvisionedIops: "{{ bootDiskProvisionedIops }}"
                bootDiskProvisionedThroughput: "{{ bootDiskProvisionedThroughput }}"
                bootDiskSizeGb: {{ bootDiskSizeGb }}
                bootDiskType: "{{ bootDiskType }}"
                localSsdInterface: "{{ localSsdInterface }}"
                numLocalSsds: {{ numLocalSsds }}
              machineTypes: "{{ machineTypes }}"
              rank: {{ rank }}
          instanceSelectionResults:
            - machineType: "{{ machineType }}"
              vmCount: {{ vmCount }}
          provisioningModelMix:
            standardCapacityBase: {{ standardCapacityBase }}
            standardCapacityPercentAboveBase: {{ standardCapacityPercentAboveBase }}
        instanceNames:
          - "{{ instanceNames }}"
        instanceReferences:
          - instanceId: "{{ instanceId }}"
            instanceName: "{{ instanceName }}"
            publicEciesKey: "{{ publicEciesKey }}"
            publicKey: "{{ publicKey }}"
        isPreemptible: {{ isPreemptible }}
        machineTypeUri: "{{ machineTypeUri }}"
        managedGroupConfig:
          instanceGroupManagerName: "{{ instanceGroupManagerName }}"
          instanceGroupManagerUri: "{{ instanceGroupManagerUri }}"
          instanceTemplateName: "{{ instanceTemplateName }}"
        minCpuPlatform: "{{ minCpuPlatform }}"
        minNumInstances: {{ minNumInstances }}
        numInstances: {{ numInstances }}
        preemptibility: "{{ preemptibility }}"
        startupConfig:
          requiredRegistrationFraction: {{ requiredRegistrationFraction }}
    - name: roles
      value:
        - "{{ roles }}"
      description: |
        Required. Node group roles.
    - name: node_group_id
      value: "{{ node_group_id }}"
    - name: parent_operation_id
      value: "{{ parent_operation_id }}"
    - name: request_id
      value: "{{ request_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="projects_regions_clusters_node_groups_repair"
    values={[
        { label: 'projects_regions_clusters_node_groups_repair', value: 'projects_regions_clusters_node_groups_repair' },
        { label: 'projects_regions_clusters_node_groups_resize', value: 'projects_regions_clusters_node_groups_resize' }
    ]}
>
<TabItem value="projects_regions_clusters_node_groups_repair">

Repair nodes in a node group.

```sql
EXEC google.dataproc.node_groups.projects_regions_clusters_node_groups_repair 
@regionsId='{{ regionsId }}' --required, 
@clustersId='{{ clustersId }}' --required, 
@nodeGroupsId='{{ nodeGroupsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"instanceNames": "{{ instanceNames }}", 
"repairAction": "{{ repairAction }}", 
"requestId": "{{ requestId }}"
}'
;
```
</TabItem>
<TabItem value="projects_regions_clusters_node_groups_resize">

Resizes a node group in a cluster. The returned Operation.metadata is NodeGroupOperationMetadata (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#nodegroupoperationmetadata).

```sql
EXEC google.dataproc.node_groups.projects_regions_clusters_node_groups_resize 
@regionsId='{{ regionsId }}' --required, 
@clustersId='{{ clustersId }}' --required, 
@nodeGroupsId='{{ nodeGroupsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"gracefulDecommissionTimeout": "{{ gracefulDecommissionTimeout }}", 
"parentOperationId": "{{ parentOperationId }}", 
"requestId": "{{ requestId }}", 
"size": {{ size }}
}'
;
```
</TabItem>
</Tabs>
