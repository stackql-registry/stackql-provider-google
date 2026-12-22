--- 
title: boundaries
hide_title: false
hide_table_of_contents: false
keywords:
  - boundaries
  - cloudresourcemanager
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the boundaries resource in the google cloudresourcemanager service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>boundaries</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="boundaries" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.cloudresourcemanager.boundaries" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'organizations_boundaries_get', value: 'organizations_boundaries_get' },
        { label: 'list', value: 'list' },
        { label: 'organizations_boundaries_list', value: 'organizations_boundaries_list' }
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
    <td>Identifier. The unique resource name of the Boundary. Format: - `organizations/&#123;organization_id&#125;/boundaries/&#123;boundary_id&#125;` - `folders/&#123;folder_id&#125;/boundaries/&#123;boundary_id&#125;` Example: `folders/123456789/boundaries/my-boundary`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation time of the Boundary.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Human-readable display name of the Boundary. When present it must be between 4 to 30 characters. Allowed characters are: lowercase and uppercase letters, numbers, hyphen, single-quote, double-quote, space, and exclamation point. Example: `My Production Boundary`</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="managementProject" /></td>
    <td><code>string</code></td>
    <td>Output only. The Management Project of the CapabilityConfig this Boundary is associated with. Will be empty if the Boundary is not associated with any CapabilityConfig. Format: `projects/&#123;project_number&#125;` Example: `projects/123456789012`</td>
</tr>
<tr>
    <td><CopyableCode code="resourceFilter" /></td>
    <td><code>object</code></td>
    <td>Optional. The filter defining the criteria for descendant projects to be included in the Boundary. Descendant projects are dynamically included in the Boundary based on this filter. (id: ResourceFilter)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The lifecycle state of the Boundary. (STATE_UNSPECIFIED, CREATING, ACTIVE)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The most recent time this Boundary was modified.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_boundaries_get">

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
    <td>Identifier. The unique resource name of the Boundary. Format: - `organizations/&#123;organization_id&#125;/boundaries/&#123;boundary_id&#125;` - `folders/&#123;folder_id&#125;/boundaries/&#123;boundary_id&#125;` Example: `folders/123456789/boundaries/my-boundary`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation time of the Boundary.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Human-readable display name of the Boundary. When present it must be between 4 to 30 characters. Allowed characters are: lowercase and uppercase letters, numbers, hyphen, single-quote, double-quote, space, and exclamation point. Example: `My Production Boundary`</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="managementProject" /></td>
    <td><code>string</code></td>
    <td>Output only. The Management Project of the CapabilityConfig this Boundary is associated with. Will be empty if the Boundary is not associated with any CapabilityConfig. Format: `projects/&#123;project_number&#125;` Example: `projects/123456789012`</td>
</tr>
<tr>
    <td><CopyableCode code="resourceFilter" /></td>
    <td><code>object</code></td>
    <td>Optional. The filter defining the criteria for descendant projects to be included in the Boundary. Descendant projects are dynamically included in the Boundary based on this filter. (id: ResourceFilter)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The lifecycle state of the Boundary. (STATE_UNSPECIFIED, CREATING, ACTIVE)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The most recent time this Boundary was modified.</td>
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
    <td>Identifier. The unique resource name of the Boundary. Format: - `organizations/&#123;organization_id&#125;/boundaries/&#123;boundary_id&#125;` - `folders/&#123;folder_id&#125;/boundaries/&#123;boundary_id&#125;` Example: `folders/123456789/boundaries/my-boundary`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation time of the Boundary.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Human-readable display name of the Boundary. When present it must be between 4 to 30 characters. Allowed characters are: lowercase and uppercase letters, numbers, hyphen, single-quote, double-quote, space, and exclamation point. Example: `My Production Boundary`</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="managementProject" /></td>
    <td><code>string</code></td>
    <td>Output only. The Management Project of the CapabilityConfig this Boundary is associated with. Will be empty if the Boundary is not associated with any CapabilityConfig. Format: `projects/&#123;project_number&#125;` Example: `projects/123456789012`</td>
</tr>
<tr>
    <td><CopyableCode code="resourceFilter" /></td>
    <td><code>object</code></td>
    <td>Optional. The filter defining the criteria for descendant projects to be included in the Boundary. Descendant projects are dynamically included in the Boundary based on this filter. (id: ResourceFilter)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The lifecycle state of the Boundary. (STATE_UNSPECIFIED, CREATING, ACTIVE)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The most recent time this Boundary was modified.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_boundaries_list">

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
    <td>Identifier. The unique resource name of the Boundary. Format: - `organizations/&#123;organization_id&#125;/boundaries/&#123;boundary_id&#125;` - `folders/&#123;folder_id&#125;/boundaries/&#123;boundary_id&#125;` Example: `folders/123456789/boundaries/my-boundary`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation time of the Boundary.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Human-readable display name of the Boundary. When present it must be between 4 to 30 characters. Allowed characters are: lowercase and uppercase letters, numbers, hyphen, single-quote, double-quote, space, and exclamation point. Example: `My Production Boundary`</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="managementProject" /></td>
    <td><code>string</code></td>
    <td>Output only. The Management Project of the CapabilityConfig this Boundary is associated with. Will be empty if the Boundary is not associated with any CapabilityConfig. Format: `projects/&#123;project_number&#125;` Example: `projects/123456789012`</td>
