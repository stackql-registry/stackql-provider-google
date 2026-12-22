--- 
title: tables
hide_title: false
hide_table_of_contents: false
keywords:
  - tables
  - biglake
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the tables resource in the google biglake service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>tables</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="tables" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.biglake.tables" /></td></tr>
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
    <td>Output only. The resource name. Format: projects/&#123;project_id_or_number&#125;/locations/&#123;location_id&#125;/catalogs/&#123;catalog_id&#125;/databases/&#123;database_id&#125;/tables/&#123;table_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation time of the table.</td>
</tr>
<tr>
    <td><CopyableCode code="deleteTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The deletion time of the table. Only set after the table is deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>The checksum of a table object computed by the server based on the value of other fields. It may be sent on update requests to ensure the client has an up-to-date value before proceeding. It is only checked for update table operations.</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when this table is considered expired. Only set after the table is deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="hiveOptions" /></td>
    <td><code>object</code></td>
    <td>Options of a Hive table. (id: HiveTableOptions)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>The table type. (TYPE_UNSPECIFIED, HIVE)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last modification time of the table.</td>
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
    <td>Output only. The resource name. Format: projects/&#123;project_id_or_number&#125;/locations/&#123;location_id&#125;/catalogs/&#123;catalog_id&#125;/databases/&#123;database_id&#125;/tables/&#123;table_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation time of the table.</td>
</tr>
<tr>
    <td><CopyableCode code="deleteTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The deletion time of the table. Only set after the table is deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>The checksum of a table object computed by the server based on the value of other fields. It may be sent on update requests to ensure the client has an up-to-date value before proceeding. It is only checked for update table operations.</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when this table is considered expired. Only set after the table is deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="hiveOptions" /></td>
    <td><code>object</code></td>
    <td>Options of a Hive table. (id: HiveTableOptions)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>The table type. (TYPE_UNSPECIFIED, HIVE)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last modification time of the table.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-catalogs_id"><code>catalogs_id</code></a>, <a href="#parameter-databases_id"><code>databases_id</code></a>, <a href="#parameter-tables_id"><code>tables_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets the table specified by the resource name.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-catalogs_id"><code>catalogs_id</code></a>, <a href="#parameter-databases_id"><code>databases_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-view"><code>view</code></a></td>
    <td>List all tables in a specified database.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-catalogs_id"><code>catalogs_id</code></a>, <a href="#parameter-databases_id"><code>databases_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-table_id"><code>table_id</code></a></td>
    <td>Creates a new table.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-catalogs_id"><code>catalogs_id</code></a>, <a href="#parameter-databases_id"><code>databases_id</code></a>, <a href="#parameter-tables_id"><code>tables_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates an existing table specified by the table ID.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-catalogs_id"><code>catalogs_id</code></a>, <a href="#parameter-databases_id"><code>databases_id</code></a>, <a href="#parameter-tables_id"><code>tables_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes an existing table specified by the table ID.</td>
</tr>
<tr>
    <td><a href="#rename"><CopyableCode code="rename" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-catalogsId"><code>catalogsId</code></a>, <a href="#parameter-databasesId"><code>databasesId</code></a>, <a href="#parameter-tablesId"><code>tablesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Renames an existing table specified by the table ID.</td>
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
<tr id="parameter-catalogsId">
    <td><CopyableCode code="catalogsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-catalogs_id">
    <td><CopyableCode code="catalogs_id" /></td>
    <td><code>string</code></td>
    <td> (wire: catalogsId)</td>
</tr>
<tr id="parameter-databasesId">
    <td><CopyableCode code="databasesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-databases_id">
    <td><CopyableCode code="databases_id" /></td>
    <td><code>string</code></td>
    <td> (wire: databasesId)</td>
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
<tr id="parameter-tablesId">
    <td><CopyableCode code="tablesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-tables_id">
    <td><CopyableCode code="tables_id" /></td>
    <td><code>string</code></td>
    <td> (wire: tablesId)</td>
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
<tr id="parameter-table_id">
    <td><CopyableCode code="table_id" /></td>
    <td><code>string</code></td>
    <td> (wire: tableId)</td>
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
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Gets the table specified by the resource name.

