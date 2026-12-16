--- 
title: entries
hide_title: false
hide_table_of_contents: false
keywords:
  - entries
  - dataplex
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the entries resource in the google dataplex service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>entries</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="entries" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dataplex.entries" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_entry_groups_entries_get"
    values={[
        { label: 'projects_locations_entry_groups_entries_get', value: 'projects_locations_entry_groups_entries_get' },
        { label: 'projects_locations_entry_groups_entries_list', value: 'projects_locations_entry_groups_entries_list' }
    ]}
>
<TabItem value="projects_locations_entry_groups_entries_get">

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
    <td>Identifier. The relative resource name of the entry, in the format projects/&#123;project_id_or_number&#125;/locations/&#123;location_id&#125;/entryGroups/&#123;entry_group_id&#125;/entries/&#123;entry_id&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="aspects" /></td>
    <td><code>object</code></td>
    <td>Optional. The aspects that are attached to the entry. Depending on how the aspect is attached to the entry, the format of the aspect key can be one of the following: If the aspect is attached directly to the entry: &#123;project_id_or_number&#125;.&#123;location_id&#125;.&#123;aspect_type_id&#125; If the aspect is attached to an entry's path: &#123;project_id_or_number&#125;.&#123;location_id&#125;.&#123;aspect_type_id&#125;@&#123;path&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the entry was created in Dataplex Universal Catalog.</td>
</tr>
<tr>
    <td><CopyableCode code="entryGroupType" /></td>
    <td><code>string</code></td>
    <td>Output only. The type of the EntryGroup that this entry belongs to. The default value is an empty string. Recognised values include: * context-set: EntryGroup containing context set data assets.</td>
</tr>
<tr>
    <td><CopyableCode code="entrySource" /></td>
    <td><code>object</code></td>
    <td>Optional. Information related to the source system of the data resource that is represented by the entry. (id: GoogleCloudDataplexV1EntrySource)</td>
