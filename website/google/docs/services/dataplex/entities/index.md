--- 
title: entities
hide_title: false
hide_table_of_contents: false
keywords:
  - entities
  - dataplex
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the entities resource in the google dataplex service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>entities</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="entities" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dataplex.entities" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_lakes_zones_entities_get"
    values={[
        { label: 'projects_locations_lakes_zones_entities_get', value: 'projects_locations_lakes_zones_entities_get' },
        { label: 'projects_locations_lakes_zones_entities_list', value: 'projects_locations_lakes_zones_entities_list' }
    ]}
>
<TabItem value="projects_locations_lakes_zones_entities_get">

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
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>Required. A user-provided entity ID. It is mutable, and will be used as the published table name. Specifying a new ID in an update entity request will override the existing value. The ID must contain only letters (a-z, A-Z), numbers (0-9), and underscores, and consist of 256 or fewer characters.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the entity, of the form: projects/&#123;project_number&#125;/locations/&#123;location_id&#125;/lakes/&#123;lake_id&#125;/zones/&#123;zone_id&#125;/entities/&#123;id&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="access" /></td>
    <td><code>object</code></td>
    <td>Output only. Identifies the access mechanism to the entity. Not user settable. (id: GoogleCloudDataplexV1StorageAccess)</td>
</tr>
<tr>
    <td><CopyableCode code="asset" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The ID of the asset associated with the storage location containing the entity data. The entity must be with in the same zone with the asset.</td>
</tr>
<tr>
    <td><CopyableCode code="catalogEntry" /></td>
    <td><code>string</code></td>
    <td>Output only. The name of the associated Data Catalog entry.</td>
