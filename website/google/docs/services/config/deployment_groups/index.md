--- 
title: deployment_groups
hide_title: false
hide_table_of_contents: false
keywords:
  - deployment_groups
  - config
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the deployment_groups resource in the google config service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>deployment_groups</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="deployment_groups" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.config.deployment_groups" /></td></tr>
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
    <td>Identifier. The name of the deployment group. Format: 'projects/&#123;project_id&#125;/locations/&#123;location&#125;/deploymentGroups/&#123;deployment_group&#125;'.</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Optional. Arbitrary key-value metadata storage e.g. to help client tools identify deployment group during automation. See https://google.aip.dev/148#annotations for details on format and size limitations.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the deployment group was created.</td>
</tr>
<tr>
    <td><CopyableCode code="deploymentUnits" /></td>
    <td><code>array</code></td>
    <td>The deployment units of the deployment group in a DAG like structure. When a deployment group is being provisioned, the deployment units are deployed in a DAG order. The provided units must be in a DAG order, otherwise an error will be returned.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User-defined metadata for the deployment group.</td>
</tr>
<tr>
    <td><CopyableCode code="provisioningError" /></td>
    <td><code>object</code></td>
    <td>Output only. The error status of the deployment group provisioning or deprovisioning. (id: Status)</td>
</tr>
<tr>
    <td><CopyableCode code="provisioningState" /></td>
    <td><code>string</code></td>
    <td>Output only. The provisioning state of the deployment group. (PROVISIONING_STATE_UNSPECIFIED, PROVISIONING, PROVISIONED, FAILED_TO_PROVISION, DEPROVISIONING, DEPROVISIONED, FAILED_TO_DEPROVISION)</td>
</tr>
<tr>
    <td><CopyableCode code="provisioningStateDescription" /></td>
    <td><code>string</code></td>
    <td>Output only. Additional information regarding the current provisioning state.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Current state of the deployment group. (STATE_UNSPECIFIED, CREATING, ACTIVE, UPDATING, DELETING, FAILED, SUSPENDED, DELETED)</td>
</tr>
<tr>
    <td><CopyableCode code="stateDescription" /></td>
    <td><code>string</code></td>
    <td>Output only. Additional information regarding the current state.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the deployment group was last updated.</td>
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
    <td>Identifier. The name of the deployment group. Format: 'projects/&#123;project_id&#125;/locations/&#123;location&#125;/deploymentGroups/&#123;deployment_group&#125;'.</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Optional. Arbitrary key-value metadata storage e.g. to help client tools identify deployment group during automation. See https://google.aip.dev/148#annotations for details on format and size limitations.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the deployment group was created.</td>
</tr>
<tr>
    <td><CopyableCode code="deploymentUnits" /></td>
    <td><code>array</code></td>
    <td>The deployment units of the deployment group in a DAG like structure. When a deployment group is being provisioned, the deployment units are deployed in a DAG order. The provided units must be in a DAG order, otherwise an error will be returned.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User-defined metadata for the deployment group.</td>
</tr>
<tr>
    <td><CopyableCode code="provisioningError" /></td>
    <td><code>object</code></td>
    <td>Output only. The error status of the deployment group provisioning or deprovisioning. (id: Status)</td>
</tr>
<tr>
    <td><CopyableCode code="provisioningState" /></td>
    <td><code>string</code></td>
    <td>Output only. The provisioning state of the deployment group. (PROVISIONING_STATE_UNSPECIFIED, PROVISIONING, PROVISIONED, FAILED_TO_PROVISION, DEPROVISIONING, DEPROVISIONED, FAILED_TO_DEPROVISION)</td>
</tr>
<tr>
    <td><CopyableCode code="provisioningStateDescription" /></td>
    <td><code>string</code></td>
    <td>Output only. Additional information regarding the current provisioning state.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Current state of the deployment group. (STATE_UNSPECIFIED, CREATING, ACTIVE, UPDATING, DELETING, FAILED, SUSPENDED, DELETED)</td>
</tr>
<tr>
    <td><CopyableCode code="stateDescription" /></td>
    <td><code>string</code></td>
    <td>Output only. Additional information regarding the current state.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the deployment group was last updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-deployment_groups_id"><code>deployment_groups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Get a DeploymentGroup for a given project and location.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>List DeploymentGroups for a given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-deployment_group_id"><code>deployment_group_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a DeploymentGroup The newly created DeploymentGroup will be in the `CREATING` state and can be retrieved via Get and List calls.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-deployment_groups_id"><code>deployment_groups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a DeploymentGroup</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-deployment_groups_id"><code>deployment_groups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-deployment_reference_policy"><code>deployment_reference_policy</code></a>, <a href="#parameter-force"><code>force</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a DeploymentGroup</td>
</tr>
<tr>
    <td><a href="#deprovision"><CopyableCode code="deprovision" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-deploymentGroupsId"><code>deploymentGroupsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deprovisions a deployment group. NOTE: As a first step of this operation, Infra Manager will automatically delete any Deployments that were part of the *last successful* DeploymentGroupRevision but are *no longer* included in the *current* DeploymentGroup definition (e.g., following an `UpdateDeploymentGroup` call), along with their actuated resources.</td>
