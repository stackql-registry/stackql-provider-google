--- 
title: entry_types
hide_title: false
hide_table_of_contents: false
keywords:
  - entry_types
  - dataplex
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the entry_types resource in the google dataplex service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>entry_types</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="entry_types" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dataplex.entry_types" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_entry_types_get"
    values={[
        { label: 'projects_locations_entry_types_get', value: 'projects_locations_entry_types_get' },
        { label: 'projects_locations_entry_types_list', value: 'projects_locations_entry_types_list' }
    ]}
>
<TabItem value="projects_locations_entry_types_get">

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
    <td>Output only. The relative resource name of the EntryType, of the form: projects/&#123;project_number&#125;/locations/&#123;location_id&#125;/entryTypes/&#123;entry_type_id&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="authorization" /></td>
    <td><code>object</code></td>
    <td>Immutable. Authorization defined for this type. (id: GoogleCloudDataplexV1EntryTypeAuthorization)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the EntryType was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description of the EntryType.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. User friendly display name.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. This checksum is computed by the service, and might be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User-defined labels for the EntryType.</td>
</tr>
<tr>
    <td><CopyableCode code="platform" /></td>
    <td><code>string</code></td>
    <td>Optional. The platform that Entries of this type belongs to.</td>
</tr>
<tr>
    <td><CopyableCode code="requiredAspects" /></td>
    <td><code>array</code></td>
    <td>AspectInfo for the entry type.</td>
</tr>
<tr>
    <td><CopyableCode code="system" /></td>
    <td><code>string</code></td>
    <td>Optional. The system that Entries of this type belongs to. Examples include CloudSQL, MariaDB etc</td>
</tr>
<tr>
    <td><CopyableCode code="typeAliases" /></td>
    <td><code>array</code></td>
    <td>Optional. Indicates the classes this Entry Type belongs to, for example, TABLE, DATABASE, MODEL.</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. System generated globally unique ID for the EntryType. This ID will be different if the EntryType is deleted and re-created with the same name.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the EntryType was last updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_entry_types_list">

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
    <td>Output only. The relative resource name of the EntryType, of the form: projects/&#123;project_number&#125;/locations/&#123;location_id&#125;/entryTypes/&#123;entry_type_id&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="authorization" /></td>
    <td><code>object</code></td>
    <td>Immutable. Authorization defined for this type. (id: GoogleCloudDataplexV1EntryTypeAuthorization)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the EntryType was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description of the EntryType.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. User friendly display name.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. This checksum is computed by the service, and might be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User-defined labels for the EntryType.</td>
</tr>
<tr>
    <td><CopyableCode code="platform" /></td>
    <td><code>string</code></td>
    <td>Optional. The platform that Entries of this type belongs to.</td>
</tr>
<tr>
    <td><CopyableCode code="requiredAspects" /></td>
    <td><code>array</code></td>
    <td>AspectInfo for the entry type.</td>
</tr>
<tr>
    <td><CopyableCode code="system" /></td>
    <td><code>string</code></td>
    <td>Optional. The system that Entries of this type belongs to. Examples include CloudSQL, MariaDB etc</td>
</tr>
<tr>
    <td><CopyableCode code="typeAliases" /></td>
    <td><code>array</code></td>
    <td>Optional. Indicates the classes this Entry Type belongs to, for example, TABLE, DATABASE, MODEL.</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. System generated globally unique ID for the EntryType. This ID will be different if the EntryType is deleted and re-created with the same name.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the EntryType was last updated.</td>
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
    <td><a href="#projects_locations_entry_types_get"><CopyableCode code="projects_locations_entry_types_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-entry_types_id"><code>entry_types_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets an EntryType.</td>
</tr>
<tr>
    <td><a href="#projects_locations_entry_types_list"><CopyableCode code="projects_locations_entry_types_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists EntryType resources in a project and location.</td>
</tr>
<tr>
    <td><a href="#projects_locations_entry_types_create"><CopyableCode code="projects_locations_entry_types_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-entry_type_id"><code>entry_type_id</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Creates an EntryType.</td>
</tr>
<tr>
    <td><a href="#projects_locations_entry_types_patch"><CopyableCode code="projects_locations_entry_types_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-entry_types_id"><code>entry_types_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Updates an EntryType.</td>
