--- 
title: schemas
hide_title: false
hide_table_of_contents: false
keywords:
  - schemas
  - discoveryengine
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the schemas resource in the google discoveryengine service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>schemas</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="schemas" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.discoveryengine.schemas" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_collections_data_stores_schemas_get"
    values={[
        { label: 'projects_locations_collections_data_stores_schemas_get', value: 'projects_locations_collections_data_stores_schemas_get' },
        { label: 'projects_locations_collections_data_stores_schemas_list', value: 'projects_locations_collections_data_stores_schemas_list' },
        { label: 'projects_locations_data_stores_schemas_get', value: 'projects_locations_data_stores_schemas_get' },
        { label: 'projects_locations_data_stores_schemas_list', value: 'projects_locations_data_stores_schemas_list' }
    ]}
>
<TabItem value="projects_locations_collections_data_stores_schemas_get">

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
    <td>Immutable. The full resource name of the schema, in the format of `projects/&#123;project&#125;/locations/&#123;location&#125;/collections/&#123;collection&#125;/dataStores/&#123;data_store&#125;/schemas/&#123;schema&#125;`. This field must be a UTF-8 encoded string with a length limit of 1024 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="jsonSchema" /></td>
    <td><code>string</code></td>
    <td>The JSON representation of the schema.</td>
</tr>
<tr>
    <td><CopyableCode code="structSchema" /></td>
    <td><code>object</code></td>
    <td>The structured representation of the schema.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_collections_data_stores_schemas_list">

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
    <td>Immutable. The full resource name of the schema, in the format of `projects/&#123;project&#125;/locations/&#123;location&#125;/collections/&#123;collection&#125;/dataStores/&#123;data_store&#125;/schemas/&#123;schema&#125;`. This field must be a UTF-8 encoded string with a length limit of 1024 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="jsonSchema" /></td>
    <td><code>string</code></td>
    <td>The JSON representation of the schema.</td>
</tr>
<tr>
    <td><CopyableCode code="structSchema" /></td>
    <td><code>object</code></td>
    <td>The structured representation of the schema.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_data_stores_schemas_get">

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
    <td>Immutable. The full resource name of the schema, in the format of `projects/&#123;project&#125;/locations/&#123;location&#125;/collections/&#123;collection&#125;/dataStores/&#123;data_store&#125;/schemas/&#123;schema&#125;`. This field must be a UTF-8 encoded string with a length limit of 1024 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="jsonSchema" /></td>
    <td><code>string</code></td>
    <td>The JSON representation of the schema.</td>
</tr>
<tr>
    <td><CopyableCode code="structSchema" /></td>
    <td><code>object</code></td>
    <td>The structured representation of the schema.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_data_stores_schemas_list">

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
    <td>Immutable. The full resource name of the schema, in the format of `projects/&#123;project&#125;/locations/&#123;location&#125;/collections/&#123;collection&#125;/dataStores/&#123;data_store&#125;/schemas/&#123;schema&#125;`. This field must be a UTF-8 encoded string with a length limit of 1024 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="jsonSchema" /></td>
    <td><code>string</code></td>
    <td>The JSON representation of the schema.</td>