</tr>
<tr>
    <td><CopyableCode code="entryType" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The relative resource name of the entry type that was used to create this entry, in the format projects/&#123;project_id_or_number&#125;/locations/&#123;location_id&#125;/entryTypes/&#123;entry_type_id&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="fullyQualifiedName" /></td>
    <td><code>string</code></td>
    <td>Optional. A name for the entry that can be referenced by an external system. For more information, see Fully qualified names (https://cloud.google.com/data-catalog/docs/fully-qualified-names). The maximum size of the field is 4000 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="parentEntry" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The resource name of the parent entry, in the format projects/&#123;project_id_or_number&#125;/locations/&#123;location_id&#125;/entryGroups/&#123;entry_group_id&#125;/entries/&#123;entry_id&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the entry was last updated in Dataplex Universal Catalog.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_entry_groups_entries_list">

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
    <td>Identifier. The relative resource name of the entry, in the format projects/&#123;project_id_or_number&#125;/locations/&#123;location_id&#125;/entryGroups/&#123;entry_group_id&#125;/entries/&#123;entry_id&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="aspects" /></td>
    <td><code>object</code></td>
    <td>Optional. The aspects that are attached to the entry. Depending on how the aspect is attached to the entry, the format of the aspect key can be one of the following: If the aspect is attached directly to the entry: &#123;project_id_or_number&#125;.&#123;location_id&#125;.&#123;aspect_type_id&#125; If the aspect is attached to an entry's path: &#123;project_id_or_number&#125;.&#123;location_id&#125;.&#123;aspect_type_id&#125;@&#123;path&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the entry was created in Dataplex Universal Catalog.</td>
</tr>
<tr>
    <td><CopyableCode code="entryGroupType" /></td>
    <td><code>string</code></td>
    <td>Output only. The type of the EntryGroup that this entry belongs to. The default value is an empty string. Recognised values include: * context-set: EntryGroup containing context set data assets.</td>
</tr>
<tr>
    <td><CopyableCode code="entrySource" /></td>
    <td><code>object</code></td>
    <td>Optional. Information related to the source system of the data resource that is represented by the entry. (id: GoogleCloudDataplexV1EntrySource)</td>
</tr>
<tr>
    <td><CopyableCode code="entryType" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The relative resource name of the entry type that was used to create this entry, in the format projects/&#123;project_id_or_number&#125;/locations/&#123;location_id&#125;/entryTypes/&#123;entry_type_id&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="fullyQualifiedName" /></td>
    <td><code>string</code></td>
    <td>Optional. A name for the entry that can be referenced by an external system. For more information, see Fully qualified names (https://cloud.google.com/data-catalog/docs/fully-qualified-names). The maximum size of the field is 4000 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="parentEntry" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The resource name of the parent entry, in the format projects/&#123;project_id_or_number&#125;/locations/&#123;location_id&#125;/entryGroups/&#123;entry_group_id&#125;/entries/&#123;entry_id&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the entry was last updated in Dataplex Universal Catalog.</td>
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
    <td><a href="#projects_locations_entry_groups_entries_get"><CopyableCode code="projects_locations_entry_groups_entries_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-entry_groups_id"><code>entry_groups_id</code></a>, <a href="#parameter-entries_id"><code>entries_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-aspect_types"><code>aspect_types</code></a>, <a href="#parameter-paths"><code>paths</code></a>, <a href="#parameter-view"><code>view</code></a></td>
    <td>Gets an Entry.</td>
</tr>
<tr>
    <td><a href="#projects_locations_entry_groups_entries_list"><CopyableCode code="projects_locations_entry_groups_entries_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-entry_groups_id"><code>entry_groups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists Entries within an EntryGroup.</td>
</tr>
<tr>
    <td><a href="#projects_locations_entry_groups_entries_create"><CopyableCode code="projects_locations_entry_groups_entries_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-entry_groups_id"><code>entry_groups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-entry_id"><code>entry_id</code></a></td>
    <td>Creates an Entry.</td>
</tr>
<tr>
    <td><a href="#projects_locations_entry_groups_entries_patch"><CopyableCode code="projects_locations_entry_groups_entries_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-entry_groups_id"><code>entry_groups_id</code></a>, <a href="#parameter-entries_id"><code>entries_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-allow_missing"><code>allow_missing</code></a>, <a href="#parameter-aspect_keys"><code>aspect_keys</code></a>, <a href="#parameter-delete_missing_aspects"><code>delete_missing_aspects</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates an Entry.</td>
</tr>
<tr>
    <td><a href="#projects_locations_entry_groups_entries_delete"><CopyableCode code="projects_locations_entry_groups_entries_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-entry_groups_id"><code>entry_groups_id</code></a>, <a href="#parameter-entries_id"><code>entries_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes an Entry.</td>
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
<tr id="parameter-entries_id">
    <td><CopyableCode code="entries_id" /></td>
    <td><code>string</code></td>
    <td> (wire: entriesId)</td>
</tr>
<tr id="parameter-entry_groups_id">
    <td><CopyableCode code="entry_groups_id" /></td>
    <td><code>string</code></td>
    <td> (wire: entryGroupsId)</td>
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
<tr id="parameter-allow_missing">
    <td><CopyableCode code="allow_missing" /></td>
    <td><code>boolean</code></td>
    <td> (wire: allowMissing)</td>
</tr>
<tr id="parameter-aspect_keys">
    <td><CopyableCode code="aspect_keys" /></td>
    <td><code>string</code></td>
    <td> (wire: aspectKeys)</td>
</tr>
<tr id="parameter-aspect_types">
    <td><CopyableCode code="aspect_types" /></td>
    <td><code>string</code></td>
    <td> (wire: aspectTypes)</td>
</tr>
<tr id="parameter-delete_missing_aspects">
    <td><CopyableCode code="delete_missing_aspects" /></td>
    <td><code>boolean</code></td>
    <td> (wire: deleteMissingAspects)</td>
</tr>
<tr id="parameter-entry_id">
    <td><CopyableCode code="entry_id" /></td>
    <td><code>string</code></td>
    <td> (wire: entryId)</td>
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
<tr id="parameter-paths">
    <td><CopyableCode code="paths" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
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
    defaultValue="projects_locations_entry_groups_entries_get"
    values={[
        { label: 'projects_locations_entry_groups_entries_get', value: 'projects_locations_entry_groups_entries_get' },
        { label: 'projects_locations_entry_groups_entries_list', value: 'projects_locations_entry_groups_entries_list' }
    ]}
>
<TabItem value="projects_locations_entry_groups_entries_get">

Gets an Entry.

```sql
SELECT
name,
aspects,
createTime,
entryGroupType,
entrySource,
entryType,
fullyQualifiedName,
parentEntry,
updateTime
FROM google.dataplex.entries
WHERE locations_id = '{{ locations_id }}' -- required
AND entry_groups_id = '{{ entry_groups_id }}' -- required
AND entries_id = '{{ entries_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND aspect_types = '{{ aspect_types }}'
AND paths = '{{ paths }}'
AND view = '{{ view }}'
;
```
</TabItem>
<TabItem value="projects_locations_entry_groups_entries_list">

Lists Entries within an EntryGroup.

```sql
SELECT
name,
aspects,
createTime,
entryGroupType,
entrySource,
entryType,
fullyQualifiedName,
parentEntry,
updateTime
FROM google.dataplex.entries
WHERE locations_id = '{{ locations_id }}' -- required
AND entry_groups_id = '{{ entry_groups_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_locations_entry_groups_entries_create"
    values={[
        { label: 'projects_locations_entry_groups_entries_create', value: 'projects_locations_entry_groups_entries_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_entry_groups_entries_create">

Creates an Entry.

```sql
INSERT INTO google.dataplex.entries (
data__aspects,
data__entrySource,
data__entryType,
data__fullyQualifiedName,
data__name,
data__parentEntry,
locations_id,
entry_groups_id,
projectsId,
entry_id
)
SELECT 
'{{ aspects }}',
'{{ entrySource }}',
'{{ entryType }}',
'{{ fullyQualifiedName }}',
'{{ name }}',
'{{ parentEntry }}',
'{{ locations_id }}',
'{{ entry_groups_id }}',
'{{ projectsId }}',
'{{ entry_id }}'
RETURNING
name,
aspects,
createTime,
entryGroupType,
entrySource,
entryType,
fullyQualifiedName,
parentEntry,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: entries
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the entries resource.
    - name: entry_groups_id
      value: "{{ entry_groups_id }}"
      description: Required parameter for the entries resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the entries resource.
    - name: aspects
      value: "{{ aspects }}"
      description: |
        Optional. The aspects that are attached to the entry. Depending on how the aspect is attached to the entry, the format of the aspect key can be one of the following: If the aspect is attached directly to the entry: {project_id_or_number}.{location_id}.{aspect_type_id} If the aspect is attached to an entry's path: {project_id_or_number}.{location_id}.{aspect_type_id}@{path}
    - name: entrySource
      description: |
        Optional. Information related to the source system of the data resource that is represented by the entry.
      value:
        ancestors:
          - name: "{{ name }}"
            type: "{{ type }}"
        createTime: "{{ createTime }}"
        description: "{{ description }}"
        displayName: "{{ displayName }}"
        labels: "{{ labels }}"
        location: "{{ location }}"
        platform: "{{ platform }}"
        resource: "{{ resource }}"
        system: "{{ system }}"
        updateTime: "{{ updateTime }}"
    - name: entryType
      value: "{{ entryType }}"
      description: |
        Required. Immutable. The relative resource name of the entry type that was used to create this entry, in the format projects/{project_id_or_number}/locations/{location_id}/entryTypes/{entry_type_id}.
    - name: fullyQualifiedName
      value: "{{ fullyQualifiedName }}"
      description: |
        Optional. A name for the entry that can be referenced by an external system. For more information, see Fully qualified names (https://cloud.google.com/data-catalog/docs/fully-qualified-names). The maximum size of the field is 4000 characters.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The relative resource name of the entry, in the format projects/{project_id_or_number}/locations/{location_id}/entryGroups/{entry_group_id}/entries/{entry_id}.
    - name: parentEntry
      value: "{{ parentEntry }}"
      description: |
        Optional. Immutable. The resource name of the parent entry, in the format projects/{project_id_or_number}/locations/{location_id}/entryGroups/{entry_group_id}/entries/{entry_id}.
    - name: entry_id
      value: "{{ entry_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_entry_groups_entries_patch"
    values={[
        { label: 'projects_locations_entry_groups_entries_patch', value: 'projects_locations_entry_groups_entries_patch' }
    ]}
>
<TabItem value="projects_locations_entry_groups_entries_patch">

Updates an Entry.

```sql
UPDATE google.dataplex.entries
SET 
data__aspects = '{{ aspects }}',
data__entrySource = '{{ entrySource }}',
data__entryType = '{{ entryType }}',
data__fullyQualifiedName = '{{ fullyQualifiedName }}',
data__name = '{{ name }}',
data__parentEntry = '{{ parentEntry }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND entry_groups_id = '{{ entry_groups_id }}' --required
AND entries_id = '{{ entries_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND allow_missing = {{ allow_missing}}
AND aspect_keys = '{{ aspect_keys}}'
AND delete_missing_aspects = {{ delete_missing_aspects}}
AND update_mask = '{{ update_mask}}'
RETURNING
name,
aspects,
createTime,
entryGroupType,
entrySource,
entryType,
fullyQualifiedName,
parentEntry,
updateTime;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_entry_groups_entries_delete"
    values={[
        { label: 'projects_locations_entry_groups_entries_delete', value: 'projects_locations_entry_groups_entries_delete' }
    ]}
>
<TabItem value="projects_locations_entry_groups_entries_delete">

Deletes an Entry.

```sql
DELETE FROM google.dataplex.entries
WHERE locations_id = '{{ locations_id }}' --required
AND entry_groups_id = '{{ entry_groups_id }}' --required
AND entries_id = '{{ entries_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