</tr>
<tr>
    <td><a href="#projects_locations_entry_types_delete"><CopyableCode code="projects_locations_entry_types_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-entry_types_id"><code>entry_types_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-etag"><code>etag</code></a></td>
    <td>Deletes an EntryType.</td>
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
<tr id="parameter-entry_types_id">
    <td><CopyableCode code="entry_types_id" /></td>
    <td><code>string</code></td>
    <td> (wire: entryTypesId)</td>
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
<tr id="parameter-entry_type_id">
    <td><CopyableCode code="entry_type_id" /></td>
    <td><code>string</code></td>
    <td> (wire: entryTypeId)</td>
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
    defaultValue="projects_locations_entry_types_get"
    values={[
        { label: 'projects_locations_entry_types_get', value: 'projects_locations_entry_types_get' },
        { label: 'projects_locations_entry_types_list', value: 'projects_locations_entry_types_list' }
    ]}
>
<TabItem value="projects_locations_entry_types_get">

Gets an EntryType.

```sql
SELECT
name,
authorization,
createTime,
description,
displayName,
etag,
labels,
platform,
requiredAspects,
system,
typeAliases,
uid,
updateTime
FROM google.dataplex.entry_types
WHERE locations_id = '{{ locations_id }}' -- required
AND entry_types_id = '{{ entry_types_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_entry_types_list">

Lists EntryType resources in a project and location.

```sql
SELECT
name,
authorization,
createTime,
description,
displayName,
etag,
labels,
platform,
requiredAspects,
system,
typeAliases,
uid,
updateTime
FROM google.dataplex.entry_types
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
    defaultValue="projects_locations_entry_types_create"
    values={[
        { label: 'projects_locations_entry_types_create', value: 'projects_locations_entry_types_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_entry_types_create">

Creates an EntryType.

```sql
INSERT INTO google.dataplex.entry_types (
data__authorization,
data__description,
data__displayName,
data__etag,
data__labels,
data__platform,
data__requiredAspects,
data__system,
data__typeAliases,
locations_id,
projectsId,
entry_type_id,
validate_only
)
SELECT 
'{{ authorization }}',
'{{ description }}',
'{{ displayName }}',
'{{ etag }}',
'{{ labels }}',
'{{ platform }}',
'{{ requiredAspects }}',
'{{ system }}',
'{{ typeAliases }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ entry_type_id }}',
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
- name: entry_types
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the entry_types resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the entry_types resource.
    - name: authorization
      description: |
        Immutable. Authorization defined for this type.
      value:
        alternateUsePermission: "{{ alternateUsePermission }}"
    - name: description
      value: "{{ description }}"
      description: |
        Optional. Description of the EntryType.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Optional. User friendly display name.
    - name: etag
      value: "{{ etag }}"
      description: |
        Optional. This checksum is computed by the service, and might be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. User-defined labels for the EntryType.
    - name: platform
      value: "{{ platform }}"
      description: |
        Optional. The platform that Entries of this type belongs to.
    - name: requiredAspects
      description: |
        AspectInfo for the entry type.
      value:
        - type: "{{ type }}"
    - name: system
      value: "{{ system }}"
      description: |
        Optional. The system that Entries of this type belongs to. Examples include CloudSQL, MariaDB etc
    - name: typeAliases
      value:
        - "{{ typeAliases }}"
      description: |
        Optional. Indicates the classes this Entry Type belongs to, for example, TABLE, DATABASE, MODEL.
    - name: entry_type_id
      value: "{{ entry_type_id }}"
    - name: validate_only
      value: {{ validate_only }}
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_entry_types_patch"
    values={[
        { label: 'projects_locations_entry_types_patch', value: 'projects_locations_entry_types_patch' }
    ]}
>
<TabItem value="projects_locations_entry_types_patch">

Updates an EntryType.

```sql
UPDATE google.dataplex.entry_types
SET 
data__authorization = '{{ authorization }}',
data__description = '{{ description }}',
data__displayName = '{{ displayName }}',
data__etag = '{{ etag }}',
data__labels = '{{ labels }}',
data__platform = '{{ platform }}',
data__requiredAspects = '{{ requiredAspects }}',
data__system = '{{ system }}',
data__typeAliases = '{{ typeAliases }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND entry_types_id = '{{ entry_types_id }}' --required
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
    defaultValue="projects_locations_entry_types_delete"
    values={[
        { label: 'projects_locations_entry_types_delete', value: 'projects_locations_entry_types_delete' }
    ]}
>
<TabItem value="projects_locations_entry_types_delete">

Deletes an EntryType.

```sql
DELETE FROM google.dataplex.entry_types
WHERE locations_id = '{{ locations_id }}' --required
AND entry_types_id = '{{ entry_types_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND etag = '{{ etag }}'
;
```
</TabItem>
</Tabs>
