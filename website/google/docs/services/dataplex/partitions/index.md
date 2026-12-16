--- 
title: partitions
hide_title: false
hide_table_of_contents: false
keywords:
  - partitions
  - dataplex
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the partitions resource in the google dataplex service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>partitions</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="partitions" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dataplex.partitions" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_lakes_zones_entities_partitions_get"
    values={[
        { label: 'projects_locations_lakes_zones_entities_partitions_get', value: 'projects_locations_lakes_zones_entities_partitions_get' },
        { label: 'projects_locations_lakes_zones_entities_partitions_list', value: 'projects_locations_lakes_zones_entities_partitions_list' }
    ]}
>
<TabItem value="projects_locations_lakes_zones_entities_partitions_get">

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
    <td>Output only. Partition values used in the HTTP URL must be double encoded. For example, url_encode(url_encode(value)) can be used to encode "US:CA/CA#Sunnyvale so that the request URL ends with "/partitions/US%253ACA/CA%2523Sunnyvale". The name field in the response retains the encoded format.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. The etag for this partition.</td>
</tr>
<tr>
    <td><CopyableCode code="location" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The location of the entity data within the partition, for example, gs://bucket/path/to/entity/key1=value1/key2=value2. Or projects//datasets//tables/</td>
</tr>
<tr>
    <td><CopyableCode code="values" /></td>
    <td><code>array</code></td>
    <td>Required. Immutable. The set of values representing the partition, which correspond to the partition schema defined in the parent entity.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_lakes_zones_entities_partitions_list">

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
    <td>Output only. Partition values used in the HTTP URL must be double encoded. For example, url_encode(url_encode(value)) can be used to encode "US:CA/CA#Sunnyvale so that the request URL ends with "/partitions/US%253ACA/CA%2523Sunnyvale". The name field in the response retains the encoded format.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. The etag for this partition.</td>
</tr>
<tr>
    <td><CopyableCode code="location" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The location of the entity data within the partition, for example, gs://bucket/path/to/entity/key1=value1/key2=value2. Or projects//datasets//tables/</td>
</tr>
<tr>
    <td><CopyableCode code="values" /></td>
    <td><code>array</code></td>
    <td>Required. Immutable. The set of values representing the partition, which correspond to the partition schema defined in the parent entity.</td>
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
    <td><a href="#projects_locations_lakes_zones_entities_partitions_get"><CopyableCode code="projects_locations_lakes_zones_entities_partitions_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-lakes_id"><code>lakes_id</code></a>, <a href="#parameter-zones_id"><code>zones_id</code></a>, <a href="#parameter-entities_id"><code>entities_id</code></a>, <a href="#parameter-partitions_id"><code>partitions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Get a metadata partition of an entity.</td>
</tr>
<tr>
    <td><a href="#projects_locations_lakes_zones_entities_partitions_list"><CopyableCode code="projects_locations_lakes_zones_entities_partitions_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-lakes_id"><code>lakes_id</code></a>, <a href="#parameter-zones_id"><code>zones_id</code></a>, <a href="#parameter-entities_id"><code>entities_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>List metadata partitions of an entity.</td>
</tr>
<tr>
    <td><a href="#projects_locations_lakes_zones_entities_partitions_create"><CopyableCode code="projects_locations_lakes_zones_entities_partitions_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-lakes_id"><code>lakes_id</code></a>, <a href="#parameter-zones_id"><code>zones_id</code></a>, <a href="#parameter-entities_id"><code>entities_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Create a metadata partition.</td>
