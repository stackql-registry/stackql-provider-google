--- 
title: intercept_endpoint_group_associations
hide_title: false
hide_table_of_contents: false
keywords:
  - intercept_endpoint_group_associations
  - networksecurity
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the intercept_endpoint_group_associations resource in the google networksecurity service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>intercept_endpoint_group_associations</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="intercept_endpoint_group_associations" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.networksecurity.intercept_endpoint_group_associations" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_intercept_endpoint_group_associations_get"
    values={[
        { label: 'projects_locations_intercept_endpoint_group_associations_get', value: 'projects_locations_intercept_endpoint_group_associations_get' },
        { label: 'projects_locations_intercept_endpoint_group_associations_list', value: 'projects_locations_intercept_endpoint_group_associations_list' }
    ]}
>
<TabItem value="projects_locations_intercept_endpoint_group_associations_get">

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
    <td>Immutable. Identifier. The resource name of this endpoint group association, for example: `projects/123456789/locations/global/interceptEndpointGroupAssociations/my-eg-association`. See https://google.aip.dev/122 for more details.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the resource was created. See https://google.aip.dev/148#timestamps.</td>
</tr>
<tr>
    <td><CopyableCode code="interceptEndpointGroup" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The endpoint group that this association is connected to, for example: `projects/123456789/locations/global/interceptEndpointGroups/my-eg`. See https://google.aip.dev/124.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels are key/value pairs that help to organize and filter resources.</td>
</tr>
<tr>
    <td><CopyableCode code="locations" /></td>
    <td><code>array</code></td>
    <td>Output only. The list of locations where the association is configured. This information is retrieved from the linked endpoint group.</td>
</tr>
<tr>
    <td><CopyableCode code="locationsDetails" /></td>
    <td><code>array</code></td>
    <td>Output only. The list of locations where the association is present. This information is retrieved from the linked endpoint group, and not configured as part of the association itself.</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The VPC network that is associated. for example: `projects/123456789/global/networks/my-network`. See https://google.aip.dev/124.</td>
</tr>
<tr>
    <td><CopyableCode code="networkCookie" /></td>
    <td><code>integer (uint32)</code></td>
    <td>Output only. Identifier used by the data-path. See the NSI GENEVE format for more details: https://docs.cloud.google.com/network-security-integration/docs/understand-geneve#network_id</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. The current state of the resource does not match the user's intended state, and the system is working to reconcile them. This part of the normal operation (e.g. adding a new location to the target deployment group). See https://google.aip.dev/128.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Current state of the endpoint group association. (STATE_UNSPECIFIED, ACTIVE, CREATING, DELETING, CLOSED, OUT_OF_SYNC, DELETE_FAILED)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the resource was most recently updated. See https://google.aip.dev/148#timestamps.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_intercept_endpoint_group_associations_list">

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
    <td>Immutable. Identifier. The resource name of this endpoint group association, for example: `projects/123456789/locations/global/interceptEndpointGroupAssociations/my-eg-association`. See https://google.aip.dev/122 for more details.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the resource was created. See https://google.aip.dev/148#timestamps.</td>
</tr>
<tr>
    <td><CopyableCode code="interceptEndpointGroup" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The endpoint group that this association is connected to, for example: `projects/123456789/locations/global/interceptEndpointGroups/my-eg`. See https://google.aip.dev/124.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels are key/value pairs that help to organize and filter resources.</td>
</tr>
<tr>
    <td><CopyableCode code="locations" /></td>
    <td><code>array</code></td>
    <td>Output only. The list of locations where the association is configured. This information is retrieved from the linked endpoint group.</td>
</tr>
<tr>
    <td><CopyableCode code="locationsDetails" /></td>
    <td><code>array</code></td>
    <td>Output only. The list of locations where the association is present. This information is retrieved from the linked endpoint group, and not configured as part of the association itself.</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The VPC network that is associated. for example: `projects/123456789/global/networks/my-network`. See https://google.aip.dev/124.</td>
</tr>
<tr>
    <td><CopyableCode code="networkCookie" /></td>
    <td><code>integer (uint32)</code></td>
    <td>Output only. Identifier used by the data-path. See the NSI GENEVE format for more details: https://docs.cloud.google.com/network-security-integration/docs/understand-geneve#network_id</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. The current state of the resource does not match the user's intended state, and the system is working to reconcile them. This part of the normal operation (e.g. adding a new location to the target deployment group). See https://google.aip.dev/128.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Current state of the endpoint group association. (STATE_UNSPECIFIED, ACTIVE, CREATING, DELETING, CLOSED, OUT_OF_SYNC, DELETE_FAILED)</td>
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
    <td><a href="#projects_locations_intercept_endpoint_group_associations_get"><CopyableCode code="projects_locations_intercept_endpoint_group_associations_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-intercept_endpoint_group_associations_id"><code>intercept_endpoint_group_associations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a specific association. See https://google.aip.dev/131.</td>
</tr>
<tr>
    <td><a href="#projects_locations_intercept_endpoint_group_associations_list"><CopyableCode code="projects_locations_intercept_endpoint_group_associations_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists associations in a given project and location. See https://google.aip.dev/132.</td>
</tr>
<tr>
    <td><a href="#projects_locations_intercept_endpoint_group_associations_create"><CopyableCode code="projects_locations_intercept_endpoint_group_associations_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-intercept_endpoint_group_association_id"><code>intercept_endpoint_group_association_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates an association in a given project and location. See https://google.aip.dev/133.</td>
