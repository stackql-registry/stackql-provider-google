--- 
title: address_groups
hide_title: false
hide_table_of_contents: false
keywords:
  - address_groups
  - networksecurity
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the address_groups resource in the google networksecurity service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>address_groups</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="address_groups" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.networksecurity.address_groups" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="organizations_locations_address_groups_get"
    values={[
        { label: 'organizations_locations_address_groups_get', value: 'organizations_locations_address_groups_get' },
        { label: 'projects_locations_address_groups_get', value: 'projects_locations_address_groups_get' },
        { label: 'organizations_locations_address_groups_list', value: 'organizations_locations_address_groups_list' },
        { label: 'projects_locations_address_groups_list', value: 'projects_locations_address_groups_list' }
    ]}
>
<TabItem value="organizations_locations_address_groups_get">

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
    <td>Required. Name of the AddressGroup resource. It matches pattern `projects/*/locations/&#123;location&#125;/addressGroups/`.</td>
</tr>
<tr>
    <td><CopyableCode code="capacity" /></td>
    <td><code>integer (int32)</code></td>
    <td>Required. Capacity of the Address Group</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the resource was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Free-text description of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="items" /></td>
    <td><code>array</code></td>
    <td>Optional. List of items.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Set of label tags associated with the AddressGroup resource.</td>
</tr>
<tr>
    <td><CopyableCode code="purpose" /></td>
    <td><code>array</code></td>
    <td>Optional. List of supported purposes of the Address Group.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>Output only. Server-defined fully-qualified URL for this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Required. The type of the Address Group. Possible values are "IPv4" or "IPV6". (TYPE_UNSPECIFIED, IPV4, IPV6)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the resource was updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_address_groups_get">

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
    <td>Required. Name of the AddressGroup resource. It matches pattern `projects/*/locations/&#123;location&#125;/addressGroups/`.</td>
</tr>
<tr>
    <td><CopyableCode code="capacity" /></td>
    <td><code>integer (int32)</code></td>
    <td>Required. Capacity of the Address Group</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the resource was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Free-text description of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="items" /></td>
    <td><code>array</code></td>
    <td>Optional. List of items.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Set of label tags associated with the AddressGroup resource.</td>
</tr>
<tr>
    <td><CopyableCode code="purpose" /></td>
    <td><code>array</code></td>
    <td>Optional. List of supported purposes of the Address Group.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>Output only. Server-defined fully-qualified URL for this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Required. The type of the Address Group. Possible values are "IPv4" or "IPV6". (TYPE_UNSPECIFIED, IPV4, IPV6)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the resource was updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_address_groups_list">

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
    <td>Required. Name of the AddressGroup resource. It matches pattern `projects/*/locations/&#123;location&#125;/addressGroups/`.</td>
</tr>
<tr>
    <td><CopyableCode code="capacity" /></td>
    <td><code>integer (int32)</code></td>
    <td>Required. Capacity of the Address Group</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the resource was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Free-text description of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="items" /></td>
    <td><code>array</code></td>
    <td>Optional. List of items.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Set of label tags associated with the AddressGroup resource.</td>
</tr>
<tr>
    <td><CopyableCode code="purpose" /></td>
    <td><code>array</code></td>
    <td>Optional. List of supported purposes of the Address Group.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>Output only. Server-defined fully-qualified URL for this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Required. The type of the Address Group. Possible values are "IPv4" or "IPV6". (TYPE_UNSPECIFIED, IPV4, IPV6)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the resource was updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_address_groups_list">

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
    <td>Required. Name of the AddressGroup resource. It matches pattern `projects/*/locations/&#123;location&#125;/addressGroups/`.</td>
</tr>
<tr>
    <td><CopyableCode code="capacity" /></td>
    <td><code>integer (int32)</code></td>
    <td>Required. Capacity of the Address Group</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the resource was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Free-text description of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="items" /></td>
    <td><code>array</code></td>
    <td>Optional. List of items.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Set of label tags associated with the AddressGroup resource.</td>
</tr>
<tr>
    <td><CopyableCode code="purpose" /></td>
    <td><code>array</code></td>
    <td>Optional. List of supported purposes of the Address Group.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>Output only. Server-defined fully-qualified URL for this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Required. The type of the Address Group. Possible values are "IPv4" or "IPV6". (TYPE_UNSPECIFIED, IPV4, IPV6)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the resource was updated.</td>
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
    <td><a href="#organizations_locations_address_groups_get"><CopyableCode code="organizations_locations_address_groups_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-address_groups_id"><code>address_groups_id</code></a></td>
    <td></td>
    <td>Gets details of a single address group.</td>
</tr>
<tr>
    <td><a href="#projects_locations_address_groups_get"><CopyableCode code="projects_locations_address_groups_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-address_groups_id"><code>address_groups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single address group.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_address_groups_list"><CopyableCode code="organizations_locations_address_groups_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a></td>
    <td>Lists address groups in a given project and location.</td>