</tr>
<tr>
    <td><a href="#provision"><CopyableCode code="provision" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-deploymentGroupsId"><code>deploymentGroupsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Provisions a deployment group. NOTE: As a first step of this operation, Infra Manager will automatically delete any Deployments that were part of the *last successful* DeploymentGroupRevision but are *no longer* included in the *current* DeploymentGroup definition (e.g., following an `UpdateDeploymentGroup` call), along with their actuated resources.</td>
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
<tr id="parameter-deploymentGroupsId">
    <td><CopyableCode code="deploymentGroupsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-deployment_groups_id">
    <td><CopyableCode code="deployment_groups_id" /></td>
    <td><code>string</code></td>
    <td> (wire: deploymentGroupsId)</td>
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
<tr id="parameter-deployment_group_id">
    <td><CopyableCode code="deployment_group_id" /></td>
    <td><code>string</code></td>
    <td> (wire: deploymentGroupId)</td>
</tr>
<tr id="parameter-deployment_reference_policy">
    <td><CopyableCode code="deployment_reference_policy" /></td>
    <td><code>string</code></td>
    <td> (wire: deploymentReferencePolicy)</td>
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

Get a DeploymentGroup for a given project and location.

```sql
SELECT
name,
annotations,
createTime,
deploymentUnits,
labels,
provisioningError,
provisioningState,
provisioningStateDescription,
state,
stateDescription,
updateTime
FROM google.config.deployment_groups
WHERE locations_id = '{{ locations_id }}' -- required
AND deployment_groups_id = '{{ deployment_groups_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

List DeploymentGroups for a given project and location.

```sql
SELECT
name,
annotations,
createTime,
deploymentUnits,
labels,
provisioningError,
provisioningState,
provisioningStateDescription,
state,
stateDescription,
updateTime
FROM google.config.deployment_groups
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

Creates a DeploymentGroup The newly created DeploymentGroup will be in the `CREATING` state and can be retrieved via Get and List calls.

```sql
INSERT INTO google.config.deployment_groups (
data__annotations,
data__deploymentUnits,
data__labels,
data__name,
locations_id,
projectsId,
deployment_group_id,
request_id
)
SELECT 
'{{ annotations }}',
'{{ deploymentUnits }}',
'{{ labels }}',
'{{ name }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ deployment_group_id }}',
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
- name: deployment_groups
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the deployment_groups resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the deployment_groups resource.
    - name: annotations
      value: "{{ annotations }}"
      description: |
        Optional. Arbitrary key-value metadata storage e.g. to help client tools identify deployment group during automation. See https://google.aip.dev/148#annotations for details on format and size limitations.
    - name: deploymentUnits
      description: |
        The deployment units of the deployment group in a DAG like structure. When a deployment group is being provisioned, the deployment units are deployed in a DAG order. The provided units must be in a DAG order, otherwise an error will be returned.
      value:
        - dependencies: "{{ dependencies }}"
          deployment: "{{ deployment }}"
          id: "{{ id }}"
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. User-defined metadata for the deployment group.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The name of the deployment group. Format: 'projects/{project_id}/locations/{location}/deploymentGroups/{deployment_group}'.
    - name: deployment_group_id
      value: "{{ deployment_group_id }}"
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

Updates a DeploymentGroup

```sql
UPDATE google.config.deployment_groups
SET 
data__annotations = '{{ annotations }}',
data__deploymentUnits = '{{ deploymentUnits }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND deployment_groups_id = '{{ deployment_groups_id }}' --required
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

Deletes a DeploymentGroup

```sql
DELETE FROM google.config.deployment_groups
WHERE locations_id = '{{ locations_id }}' --required
AND deployment_groups_id = '{{ deployment_groups_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND deployment_reference_policy = '{{ deployment_reference_policy }}'
AND force = '{{ force }}'
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="deprovision"
    values={[
        { label: 'deprovision', value: 'deprovision' },
        { label: 'provision', value: 'provision' }
    ]}
>
<TabItem value="deprovision">

Deprovisions a deployment group. NOTE: As a first step of this operation, Infra Manager will automatically delete any Deployments that were part of the *last successful* DeploymentGroupRevision but are *no longer* included in the *current* DeploymentGroup definition (e.g., following an `UpdateDeploymentGroup` call), along with their actuated resources.

```sql
EXEC google.config.deployment_groups.deprovision 
@locationsId='{{ locationsId }}' --required, 
@deploymentGroupsId='{{ deploymentGroupsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"deletePolicy": "{{ deletePolicy }}", 
"force": {{ force }}
}'
;
```
</TabItem>
<TabItem value="provision">

Provisions a deployment group. NOTE: As a first step of this operation, Infra Manager will automatically delete any Deployments that were part of the *last successful* DeploymentGroupRevision but are *no longer* included in the *current* DeploymentGroup definition (e.g., following an `UpdateDeploymentGroup` call), along with their actuated resources.

```sql
EXEC google.config.deployment_groups.provision 
@locationsId='{{ locationsId }}' --required, 
@deploymentGroupsId='{{ deploymentGroupsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"deploymentSpecs": "{{ deploymentSpecs }}"
}'
;
```
</TabItem>
</Tabs>
