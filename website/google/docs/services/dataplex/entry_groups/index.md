--- 
title: entry_groups
hide_title: false
hide_table_of_contents: false
keywords:
  - entry_groups
  - dataplex
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the entry_groups resource in the google dataplex service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>entry_groups</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="entry_groups" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dataplex.entry_groups" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_entry_groups_get"
    values={[
        { label: 'projects_locations_entry_groups_get', value: 'projects_locations_entry_groups_get' },
        { label: 'projects_locations_entry_groups_list', value: 'projects_locations_entry_groups_list' }
    ]}
>
<TabItem value="projects_locations_entry_groups_get">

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
    <td>Output only. The relative resource name of the EntryGroup, in the format projects/&#123;project_id_or_number&#125;/locations/&#123;location_id&#125;/entryGroups/&#123;entry_group_id&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="changeRequestConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Specifies the configuration for requesting changes in the metadata belonging to the Entry Group. (id: GoogleCloudDataplexV1EntryGroupChangeRequestConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the EntryGroup was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description of the EntryGroup.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. User friendly display name.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>This checksum is computed by the service, and might be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User-defined labels for the EntryGroup.</td>
</tr>
<tr>
    <td><CopyableCode code="transferStatus" /></td>
    <td><code>string</code></td>
    <td>Output only. Denotes the transfer status of the Entry Group. It is unspecified for Entry Group created from Dataplex API. (TRANSFER_STATUS_UNSPECIFIED, TRANSFER_STATUS_MIGRATED, TRANSFER_STATUS_TRANSFERRED)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The type of this EntryGroup. The default value is an empty string. Recognised values include: * context-set: EntryGroup containing context set data assets.</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. System generated globally unique ID for the EntryGroup. If you delete and recreate the EntryGroup with the same name, this ID will be different.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the EntryGroup was last updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_entry_groups_list">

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
    <td>Output only. The relative resource name of the EntryGroup, in the format projects/&#123;project_id_or_number&#125;/locations/&#123;location_id&#125;/entryGroups/&#123;entry_group_id&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="changeRequestConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Specifies the configuration for requesting changes in the metadata belonging to the Entry Group. (id: GoogleCloudDataplexV1EntryGroupChangeRequestConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the EntryGroup was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description of the EntryGroup.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. User friendly display name.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>This checksum is computed by the service, and might be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User-defined labels for the EntryGroup.</td>
</tr>
<tr>
    <td><CopyableCode code="transferStatus" /></td>
    <td><code>string</code></td>
    <td>Output only. Denotes the transfer status of the Entry Group. It is unspecified for Entry Group created from Dataplex API. (TRANSFER_STATUS_UNSPECIFIED, TRANSFER_STATUS_MIGRATED, TRANSFER_STATUS_TRANSFERRED)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The type of this EntryGroup. The default value is an empty string. Recognised values include: * context-set: EntryGroup containing context set data assets.</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. System generated globally unique ID for the EntryGroup. If you delete and recreate the EntryGroup with the same name, this ID will be different.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the EntryGroup was last updated.</td>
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
    <td><a href="#projects_locations_entry_groups_get"><CopyableCode code="projects_locations_entry_groups_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-entry_groups_id"><code>entry_groups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets an EntryGroup.</td>
</tr>
<tr>
    <td><a href="#projects_locations_entry_groups_list"><CopyableCode code="projects_locations_entry_groups_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists EntryGroup resources in a project and location.</td>
</tr>
<tr>
    <td><a href="#projects_locations_entry_groups_create"><CopyableCode code="projects_locations_entry_groups_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-entry_group_id"><code>entry_group_id</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Creates an EntryGroup.</td>
</tr>
<tr>
    <td><a href="#projects_locations_entry_groups_patch"><CopyableCode code="projects_locations_entry_groups_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-entry_groups_id"><code>entry_groups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Updates an EntryGroup.</td>
</tr>
<tr>
    <td><a href="#projects_locations_entry_groups_delete"><CopyableCode code="projects_locations_entry_groups_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-entry_groups_id"><code>entry_groups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-etag"><code>etag</code></a></td>
    <td>Deletes an EntryGroup.</td>
</tr>
<tr>
    <td><a href="#projects_locations_entry_groups_batch_change_metadata"><CopyableCode code="projects_locations_entry_groups_batch_change_metadata" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-entryGroupsId"><code>entryGroupsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Batch changes metadata within an EntryGroup.</td>
</tr>
<tr>
    <td><a href="#projects_locations_entry_groups_request_batch_metadata_change"><CopyableCode code="projects_locations_entry_groups_request_batch_metadata_change" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-entryGroupsId"><code>entryGroupsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Submits a catalog change request for multiple resources within an EntryGroup. This method creates a ChangeRequest resource that must be reviewed and approved before the proposed changes are applied.</td>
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
<tr id="parameter-entryGroupsId">
    <td><CopyableCode code="entryGroupsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-entry_groups_id">
    <td><CopyableCode code="entry_groups_id" /></td>
    <td><code>string</code></td>
    <td> (wire: entryGroupsId)</td>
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
<tr id="parameter-entry_group_id">
    <td><CopyableCode code="entry_group_id" /></td>
    <td><code>string</code></td>
    <td> (wire: entryGroupId)</td>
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
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
<tr id="parameter-validate_only">
    <td><CopyableCode code="validate_only" /></td>
    <td><code>boolean</code></td>
    <td> (wire: validateOnly)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_entry_groups_get"
    values={[
        { label: 'projects_locations_entry_groups_get', value: 'projects_locations_entry_groups_get' },
        { label: 'projects_locations_entry_groups_list', value: 'projects_locations_entry_groups_list' }
    ]}