</tr>
<tr>
    <td><CopyableCode code="compatibility" /></td>
    <td><code>object</code></td>
    <td>Output only. Metadata stores that the entity is compatible with. (id: GoogleCloudDataplexV1EntityCompatibilityStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the entity was created.</td>
</tr>
<tr>
    <td><CopyableCode code="dataPath" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The storage path of the entity data. For Cloud Storage data, this is the fully-qualified path to the entity, such as gs://bucket/path/to/data. For BigQuery data, this is the name of the table resource, such as projects/project_id/datasets/dataset_id/tables/table_id.</td>
</tr>
<tr>
    <td><CopyableCode code="dataPathPattern" /></td>
    <td><code>string</code></td>
    <td>Optional. The set of items within the data path constituting the data in the entity, represented as a glob path. Example: gs://bucket/path/to/data/**/*.csv.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. User friendly longer description text. Must be shorter than or equal to 1024 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Display name must be shorter than or equal to 256 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. The etag associated with the entity, which can be retrieved with a GetEntity request. Required for update and delete requests.</td>
</tr>
<tr>
    <td><CopyableCode code="format" /></td>
    <td><code>object</code></td>
    <td>Required. Identifies the storage format of the entity data. It does not apply to entities with data stored in BigQuery. (id: GoogleCloudDataplexV1StorageFormat)</td>
</tr>
<tr>
    <td><CopyableCode code="schema" /></td>
    <td><code>object</code></td>
    <td>Required. The description of the data structure and layout. The schema is not included in list responses. It is only included in SCHEMA and FULL entity views of a GetEntity response. (id: GoogleCloudDataplexV1Schema)</td>
</tr>
<tr>
    <td><CopyableCode code="system" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. Identifies the storage system of the entity data. (STORAGE_SYSTEM_UNSPECIFIED, CLOUD_STORAGE, BIGQUERY)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The type of entity. (TYPE_UNSPECIFIED, TABLE, FILESET)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. System generated unique ID for the Entity. This ID will be different if the Entity is deleted and re-created with the same name.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the entity was last updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_lakes_zones_entities_list">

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
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>Required. A user-provided entity ID. It is mutable, and will be used as the published table name. Specifying a new ID in an update entity request will override the existing value. The ID must contain only letters (a-z, A-Z), numbers (0-9), and underscores, and consist of 256 or fewer characters.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the entity, of the form: projects/&#123;project_number&#125;/locations/&#123;location_id&#125;/lakes/&#123;lake_id&#125;/zones/&#123;zone_id&#125;/entities/&#123;id&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="access" /></td>
    <td><code>object</code></td>
    <td>Output only. Identifies the access mechanism to the entity. Not user settable. (id: GoogleCloudDataplexV1StorageAccess)</td>
</tr>
<tr>
    <td><CopyableCode code="asset" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The ID of the asset associated with the storage location containing the entity data. The entity must be with in the same zone with the asset.</td>
</tr>
<tr>
    <td><CopyableCode code="catalogEntry" /></td>
    <td><code>string</code></td>
    <td>Output only. The name of the associated Data Catalog entry.</td>
</tr>
<tr>
    <td><CopyableCode code="compatibility" /></td>
    <td><code>object</code></td>
    <td>Output only. Metadata stores that the entity is compatible with. (id: GoogleCloudDataplexV1EntityCompatibilityStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the entity was created.</td>
</tr>
<tr>
    <td><CopyableCode code="dataPath" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The storage path of the entity data. For Cloud Storage data, this is the fully-qualified path to the entity, such as gs://bucket/path/to/data. For BigQuery data, this is the name of the table resource, such as projects/project_id/datasets/dataset_id/tables/table_id.</td>
</tr>
<tr>
    <td><CopyableCode code="dataPathPattern" /></td>
    <td><code>string</code></td>
    <td>Optional. The set of items within the data path constituting the data in the entity, represented as a glob path. Example: gs://bucket/path/to/data/**/*.csv.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. User friendly longer description text. Must be shorter than or equal to 1024 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Display name must be shorter than or equal to 256 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. The etag associated with the entity, which can be retrieved with a GetEntity request. Required for update and delete requests.</td>
</tr>
<tr>
    <td><CopyableCode code="format" /></td>
    <td><code>object</code></td>
    <td>Required. Identifies the storage format of the entity data. It does not apply to entities with data stored in BigQuery. (id: GoogleCloudDataplexV1StorageFormat)</td>
</tr>
<tr>
    <td><CopyableCode code="schema" /></td>
    <td><code>object</code></td>
    <td>Required. The description of the data structure and layout. The schema is not included in list responses. It is only included in SCHEMA and FULL entity views of a GetEntity response. (id: GoogleCloudDataplexV1Schema)</td>
</tr>
<tr>
    <td><CopyableCode code="system" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. Identifies the storage system of the entity data. (STORAGE_SYSTEM_UNSPECIFIED, CLOUD_STORAGE, BIGQUERY)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The type of entity. (TYPE_UNSPECIFIED, TABLE, FILESET)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. System generated unique ID for the Entity. This ID will be different if the Entity is deleted and re-created with the same name.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the entity was last updated.</td>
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
    <td><a href="#projects_locations_lakes_zones_entities_get"><CopyableCode code="projects_locations_lakes_zones_entities_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-lakes_id"><code>lakes_id</code></a>, <a href="#parameter-zones_id"><code>zones_id</code></a>, <a href="#parameter-entities_id"><code>entities_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-view"><code>view</code></a></td>
    <td>Get a metadata entity.</td>
</tr>
<tr>
    <td><a href="#projects_locations_lakes_zones_entities_list"><CopyableCode code="projects_locations_lakes_zones_entities_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-lakes_id"><code>lakes_id</code></a>, <a href="#parameter-zones_id"><code>zones_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-view"><code>view</code></a></td>
    <td>List metadata entities in a zone.</td>
</tr>
<tr>
    <td><a href="#projects_locations_lakes_zones_entities_create"><CopyableCode code="projects_locations_lakes_zones_entities_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-lakes_id"><code>lakes_id</code></a>, <a href="#parameter-zones_id"><code>zones_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Create a metadata entity.</td>
</tr>
<tr>
    <td><a href="#projects_locations_lakes_zones_entities_update"><CopyableCode code="projects_locations_lakes_zones_entities_update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-lakes_id"><code>lakes_id</code></a>, <a href="#parameter-zones_id"><code>zones_id</code></a>, <a href="#parameter-entities_id"><code>entities_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Update a metadata entity. Only supports full resource update.</td>
</tr>
<tr>
    <td><a href="#projects_locations_lakes_zones_entities_delete"><CopyableCode code="projects_locations_lakes_zones_entities_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-lakes_id"><code>lakes_id</code></a>, <a href="#parameter-zones_id"><code>zones_id</code></a>, <a href="#parameter-entities_id"><code>entities_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-etag"><code>etag</code></a></td>
    <td>Delete a metadata entity.</td>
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
<tr id="parameter-entities_id">
    <td><CopyableCode code="entities_id" /></td>
    <td><code>string</code></td>
    <td> (wire: entitiesId)</td>
</tr>
<tr id="parameter-lakes_id">
    <td><CopyableCode code="lakes_id" /></td>
    <td><code>string</code></td>
    <td> (wire: lakesId)</td>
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
<tr id="parameter-zones_id">
    <td><CopyableCode code="zones_id" /></td>
    <td><code>string</code></td>
    <td> (wire: zonesId)</td>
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
<tr id="parameter-validate_only">
    <td><CopyableCode code="validate_only" /></td>
    <td><code>boolean</code></td>
    <td> (wire: validateOnly)</td>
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
    defaultValue="projects_locations_lakes_zones_entities_get"
    values={[
        { label: 'projects_locations_lakes_zones_entities_get', value: 'projects_locations_lakes_zones_entities_get' },
        { label: 'projects_locations_lakes_zones_entities_list', value: 'projects_locations_lakes_zones_entities_list' }
    ]}
>
<TabItem value="projects_locations_lakes_zones_entities_get">

Get a metadata entity.

```sql
SELECT
id,
name,
access,
asset,
catalogEntry,
compatibility,
createTime,
dataPath,
dataPathPattern,
description,
displayName,
etag,
format,
schema,
system,
type,
uid,
updateTime
FROM google.dataplex.entities
WHERE locations_id = '{{ locations_id }}' -- required
AND lakes_id = '{{ lakes_id }}' -- required
AND zones_id = '{{ zones_id }}' -- required
AND entities_id = '{{ entities_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND view = '{{ view }}'
;
```
</TabItem>
<TabItem value="projects_locations_lakes_zones_entities_list">

List metadata entities in a zone.

```sql
SELECT
id,
name,
access,
asset,
catalogEntry,
compatibility,
createTime,
dataPath,
dataPathPattern,
description,
displayName,
etag,
format,
schema,
system,
type,
uid,
updateTime
FROM google.dataplex.entities
WHERE locations_id = '{{ locations_id }}' -- required
AND lakes_id = '{{ lakes_id }}' -- required
AND zones_id = '{{ zones_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND view = '{{ view }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_locations_lakes_zones_entities_create"
    values={[
        { label: 'projects_locations_lakes_zones_entities_create', value: 'projects_locations_lakes_zones_entities_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_lakes_zones_entities_create">

Create a metadata entity.

```sql
INSERT INTO google.dataplex.entities (
data__asset,
data__dataPath,
data__dataPathPattern,
data__description,
data__displayName,
data__etag,
data__format,
data__id,
data__schema,
data__system,
data__type,
locations_id,
lakes_id,
zones_id,
projectsId,
validate_only
)
SELECT 
'{{ asset }}',
'{{ dataPath }}',
'{{ dataPathPattern }}',
'{{ description }}',
'{{ displayName }}',
'{{ etag }}',
'{{ format }}',
'{{ id }}',
'{{ schema }}',
'{{ system }}',
'{{ type }}',
'{{ locations_id }}',
'{{ lakes_id }}',
'{{ zones_id }}',
'{{ projectsId }}',
'{{ validate_only }}'
RETURNING
id,
name,
access,
asset,
catalogEntry,
compatibility,
createTime,
dataPath,
dataPathPattern,
description,
displayName,
etag,
format,
schema,
system,
type,
uid,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: entities
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the entities resource.
    - name: lakes_id
      value: "{{ lakes_id }}"
      description: Required parameter for the entities resource.
    - name: zones_id
      value: "{{ zones_id }}"
      description: Required parameter for the entities resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the entities resource.
    - name: asset
      value: "{{ asset }}"
      description: |
        Required. Immutable. The ID of the asset associated with the storage location containing the entity data. The entity must be with in the same zone with the asset.
    - name: dataPath
      value: "{{ dataPath }}"
      description: |
        Required. Immutable. The storage path of the entity data. For Cloud Storage data, this is the fully-qualified path to the entity, such as gs://bucket/path/to/data. For BigQuery data, this is the name of the table resource, such as projects/project_id/datasets/dataset_id/tables/table_id.
    - name: dataPathPattern
      value: "{{ dataPathPattern }}"
      description: |
        Optional. The set of items within the data path constituting the data in the entity, represented as a glob path. Example: gs://bucket/path/to/data/**/*.csv.
    - name: description
      value: "{{ description }}"
      description: |
        Optional. User friendly longer description text. Must be shorter than or equal to 1024 characters.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Optional. Display name must be shorter than or equal to 256 characters.
    - name: etag
      value: "{{ etag }}"
      description: |
        Optional. The etag associated with the entity, which can be retrieved with a GetEntity request. Required for update and delete requests.
    - name: format
      description: |
        Required. Identifies the storage format of the entity data. It does not apply to entities with data stored in BigQuery.
      value:
        compressionFormat: "{{ compressionFormat }}"
        csv:
          delimiter: "{{ delimiter }}"
          encoding: "{{ encoding }}"
          headerRows: {{ headerRows }}
          quote: "{{ quote }}"
        format: "{{ format }}"
        iceberg:
          metadataLocation: "{{ metadataLocation }}"
        json:
          encoding: "{{ encoding }}"
        mimeType: "{{ mimeType }}"
    - name: id
      value: "{{ id }}"
      description: |
        Required. A user-provided entity ID. It is mutable, and will be used as the published table name. Specifying a new ID in an update entity request will override the existing value. The ID must contain only letters (a-z, A-Z), numbers (0-9), and underscores, and consist of 256 or fewer characters.
    - name: schema
      description: |
        Required. The description of the data structure and layout. The schema is not included in list responses. It is only included in SCHEMA and FULL entity views of a GetEntity response.
      value:
        fields:
          - description: "{{ description }}"
            fields: "{{ fields }}"
            mode: "{{ mode }}"
            name: "{{ name }}"
            type: "{{ type }}"
        partitionFields:
          - name: "{{ name }}"
            type: "{{ type }}"
        partitionStyle: "{{ partitionStyle }}"
        userManaged: {{ userManaged }}
    - name: system
      value: "{{ system }}"
      description: |
        Required. Immutable. Identifies the storage system of the entity data.
      valid_values: ['STORAGE_SYSTEM_UNSPECIFIED', 'CLOUD_STORAGE', 'BIGQUERY']
    - name: type
      value: "{{ type }}"
      description: |
        Required. Immutable. The type of entity.
      valid_values: ['TYPE_UNSPECIFIED', 'TABLE', 'FILESET']
    - name: validate_only
      value: {{ validate_only }}
`}</CodeBlock>

</TabItem>
</Tabs>


## `REPLACE` examples

<Tabs
    defaultValue="projects_locations_lakes_zones_entities_update"
    values={[
        { label: 'projects_locations_lakes_zones_entities_update', value: 'projects_locations_lakes_zones_entities_update' }
    ]}
>
<TabItem value="projects_locations_lakes_zones_entities_update">

Update a metadata entity. Only supports full resource update.

```sql
REPLACE google.dataplex.entities
SET 
data__asset = '{{ asset }}',
data__dataPath = '{{ dataPath }}',
data__dataPathPattern = '{{ dataPathPattern }}',
data__description = '{{ description }}',
data__displayName = '{{ displayName }}',
data__etag = '{{ etag }}',
data__format = '{{ format }}',
data__id = '{{ id }}',
data__schema = '{{ schema }}',
data__system = '{{ system }}',
data__type = '{{ type }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND lakes_id = '{{ lakes_id }}' --required
AND zones_id = '{{ zones_id }}' --required
AND entities_id = '{{ entities_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND validate_only = {{ validate_only}}
RETURNING
id,
name,
access,
asset,
catalogEntry,
compatibility,
createTime,
dataPath,
dataPathPattern,
description,
displayName,
etag,
format,
schema,
system,
type,
uid,
updateTime;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_lakes_zones_entities_delete"
    values={[
        { label: 'projects_locations_lakes_zones_entities_delete', value: 'projects_locations_lakes_zones_entities_delete' }
    ]}
>
<TabItem value="projects_locations_lakes_zones_entities_delete">

Delete a metadata entity.

```sql
DELETE FROM google.dataplex.entities
WHERE locations_id = '{{ locations_id }}' --required
AND lakes_id = '{{ lakes_id }}' --required
AND zones_id = '{{ zones_id }}' --required
AND entities_id = '{{ entities_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND etag = '{{ etag }}'
;
```
</TabItem>
</Tabs>
