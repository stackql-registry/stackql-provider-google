--- 
title: blue_green_deployments
hide_title: false
hide_table_of_contents: false
keywords:
  - blue_green_deployments
  - sqladmin
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the blue_green_deployments resource in the google sqladmin service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>blue_green_deployments</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="blue_green_deployments" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.sqladmin.blue_green_deployments" /></td></tr>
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
    <td>Output only. Identifier. The full resource name of the deployment. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/blueGreenDeployments/&#123;deployment_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the deployment was created. Example: `2024-01-01T00:00:00Z`</td>
</tr>
<tr>
    <td><CopyableCode code="deploymentMappings" /></td>
    <td><code>array</code></td>
    <td>Output only. A list representing the pairs of source and target instances in the deployment.</td>
</tr>
<tr>
    <td><CopyableCode code="deploymentTasks" /></td>
    <td><code>object</code></td>
    <td>Output only. Combined list of tasks for all paired nodes. (id: DeploymentTasks)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. User-provided description for the deployment. The description can be up to 255 characters long.</td>
</tr>
<tr>
    <td><CopyableCode code="errorDetail" /></td>
    <td><code>string</code></td>
    <td>Output only. Provides details on why switchover is not possible. This field is empty unless a switchover attempt failed or the state is `SWITCHOVER_NOT_READY`. Example: "The target database version does not match the source instance database version."</td>
</tr>
<tr>
    <td><CopyableCode code="requestedConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Immutable. Optional on create, and immutable. The configuration intended for the target instance(s) when the deployment was created. (id: RequestedConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="sourceInstance" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. Required on create, and immutable. The full resource name of the source instance (the "blue" instance). Format: projects/&#123;project&#125;/instances/&#123;instance&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The current state of the blue-green deployment. (STATE_UNSPECIFIED, PROVISIONING, SWITCHOVER_READY, SWITCHOVER_NOT_READY, SWITCHOVER_IN_PROGRESS, SWITCHOVER_COMPLETED, DELETING)</td>
</tr>
<tr>
    <td><CopyableCode code="switchoverTargetInstance" /></td>
    <td><code>string</code></td>
    <td>Output only. The full resource name of the primary target instance (the "green" instance) that will be promoted during switchover. This field is always populated once the deployment is created. Format: projects/&#123;project&#125;/instances/&#123;instance&#125;</td>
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
    <td>Output only. Identifier. The full resource name of the deployment. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/blueGreenDeployments/&#123;deployment_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the deployment was created. Example: `2024-01-01T00:00:00Z`</td>
</tr>
<tr>
    <td><CopyableCode code="deploymentMappings" /></td>
    <td><code>array</code></td>
    <td>Output only. A list representing the pairs of source and target instances in the deployment.</td>
</tr>
<tr>
    <td><CopyableCode code="deploymentTasks" /></td>
    <td><code>object</code></td>
    <td>Output only. Combined list of tasks for all paired nodes. (id: DeploymentTasks)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. User-provided description for the deployment. The description can be up to 255 characters long.</td>
</tr>
<tr>
    <td><CopyableCode code="errorDetail" /></td>
    <td><code>string</code></td>
    <td>Output only. Provides details on why switchover is not possible. This field is empty unless a switchover attempt failed or the state is `SWITCHOVER_NOT_READY`. Example: "The target database version does not match the source instance database version."</td>
</tr>
<tr>
    <td><CopyableCode code="requestedConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Immutable. Optional on create, and immutable. The configuration intended for the target instance(s) when the deployment was created. (id: RequestedConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="sourceInstance" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. Required on create, and immutable. The full resource name of the source instance (the "blue" instance). Format: projects/&#123;project&#125;/instances/&#123;instance&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The current state of the blue-green deployment. (STATE_UNSPECIFIED, PROVISIONING, SWITCHOVER_READY, SWITCHOVER_NOT_READY, SWITCHOVER_IN_PROGRESS, SWITCHOVER_COMPLETED, DELETING)</td>
</tr>
<tr>
    <td><CopyableCode code="switchoverTargetInstance" /></td>
    <td><code>string</code></td>
    <td>Output only. The full resource name of the primary target instance (the "green" instance) that will be promoted during switchover. This field is always populated once the deployment is created. Format: projects/&#123;project&#125;/instances/&#123;instance&#125;</td>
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
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-blue_green_deployments_id"><code>blue_green_deployments_id</code></a></td>
    <td><a href="#parameter-view"><code>view</code></a></td>
    <td>Retrieves a blue-green deployment resource under a given project and location.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists blue-green deployments under a given project.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-blue_green_deployment_id"><code>blue_green_deployment_id</code></a></td>
    <td>Creates a blue-green deployment under a given project and location.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-blue_green_deployments_id"><code>blue_green_deployments_id</code></a></td>
    <td><a href="#parameter-delete_old_source"><code>delete_old_source</code></a></td>
    <td>Deletes a blue-green deployment.</td>
