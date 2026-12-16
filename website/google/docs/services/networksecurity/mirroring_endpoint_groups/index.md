--- 
title: mirroring_endpoint_groups
hide_title: false
hide_table_of_contents: false
keywords:
  - mirroring_endpoint_groups
  - networksecurity
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the mirroring_endpoint_groups resource in the google networksecurity service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>mirroring_endpoint_groups</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="mirroring_endpoint_groups" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.networksecurity.mirroring_endpoint_groups" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_mirroring_endpoint_groups_get"
    values={[
        { label: 'projects_locations_mirroring_endpoint_groups_get', value: 'projects_locations_mirroring_endpoint_groups_get' },
        { label: 'projects_locations_mirroring_endpoint_groups_list', value: 'projects_locations_mirroring_endpoint_groups_list' }
    ]}
>
<TabItem value="projects_locations_mirroring_endpoint_groups_get">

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
    <td>Immutable. Identifier. The resource name of this endpoint group, for example: `projects/123456789/locations/global/mirroringEndpointGroups/my-eg`. See https://google.aip.dev/122 for more details.</td>
</tr>
<tr>
    <td><CopyableCode code="associations" /></td>
    <td><code>array</code></td>
    <td>Output only. List of associations to this endpoint group.</td>
</tr>
<tr>
    <td><CopyableCode code="connectedDeploymentGroups" /></td>
    <td><code>array</code></td>
    <td>Output only. List of details about the connected deployment groups to this endpoint group.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the resource was created. See https://google.aip.dev/148#timestamps.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. User-provided description of the endpoint group. Used as additional context for the endpoint group.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels are key/value pairs that help to organize and filter resources.</td>
</tr>
<tr>
    <td><CopyableCode code="mirroringDeploymentGroup" /></td>
    <td><code>string</code></td>
    <td>Immutable. The deployment group that this DIRECT endpoint group is connected to, for example: `projects/123456789/locations/global/mirroringDeploymentGroups/my-dg`. See https://google.aip.dev/124.</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. The current state of the resource does not match the user's intended state, and the system is working to reconcile them. This is part of the normal operation (e.g. adding a new association to the group). See https://google.aip.dev/128.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The current state of the endpoint group. See https://google.aip.dev/216. (STATE_UNSPECIFIED, ACTIVE, CLOSED, CREATING, DELETING, OUT_OF_SYNC, DELETE_FAILED)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Immutable. The type of the endpoint group. If left unspecified, defaults to DIRECT. (TYPE_UNSPECIFIED, DIRECT)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the resource was most recently updated. See https://google.aip.dev/148#timestamps.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_mirroring_endpoint_groups_list">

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
    <td>Immutable. Identifier. The resource name of this endpoint group, for example: `projects/123456789/locations/global/mirroringEndpointGroups/my-eg`. See https://google.aip.dev/122 for more details.</td>
</tr>
<tr>
    <td><CopyableCode code="associations" /></td>
    <td><code>array</code></td>
    <td>Output only. List of associations to this endpoint group.</td>
</tr>
<tr>
    <td><CopyableCode code="connectedDeploymentGroups" /></td>
    <td><code>array</code></td>
    <td>Output only. List of details about the connected deployment groups to this endpoint group.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the resource was created. See https://google.aip.dev/148#timestamps.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. User-provided description of the endpoint group. Used as additional context for the endpoint group.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels are key/value pairs that help to organize and filter resources.</td>
</tr>
<tr>
    <td><CopyableCode code="mirroringDeploymentGroup" /></td>
    <td><code>string</code></td>
    <td>Immutable. The deployment group that this DIRECT endpoint group is connected to, for example: `projects/123456789/locations/global/mirroringDeploymentGroups/my-dg`. See https://google.aip.dev/124.</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. The current state of the resource does not match the user's intended state, and the system is working to reconcile them. This is part of the normal operation (e.g. adding a new association to the group). See https://google.aip.dev/128.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The current state of the endpoint group. See https://google.aip.dev/216. (STATE_UNSPECIFIED, ACTIVE, CLOSED, CREATING, DELETING, OUT_OF_SYNC, DELETE_FAILED)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Immutable. The type of the endpoint group. If left unspecified, defaults to DIRECT. (TYPE_UNSPECIFIED, DIRECT)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the resource was most recently updated. See https://google.aip.dev/148#timestamps.</td>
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
    <td><a href="#projects_locations_mirroring_endpoint_groups_get"><CopyableCode code="projects_locations_mirroring_endpoint_groups_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-mirroring_endpoint_groups_id"><code>mirroring_endpoint_groups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a specific endpoint group. See https://google.aip.dev/131.</td>
</tr>
<tr>
    <td><a href="#projects_locations_mirroring_endpoint_groups_list"><CopyableCode code="projects_locations_mirroring_endpoint_groups_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists endpoint groups in a given project and location. See https://google.aip.dev/132.</td>
</tr>
<tr>
    <td><a href="#projects_locations_mirroring_endpoint_groups_create"><CopyableCode code="projects_locations_mirroring_endpoint_groups_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-mirroring_endpoint_group_id"><code>mirroring_endpoint_group_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates an endpoint group in a given project and location. See https://google.aip.dev/133.</td>
</tr>
<tr>
    <td><a href="#projects_locations_mirroring_endpoint_groups_patch"><CopyableCode code="projects_locations_mirroring_endpoint_groups_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-mirroring_endpoint_groups_id"><code>mirroring_endpoint_groups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates an endpoint group. See https://google.aip.dev/134.</td>
