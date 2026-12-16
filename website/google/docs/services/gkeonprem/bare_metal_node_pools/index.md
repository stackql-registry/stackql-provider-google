--- 
title: bare_metal_node_pools
hide_title: false
hide_table_of_contents: false
keywords:
  - bare_metal_node_pools
  - gkeonprem
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the bare_metal_node_pools resource in the google gkeonprem service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>bare_metal_node_pools</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="bare_metal_node_pools" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.gkeonprem.bare_metal_node_pools" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_bare_metal_clusters_bare_metal_node_pools_get"
    values={[
        { label: 'projects_locations_bare_metal_clusters_bare_metal_node_pools_get', value: 'projects_locations_bare_metal_clusters_bare_metal_node_pools_get' },
        { label: 'projects_locations_bare_metal_clusters_bare_metal_node_pools_list', value: 'projects_locations_bare_metal_clusters_bare_metal_node_pools_list' }
    ]}
>
<TabItem value="projects_locations_bare_metal_clusters_bare_metal_node_pools_get">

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
    <td>Immutable. The bare metal node pool resource name.</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Annotations on the bare metal node pool. This field has the same restrictions as Kubernetes annotations. The total size of all keys and values combined is limited to 256k. Key can have 2 segments: prefix (optional) and name (required), separated by a slash (/). Prefix must be a DNS subdomain. Name must be 63 characters or less, begin and end with alphanumerics, with dashes (-), underscores (_), dots (.), and alphanumerics between.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which this bare metal node pool was created.</td>
</tr>
<tr>
    <td><CopyableCode code="deleteTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which this bare metal node pool was deleted. If the resource is not deleted, this must be empty</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>The display name for the bare metal node pool.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding. Allows clients to perform consistent read-modify-writes through optimistic concurrency control.</td>