</tr>
<tr>
    <td><a href="#switchover"><CopyableCode code="switchover" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a>, <a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-blueGreenDeploymentsId"><code>blueGreenDeploymentsId</code></a></td>
    <td></td>
    <td>Switches over to green instance for a blue-green deployment.</td>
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
<tr id="parameter-blueGreenDeploymentsId">
    <td><CopyableCode code="blueGreenDeploymentsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-blue_green_deployments_id">
    <td><CopyableCode code="blue_green_deployments_id" /></td>
    <td><code>string</code></td>
    <td> (wire: blueGreenDeploymentsId)</td>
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
    <td></td>
</tr>
<tr id="parameter-projects_id">
    <td><CopyableCode code="projects_id" /></td>
    <td><code>string</code></td>
    <td> (wire: projectsId)</td>
</tr>
<tr id="parameter-blue_green_deployment_id">
    <td><CopyableCode code="blue_green_deployment_id" /></td>
    <td><code>string</code></td>
    <td> (wire: blueGreenDeploymentId)</td>
</tr>
<tr id="parameter-delete_old_source">
    <td><CopyableCode code="delete_old_source" /></td>
    <td><code>boolean</code></td>
    <td> (wire: deleteOldSource)</td>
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

Retrieves a blue-green deployment resource under a given project and location.

```sql
SELECT
name,
createTime,
deploymentMappings,
deploymentTasks,
description,
errorDetail,
requestedConfig,
sourceInstance,
state,
switchoverTargetInstance
FROM google.sqladmin.blue_green_deployments
WHERE projects_id = '{{ projects_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND blue_green_deployments_id = '{{ blue_green_deployments_id }}' -- required
AND view = '{{ view }}'
;
```
</TabItem>
<TabItem value="list">

Lists blue-green deployments under a given project.

```sql
SELECT
name,
createTime,
deploymentMappings,
deploymentTasks,
description,
errorDetail,
requestedConfig,
sourceInstance,
state,
switchoverTargetInstance
FROM google.sqladmin.blue_green_deployments
WHERE projects_id = '{{ projects_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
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

Creates a blue-green deployment under a given project and location.

```sql
INSERT INTO google.sqladmin.blue_green_deployments (
data__description,
data__requestedConfig,
data__sourceInstance,
projects_id,
locations_id,
blue_green_deployment_id
)
SELECT 
'{{ description }}',
'{{ requestedConfig }}',
'{{ sourceInstance }}',
'{{ projects_id }}',
'{{ locations_id }}',
'{{ blue_green_deployment_id }}'
RETURNING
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
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: blue_green_deployments
  props:
    - name: projects_id
      value: "{{ projects_id }}"
      description: Required parameter for the blue_green_deployments resource.
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the blue_green_deployments resource.
    - name: description
      value: "{{ description }}"
      description: |
        Optional. User-provided description for the deployment. The description can be up to 255 characters long.
    - name: requestedConfig
      description: |
        Optional. Immutable. Optional on create, and immutable. The configuration intended for the target instance(s) when the deployment was created.
      value:
        databaseVersion: "{{ databaseVersion }}"
    - name: sourceInstance
      value: "{{ sourceInstance }}"
      description: |
        Required. Immutable. Required on create, and immutable. The full resource name of the source instance (the "blue" instance). Format: projects/{project}/instances/{instance}
    - name: blue_green_deployment_id
      value: "{{ blue_green_deployment_id }}"
`}</CodeBlock>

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

Deletes a blue-green deployment.

```sql
DELETE FROM google.sqladmin.blue_green_deployments
WHERE projects_id = '{{ projects_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND blue_green_deployments_id = '{{ blue_green_deployments_id }}' --required
AND delete_old_source = '{{ delete_old_source }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="switchover"
    values={[
        { label: 'switchover', value: 'switchover' }
    ]}
>
<TabItem value="switchover">

Switches over to green instance for a blue-green deployment.

```sql
EXEC google.sqladmin.blue_green_deployments.switchover 
@projectsId='{{ projectsId }}' --required, 
@locationsId='{{ locationsId }}' --required, 
@blueGreenDeploymentsId='{{ blueGreenDeploymentsId }}' --required 
;
```
</TabItem>
</Tabs>