</tr>
<tr>
    <td><a href="#projects_locations_mirroring_endpoint_groups_delete"><CopyableCode code="projects_locations_mirroring_endpoint_groups_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-mirroring_endpoint_groups_id"><code>mirroring_endpoint_groups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes an endpoint group. See https://google.aip.dev/135.</td>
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
<tr id="parameter-mirroring_endpoint_groups_id">
    <td><CopyableCode code="mirroring_endpoint_groups_id" /></td>
    <td><code>string</code></td>
    <td> (wire: mirroringEndpointGroupsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-mirroring_endpoint_group_id">
    <td><CopyableCode code="mirroring_endpoint_group_id" /></td>
    <td><code>string</code></td>
    <td> (wire: mirroringEndpointGroupId)</td>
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
    defaultValue="projects_locations_mirroring_endpoint_groups_get"
    values={[
        { label: 'projects_locations_mirroring_endpoint_groups_get', value: 'projects_locations_mirroring_endpoint_groups_get' },
        { label: 'projects_locations_mirroring_endpoint_groups_list', value: 'projects_locations_mirroring_endpoint_groups_list' }
    ]}
>
<TabItem value="projects_locations_mirroring_endpoint_groups_get">

Gets a specific endpoint group. See https://google.aip.dev/131.

```sql
SELECT
name,
associations,
connectedDeploymentGroups,
createTime,
description,
labels,
mirroringDeploymentGroup,
reconciling,
state,
type,
updateTime
FROM google.networksecurity.mirroring_endpoint_groups
WHERE locations_id = '{{ locations_id }}' -- required
AND mirroring_endpoint_groups_id = '{{ mirroring_endpoint_groups_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_mirroring_endpoint_groups_list">

Lists endpoint groups in a given project and location. See https://google.aip.dev/132.

```sql
SELECT
name,
associations,
connectedDeploymentGroups,
createTime,
description,
labels,
mirroringDeploymentGroup,
reconciling,
state,
type,
updateTime
FROM google.networksecurity.mirroring_endpoint_groups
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
    defaultValue="projects_locations_mirroring_endpoint_groups_create"
    values={[
        { label: 'projects_locations_mirroring_endpoint_groups_create', value: 'projects_locations_mirroring_endpoint_groups_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_mirroring_endpoint_groups_create">

Creates an endpoint group in a given project and location. See https://google.aip.dev/133.

```sql
INSERT INTO google.networksecurity.mirroring_endpoint_groups (
data__description,
data__labels,
data__mirroringDeploymentGroup,
data__name,
data__type,
locations_id,
projectsId,
mirroring_endpoint_group_id,
request_id
)
SELECT 
'{{ description }}',
'{{ labels }}',
'{{ mirroringDeploymentGroup }}',
'{{ name }}',
'{{ type }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ mirroring_endpoint_group_id }}',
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
- name: mirroring_endpoint_groups
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the mirroring_endpoint_groups resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the mirroring_endpoint_groups resource.
    - name: description
      value: "{{ description }}"
      description: |
        Optional. User-provided description of the endpoint group. Used as additional context for the endpoint group.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Labels are key/value pairs that help to organize and filter resources.
    - name: mirroringDeploymentGroup
      value: "{{ mirroringDeploymentGroup }}"
      description: |
        Immutable. The deployment group that this DIRECT endpoint group is connected to, for example: \`projects/123456789/locations/global/mirroringDeploymentGroups/my-dg\`. See https://google.aip.dev/124.
    - name: name
      value: "{{ name }}"
      description: |
        Immutable. Identifier. The resource name of this endpoint group, for example: \`projects/123456789/locations/global/mirroringEndpointGroups/my-eg\`. See https://google.aip.dev/122 for more details.
    - name: type
      value: "{{ type }}"
      description: |
        Immutable. The type of the endpoint group. If left unspecified, defaults to DIRECT.
      valid_values: ['TYPE_UNSPECIFIED', 'DIRECT']
    - name: mirroring_endpoint_group_id
      value: "{{ mirroring_endpoint_group_id }}"
    - name: request_id
      value: "{{ request_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_mirroring_endpoint_groups_patch"
    values={[
        { label: 'projects_locations_mirroring_endpoint_groups_patch', value: 'projects_locations_mirroring_endpoint_groups_patch' }
    ]}
>
<TabItem value="projects_locations_mirroring_endpoint_groups_patch">

Updates an endpoint group. See https://google.aip.dev/134.

```sql
UPDATE google.networksecurity.mirroring_endpoint_groups
SET 
data__description = '{{ description }}',
data__labels = '{{ labels }}',
data__mirroringDeploymentGroup = '{{ mirroringDeploymentGroup }}',
data__name = '{{ name }}',
data__type = '{{ type }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND mirroring_endpoint_groups_id = '{{ mirroring_endpoint_groups_id }}' --required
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
    defaultValue="projects_locations_mirroring_endpoint_groups_delete"
    values={[
        { label: 'projects_locations_mirroring_endpoint_groups_delete', value: 'projects_locations_mirroring_endpoint_groups_delete' }
    ]}
>
<TabItem value="projects_locations_mirroring_endpoint_groups_delete">

Deletes an endpoint group. See https://google.aip.dev/135.

```sql
DELETE FROM google.networksecurity.mirroring_endpoint_groups
WHERE locations_id = '{{ locations_id }}' --required
AND mirroring_endpoint_groups_id = '{{ mirroring_endpoint_groups_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>
