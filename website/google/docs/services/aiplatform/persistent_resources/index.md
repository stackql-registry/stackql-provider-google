--- 
title: persistent_resources
hide_title: false
hide_table_of_contents: false
keywords:
  - persistent_resources
  - aiplatform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the persistent_resources resource in the google aiplatform service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>persistent_resources</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="persistent_resources" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.aiplatform.persistent_resources" /></td></tr>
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
    <td>Immutable. Resource name of a PersistentResource.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the PersistentResource was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. The display name of the PersistentResource. The name can be up to 128 characters long and can consist of any UTF-8 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionSpec" /></td>
    <td><code>object</code></td>
    <td>Optional. Customer-managed encryption key spec for a PersistentResource. If set, this PersistentResource and all sub-resources of this PersistentResource will be secured by this key. (id: GoogleCloudAiplatformV1EncryptionSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="error" /></td>
    <td><code>object</code></td>
    <td>The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors). (id: GoogleRpcStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. The labels with user-defined metadata to organize PersistentResource. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. See https://goo.gl/xmQnxf for more information and examples of labels.</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>Optional. The full name of the Compute Engine [network](https://cloud.google.com/compute/docs/networks-and-firewalls#networks) to peered with Vertex AI to host the persistent resources. For example, `projects/12345/global/networks/myVPC`. [Format](https://cloud.google.com/compute/docs/reference/rest/v1/networks/insert) is of the form `projects/&#123;project&#125;/global/networks/&#123;network&#125;`. Where &#123;project&#125; is a project number, as in `12345`, and &#123;network&#125; is a network name. To specify this field, you must have already [configured VPC Network Peering for Vertex AI](https://cloud.google.com/vertex-ai/docs/general/vpc-peering). If this field is left unspecified, the resources aren't peered with any network.</td>
</tr>
<tr>
    <td><CopyableCode code="pscInterfaceConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for PSC-I for PersistentResource. (id: GoogleCloudAiplatformV1PscInterfaceConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="reservedIpRanges" /></td>
    <td><code>array</code></td>
    <td>Optional. A list of names for the reserved IP ranges under the VPC network that can be used for this persistent resource. If set, we will deploy the persistent resource within the provided IP ranges. Otherwise, the persistent resource is deployed to any IP ranges under the provided VPC network. Example: ['vertex-ai-ip-range'].</td>
</tr>
<tr>
    <td><CopyableCode code="resourcePools" /></td>
    <td><code>array</code></td>
    <td>Required. The spec of the pools of different resources.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceRuntime" /></td>
    <td><code>object</code></td>
    <td>Output only. Runtime information of the Persistent Resource. (id: GoogleCloudAiplatformV1ResourceRuntime)</td>
</tr>
<tr>
    <td><CopyableCode code="resourceRuntimeSpec" /></td>
    <td><code>object</code></td>
    <td>Optional. Persistent Resource runtime spec. For example, used for Ray cluster configuration. (id: GoogleCloudAiplatformV1ResourceRuntimeSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the PersistentResource for the first time entered the `RUNNING` state.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The detailed state of a Study. (STATE_UNSPECIFIED, PROVISIONING, RUNNING, STOPPING, ERROR, REBOOTING, UPDATING)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the PersistentResource was most recently updated.</td>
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
    <td>Immutable. Resource name of a PersistentResource.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the PersistentResource was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. The display name of the PersistentResource. The name can be up to 128 characters long and can consist of any UTF-8 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionSpec" /></td>
    <td><code>object</code></td>
    <td>Optional. Customer-managed encryption key spec for a PersistentResource. If set, this PersistentResource and all sub-resources of this PersistentResource will be secured by this key. (id: GoogleCloudAiplatformV1EncryptionSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="error" /></td>
    <td><code>object</code></td>
    <td>The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors). (id: GoogleRpcStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. The labels with user-defined metadata to organize PersistentResource. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. See https://goo.gl/xmQnxf for more information and examples of labels.</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>Optional. The full name of the Compute Engine [network](https://cloud.google.com/compute/docs/networks-and-firewalls#networks) to peered with Vertex AI to host the persistent resources. For example, `projects/12345/global/networks/myVPC`. [Format](https://cloud.google.com/compute/docs/reference/rest/v1/networks/insert) is of the form `projects/&#123;project&#125;/global/networks/&#123;network&#125;`. Where &#123;project&#125; is a project number, as in `12345`, and &#123;network&#125; is a network name. To specify this field, you must have already [configured VPC Network Peering for Vertex AI](https://cloud.google.com/vertex-ai/docs/general/vpc-peering). If this field is left unspecified, the resources aren't peered with any network.</td>
</tr>
<tr>
    <td><CopyableCode code="pscInterfaceConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for PSC-I for PersistentResource. (id: GoogleCloudAiplatformV1PscInterfaceConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="reservedIpRanges" /></td>
    <td><code>array</code></td>
    <td>Optional. A list of names for the reserved IP ranges under the VPC network that can be used for this persistent resource. If set, we will deploy the persistent resource within the provided IP ranges. Otherwise, the persistent resource is deployed to any IP ranges under the provided VPC network. Example: ['vertex-ai-ip-range'].</td>
</tr>
<tr>
    <td><CopyableCode code="resourcePools" /></td>
    <td><code>array</code></td>
    <td>Required. The spec of the pools of different resources.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceRuntime" /></td>
    <td><code>object</code></td>
    <td>Output only. Runtime information of the Persistent Resource. (id: GoogleCloudAiplatformV1ResourceRuntime)</td>
</tr>
<tr>
    <td><CopyableCode code="resourceRuntimeSpec" /></td>
    <td><code>object</code></td>
    <td>Optional. Persistent Resource runtime spec. For example, used for Ray cluster configuration. (id: GoogleCloudAiplatformV1ResourceRuntimeSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the PersistentResource for the first time entered the `RUNNING` state.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The detailed state of a Study. (STATE_UNSPECIFIED, PROVISIONING, RUNNING, STOPPING, ERROR, REBOOTING, UPDATING)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the PersistentResource was most recently updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-persistent_resources_id"><code>persistent_resources_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a PersistentResource.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists PersistentResources in a Location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-persistent_resource_id"><code>persistent_resource_id</code></a></td>
    <td>Creates a PersistentResource.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-persistent_resources_id"><code>persistent_resources_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a PersistentResource.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-persistent_resources_id"><code>persistent_resources_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a PersistentResource.</td>
</tr>
<tr>
    <td><a href="#reboot"><CopyableCode code="reboot" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-persistentResourcesId"><code>persistentResourcesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Reboots a PersistentResource.</td>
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
<tr id="parameter-persistentResourcesId">
    <td><CopyableCode code="persistentResourcesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-persistent_resources_id">
    <td><CopyableCode code="persistent_resources_id" /></td>
    <td><code>string</code></td>
    <td> (wire: persistentResourcesId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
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
<tr id="parameter-persistent_resource_id">
    <td><CopyableCode code="persistent_resource_id" /></td>
    <td><code>string</code></td>
    <td> (wire: persistentResourceId)</td>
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

Gets a PersistentResource.

```sql
SELECT
name,
createTime,
displayName,
encryptionSpec,
error,
labels,
network,
pscInterfaceConfig,
reservedIpRanges,
resourcePools,
resourceRuntime,
resourceRuntimeSpec,
satisfiesPzi,
satisfiesPzs,
startTime,
state,
updateTime
FROM google.aiplatform.persistent_resources
WHERE locations_id = '{{ locations_id }}' -- required
AND persistent_resources_id = '{{ persistent_resources_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists PersistentResources in a Location.

```sql
SELECT
name,
createTime,
displayName,
encryptionSpec,
error,
labels,
network,
pscInterfaceConfig,
reservedIpRanges,
resourcePools,
resourceRuntime,
resourceRuntimeSpec,
satisfiesPzi,
satisfiesPzs,
startTime,
state,
updateTime
FROM google.aiplatform.persistent_resources
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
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

Creates a PersistentResource.

```sql
INSERT INTO google.aiplatform.persistent_resources (
data__displayName,
data__encryptionSpec,
data__labels,
data__name,
data__network,
data__pscInterfaceConfig,
data__reservedIpRanges,
data__resourcePools,
data__resourceRuntimeSpec,
locations_id,
projectsId,
persistent_resource_id
)
SELECT 
'{{ displayName }}',
'{{ encryptionSpec }}',
'{{ labels }}',
'{{ name }}',
'{{ network }}',
'{{ pscInterfaceConfig }}',
'{{ reservedIpRanges }}',
'{{ resourcePools }}',
'{{ resourceRuntimeSpec }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ persistent_resource_id }}'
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
- name: persistent_resources
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the persistent_resources resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the persistent_resources resource.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Optional. The display name of the PersistentResource. The name can be up to 128 characters long and can consist of any UTF-8 characters.
    - name: encryptionSpec
      description: |
        Optional. Customer-managed encryption key spec for a PersistentResource. If set, this PersistentResource and all sub-resources of this PersistentResource will be secured by this key.
      value:
        kmsKeyName: "{{ kmsKeyName }}"
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. The labels with user-defined metadata to organize PersistentResource. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. See https://goo.gl/xmQnxf for more information and examples of labels.
    - name: name
      value: "{{ name }}"
      description: |
        Immutable. Resource name of a PersistentResource.
    - name: network
      value: "{{ network }}"
      description: |
        Optional. The full name of the Compute Engine [network](https://cloud.google.com/compute/docs/networks-and-firewalls#networks) to peered with Vertex AI to host the persistent resources. For example, \`projects/12345/global/networks/myVPC\`. [Format](https://cloud.google.com/compute/docs/reference/rest/v1/networks/insert) is of the form \`projects/{project}/global/networks/{network}\`. Where {project} is a project number, as in \`12345\`, and {network} is a network name. To specify this field, you must have already [configured VPC Network Peering for Vertex AI](https://cloud.google.com/vertex-ai/docs/general/vpc-peering). If this field is left unspecified, the resources aren't peered with any network.
    - name: pscInterfaceConfig
      description: |
        Optional. Configuration for PSC-I for PersistentResource.
      value:
        dnsPeeringConfigs:
          - domain: "{{ domain }}"
            targetNetwork: "{{ targetNetwork }}"
            targetProject: "{{ targetProject }}"
        networkAttachment: "{{ networkAttachment }}"
    - name: reservedIpRanges
      value:
        - "{{ reservedIpRanges }}"
      description: |
        Optional. A list of names for the reserved IP ranges under the VPC network that can be used for this persistent resource. If set, we will deploy the persistent resource within the provided IP ranges. Otherwise, the persistent resource is deployed to any IP ranges under the provided VPC network. Example: ['vertex-ai-ip-range'].
    - name: resourcePools
      description: |
        Required. The spec of the pools of different resources.
      value:
        - autoscalingSpec:
            maxReplicaCount: "{{ maxReplicaCount }}"
            minReplicaCount: "{{ minReplicaCount }}"
          diskSpec:
            bootDiskSizeGb: {{ bootDiskSizeGb }}
            bootDiskType: "{{ bootDiskType }}"
          id: "{{ id }}"
          machineSpec:
            acceleratorCount: {{ acceleratorCount }}
            acceleratorType: "{{ acceleratorType }}"
            gpuPartitionSize: "{{ gpuPartitionSize }}"
            machineType: "{{ machineType }}"
            reservationAffinity:
              key: "{{ key }}"
              reservationAffinityType: "{{ reservationAffinityType }}"
              values:
                - "{{ values }}"
            tpuTopology: "{{ tpuTopology }}"
          replicaCount: "{{ replicaCount }}"
          usedReplicaCount: "{{ usedReplicaCount }}"
    - name: resourceRuntimeSpec
      description: |
        Optional. Persistent Resource runtime spec. For example, used for Ray cluster configuration.
      value:
        raySpec:
          headNodeResourcePoolId: "{{ headNodeResourcePoolId }}"
          imageUri: "{{ imageUri }}"
          rayClusterAutoscalingSpec:
            idleTimeoutMinutes: "{{ idleTimeoutMinutes }}"
            upscalingSpeed: "{{ upscalingSpeed }}"
          rayLogsSpec:
            disabled: {{ disabled }}
          rayMetricSpec:
            disabled: {{ disabled }}
            enableUsageStatsCollection: {{ enableUsageStatsCollection }}
          resourcePoolImages: "{{ resourcePoolImages }}"
        serviceAccountSpec:
          enableCustomServiceAccount: {{ enableCustomServiceAccount }}
          serviceAccount: "{{ serviceAccount }}"
    - name: persistent_resource_id
      value: "{{ persistent_resource_id }}"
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

Updates a PersistentResource.

```sql
UPDATE google.aiplatform.persistent_resources
SET 
data__displayName = '{{ displayName }}',
data__encryptionSpec = '{{ encryptionSpec }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__network = '{{ network }}',
data__pscInterfaceConfig = '{{ pscInterfaceConfig }}',
data__reservedIpRanges = '{{ reservedIpRanges }}',
data__resourcePools = '{{ resourcePools }}',
data__resourceRuntimeSpec = '{{ resourceRuntimeSpec }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND persistent_resources_id = '{{ persistent_resources_id }}' --required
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

Deletes a PersistentResource.

```sql
DELETE FROM google.aiplatform.persistent_resources
WHERE locations_id = '{{ locations_id }}' --required
AND persistent_resources_id = '{{ persistent_resources_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="reboot"
    values={[
        { label: 'reboot', value: 'reboot' }
    ]}
>
<TabItem value="reboot">

Reboots a PersistentResource.

```sql
EXEC google.aiplatform.persistent_resources.reboot 
@locationsId='{{ locationsId }}' --required, 
@persistentResourcesId='{{ persistentResourcesId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
