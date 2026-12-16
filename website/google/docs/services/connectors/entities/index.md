--- 
title: entities
hide_title: false
hide_table_of_contents: false
keywords:
  - entities
  - connectors
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the entities resource in the google connectors service using SQL"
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
<tr><td><b>Id</b></td><td><CopyableCode code="google.connectors.entities" /></td></tr>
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
    <td>Output only. Resource name of the Entity. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/connections/&#123;connection&#125;/entityTypes/&#123;type&#125;/entities/&#123;id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="fields" /></td>
    <td><code>object</code></td>
    <td>Fields of the entity. The key is name of the field and the value contains the applicable `google.protobuf.Value` entry for this field.</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>object</code></td>
    <td>Metadata like service latency, etc.</td>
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
    <td>Output only. Resource name of the Entity. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/connections/&#123;connection&#125;/entityTypes/&#123;type&#125;/entities/&#123;id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="fields" /></td>
    <td><code>object</code></td>
    <td>Fields of the entity. The key is name of the field and the value contains the applicable `google.protobuf.Value` entry for this field.</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>object</code></td>
    <td>Metadata like service latency, etc.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connections_id"><code>connections_id</code></a>, <a href="#parameter-entity_types_id"><code>entity_types_id</code></a>, <a href="#parameter-entities_id"><code>entities_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-execution_config.headers"><code>execution_config.headers</code></a></td>
    <td>Gets a single entity row matching the entity type and entity id specified in the request.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connections_id"><code>connections_id</code></a>, <a href="#parameter-entity_types_id"><code>entity_types_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-condition_parameter_types"><code>condition_parameter_types</code></a>, <a href="#parameter-condition_parameter_values"><code>condition_parameter_values</code></a>, <a href="#parameter-conditions"><code>conditions</code></a>, <a href="#parameter-execution_config.headers"><code>execution_config.headers</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-sort_by"><code>sort_by</code></a>, <a href="#parameter-sort_order"><code>sort_order</code></a></td>
    <td>Lists entity rows of a particular entity type contained in the request. Note: 1. Currently, only max of one 'sort_by' column is supported. 2. If no 'sort_by' column is provided, the primary key of the table is used. If zero or more than one primary key is available, we default to the unpaginated list entities logic which only returns the first page. 3. The values of the 'sort_by' columns must uniquely identify an entity row, otherwise undefined behaviors may be observed during pagination. 4. Since transactions are not supported, any updates, inserts or deletes during pagination can lead to stale data being returned or other unexpected behaviors.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connections_id"><code>connections_id</code></a>, <a href="#parameter-entity_types_id"><code>entity_types_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-execution_config.headers"><code>execution_config.headers</code></a></td>
    <td>Creates a new entity row of the specified entity type in the external system. The field values for creating the row are contained in the body of the request. The response message contains a `Entity` message object returned as a response by the external system.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connections_id"><code>connections_id</code></a>, <a href="#parameter-entity_types_id"><code>entity_types_id</code></a>, <a href="#parameter-entities_id"><code>entities_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-execution_config.headers"><code>execution_config.headers</code></a></td>
    <td>Updates an existing entity row matching the entity type and entity id specified in the request. The fields in the entity row that need to be modified are contained in the body of the request. All unspecified fields are left unchanged. The response message contains a `Entity` message object returned as a response by the external system.</td>
</tr>
<tr>
    <td><a href="#update_entities_with_conditions"><CopyableCode code="update_entities_with_conditions" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connections_id"><code>connections_id</code></a>, <a href="#parameter-entity_types_id"><code>entity_types_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-condition_parameter_types"><code>condition_parameter_types</code></a>, <a href="#parameter-condition_parameter_values"><code>condition_parameter_values</code></a>, <a href="#parameter-conditions"><code>conditions</code></a>, <a href="#parameter-execution_config.headers"><code>execution_config.headers</code></a></td>
    <td>Updates entities based on conditions specified in the request and not on entity id.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connections_id"><code>connections_id</code></a>, <a href="#parameter-entity_types_id"><code>entity_types_id</code></a>, <a href="#parameter-entities_id"><code>entities_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-execution_config.headers"><code>execution_config.headers</code></a></td>
    <td>Deletes an existing entity row matching the entity type and entity id specified in the request.</td>
