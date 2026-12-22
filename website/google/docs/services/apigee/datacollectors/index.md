--- 
title: datacollectors
hide_title: false
hide_table_of_contents: false
keywords:
  - datacollectors
  - apigee
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the datacollectors resource in the google apigee service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>datacollectors</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="datacollectors" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.apigee.datacollectors" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="organizations_datacollectors_get"
    values={[
        { label: 'organizations_datacollectors_get', value: 'organizations_datacollectors_get' },
        { label: 'organizations_datacollectors_list', value: 'organizations_datacollectors_list' }
    ]}
>
<TabItem value="organizations_datacollectors_get">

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
    <td>ID of the data collector. Must begin with `dc_`.</td>
</tr>
<tr>
    <td><CopyableCode code="createdAt" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The time at which the data collector was created in milliseconds since the epoch.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>A description of the data collector.</td>
</tr>
<tr>
    <td><CopyableCode code="lastModifiedAt" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The time at which the Data Collector was last updated in milliseconds since the epoch.</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Immutable. The type of data this data collector will collect. (TYPE_UNSPECIFIED, INTEGER, FLOAT, STRING, BOOLEAN, DATETIME)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_datacollectors_list">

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
    <td>ID of the data collector. Must begin with `dc_`.</td>
</tr>
<tr>
    <td><CopyableCode code="createdAt" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The time at which the data collector was created in milliseconds since the epoch.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>A description of the data collector.</td>
</tr>
<tr>
    <td><CopyableCode code="lastModifiedAt" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The time at which the Data Collector was last updated in milliseconds since the epoch.</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Immutable. The type of data this data collector will collect. (TYPE_UNSPECIFIED, INTEGER, FLOAT, STRING, BOOLEAN, DATETIME)</td>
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
    <td><a href="#organizations_datacollectors_get"><CopyableCode code="organizations_datacollectors_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-datacollectors_id"><code>datacollectors_id</code></a></td>
    <td></td>
    <td>Gets a data collector.</td>
</tr>
<tr>
    <td><a href="#organizations_datacollectors_list"><CopyableCode code="organizations_datacollectors_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all data collectors.</td>
</tr>
<tr>
    <td><a href="#organizations_datacollectors_create"><CopyableCode code="organizations_datacollectors_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-data_collector_id"><code>data_collector_id</code></a></td>
    <td>Creates a new data collector.</td>
</tr>
<tr>
    <td><a href="#organizations_datacollectors_patch"><CopyableCode code="organizations_datacollectors_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-datacollectors_id"><code>datacollectors_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a data collector.</td>
</tr>
<tr>
    <td><a href="#organizations_datacollectors_delete"><CopyableCode code="organizations_datacollectors_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-datacollectors_id"><code>datacollectors_id</code></a></td>
    <td></td>
    <td>Deletes a data collector.</td>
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
<tr id="parameter-datacollectors_id">
    <td><CopyableCode code="datacollectors_id" /></td>
    <td><code>string</code></td>
    <td> (wire: datacollectorsId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-data_collector_id">
    <td><CopyableCode code="data_collector_id" /></td>
    <td><code>string</code></td>
    <td> (wire: dataCollectorId)</td>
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
    defaultValue="organizations_datacollectors_get"
    values={[
        { label: 'organizations_datacollectors_get', value: 'organizations_datacollectors_get' },
        { label: 'organizations_datacollectors_list', value: 'organizations_datacollectors_list' }
    ]}
>
<TabItem value="organizations_datacollectors_get">

Gets a data collector.

```sql
SELECT
name,
createdAt,
description,
lastModifiedAt,
type
FROM google.apigee.datacollectors
WHERE organizations_id = '{{ organizations_id }}' -- required
AND datacollectors_id = '{{ datacollectors_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_datacollectors_list">

Lists all data collectors.

```sql
SELECT
name,
createdAt,
description,
lastModifiedAt,
type
FROM google.apigee.datacollectors
WHERE organizations_id = '{{ organizations_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="organizations_datacollectors_create"
    values={[
        { label: 'organizations_datacollectors_create', value: 'organizations_datacollectors_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="organizations_datacollectors_create">

Creates a new data collector.

```sql
INSERT INTO google.apigee.datacollectors (
data__description,
data__name,
data__type,
organizations_id,
data_collector_id
)
SELECT 
'{{ description }}',
'{{ name }}',
'{{ type }}',
'{{ organizations_id }}',
'{{ data_collector_id }}'
RETURNING
name,
createdAt,
description,
lastModifiedAt,
type
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: datacollectors
  props:
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the datacollectors resource.
    - name: description
      value: "{{ description }}"
      description: |
        A description of the data collector.
    - name: name
      value: "{{ name }}"
      description: |
        ID of the data collector. Must begin with \`dc_\`.
    - name: type
      value: "{{ type }}"
      description: |
        Immutable. The type of data this data collector will collect.
      valid_values: ['TYPE_UNSPECIFIED', 'INTEGER', 'FLOAT', 'STRING', 'BOOLEAN', 'DATETIME']
    - name: data_collector_id
      value: "{{ data_collector_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="organizations_datacollectors_patch"
    values={[
        { label: 'organizations_datacollectors_patch', value: 'organizations_datacollectors_patch' }
    ]}
>
<TabItem value="organizations_datacollectors_patch">

Updates a data collector.

```sql
UPDATE google.apigee.datacollectors
SET 
data__description = '{{ description }}',
data__name = '{{ name }}',
data__type = '{{ type }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND datacollectors_id = '{{ datacollectors_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
createdAt,
description,
lastModifiedAt,
type;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="organizations_datacollectors_delete"
    values={[
        { label: 'organizations_datacollectors_delete', value: 'organizations_datacollectors_delete' }
    ]}
>
<TabItem value="organizations_datacollectors_delete">

Deletes a data collector.

```sql
DELETE FROM google.apigee.datacollectors
WHERE organizations_id = '{{ organizations_id }}' --required
AND datacollectors_id = '{{ datacollectors_id }}' --required
;
```
</TabItem>
</Tabs>