</tr>
<tr>
    <td><a href="#projects_locations_intercept_endpoint_group_associations_patch"><CopyableCode code="projects_locations_intercept_endpoint_group_associations_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-intercept_endpoint_group_associations_id"><code>intercept_endpoint_group_associations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates an association. See https://google.aip.dev/134.</td>
</tr>
<tr>
    <td><a href="#projects_locations_intercept_endpoint_group_associations_delete"><CopyableCode code="projects_locations_intercept_endpoint_group_associations_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-intercept_endpoint_group_associations_id"><code>intercept_endpoint_group_associations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes an association. See https://google.aip.dev/135.</td>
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
<tr id="parameter-intercept_endpoint_group_associations_id">
    <td><CopyableCode code="intercept_endpoint_group_associations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: interceptEndpointGroupAssociationsId)</td>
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
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-intercept_endpoint_group_association_id">
    <td><CopyableCode code="intercept_endpoint_group_association_id" /></td>
    <td><code>string</code></td>
    <td> (wire: interceptEndpointGroupAssociationId)</td>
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
    defaultValue="projects_locations_intercept_endpoint_group_associations_get"
    values={[
        { label: 'projects_locations_intercept_endpoint_group_associations_get', value: 'projects_locations_intercept_endpoint_group_associations_get' },
        { label: 'projects_locations_intercept_endpoint_group_associations_list', value: 'projects_locations_intercept_endpoint_group_associations_list' }
    ]}
>
<TabItem value="projects_locations_intercept_endpoint_group_associations_get">

Gets a specific association. See https://google.aip.dev/131.

```sql
SELECT
name,
createTime,
interceptEndpointGroup,
labels,
locations,
locationsDetails,
network,
networkCookie,
reconciling,
state,
updateTime
FROM google.networksecurity.intercept_endpoint_group_associations
WHERE locations_id = '{{ locations_id }}' -- required
AND intercept_endpoint_group_associations_id = '{{ intercept_endpoint_group_associations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_intercept_endpoint_group_associations_list">

Lists associations in a given project and location. See https://google.aip.dev/132.

```sql
SELECT
name,
createTime,
interceptEndpointGroup,
labels,
locations,
locationsDetails,
network,
networkCookie,
reconciling,
state,
updateTime
FROM google.networksecurity.intercept_endpoint_group_associations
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
    defaultValue="projects_locations_intercept_endpoint_group_associations_create"
    values={[
        { label: 'projects_locations_intercept_endpoint_group_associations_create', value: 'projects_locations_intercept_endpoint_group_associations_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_intercept_endpoint_group_associations_create">

Creates an association in a given project and location. See https://google.aip.dev/133.

```sql
INSERT INTO google.networksecurity.intercept_endpoint_group_associations (
data__interceptEndpointGroup,
data__labels,
data__name,
data__network,
locations_id,
projectsId,
intercept_endpoint_group_association_id,
request_id
)
SELECT 
'{{ interceptEndpointGroup }}',
'{{ labels }}',
'{{ name }}',
'{{ network }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ intercept_endpoint_group_association_id }}',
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
- name: intercept_endpoint_group_associations
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the intercept_endpoint_group_associations resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the intercept_endpoint_group_associations resource.
    - name: interceptEndpointGroup
      value: "{{ interceptEndpointGroup }}"
      description: |
        Required. Immutable. The endpoint group that this association is connected to, for example: \`projects/123456789/locations/global/interceptEndpointGroups/my-eg\`. See https://google.aip.dev/124.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Labels are key/value pairs that help to organize and filter resources.
    - name: name
      value: "{{ name }}"
      description: |
        Immutable. Identifier. The resource name of this endpoint group association, for example: \`projects/123456789/locations/global/interceptEndpointGroupAssociations/my-eg-association\`. See https://google.aip.dev/122 for more details.
    - name: network
      value: "{{ network }}"
      description: |
        Required. Immutable. The VPC network that is associated. for example: \`projects/123456789/global/networks/my-network\`. See https://google.aip.dev/124.
    - name: intercept_endpoint_group_association_id
      value: "{{ intercept_endpoint_group_association_id }}"
    - name: request_id
      value: "{{ request_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_intercept_endpoint_group_associations_patch"
    values={[
        { label: 'projects_locations_intercept_endpoint_group_associations_patch', value: 'projects_locations_intercept_endpoint_group_associations_patch' }
    ]}
>
<TabItem value="projects_locations_intercept_endpoint_group_associations_patch">

Updates an association. See https://google.aip.dev/134.

```sql
UPDATE google.networksecurity.intercept_endpoint_group_associations
SET 
data__interceptEndpointGroup = '{{ interceptEndpointGroup }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__network = '{{ network }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND intercept_endpoint_group_associations_id = '{{ intercept_endpoint_group_associations_id }}' --required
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
    defaultValue="projects_locations_intercept_endpoint_group_associations_delete"
    values={[
        { label: 'projects_locations_intercept_endpoint_group_associations_delete', value: 'projects_locations_intercept_endpoint_group_associations_delete' }
    ]}
>
<TabItem value="projects_locations_intercept_endpoint_group_associations_delete">

Deletes an association. See https://google.aip.dev/135.

```sql
DELETE FROM google.networksecurity.intercept_endpoint_group_associations
WHERE locations_id = '{{ locations_id }}' --required
AND intercept_endpoint_group_associations_id = '{{ intercept_endpoint_group_associations_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>