</tr>
<tr>
    <td><a href="#delete_entities_with_conditions"><CopyableCode code="delete_entities_with_conditions" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connections_id"><code>connections_id</code></a>, <a href="#parameter-entity_types_id"><code>entity_types_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-condition_parameter_types"><code>condition_parameter_types</code></a>, <a href="#parameter-condition_parameter_values"><code>condition_parameter_values</code></a>, <a href="#parameter-conditions"><code>conditions</code></a>, <a href="#parameter-execution_config.headers"><code>execution_config.headers</code></a></td>
    <td>Deletes entities based on conditions specified in the request and not on entity id.</td>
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
<tr id="parameter-connections_id">
    <td><CopyableCode code="connections_id" /></td>
    <td><code>string</code></td>
    <td> (wire: connectionsId)</td>
</tr>
<tr id="parameter-entities_id">
    <td><CopyableCode code="entities_id" /></td>
    <td><code>string</code></td>
    <td> (wire: entitiesId)</td>
</tr>
<tr id="parameter-entity_types_id">
    <td><CopyableCode code="entity_types_id" /></td>
    <td><code>string</code></td>
    <td> (wire: entityTypesId)</td>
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
<tr id="parameter-condition_parameter_types">
    <td><CopyableCode code="condition_parameter_types" /></td>
    <td><code>string</code></td>
    <td> (wire: conditionParameterTypes)</td>
</tr>
<tr id="parameter-condition_parameter_values">
    <td><CopyableCode code="condition_parameter_values" /></td>
    <td><code>string</code></td>
    <td> (wire: conditionParameterValues)</td>
</tr>
<tr id="parameter-conditions">
    <td><CopyableCode code="conditions" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-execution_config.headers">
    <td><CopyableCode code="execution_config.headers" /></td>
    <td><code>string</code></td>
    <td> (wire: executionConfig.headers)</td>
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
<tr id="parameter-sort_by">
    <td><CopyableCode code="sort_by" /></td>
    <td><code>string</code></td>
    <td> (wire: sortBy)</td>
</tr>
<tr id="parameter-sort_order">
    <td><CopyableCode code="sort_order" /></td>
    <td><code>string</code></td>
    <td> (wire: sortOrder)</td>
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

Gets a single entity row matching the entity type and entity id specified in the request.

```sql
SELECT
name,
fields,
metadata
FROM google.connectors.entities
WHERE locations_id = '{{ locations_id }}' -- required
AND connections_id = '{{ connections_id }}' -- required
AND entity_types_id = '{{ entity_types_id }}' -- required
AND entities_id = '{{ entities_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND execution_config.headers = '{{ execution_config.headers }}'
;
```
</TabItem>
<TabItem value="list">

Lists entity rows of a particular entity type contained in the request. Note: 1. Currently, only max of one 'sort_by' column is supported. 2. If no 'sort_by' column is provided, the primary key of the table is used. If zero or more than one primary key is available, we default to the unpaginated list entities logic which only returns the first page. 3. The values of the 'sort_by' columns must uniquely identify an entity row, otherwise undefined behaviors may be observed during pagination. 4. Since transactions are not supported, any updates, inserts or deletes during pagination can lead to stale data being returned or other unexpected behaviors.