>
<TabItem value="projects_locations_entry_groups_get">

Gets an EntryGroup.

```sql
SELECT
name,
changeRequestConfig,
createTime,
description,
displayName,
etag,
labels,
transferStatus,
type,
uid,
updateTime
FROM google.dataplex.entry_groups
WHERE locations_id = '{{ locations_id }}' -- required
AND entry_groups_id = '{{ entry_groups_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_entry_groups_list">

Lists EntryGroup resources in a project and location.

```sql
SELECT
name,
changeRequestConfig,
createTime,
description,
displayName,
etag,
labels,
transferStatus,
type,
uid,
updateTime
FROM google.dataplex.entry_groups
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
    defaultValue="projects_locations_entry_groups_create"
    values={[
        { label: 'projects_locations_entry_groups_create', value: 'projects_locations_entry_groups_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_entry_groups_create">

Creates an EntryGroup.

```sql
INSERT INTO google.dataplex.entry_groups (
data__changeRequestConfig,
data__description,
data__displayName,
data__etag,
data__labels,
data__type,
locations_id,
projectsId,
entry_group_id,
validate_only
)
SELECT 
'{{ changeRequestConfig }}',
'{{ description }}',
'{{ displayName }}',
'{{ etag }}',
'{{ labels }}',
'{{ type }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ entry_group_id }}',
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
- name: entry_groups
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the entry_groups resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the entry_groups resource.
    - name: changeRequestConfig
      description: |
        Optional. Specifies the configuration for requesting changes in the metadata belonging to the Entry Group.
      value:
        approverEmails:
          - "{{ approverEmails }}"
    - name: description
      value: "{{ description }}"
      description: |
        Optional. Description of the EntryGroup.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Optional. User friendly display name.
    - name: etag
      value: "{{ etag }}"
      description: |
        This checksum is computed by the service, and might be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. User-defined labels for the EntryGroup.
    - name: type
      value: "{{ type }}"
      description: |
        Optional. Immutable. The type of this EntryGroup. The default value is an empty string. Recognised values include: * context-set: EntryGroup containing context set data assets.
    - name: entry_group_id
      value: "{{ entry_group_id }}"
    - name: validate_only
      value: {{ validate_only }}
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_entry_groups_patch"
    values={[
        { label: 'projects_locations_entry_groups_patch', value: 'projects_locations_entry_groups_patch' }
    ]}
>
<TabItem value="projects_locations_entry_groups_patch">

Updates an EntryGroup.

```sql
UPDATE google.dataplex.entry_groups
SET 
data__changeRequestConfig = '{{ changeRequestConfig }}',
data__description = '{{ description }}',
data__displayName = '{{ displayName }}',
data__etag = '{{ etag }}',
data__labels = '{{ labels }}',
data__type = '{{ type }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND entry_groups_id = '{{ entry_groups_id }}' --required
AND projectsId = '{{ projectsId }}' --required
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
    defaultValue="projects_locations_entry_groups_delete"
    values={[
        { label: 'projects_locations_entry_groups_delete', value: 'projects_locations_entry_groups_delete' }
    ]}
>
<TabItem value="projects_locations_entry_groups_delete">

Deletes an EntryGroup.

```sql
DELETE FROM google.dataplex.entry_groups
WHERE locations_id = '{{ locations_id }}' --required
AND entry_groups_id = '{{ entry_groups_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND etag = '{{ etag }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="projects_locations_entry_groups_batch_change_metadata"
    values={[
        { label: 'projects_locations_entry_groups_batch_change_metadata', value: 'projects_locations_entry_groups_batch_change_metadata' },
        { label: 'projects_locations_entry_groups_request_batch_metadata_change', value: 'projects_locations_entry_groups_request_batch_metadata_change' }
    ]}
>
<TabItem value="projects_locations_entry_groups_batch_change_metadata">

Batch changes metadata within an EntryGroup.

```sql
EXEC google.dataplex.entry_groups.projects_locations_entry_groups_batch_change_metadata 
@locationsId='{{ locationsId }}' --required, 
@entryGroupsId='{{ entryGroupsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"changes": "{{ changes }}", 
"description": "{{ description }}", 
"name": "{{ name }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_entry_groups_request_batch_metadata_change">

Submits a catalog change request for multiple resources within an EntryGroup. This method creates a ChangeRequest resource that must be reviewed and approved before the proposed changes are applied.

```sql
EXEC google.dataplex.entry_groups.projects_locations_entry_groups_request_batch_metadata_change 
@locationsId='{{ locationsId }}' --required, 
@entryGroupsId='{{ entryGroupsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"changePayload": "{{ changePayload }}", 
"deferredValidation": {{ deferredValidation }}, 
"justification": "{{ justification }}", 
"labels": "{{ labels }}"
}'
;
```
</TabItem>
</Tabs>
