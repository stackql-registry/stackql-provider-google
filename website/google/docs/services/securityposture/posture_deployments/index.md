--- 
title: posture_deployments
hide_title: false
hide_table_of_contents: false
keywords:
  - posture_deployments
  - securityposture
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the posture_deployments resource in the google securityposture service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>posture_deployments</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="posture_deployments" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.securityposture.posture_deployments" /></td></tr>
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
    <td>Required. Identifier. The name of the posture deployment, in the format `organizations/&#123;organization&#125;/locations/global/postureDeployments/&#123;deployment_id&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Optional. The user-specified annotations for the posture deployment. For details about the values you can use in an annotation, see [AIP-148: Standard fields](https://google.aip.dev/148#annotations).</td>
</tr>
<tr>
    <td><CopyableCode code="categories" /></td>
    <td><code>array</code></td>
    <td>Output only. The categories that the posture deployment belongs to, as determined by the Security Posture API.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the posture deployment was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A description of the posture deployment.</td>
</tr>
<tr>
    <td><CopyableCode code="desiredPostureId" /></td>
    <td><code>string</code></td>
    <td>Output only. The posture ID that was specified for the deployment. Present only if the posture deployment is in a failed state.</td>
</tr>
<tr>
    <td><CopyableCode code="desiredPostureRevisionId" /></td>
    <td><code>string</code></td>
    <td>Output only. The revision ID of the posture that was specified for the deployment. Present only if the deployment is in a failed state.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. An opaque identifier for the current version of the posture deployment. To prevent concurrent updates from overwriting each other, always provide the `etag` when you update a posture deployment. You can also provide the `etag` when you delete a posture deployment, to help ensure that you're deleting the intended posture deployment.</td>
</tr>
<tr>
    <td><CopyableCode code="failureMessage" /></td>
    <td><code>string</code></td>
    <td>Output only. A description of why the posture deployment failed. Present only if the deployment is in a failed state.</td>
</tr>
<tr>
    <td><CopyableCode code="postureId" /></td>
    <td><code>string</code></td>
    <td>Required. The posture used in the deployment, in the format `organizations/&#123;organization&#125;/locations/global/postures/&#123;posture_id&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="postureRevisionId" /></td>
    <td><code>string</code></td>
    <td>Required. The revision ID of the posture used in the deployment.</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether the posture deployment is in the process of being updated.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the posture deployment. (STATE_UNSPECIFIED, CREATING, DELETING, UPDATING, ACTIVE, CREATE_FAILED, UPDATE_FAILED, DELETE_FAILED)</td>
</tr>
<tr>
    <td><CopyableCode code="targetResource" /></td>
    <td><code>string</code></td>
    <td>Required. The organization, folder, or project where the posture is deployed. Uses one of the following formats: * `organizations/&#123;organization_number&#125;` * `folders/&#123;folder_number&#125;` * `projects/&#123;project_number&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the posture deployment was last updated.</td>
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
    <td>Required. Identifier. The name of the posture deployment, in the format `organizations/&#123;organization&#125;/locations/global/postureDeployments/&#123;deployment_id&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Optional. The user-specified annotations for the posture deployment. For details about the values you can use in an annotation, see [AIP-148: Standard fields](https://google.aip.dev/148#annotations).</td>
</tr>
<tr>
    <td><CopyableCode code="categories" /></td>
    <td><code>array</code></td>
    <td>Output only. The categories that the posture deployment belongs to, as determined by the Security Posture API.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the posture deployment was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A description of the posture deployment.</td>
</tr>
<tr>
    <td><CopyableCode code="desiredPostureId" /></td>
    <td><code>string</code></td>
    <td>Output only. The posture ID that was specified for the deployment. Present only if the posture deployment is in a failed state.</td>
</tr>
<tr>
    <td><CopyableCode code="desiredPostureRevisionId" /></td>
    <td><code>string</code></td>
    <td>Output only. The revision ID of the posture that was specified for the deployment. Present only if the deployment is in a failed state.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. An opaque identifier for the current version of the posture deployment. To prevent concurrent updates from overwriting each other, always provide the `etag` when you update a posture deployment. You can also provide the `etag` when you delete a posture deployment, to help ensure that you're deleting the intended posture deployment.</td>
</tr>
<tr>
    <td><CopyableCode code="failureMessage" /></td>
    <td><code>string</code></td>
    <td>Output only. A description of why the posture deployment failed. Present only if the deployment is in a failed state.</td>
</tr>
<tr>
    <td><CopyableCode code="postureId" /></td>
    <td><code>string</code></td>
    <td>Required. The posture used in the deployment, in the format `organizations/&#123;organization&#125;/locations/global/postures/&#123;posture_id&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="postureRevisionId" /></td>
    <td><code>string</code></td>
    <td>Required. The revision ID of the posture used in the deployment.</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether the posture deployment is in the process of being updated.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the posture deployment. (STATE_UNSPECIFIED, CREATING, DELETING, UPDATING, ACTIVE, CREATE_FAILED, UPDATE_FAILED, DELETE_FAILED)</td>
</tr>
<tr>
    <td><CopyableCode code="targetResource" /></td>
    <td><code>string</code></td>
    <td>Required. The organization, folder, or project where the posture is deployed. Uses one of the following formats: * `organizations/&#123;organization_number&#125;` * `folders/&#123;folder_number&#125;` * `projects/&#123;project_number&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the posture deployment was last updated.</td>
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
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-posture_deployments_id"><code>posture_deployments_id</code></a></td>
    <td></td>
    <td>Gets details for a PostureDeployment.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists every PostureDeployment in a project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-posture_deployment_id"><code>posture_deployment_id</code></a></td>
    <td>Creates a new PostureDeployment in a given project and location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-posture_deployments_id"><code>posture_deployments_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates an existing PostureDeployment. To prevent concurrent updates from overwriting each other, always follow the read-modify-write pattern when you update a posture deployment: 1. Call GetPostureDeployment to get the current version of the deployment. 2. Update the fields in the deployment as needed. 3. Call UpdatePostureDeployment to update the deployment. Ensure that your request includes the `etag` value from the GetPostureDeployment response. **Important:** If you omit the `etag` when you call UpdatePostureDeployment, then the updated deployment unconditionally overwrites the existing deployment.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-posture_deployments_id"><code>posture_deployments_id</code></a></td>
    <td><a href="#parameter-etag"><code>etag</code></a></td>
    <td>Deletes a PostureDeployment.</td>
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
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-posture_deployments_id">
    <td><CopyableCode code="posture_deployments_id" /></td>
    <td><code>string</code></td>
    <td> (wire: postureDeploymentsId)</td>