```sql
SELECT
name,
fields,
metadata
FROM google.connectors.entities
WHERE locations_id = '{{ locations_id }}' -- required
AND connections_id = '{{ connections_id }}' -- required
AND entity_types_id = '{{ entity_types_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND condition_parameter_types = '{{ condition_parameter_types }}'
AND condition_parameter_values = '{{ condition_parameter_values }}'
AND conditions = '{{ conditions }}'
AND execution_config.headers = '{{ execution_config.headers }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND sort_by = '{{ sort_by }}'
AND sort_order = '{{ sort_order }}'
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

Creates a new entity row of the specified entity type in the external system. The field values for creating the row are contained in the body of the request. The response message contains a `Entity` message object returned as a response by the external system.

```sql
INSERT INTO google.connectors.entities (
data__fields,
data__metadata,
locations_id,
connections_id,
entity_types_id,
projectsId,
execution_config.headers
)
SELECT 
'{{ fields }}',
'{{ metadata }}',
'{{ locations_id }}',
'{{ connections_id }}',
'{{ entity_types_id }}',
'{{ projectsId }}',
'{{ execution_config.headers }}'
RETURNING
name,
fields,
metadata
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
    - name: connections_id
      value: "{{ connections_id }}"
      description: Required parameter for the entities resource.
    - name: entity_types_id
      value: "{{ entity_types_id }}"
      description: Required parameter for the entities resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the entities resource.
    - name: fields
      value: "{{ fields }}"
      description: |
        Fields of the entity. The key is name of the field and the value contains the applicable \`google.protobuf.Value\` entry for this field.
    - name: metadata
      value: "{{ metadata }}"
      description: |
        Metadata like service latency, etc.
    - name: execution_config.headers
      value: "{{ execution_config.headers }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="patch"
    values={[
        { label: 'patch', value: 'patch' },
        { label: 'update_entities_with_conditions', value: 'update_entities_with_conditions' }
    ]}
>
<TabItem value="patch">

Updates an existing entity row matching the entity type and entity id specified in the request. The fields in the entity row that need to be modified are contained in the body of the request. All unspecified fields are left unchanged. The response message contains a `Entity` message object returned as a response by the external system.

```sql
UPDATE google.connectors.entities
SET 
data__fields = '{{ fields }}',
data__metadata = '{{ metadata }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND connections_id = '{{ connections_id }}' --required
AND entity_types_id = '{{ entity_types_id }}' --required
AND entities_id = '{{ entities_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND execution_config.headers = '{{ execution_config.headers}}'
RETURNING
name,
fields,
metadata;
```
</TabItem>
<TabItem value="update_entities_with_conditions">

Updates entities based on conditions specified in the request and not on entity id.

```sql
UPDATE google.connectors.entities
SET 
data__fields = '{{ fields }}',
data__metadata = '{{ metadata }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND connections_id = '{{ connections_id }}' --required
AND entity_types_id = '{{ entity_types_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND condition_parameter_types = '{{ condition_parameter_types}}'
AND condition_parameter_values = '{{ condition_parameter_values}}'
AND conditions = '{{ conditions}}'
AND execution_config.headers = '{{ execution_config.headers}}'
RETURNING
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
        { label: 'delete_entities_with_conditions', value: 'delete_entities_with_conditions' }
    ]}
>
<TabItem value="delete">

Deletes an existing entity row matching the entity type and entity id specified in the request.

```sql
DELETE FROM google.connectors.entities
WHERE locations_id = '{{ locations_id }}' --required
AND connections_id = '{{ connections_id }}' --required
AND entity_types_id = '{{ entity_types_id }}' --required
AND entities_id = '{{ entities_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND execution_config.headers = '{{ execution_config.headers }}'
;
```
</TabItem>
<TabItem value="delete_entities_with_conditions">

Deletes entities based on conditions specified in the request and not on entity id.

```sql
DELETE FROM google.connectors.entities
WHERE locations_id = '{{ locations_id }}' --required
AND connections_id = '{{ connections_id }}' --required
AND entity_types_id = '{{ entity_types_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND condition_parameter_types = '{{ condition_parameter_types }}'
AND condition_parameter_values = '{{ condition_parameter_values }}'
AND conditions = '{{ conditions }}'
AND execution_config.headers = '{{ execution_config.headers }}'
;
```
</TabItem>
</Tabs>