</tr>
<tr>
    <td><a href="#projects_locations_address_groups_list"><CopyableCode code="projects_locations_address_groups_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a></td>
    <td>Lists address groups in a given project and location.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_address_groups_create"><CopyableCode code="organizations_locations_address_groups_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-address_group_id"><code>address_group_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a new address group in a given project and location.</td>
</tr>
<tr>
    <td><a href="#projects_locations_address_groups_create"><CopyableCode code="projects_locations_address_groups_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-address_group_id"><code>address_group_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a new address group in a given project and location.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_address_groups_patch"><CopyableCode code="organizations_locations_address_groups_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-address_groups_id"><code>address_groups_id</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates parameters of an address group.</td>
</tr>
<tr>
    <td><a href="#projects_locations_address_groups_patch"><CopyableCode code="projects_locations_address_groups_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-address_groups_id"><code>address_groups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the parameters of a single address group.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_address_groups_delete"><CopyableCode code="organizations_locations_address_groups_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-address_groups_id"><code>address_groups_id</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes an address group.</td>
</tr>
<tr>
    <td><a href="#projects_locations_address_groups_delete"><CopyableCode code="projects_locations_address_groups_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-address_groups_id"><code>address_groups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a single address group.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_address_groups_clone_items"><CopyableCode code="organizations_locations_address_groups_clone_items" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-organizationsId"><code>organizationsId</code></a>, <a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-addressGroupsId"><code>addressGroupsId</code></a></td>
    <td></td>
    <td>Clones items from one address group to another.</td>
</tr>
<tr>
    <td><a href="#projects_locations_address_groups_clone_items"><CopyableCode code="projects_locations_address_groups_clone_items" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-addressGroupsId"><code>addressGroupsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Clones items from one address group to another.</td>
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
<tr id="parameter-addressGroupsId">
    <td><CopyableCode code="addressGroupsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-address_groups_id">
    <td><CopyableCode code="address_groups_id" /></td>
    <td><code>string</code></td>
    <td> (wire: addressGroupsId)</td>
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
<tr id="parameter-organizationsId">
    <td><CopyableCode code="organizationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-address_group_id">
    <td><CopyableCode code="address_group_id" /></td>
    <td><code>string</code></td>
    <td> (wire: addressGroupId)</td>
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
<tr id="parameter-return_partial_success">
    <td><CopyableCode code="return_partial_success" /></td>
    <td><code>boolean</code></td>
    <td> (wire: returnPartialSuccess)</td>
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
    defaultValue="organizations_locations_address_groups_get"
    values={[
        { label: 'organizations_locations_address_groups_get', value: 'organizations_locations_address_groups_get' },
        { label: 'projects_locations_address_groups_get', value: 'projects_locations_address_groups_get' },
        { label: 'organizations_locations_address_groups_list', value: 'organizations_locations_address_groups_list' },
        { label: 'projects_locations_address_groups_list', value: 'projects_locations_address_groups_list' }
    ]}
>
<TabItem value="organizations_locations_address_groups_get">

Gets details of a single address group.

```sql
SELECT
name,
capacity,
createTime,
description,
items,
labels,
purpose,
selfLink,
type,
updateTime
FROM google.networksecurity.address_groups
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND address_groups_id = '{{ address_groups_id }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_address_groups_get">

Gets details of a single address group.

```sql
SELECT
name,
capacity,
createTime,
description,
items,
labels,
purpose,
selfLink,
type,
updateTime
FROM google.networksecurity.address_groups
WHERE locations_id = '{{ locations_id }}' -- required
AND address_groups_id = '{{ address_groups_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="organizations_locations_address_groups_list">

Lists address groups in a given project and location.

```sql
SELECT
name,
capacity,
createTime,
description,
items,
labels,
purpose,
selfLink,
type,
updateTime
FROM google.networksecurity.address_groups
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND return_partial_success = '{{ return_partial_success }}'
;
```
</TabItem>
<TabItem value="projects_locations_address_groups_list">

Lists address groups in a given project and location.

```sql
SELECT
name,
capacity,
createTime,
description,
items,
labels,
purpose,
selfLink,
type,
updateTime
FROM google.networksecurity.address_groups
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND return_partial_success = '{{ return_partial_success }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="organizations_locations_address_groups_create"
    values={[
        { label: 'organizations_locations_address_groups_create', value: 'organizations_locations_address_groups_create' },
        { label: 'projects_locations_address_groups_create', value: 'projects_locations_address_groups_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="organizations_locations_address_groups_create">

Creates a new address group in a given project and location.

```sql
INSERT INTO google.networksecurity.address_groups (
data__capacity,
data__description,
data__items,
data__labels,
data__name,
data__purpose,
data__type,
organizations_id,
locations_id,
address_group_id,
request_id
)
SELECT 
{{ capacity }},
'{{ description }}',
'{{ items }}',
'{{ labels }}',
'{{ name }}',
'{{ purpose }}',
'{{ type }}',
'{{ organizations_id }}',
'{{ locations_id }}',
'{{ address_group_id }}',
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
<TabItem value="projects_locations_address_groups_create">