</tr>
<tr id="parameter-etag">
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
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
<tr id="parameter-posture_deployment_id">
    <td><CopyableCode code="posture_deployment_id" /></td>
    <td><code>string</code></td>
    <td> (wire: postureDeploymentId)</td>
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

Gets details for a PostureDeployment.

```sql
SELECT
name,
annotations,
categories,
createTime,
description,
desiredPostureId,
desiredPostureRevisionId,
etag,
failureMessage,
postureId,
postureRevisionId,
reconciling,
state,
targetResource,
updateTime
FROM google.securityposture.posture_deployments
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND posture_deployments_id = '{{ posture_deployments_id }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists every PostureDeployment in a project and location.

```sql
SELECT
name,
annotations,
categories,
createTime,
description,
desiredPostureId,
desiredPostureRevisionId,
etag,
failureMessage,
postureId,
postureRevisionId,
reconciling,
state,
targetResource,
updateTime
FROM google.securityposture.posture_deployments
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND filter = '{{ filter }}'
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

Creates a new PostureDeployment in a given project and location.

```sql
INSERT INTO google.securityposture.posture_deployments (
data__annotations,
data__description,
data__etag,
data__name,
data__postureId,
data__postureRevisionId,
data__targetResource,
organizations_id,
locations_id,
posture_deployment_id
)
SELECT 
'{{ annotations }}',
'{{ description }}',
'{{ etag }}',
'{{ name }}',
'{{ postureId }}',
'{{ postureRevisionId }}',
'{{ targetResource }}',
'{{ organizations_id }}',
'{{ locations_id }}',
'{{ posture_deployment_id }}'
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
- name: posture_deployments
  props:
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the posture_deployments resource.
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the posture_deployments resource.
    - name: annotations
      value: "{{ annotations }}"
      description: |
        Optional. The user-specified annotations for the posture deployment. For details about the values you can use in an annotation, see [AIP-148: Standard fields](https://google.aip.dev/148#annotations).
    - name: description
      value: "{{ description }}"
      description: |
        Optional. A description of the posture deployment.
    - name: etag
      value: "{{ etag }}"
      description: |
        Optional. An opaque identifier for the current version of the posture deployment. To prevent concurrent updates from overwriting each other, always provide the \`etag\` when you update a posture deployment. You can also provide the \`etag\` when you delete a posture deployment, to help ensure that you're deleting the intended posture deployment.
    - name: name
      value: "{{ name }}"
      description: |
        Required. Identifier. The name of the posture deployment, in the format \`organizations/{organization}/locations/global/postureDeployments/{deployment_id}\`.
    - name: postureId
      value: "{{ postureId }}"
      description: |
        Required. The posture used in the deployment, in the format \`organizations/{organization}/locations/global/postures/{posture_id}\`.
    - name: postureRevisionId
      value: "{{ postureRevisionId }}"
      description: |
        Required. The revision ID of the posture used in the deployment.
    - name: targetResource
      value: "{{ targetResource }}"
      description: |
        Required. The organization, folder, or project where the posture is deployed. Uses one of the following formats: * \`organizations/{organization_number}\` * \`folders/{folder_number}\` * \`projects/{project_number}\`
    - name: posture_deployment_id
      value: "{{ posture_deployment_id }}"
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

Updates an existing PostureDeployment. To prevent concurrent updates from overwriting each other, always follow the read-modify-write pattern when you update a posture deployment: 1. Call GetPostureDeployment to get the current version of the deployment. 2. Update the fields in the deployment as needed. 3. Call UpdatePostureDeployment to update the deployment. Ensure that your request includes the `etag` value from the GetPostureDeployment response. **Important:** If you omit the `etag` when you call UpdatePostureDeployment, then the updated deployment unconditionally overwrites the existing deployment.

```sql
UPDATE google.securityposture.posture_deployments
SET 
data__annotations = '{{ annotations }}',
data__description = '{{ description }}',
data__etag = '{{ etag }}',
data__name = '{{ name }}',
data__postureId = '{{ postureId }}',
data__postureRevisionId = '{{ postureRevisionId }}',
data__targetResource = '{{ targetResource }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND posture_deployments_id = '{{ posture_deployments_id }}' --required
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

Deletes a PostureDeployment.

```sql
DELETE FROM google.securityposture.posture_deployments
WHERE organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND posture_deployments_id = '{{ posture_deployments_id }}' --required
AND etag = '{{ etag }}'
;
```
</TabItem>
</Tabs>
