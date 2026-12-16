--- 
title: entity_types
hide_title: false
hide_table_of_contents: false
keywords:
  - entity_types
  - connectors
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the entity_types resource in the google connectors service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>entity_types</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="entity_types" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.connectors.entity_types" /></td></tr>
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
    <td>The name of the entity type.</td>
</tr>
<tr>
    <td><CopyableCode code="defaultSortBy" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="fields" /></td>
    <td><code>array</code></td>
    <td>List containing metadata information about each field of the entity type.</td>
</tr>
<tr>
    <td><CopyableCode code="jsonSchema" /></td>
    <td><code>object</code></td>
    <td>JsonSchema representation of schema metadata (id: JsonSchema)</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>object</code></td>
    <td>Metadata like service latency, etc.</td>
</tr>
<tr>
    <td><CopyableCode code="operations" /></td>
    <td><code>array</code></td>
    <td></td>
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
    <td>The name of the entity type.</td>
</tr>
<tr>
    <td><CopyableCode code="defaultSortBy" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="fields" /></td>
    <td><code>array</code></td>
    <td>List containing metadata information about each field of the entity type.</td>
</tr>
<tr>
    <td><CopyableCode code="jsonSchema" /></td>
    <td><code>object</code></td>
    <td>JsonSchema representation of schema metadata (id: JsonSchema)</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>object</code></td>
    <td>Metadata like service latency, etc.</td>
</tr>
<tr>
    <td><CopyableCode code="operations" /></td>
    <td><code>array</code></td>
    <td></td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connections_id"><code>connections_id</code></a>, <a href="#parameter-entity_types_id"><code>entity_types_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-context_metadata"><code>context_metadata</code></a>, <a href="#parameter-execution_config.headers"><code>execution_config.headers</code></a>, <a href="#parameter-view"><code>view</code></a></td>
    <td>Gets metadata of given entity type</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connections_id"><code>connections_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-execution_config.headers"><code>execution_config.headers</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-view"><code>view</code></a></td>
    <td>Lists metadata related to all entity types present in the external system.</td>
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
<tr id="parameter-context_metadata">
    <td><CopyableCode code="context_metadata" /></td>
    <td><code>string</code></td>
    <td> (wire: contextMetadata)</td>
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

Gets metadata of given entity type

```sql
SELECT
name,
defaultSortBy,
fields,
jsonSchema,
metadata,
operations
FROM google.connectors.entity_types
WHERE locations_id = '{{ locations_id }}' -- required
AND connections_id = '{{ connections_id }}' -- required
AND entity_types_id = '{{ entity_types_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND context_metadata = '{{ context_metadata }}'
AND execution_config.headers = '{{ execution_config.headers }}'
AND view = '{{ view }}'
;
```
</TabItem>
<TabItem value="list">

Lists metadata related to all entity types present in the external system.

```sql
SELECT
name,
defaultSortBy,
fields,
jsonSchema,
metadata,
operations
FROM google.connectors.entity_types
WHERE locations_id = '{{ locations_id }}' -- required
AND connections_id = '{{ connections_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND execution_config.headers = '{{ execution_config.headers }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND view = '{{ view }}'
;
```
</TabItem>
</Tabs>