</tr>
<tr>
    <td><CopyableCode code="nodePoolConfig" /></td>
    <td><code>object</code></td>
    <td>Required. Node pool configuration. (id: BareMetalNodePoolConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. If set, there are currently changes in flight to the bare metal node pool.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The current state of the bare metal node pool. (STATE_UNSPECIFIED, PROVISIONING, RUNNING, RECONCILING, STOPPING, ERROR, DEGRADED)</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>object</code></td>
    <td>Output only. ResourceStatus representing the detailed node pool status. (id: ResourceStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. The unique identifier of the bare metal node pool.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which this bare metal node pool was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="upgradePolicy" /></td>
    <td><code>object</code></td>
    <td>The worker node pool upgrade policy. (id: BareMetalNodePoolUpgradePolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="validationCheck" /></td>
    <td><code>object</code></td>
    <td>Output only. The validation check for the node pool. (id: ValidationCheck)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_bare_metal_clusters_bare_metal_node_pools_list">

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
    <td>Immutable. The bare metal node pool resource name.</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Annotations on the bare metal node pool. This field has the same restrictions as Kubernetes annotations. The total size of all keys and values combined is limited to 256k. Key can have 2 segments: prefix (optional) and name (required), separated by a slash (/). Prefix must be a DNS subdomain. Name must be 63 characters or less, begin and end with alphanumerics, with dashes (-), underscores (_), dots (.), and alphanumerics between.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which this bare metal node pool was created.</td>
</tr>
<tr>
    <td><CopyableCode code="deleteTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which this bare metal node pool was deleted. If the resource is not deleted, this must be empty</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>The display name for the bare metal node pool.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding. Allows clients to perform consistent read-modify-writes through optimistic concurrency control.</td>
</tr>
<tr>
    <td><CopyableCode code="nodePoolConfig" /></td>
    <td><code>object</code></td>
    <td>Required. Node pool configuration. (id: BareMetalNodePoolConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. If set, there are currently changes in flight to the bare metal node pool.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The current state of the bare metal node pool. (STATE_UNSPECIFIED, PROVISIONING, RUNNING, RECONCILING, STOPPING, ERROR, DEGRADED)</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>object</code></td>
    <td>Output only. ResourceStatus representing the detailed node pool status. (id: ResourceStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. The unique identifier of the bare metal node pool.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which this bare metal node pool was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="upgradePolicy" /></td>
    <td><code>object</code></td>
    <td>The worker node pool upgrade policy. (id: BareMetalNodePoolUpgradePolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="validationCheck" /></td>
    <td><code>object</code></td>
    <td>Output only. The validation check for the node pool. (id: ValidationCheck)</td>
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
    <td><a href="#projects_locations_bare_metal_clusters_bare_metal_node_pools_get"><CopyableCode code="projects_locations_bare_metal_clusters_bare_metal_node_pools_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-bare_metal_clusters_id"><code>bare_metal_clusters_id</code></a>, <a href="#parameter-bare_metal_node_pools_id"><code>bare_metal_node_pools_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-view"><code>view</code></a></td>
    <td>Gets details of a single bare metal node pool.</td>
</tr>
<tr>
    <td><a href="#projects_locations_bare_metal_clusters_bare_metal_node_pools_list"><CopyableCode code="projects_locations_bare_metal_clusters_bare_metal_node_pools_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-bare_metal_clusters_id"><code>bare_metal_clusters_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-view"><code>view</code></a></td>
    <td>Lists bare metal node pools in a given project, location and bare metal cluster.</td>
</tr>
<tr>
    <td><a href="#projects_locations_bare_metal_clusters_bare_metal_node_pools_create"><CopyableCode code="projects_locations_bare_metal_clusters_bare_metal_node_pools_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-bare_metal_clusters_id"><code>bare_metal_clusters_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-bare_metal_node_pool_id"><code>bare_metal_node_pool_id</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Creates a new bare metal node pool in a given project, location and Bare Metal cluster.</td>
</tr>
<tr>
    <td><a href="#projects_locations_bare_metal_clusters_bare_metal_node_pools_patch"><CopyableCode code="projects_locations_bare_metal_clusters_bare_metal_node_pools_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-bare_metal_clusters_id"><code>bare_metal_clusters_id</code></a>, <a href="#parameter-bare_metal_node_pools_id"><code>bare_metal_node_pools_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-allow_missing"><code>allow_missing</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Updates the parameters of a single bare metal node pool.</td>
</tr>
<tr>
    <td><a href="#projects_locations_bare_metal_clusters_bare_metal_node_pools_delete"><CopyableCode code="projects_locations_bare_metal_clusters_bare_metal_node_pools_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-bare_metal_clusters_id"><code>bare_metal_clusters_id</code></a>, <a href="#parameter-bare_metal_node_pools_id"><code>bare_metal_node_pools_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-allow_missing"><code>allow_missing</code></a>, <a href="#parameter-etag"><code>etag</code></a>, <a href="#parameter-ignore_errors"><code>ignore_errors</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Deletes a single bare metal node pool.</td>
</tr>
<tr>
    <td><a href="#projects_locations_bare_metal_clusters_bare_metal_node_pools_enroll"><CopyableCode code="projects_locations_bare_metal_clusters_bare_metal_node_pools_enroll" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-bareMetalClustersId"><code>bareMetalClustersId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Enrolls an existing bare metal node pool to the Anthos On-Prem API within a given project and location. Through enrollment, an existing node pool will become Anthos On-Prem API managed. The corresponding GCP resources will be created.</td>
</tr>
<tr>
    <td><a href="#projects_locations_bare_metal_clusters_bare_metal_node_pools_unenroll"><CopyableCode code="projects_locations_bare_metal_clusters_bare_metal_node_pools_unenroll" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-bareMetalClustersId"><code>bareMetalClustersId</code></a>, <a href="#parameter-bareMetalNodePoolsId"><code>bareMetalNodePoolsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-allowMissing"><code>allowMissing</code></a>, <a href="#parameter-etag"><code>etag</code></a>, <a href="#parameter-validateOnly"><code>validateOnly</code></a></td>
    <td>Unenrolls a bare metal node pool from Anthos On-Prem API.</td>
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
<tr id="parameter-bareMetalClustersId">
    <td><CopyableCode code="bareMetalClustersId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-bareMetalNodePoolsId">
    <td><CopyableCode code="bareMetalNodePoolsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-bare_metal_clusters_id">
    <td><CopyableCode code="bare_metal_clusters_id" /></td>
    <td><code>string</code></td>
    <td> (wire: bareMetalClustersId)</td>
</tr>
<tr id="parameter-bare_metal_node_pools_id">
    <td><CopyableCode code="bare_metal_node_pools_id" /></td>
    <td><code>string</code></td>
    <td> (wire: bareMetalNodePoolsId)</td>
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
<tr id="parameter-allowMissing">
    <td><CopyableCode code="allowMissing" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr id="parameter-allow_missing">
    <td><CopyableCode code="allow_missing" /></td>
    <td><code>boolean</code></td>
    <td> (wire: allowMissing)</td>
</tr>
<tr id="parameter-bare_metal_node_pool_id">
    <td><CopyableCode code="bare_metal_node_pool_id" /></td>
    <td><code>string</code></td>
    <td> (wire: bareMetalNodePoolId)</td>
</tr>
<tr id="parameter-etag">
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-ignore_errors">
    <td><CopyableCode code="ignore_errors" /></td>
    <td><code>boolean</code></td>
    <td> (wire: ignoreErrors)</td>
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
<tr id="parameter-validateOnly">
    <td><CopyableCode code="validateOnly" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr id="parameter-validate_only">
    <td><CopyableCode code="validate_only" /></td>
    <td><code>boolean</code></td>
    <td> (wire: validateOnly)</td>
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
    defaultValue="projects_locations_bare_metal_clusters_bare_metal_node_pools_get"
    values={[
        { label: 'projects_locations_bare_metal_clusters_bare_metal_node_pools_get', value: 'projects_locations_bare_metal_clusters_bare_metal_node_pools_get' },
        { label: 'projects_locations_bare_metal_clusters_bare_metal_node_pools_list', value: 'projects_locations_bare_metal_clusters_bare_metal_node_pools_list' }
    ]}
>
<TabItem value="projects_locations_bare_metal_clusters_bare_metal_node_pools_get">

Gets details of a single bare metal node pool.

```sql
SELECT
name,
annotations,
createTime,
deleteTime,
displayName,
etag,
nodePoolConfig,
reconciling,
state,
status,
uid,
updateTime,
upgradePolicy,
validationCheck
FROM google.gkeonprem.bare_metal_node_pools
WHERE locations_id = '{{ locations_id }}' -- required
AND bare_metal_clusters_id = '{{ bare_metal_clusters_id }}' -- required
AND bare_metal_node_pools_id = '{{ bare_metal_node_pools_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND view = '{{ view }}'
;
```
</TabItem>
<TabItem value="projects_locations_bare_metal_clusters_bare_metal_node_pools_list">

Lists bare metal node pools in a given project, location and bare metal cluster.

```sql
SELECT
name,
annotations,
createTime,
deleteTime,
displayName,
etag,
nodePoolConfig,
reconciling,
state,
status,
uid,
updateTime,
upgradePolicy,
validationCheck
FROM google.gkeonprem.bare_metal_node_pools
WHERE locations_id = '{{ locations_id }}' -- required
AND bare_metal_clusters_id = '{{ bare_metal_clusters_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND view = '{{ view }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_locations_bare_metal_clusters_bare_metal_node_pools_create"
    values={[
        { label: 'projects_locations_bare_metal_clusters_bare_metal_node_pools_create', value: 'projects_locations_bare_metal_clusters_bare_metal_node_pools_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_bare_metal_clusters_bare_metal_node_pools_create">

Creates a new bare metal node pool in a given project, location and Bare Metal cluster.

```sql
INSERT INTO google.gkeonprem.bare_metal_node_pools (
data__annotations,
data__displayName,
data__etag,
data__name,
data__nodePoolConfig,
data__upgradePolicy,
locations_id,
bare_metal_clusters_id,
projectsId,
bare_metal_node_pool_id,
validate_only
)
SELECT 
'{{ annotations }}',
'{{ displayName }}',
'{{ etag }}',
'{{ name }}',
'{{ nodePoolConfig }}',
'{{ upgradePolicy }}',
'{{ locations_id }}',
'{{ bare_metal_clusters_id }}',
'{{ projectsId }}',
'{{ bare_metal_node_pool_id }}',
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
- name: bare_metal_node_pools
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the bare_metal_node_pools resource.
    - name: bare_metal_clusters_id
      value: "{{ bare_metal_clusters_id }}"
      description: Required parameter for the bare_metal_node_pools resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the bare_metal_node_pools resource.
    - name: annotations
      value: "{{ annotations }}"
      description: |
        Annotations on the bare metal node pool. This field has the same restrictions as Kubernetes annotations. The total size of all keys and values combined is limited to 256k. Key can have 2 segments: prefix (optional) and name (required), separated by a slash (/). Prefix must be a DNS subdomain. Name must be 63 characters or less, begin and end with alphanumerics, with dashes (-), underscores (_), dots (.), and alphanumerics between.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        The display name for the bare metal node pool.
    - name: etag
      value: "{{ etag }}"
      description: |
        This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding. Allows clients to perform consistent read-modify-writes through optimistic concurrency control.
    - name: name
      value: "{{ name }}"
      description: |
        Immutable. The bare metal node pool resource name.
    - name: nodePoolConfig
      description: |
        Required. Node pool configuration.
      value:
        kubeletConfig:
          registryBurst: {{ registryBurst }}
          registryPullQps: {{ registryPullQps }}
          serializeImagePullsDisabled: {{ serializeImagePullsDisabled }}
        labels: "{{ labels }}"
        nodeConfigs:
          - labels: "{{ labels }}"
            nodeIp: "{{ nodeIp }}"
        operatingSystem: "{{ operatingSystem }}"
        taints:
          - effect: "{{ effect }}"
            key: "{{ key }}"
            value: "{{ value }}"
    - name: upgradePolicy
      description: |
        The worker node pool upgrade policy.
      value:
        parallelUpgradeConfig:
          concurrentNodes: {{ concurrentNodes }}
          minimumAvailableNodes: {{ minimumAvailableNodes }}
    - name: bare_metal_node_pool_id
      value: "{{ bare_metal_node_pool_id }}"
    - name: validate_only
      value: {{ validate_only }}
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_bare_metal_clusters_bare_metal_node_pools_patch"
    values={[
        { label: 'projects_locations_bare_metal_clusters_bare_metal_node_pools_patch', value: 'projects_locations_bare_metal_clusters_bare_metal_node_pools_patch' }
    ]}
>
<TabItem value="projects_locations_bare_metal_clusters_bare_metal_node_pools_patch">

Updates the parameters of a single bare metal node pool.

```sql
UPDATE google.gkeonprem.bare_metal_node_pools
SET 
data__annotations = '{{ annotations }}',
data__displayName = '{{ displayName }}',
data__etag = '{{ etag }}',
data__name = '{{ name }}',
data__nodePoolConfig = '{{ nodePoolConfig }}',
data__upgradePolicy = '{{ upgradePolicy }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND bare_metal_clusters_id = '{{ bare_metal_clusters_id }}' --required
AND bare_metal_node_pools_id = '{{ bare_metal_node_pools_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND allow_missing = {{ allow_missing}}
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
    defaultValue="projects_locations_bare_metal_clusters_bare_metal_node_pools_delete"
    values={[
        { label: 'projects_locations_bare_metal_clusters_bare_metal_node_pools_delete', value: 'projects_locations_bare_metal_clusters_bare_metal_node_pools_delete' }
    ]}
>
<TabItem value="projects_locations_bare_metal_clusters_bare_metal_node_pools_delete">

Deletes a single bare metal node pool.

```sql
DELETE FROM google.gkeonprem.bare_metal_node_pools
WHERE locations_id = '{{ locations_id }}' --required
AND bare_metal_clusters_id = '{{ bare_metal_clusters_id }}' --required
AND bare_metal_node_pools_id = '{{ bare_metal_node_pools_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND allow_missing = '{{ allow_missing }}'
AND etag = '{{ etag }}'
AND ignore_errors = '{{ ignore_errors }}'
AND validate_only = '{{ validate_only }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="projects_locations_bare_metal_clusters_bare_metal_node_pools_enroll"
    values={[
        { label: 'projects_locations_bare_metal_clusters_bare_metal_node_pools_enroll', value: 'projects_locations_bare_metal_clusters_bare_metal_node_pools_enroll' },
        { label: 'projects_locations_bare_metal_clusters_bare_metal_node_pools_unenroll', value: 'projects_locations_bare_metal_clusters_bare_metal_node_pools_unenroll' }
    ]}
>
<TabItem value="projects_locations_bare_metal_clusters_bare_metal_node_pools_enroll">

Enrolls an existing bare metal node pool to the Anthos On-Prem API within a given project and location. Through enrollment, an existing node pool will become Anthos On-Prem API managed. The corresponding GCP resources will be created.

```sql
EXEC google.gkeonprem.bare_metal_node_pools.projects_locations_bare_metal_clusters_bare_metal_node_pools_enroll 
@locationsId='{{ locationsId }}' --required, 
@bareMetalClustersId='{{ bareMetalClustersId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"bareMetalNodePoolId": "{{ bareMetalNodePoolId }}", 
"validateOnly": {{ validateOnly }}
}'
;
```
</TabItem>
<TabItem value="projects_locations_bare_metal_clusters_bare_metal_node_pools_unenroll">

Unenrolls a bare metal node pool from Anthos On-Prem API.

```sql
EXEC google.gkeonprem.bare_metal_node_pools.projects_locations_bare_metal_clusters_bare_metal_node_pools_unenroll 
@locationsId='{{ locationsId }}' --required, 
@bareMetalClustersId='{{ bareMetalClustersId }}' --required, 
@bareMetalNodePoolsId='{{ bareMetalNodePoolsId }}' --required, 
@projectsId='{{ projectsId }}' --required, 
@allowMissing={{ allowMissing }}, 
@etag='{{ etag }}', 
@validateOnly={{ validateOnly }}
;
```
</TabItem>
</Tabs>