</tr>
<tr>
    <td><CopyableCode code="resourceFilter" /></td>
    <td><code>object</code></td>
    <td>Optional. The filter defining the criteria for descendant projects to be included in the Boundary. Descendant projects are dynamically included in the Boundary based on this filter. (id: ResourceFilter)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The lifecycle state of the Boundary. (STATE_UNSPECIFIED, CREATING, ACTIVE)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The most recent time this Boundary was modified.</td>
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
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-boundaries_id"><code>boundaries_id</code></a></td>
    <td></td>
    <td>Retrieves the Boundary identified by the specified `name` (for example, `folders/123456789/boundaries/my-boundary`).</td>
</tr>
<tr>
    <td><a href="#organizations_boundaries_get"><CopyableCode code="organizations_boundaries_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-boundaries_id"><code>boundaries_id</code></a></td>
    <td></td>
    <td>Retrieves the Boundary identified by the specified `name` (for example, `folders/123456789/boundaries/my-boundary`).</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists Boundaries that are direct children of the specified organization or folder resource.</td>
</tr>
<tr>
    <td><a href="#organizations_boundaries_list"><CopyableCode code="organizations_boundaries_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists Boundaries that are direct children of the specified organization or folder resource.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a></td>
    <td><a href="#parameter-boundary_id"><code>boundary_id</code></a></td>
    <td>Creates a Boundary under a parent Folder or Organization. Creating a Boundary triggers the creation of a Management Project if one is not supplied.</td>
</tr>
<tr>
    <td><a href="#organizations_boundaries_create"><CopyableCode code="organizations_boundaries_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-boundary_id"><code>boundary_id</code></a></td>
    <td>Creates a Boundary under a parent Folder or Organization. Creating a Boundary triggers the creation of a Management Project if one is not supplied.</td>
</tr>
<tr>
    <td><a href="#organizations_boundaries_patch"><CopyableCode code="organizations_boundaries_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-boundaries_id"><code>boundaries_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the `display_name` and `resource_filter.tag_filter.tag_value` of the Boundary identified by the specified `name` (for example, `folders/123456789/boundaries/my-boundary`).</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-boundaries_id"><code>boundaries_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the `display_name` and `resource_filter.tag_filter.tag_value` of the Boundary identified by the specified `name` (for example, `folders/123456789/boundaries/my-boundary`).</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-boundaries_id"><code>boundaries_id</code></a></td>
    <td></td>
    <td>Deletes the Boundary identified by the specified `name` (for example, `folders/123456789/boundaries/my-boundary`).</td>
</tr>
<tr>
    <td><a href="#organizations_boundaries_delete"><CopyableCode code="organizations_boundaries_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-boundaries_id"><code>boundaries_id</code></a></td>
    <td></td>
    <td>Deletes the Boundary identified by the specified `name` (for example, `folders/123456789/boundaries/my-boundary`).</td>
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
<tr id="parameter-boundaries_id">
    <td><CopyableCode code="boundaries_id" /></td>
    <td><code>string</code></td>
    <td> (wire: boundariesId)</td>
</tr>
<tr id="parameter-folders_id">
    <td><CopyableCode code="folders_id" /></td>
    <td><code>string</code></td>
    <td> (wire: foldersId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-boundary_id">
    <td><CopyableCode code="boundary_id" /></td>
    <td><code>string</code></td>
    <td> (wire: boundaryId)</td>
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
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'organizations_boundaries_get', value: 'organizations_boundaries_get' },
        { label: 'list', value: 'list' },
        { label: 'organizations_boundaries_list', value: 'organizations_boundaries_list' }
    ]}
>
<TabItem value="get">

Retrieves the Boundary identified by the specified `name` (for example, `folders/123456789/boundaries/my-boundary`).

```sql
SELECT
name,
createTime,
displayName,
etag,
managementProject,
resourceFilter,
state,
updateTime
FROM google.cloudresourcemanager.boundaries
WHERE folders_id = '{{ folders_id }}' -- required
AND boundaries_id = '{{ boundaries_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_boundaries_get">

Retrieves the Boundary identified by the specified `name` (for example, `folders/123456789/boundaries/my-boundary`).

```sql
SELECT
name,
createTime,
displayName,
etag,
managementProject,
resourceFilter,
state,
updateTime
FROM google.cloudresourcemanager.boundaries
WHERE organizations_id = '{{ organizations_id }}' -- required
AND boundaries_id = '{{ boundaries_id }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists Boundaries that are direct children of the specified organization or folder resource.