</tr>
<tr>
    <td><CopyableCode code="structSchema" /></td>
    <td><code>object</code></td>
    <td>The structured representation of the schema.</td>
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
    <td><a href="#projects_locations_collections_data_stores_schemas_get"><CopyableCode code="projects_locations_collections_data_stores_schemas_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-schemas_id"><code>schemas_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a Schema.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_data_stores_schemas_list"><CopyableCode code="projects_locations_collections_data_stores_schemas_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Gets a list of Schemas.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_stores_schemas_get"><CopyableCode code="projects_locations_data_stores_schemas_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-schemas_id"><code>schemas_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a Schema.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_stores_schemas_list"><CopyableCode code="projects_locations_data_stores_schemas_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Gets a list of Schemas.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_data_stores_schemas_create"><CopyableCode code="projects_locations_collections_data_stores_schemas_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-schema_id"><code>schema_id</code></a></td>
    <td>Creates a Schema.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_stores_schemas_create"><CopyableCode code="projects_locations_data_stores_schemas_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-schema_id"><code>schema_id</code></a></td>
    <td>Creates a Schema.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_data_stores_schemas_patch"><CopyableCode code="projects_locations_collections_data_stores_schemas_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-schemas_id"><code>schemas_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-allow_missing"><code>allow_missing</code></a></td>
    <td>Updates a Schema.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_stores_schemas_patch"><CopyableCode code="projects_locations_data_stores_schemas_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-schemas_id"><code>schemas_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-allow_missing"><code>allow_missing</code></a></td>
    <td>Updates a Schema.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_data_stores_schemas_delete"><CopyableCode code="projects_locations_collections_data_stores_schemas_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-schemas_id"><code>schemas_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a Schema.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_stores_schemas_delete"><CopyableCode code="projects_locations_data_stores_schemas_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-schemas_id"><code>schemas_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a Schema.</td>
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
<tr id="parameter-collections_id">
    <td><CopyableCode code="collections_id" /></td>
    <td><code>string</code></td>
    <td> (wire: collectionsId)</td>
</tr>
<tr id="parameter-data_stores_id">
    <td><CopyableCode code="data_stores_id" /></td>
    <td><code>string</code></td>
    <td> (wire: dataStoresId)</td>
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
<tr id="parameter-schemas_id">
    <td><CopyableCode code="schemas_id" /></td>
    <td><code>string</code></td>
    <td> (wire: schemasId)</td>
</tr>
<tr id="parameter-allow_missing">
    <td><CopyableCode code="allow_missing" /></td>
    <td><code>boolean</code></td>
    <td> (wire: allowMissing)</td>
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
<tr id="parameter-schema_id">
    <td><CopyableCode code="schema_id" /></td>
    <td><code>string</code></td>
    <td> (wire: schemaId)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_collections_data_stores_schemas_get"
    values={[
        { label: 'projects_locations_collections_data_stores_schemas_get', value: 'projects_locations_collections_data_stores_schemas_get' },
        { label: 'projects_locations_collections_data_stores_schemas_list', value: 'projects_locations_collections_data_stores_schemas_list' },
        { label: 'projects_locations_data_stores_schemas_get', value: 'projects_locations_data_stores_schemas_get' },
        { label: 'projects_locations_data_stores_schemas_list', value: 'projects_locations_data_stores_schemas_list' }
    ]}
>
<TabItem value="projects_locations_collections_data_stores_schemas_get">

Gets a Schema.

```sql
SELECT
name,
jsonSchema,
structSchema
FROM google.discoveryengine.schemas
WHERE locations_id = '{{ locations_id }}' -- required
AND collections_id = '{{ collections_id }}' -- required
AND data_stores_id = '{{ data_stores_id }}' -- required
AND schemas_id = '{{ schemas_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_collections_data_stores_schemas_list">

Gets a list of Schemas.

```sql
SELECT
name,
jsonSchema,
structSchema
FROM google.discoveryengine.schemas
WHERE locations_id = '{{ locations_id }}' -- required
AND collections_id = '{{ collections_id }}' -- required
AND data_stores_id = '{{ data_stores_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_locations_data_stores_schemas_get">

Gets a Schema.