</tr>
<tr>
    <td><a href="#projects_locations_lakes_zones_entities_partitions_delete"><CopyableCode code="projects_locations_lakes_zones_entities_partitions_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-lakes_id"><code>lakes_id</code></a>, <a href="#parameter-zones_id"><code>zones_id</code></a>, <a href="#parameter-entities_id"><code>entities_id</code></a>, <a href="#parameter-partitions_id"><code>partitions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-etag"><code>etag</code></a></td>
    <td>Delete a metadata partition.</td>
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
<tr id="parameter-partitions_id">
    <td><CopyableCode code="partitions_id" /></td>
    <td><code>string</code></td>
    <td> (wire: partitionsId)</td>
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
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_lakes_zones_entities_partitions_get"
    values={[
        { label: 'projects_locations_lakes_zones_entities_partitions_get', value: 'projects_locations_lakes_zones_entities_partitions_get' },
        { label: 'projects_locations_lakes_zones_entities_partitions_list', value: 'projects_locations_lakes_zones_entities_partitions_list' }
    ]}
>
<TabItem value="projects_locations_lakes_zones_entities_partitions_get">

Get a metadata partition of an entity.

```sql
SELECT
name,
etag,
location,
values
FROM google.dataplex.partitions
WHERE locations_id = '{{ locations_id }}' -- required
AND lakes_id = '{{ lakes_id }}' -- required
AND zones_id = '{{ zones_id }}' -- required
AND entities_id = '{{ entities_id }}' -- required
AND partitions_id = '{{ partitions_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_lakes_zones_entities_partitions_list">

List metadata partitions of an entity.

```sql
SELECT
name,
etag,
location,
values
FROM google.dataplex.partitions
WHERE locations_id = '{{ locations_id }}' -- required
AND lakes_id = '{{ lakes_id }}' -- required
AND zones_id = '{{ zones_id }}' -- required
AND entities_id = '{{ entities_id }}' -- required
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
    defaultValue="projects_locations_lakes_zones_entities_partitions_create"
    values={[
        { label: 'projects_locations_lakes_zones_entities_partitions_create', value: 'projects_locations_lakes_zones_entities_partitions_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_lakes_zones_entities_partitions_create">

Create a metadata partition.

```sql
INSERT INTO google.dataplex.partitions (
data__etag,
data__location,
data__values,
locations_id,
lakes_id,
zones_id,
entities_id,
projectsId,
validate_only
)
SELECT 
'{{ etag }}',
'{{ location }}',
'{{ values }}',
'{{ locations_id }}',
'{{ lakes_id }}',
'{{ zones_id }}',
'{{ entities_id }}',
'{{ projectsId }}',
'{{ validate_only }}'
RETURNING
name,
etag,
location,
values
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: partitions
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the partitions resource.
    - name: lakes_id
      value: "{{ lakes_id }}"
      description: Required parameter for the partitions resource.
    - name: zones_id
      value: "{{ zones_id }}"
      description: Required parameter for the partitions resource.
    - name: entities_id
      value: "{{ entities_id }}"
      description: Required parameter for the partitions resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the partitions resource.
    - name: etag
      value: "{{ etag }}"
      description: |
        Optional. The etag for this partition.
    - name: location
      value: "{{ location }}"
      description: |
        Required. Immutable. The location of the entity data within the partition, for example, gs://bucket/path/to/entity/key1=value1/key2=value2. Or projects//datasets//tables/
    - name: values
      value:
        - "{{ values }}"
      description: |
        Required. Immutable. The set of values representing the partition, which correspond to the partition schema defined in the parent entity.
    - name: validate_only
      value: {{ validate_only }}
`}</CodeBlock>

</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_lakes_zones_entities_partitions_delete"
    values={[
        { label: 'projects_locations_lakes_zones_entities_partitions_delete', value: 'projects_locations_lakes_zones_entities_partitions_delete' }
    ]}
>
<TabItem value="projects_locations_lakes_zones_entities_partitions_delete">

Delete a metadata partition.

```sql
DELETE FROM google.dataplex.partitions
WHERE locations_id = '{{ locations_id }}' --required
AND lakes_id = '{{ lakes_id }}' --required
AND zones_id = '{{ zones_id }}' --required
AND entities_id = '{{ entities_id }}' --required
AND partitions_id = '{{ partitions_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND etag = '{{ etag }}'
;
```
</TabItem>
</Tabs>