```sql
SELECT
name,
createTime,
displayName,
etag,
managementProject,
resourceFilter,
state,
updateTime
FROM google.cloudresourcemanager.boundaries
WHERE folders_id = '{{ folders_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="organizations_boundaries_list">

Lists Boundaries that are direct children of the specified organization or folder resource.

```sql
SELECT
name,
createTime,
displayName,
etag,
managementProject,
resourceFilter,
state,
updateTime
FROM google.cloudresourcemanager.boundaries
WHERE organizations_id = '{{ organizations_id }}' -- required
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
        { label: 'organizations_boundaries_create', value: 'organizations_boundaries_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a Boundary under a parent Folder or Organization. Creating a Boundary triggers the creation of a Management Project if one is not supplied.

```sql
INSERT INTO google.cloudresourcemanager.boundaries (
data__displayName,
data__etag,
data__name,
data__resourceFilter,
folders_id,
boundary_id
)
SELECT 
'{{ displayName }}',
'{{ etag }}',
'{{ name }}',
'{{ resourceFilter }}',
'{{ folders_id }}',
'{{ boundary_id }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="organizations_boundaries_create">

Creates a Boundary under a parent Folder or Organization. Creating a Boundary triggers the creation of a Management Project if one is not supplied.

```sql
INSERT INTO google.cloudresourcemanager.boundaries (
data__displayName,
data__etag,
data__name,
data__resourceFilter,
organizations_id,
boundary_id
)
SELECT 
'{{ displayName }}',
'{{ etag }}',
'{{ name }}',
'{{ resourceFilter }}',
'{{ organizations_id }}',
'{{ boundary_id }}'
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
- name: boundaries
  props:
    - name: folders_id
      value: "{{ folders_id }}"
      description: Required parameter for the boundaries resource.
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the boundaries resource.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Optional. Human-readable display name of the Boundary. When present it must be between 4 to 30 characters. Allowed characters are: lowercase and uppercase letters, numbers, hyphen, single-quote, double-quote, space, and exclamation point. Example: \`My Production Boundary\`
    - name: etag
      value: "{{ etag }}"
      description: |
        This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The unique resource name of the Boundary. Format: - \`organizations/{organization_id}/boundaries/{boundary_id}\` - \`folders/{folder_id}/boundaries/{boundary_id}\` Example: \`folders/123456789/boundaries/my-boundary\`
    - name: resourceFilter
      description: |
        Optional. The filter defining the criteria for descendant projects to be included in the Boundary. Descendant projects are dynamically included in the Boundary based on this filter.
      value:
        tagFilter:
          tagKey: "{{ tagKey }}"
          tagValue: "{{ tagValue }}"
    - name: boundary_id
      value: "{{ boundary_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="organizations_boundaries_patch"
    values={[
        { label: 'organizations_boundaries_patch', value: 'organizations_boundaries_patch' },
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="organizations_boundaries_patch">

Updates the `display_name` and `resource_filter.tag_filter.tag_value` of the Boundary identified by the specified `name` (for example, `folders/123456789/boundaries/my-boundary`).

```sql
UPDATE google.cloudresourcemanager.boundaries
SET 
data__displayName = '{{ displayName }}',
data__etag = '{{ etag }}',
data__name = '{{ name }}',
data__resourceFilter = '{{ resourceFilter }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND boundaries_id = '{{ boundaries_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
done,
error,
metadata,
response;
```
</TabItem>
<TabItem value="patch">

Updates the `display_name` and `resource_filter.tag_filter.tag_value` of the Boundary identified by the specified `name` (for example, `folders/123456789/boundaries/my-boundary`).

```sql
UPDATE google.cloudresourcemanager.boundaries
SET 
data__displayName = '{{ displayName }}',
data__etag = '{{ etag }}',
data__name = '{{ name }}',
data__resourceFilter = '{{ resourceFilter }}'
WHERE 
folders_id = '{{ folders_id }}' --required
AND boundaries_id = '{{ boundaries_id }}' --required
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
        { label: 'delete', value: 'delete' },
        { label: 'organizations_boundaries_delete', value: 'organizations_boundaries_delete' }
    ]}
>
<TabItem value="delete">

Deletes the Boundary identified by the specified `name` (for example, `folders/123456789/boundaries/my-boundary`).

```sql
DELETE FROM google.cloudresourcemanager.boundaries
WHERE folders_id = '{{ folders_id }}' --required
AND boundaries_id = '{{ boundaries_id }}' --required
;
```
</TabItem>
<TabItem value="organizations_boundaries_delete">

Deletes the Boundary identified by the specified `name` (for example, `folders/123456789/boundaries/my-boundary`).

```sql
DELETE FROM google.cloudresourcemanager.boundaries
WHERE organizations_id = '{{ organizations_id }}' --required
AND boundaries_id = '{{ boundaries_id }}' --required
;
```
</TabItem>
</Tabs>