```sql
SELECT
name,
createTime,
deleteTime,
etag,
expireTime,
hiveOptions,
type,
updateTime
FROM google.biglake.tables
WHERE locations_id = '{{ locations_id }}' -- required
AND catalogs_id = '{{ catalogs_id }}' -- required
AND databases_id = '{{ databases_id }}' -- required
AND tables_id = '{{ tables_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

List all tables in a specified database.

```sql
SELECT
name,
createTime,
deleteTime,
etag,
expireTime,
hiveOptions,
type,
updateTime
FROM google.biglake.tables
WHERE locations_id = '{{ locations_id }}' -- required
AND catalogs_id = '{{ catalogs_id }}' -- required
AND databases_id = '{{ databases_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND view = '{{ view }}'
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

Creates a new table.

```sql
INSERT INTO google.biglake.tables (
data__etag,
data__hiveOptions,
data__type,
locations_id,
catalogs_id,
databases_id,
projectsId,
table_id
)
SELECT 
'{{ etag }}',
'{{ hiveOptions }}',
'{{ type }}',
'{{ locations_id }}',
'{{ catalogs_id }}',
'{{ databases_id }}',
'{{ projectsId }}',
'{{ table_id }}'
RETURNING
name,
createTime,
deleteTime,
etag,
expireTime,
hiveOptions,
type,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: tables
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the tables resource.
    - name: catalogs_id
      value: "{{ catalogs_id }}"
      description: Required parameter for the tables resource.
    - name: databases_id
      value: "{{ databases_id }}"
      description: Required parameter for the tables resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the tables resource.
    - name: etag
      value: "{{ etag }}"
      description: |
        The checksum of a table object computed by the server based on the value of other fields. It may be sent on update requests to ensure the client has an up-to-date value before proceeding. It is only checked for update table operations.
    - name: hiveOptions
      description: |
        Options of a Hive table.
      value:
        parameters: "{{ parameters }}"
        storageDescriptor:
          inputFormat: "{{ inputFormat }}"
          locationUri: "{{ locationUri }}"
          outputFormat: "{{ outputFormat }}"
          serdeInfo:
            serializationLib: "{{ serializationLib }}"
        tableType: "{{ tableType }}"
    - name: type
      value: "{{ type }}"
      description: |
        The table type.
      valid_values: ['TYPE_UNSPECIFIED', 'HIVE']
    - name: table_id
      value: "{{ table_id }}"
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

Updates an existing table specified by the table ID.

```sql
UPDATE google.biglake.tables
SET 
data__etag = '{{ etag }}',
data__hiveOptions = '{{ hiveOptions }}',
data__type = '{{ type }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND catalogs_id = '{{ catalogs_id }}' --required
AND databases_id = '{{ databases_id }}' --required
AND tables_id = '{{ tables_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
createTime,
deleteTime,
etag,
expireTime,
hiveOptions,
type,
updateTime;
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

Deletes an existing table specified by the table ID.

```sql
DELETE FROM google.biglake.tables
WHERE locations_id = '{{ locations_id }}' --required
AND catalogs_id = '{{ catalogs_id }}' --required
AND databases_id = '{{ databases_id }}' --required
AND tables_id = '{{ tables_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="rename"
    values={[
        { label: 'rename', value: 'rename' }
    ]}
>
<TabItem value="rename">

Renames an existing table specified by the table ID.

```sql
EXEC google.biglake.tables.rename 
@locationsId='{{ locationsId }}' --required, 
@catalogsId='{{ catalogsId }}' --required, 
@databasesId='{{ databasesId }}' --required, 
@tablesId='{{ tablesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"newName": "{{ newName }}"
}'
;
```
</TabItem>
</Tabs>