Creates a new address group in a given project and location.

```sql
INSERT INTO google.networksecurity.address_groups (
data__capacity,
data__description,
data__items,
data__labels,
data__name,
data__purpose,
data__type,
locations_id,
projectsId,
address_group_id,
request_id
)
SELECT 
{{ capacity }},
'{{ description }}',
'{{ items }}',
'{{ labels }}',
'{{ name }}',
'{{ purpose }}',
'{{ type }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ address_group_id }}',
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
- name: address_groups
  props:
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the address_groups resource.
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the address_groups resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the address_groups resource.
    - name: capacity
      value: {{ capacity }}
      description: |
        Required. Capacity of the Address Group
    - name: description
      value: "{{ description }}"
      description: |
        Optional. Free-text description of the resource.
    - name: items
      value:
        - "{{ items }}"
      description: |
        Optional. List of items.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Set of label tags associated with the AddressGroup resource.
    - name: name
      value: "{{ name }}"
      description: |
        Required. Name of the AddressGroup resource. It matches pattern \`projects/*/locations/{location}/addressGroups/\`.
    - name: purpose
      value:
        - "{{ purpose }}"
      description: |
        Optional. List of supported purposes of the Address Group.
    - name: type
      value: "{{ type }}"
      description: |
        Required. The type of the Address Group. Possible values are "IPv4" or "IPV6".
      valid_values: ['TYPE_UNSPECIFIED', 'IPV4', 'IPV6']
    - name: address_group_id
      value: "{{ address_group_id }}"
    - name: request_id
      value: "{{ request_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="organizations_locations_address_groups_patch"
    values={[
        { label: 'organizations_locations_address_groups_patch', value: 'organizations_locations_address_groups_patch' },
        { label: 'projects_locations_address_groups_patch', value: 'projects_locations_address_groups_patch' }
    ]}
>
<TabItem value="organizations_locations_address_groups_patch">

Updates parameters of an address group.

```sql
UPDATE google.networksecurity.address_groups
SET 
data__capacity = {{ capacity }},
data__description = '{{ description }}',
data__items = '{{ items }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__purpose = '{{ purpose }}',
data__type = '{{ type }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND address_groups_id = '{{ address_groups_id }}' --required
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
<TabItem value="projects_locations_address_groups_patch">

Updates the parameters of a single address group.

```sql
UPDATE google.networksecurity.address_groups
SET 
data__capacity = {{ capacity }},
data__description = '{{ description }}',
data__items = '{{ items }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__purpose = '{{ purpose }}',
data__type = '{{ type }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND address_groups_id = '{{ address_groups_id }}' --required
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
    defaultValue="organizations_locations_address_groups_delete"
    values={[
        { label: 'organizations_locations_address_groups_delete', value: 'organizations_locations_address_groups_delete' },
        { label: 'projects_locations_address_groups_delete', value: 'projects_locations_address_groups_delete' }
    ]}
>
<TabItem value="organizations_locations_address_groups_delete">

Deletes an address group.

```sql
DELETE FROM google.networksecurity.address_groups
WHERE organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND address_groups_id = '{{ address_groups_id }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
<TabItem value="projects_locations_address_groups_delete">

Deletes a single address group.

```sql
DELETE FROM google.networksecurity.address_groups
WHERE locations_id = '{{ locations_id }}' --required
AND address_groups_id = '{{ address_groups_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="organizations_locations_address_groups_clone_items"
    values={[
        { label: 'organizations_locations_address_groups_clone_items', value: 'organizations_locations_address_groups_clone_items' },
        { label: 'projects_locations_address_groups_clone_items', value: 'projects_locations_address_groups_clone_items' }
    ]}
>
<TabItem value="organizations_locations_address_groups_clone_items">

Clones items from one address group to another.

```sql
EXEC google.networksecurity.address_groups.organizations_locations_address_groups_clone_items 
@organizationsId='{{ organizationsId }}' --required, 
@locationsId='{{ locationsId }}' --required, 
@addressGroupsId='{{ addressGroupsId }}' --required 
@@json=
'{
"requestId": "{{ requestId }}", 
"sourceAddressGroup": "{{ sourceAddressGroup }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_address_groups_clone_items">

Clones items from one address group to another.

```sql
EXEC google.networksecurity.address_groups.projects_locations_address_groups_clone_items 
@locationsId='{{ locationsId }}' --required, 
@addressGroupsId='{{ addressGroupsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"requestId": "{{ requestId }}", 
"sourceAddressGroup": "{{ sourceAddressGroup }}"
}'
;
```
</TabItem>
</Tabs>