```sql
SELECT
name,
jsonSchema,
structSchema
FROM google.discoveryengine.schemas
WHERE locations_id = '{{ locations_id }}' -- required
AND data_stores_id = '{{ data_stores_id }}' -- required
AND schemas_id = '{{ schemas_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_data_stores_schemas_list">

Gets a list of Schemas.

```sql
SELECT
name,
jsonSchema,
structSchema
FROM google.discoveryengine.schemas
WHERE locations_id = '{{ locations_id }}' -- required
AND data_stores_id = '{{ data_stores_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_locations_collections_data_stores_schemas_create"
    values={[
        { label: 'projects_locations_collections_data_stores_schemas_create', value: 'projects_locations_collections_data_stores_schemas_create' },
        { label: 'projects_locations_data_stores_schemas_create', value: 'projects_locations_data_stores_schemas_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_collections_data_stores_schemas_create">

Creates a Schema.

```sql
INSERT INTO google.discoveryengine.schemas (
data__jsonSchema,
data__name,
data__structSchema,
locations_id,
collections_id,
data_stores_id,
projectsId,
schema_id
)
SELECT 
'{{ jsonSchema }}',
'{{ name }}',
'{{ structSchema }}',
'{{ locations_id }}',
'{{ collections_id }}',
'{{ data_stores_id }}',
'{{ projectsId }}',
'{{ schema_id }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="projects_locations_data_stores_schemas_create">

Creates a Schema.

```sql
INSERT INTO google.discoveryengine.schemas (
data__jsonSchema,
data__name,
data__structSchema,
locations_id,
data_stores_id,
projectsId,
schema_id
)
SELECT 
'{{ jsonSchema }}',
'{{ name }}',
'{{ structSchema }}',
'{{ locations_id }}',
'{{ data_stores_id }}',
'{{ projectsId }}',
'{{ schema_id }}'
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
- name: schemas
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the schemas resource.
    - name: collections_id
      value: "{{ collections_id }}"
      description: Required parameter for the schemas resource.
    - name: data_stores_id
      value: "{{ data_stores_id }}"
      description: Required parameter for the schemas resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the schemas resource.
    - name: jsonSchema
      value: "{{ jsonSchema }}"
      description: |
        The JSON representation of the schema.
    - name: name
      value: "{{ name }}"
      description: |
        Immutable. The full resource name of the schema, in the format of \`projects/{project}/locations/{location}/collections/{collection}/dataStores/{data_store}/schemas/{schema}\`. This field must be a UTF-8 encoded string with a length limit of 1024 characters.
    - name: structSchema
      value: "{{ structSchema }}"
      description: |
        The structured representation of the schema.
    - name: schema_id
      value: "{{ schema_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_collections_data_stores_schemas_patch"
    values={[
        { label: 'projects_locations_collections_data_stores_schemas_patch', value: 'projects_locations_collections_data_stores_schemas_patch' },
        { label: 'projects_locations_data_stores_schemas_patch', value: 'projects_locations_data_stores_schemas_patch' }
    ]}
>
<TabItem value="projects_locations_collections_data_stores_schemas_patch">

Updates a Schema.

```sql
UPDATE google.discoveryengine.schemas
SET 
data__jsonSchema = '{{ jsonSchema }}',
data__name = '{{ name }}',
data__structSchema = '{{ structSchema }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND collections_id = '{{ collections_id }}' --required
AND data_stores_id = '{{ data_stores_id }}' --required
AND schemas_id = '{{ schemas_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND allow_missing = {{ allow_missing}}
RETURNING
name,
done,
error,
metadata,
response;
```
</TabItem>
<TabItem value="projects_locations_data_stores_schemas_patch">

Updates a Schema.

```sql
UPDATE google.discoveryengine.schemas
SET 
data__jsonSchema = '{{ jsonSchema }}',
data__name = '{{ name }}',
data__structSchema = '{{ structSchema }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND data_stores_id = '{{ data_stores_id }}' --required
AND schemas_id = '{{ schemas_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND allow_missing = {{ allow_missing}}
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
    defaultValue="projects_locations_collections_data_stores_schemas_delete"
    values={[
        { label: 'projects_locations_collections_data_stores_schemas_delete', value: 'projects_locations_collections_data_stores_schemas_delete' },
        { label: 'projects_locations_data_stores_schemas_delete', value: 'projects_locations_data_stores_schemas_delete' }
    ]}
>
<TabItem value="projects_locations_collections_data_stores_schemas_delete">

Deletes a Schema.

```sql
DELETE FROM google.discoveryengine.schemas
WHERE locations_id = '{{ locations_id }}' --required
AND collections_id = '{{ collections_id }}' --required
AND data_stores_id = '{{ data_stores_id }}' --required
AND schemas_id = '{{ schemas_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_data_stores_schemas_delete">

Deletes a Schema.

```sql
DELETE FROM google.discoveryengine.schemas
WHERE locations_id = '{{ locations_id }}' --required
AND data_stores_id = '{{ data_stores_id }}' --required
AND schemas_id = '{{ schemas_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
