--- 
title: db_system_shapes
hide_title: false
hide_table_of_contents: false
keywords:
  - db_system_shapes
  - oracledatabase
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the db_system_shapes resource in the google oracledatabase service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>db_system_shapes</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="db_system_shapes" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.oracledatabase.db_system_shapes" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' }
    ]}
>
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
    <td>Identifier. The name of the Database System Shape resource with the format: projects/&#123;project&#125;/locations/&#123;region&#125;/dbSystemShapes/&#123;db_system_shape&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="availableCoreCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. Available core count.</td>
</tr>
<tr>
    <td><CopyableCode code="availableCoreCountPerNode" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. Number of cores per node.</td>
</tr>
<tr>
    <td><CopyableCode code="availableDataStorageTb" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. Storage per storage server in terabytes.</td>
</tr>
<tr>
    <td><CopyableCode code="availableMemoryPerNodeGb" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. Memory per database server node in gigabytes.</td>
</tr>
<tr>
    <td><CopyableCode code="coreCountIncrement" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. Core count increment.</td>
</tr>
<tr>
    <td><CopyableCode code="maxNodeCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. Maximum number of database servers.</td>
</tr>
<tr>
    <td><CopyableCode code="maxStorageCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. Maximum number of storage servers.</td>
</tr>
<tr>
    <td><CopyableCode code="minCoreCountPerNode" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. Minimum core count per node.</td>
</tr>
<tr>
    <td><CopyableCode code="minDbNodeStoragePerNodeGb" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. Minimum node storage per database server in gigabytes.</td>
</tr>
<tr>
    <td><CopyableCode code="minMemoryPerNodeGb" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. Minimum memory per node in gigabytes.</td>
</tr>
<tr>
    <td><CopyableCode code="minNodeCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. Minimum number of database servers.</td>
</tr>
<tr>
    <td><CopyableCode code="minStorageCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. Minimum number of storage servers.</td>
</tr>
<tr>
    <td><CopyableCode code="minimumCoreCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. Minimum core count per node.</td>
</tr>
<tr>
    <td><CopyableCode code="shape" /></td>
    <td><code>string</code></td>
    <td>Optional. shape</td>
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
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the database system shapes available for the project and location.</td>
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
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="list">

Lists the database system shapes available for the project and location.

```sql
SELECT
name,
availableCoreCount,
availableCoreCountPerNode,
availableDataStorageTb,
availableMemoryPerNodeGb,
coreCountIncrement,
maxNodeCount,
maxStorageCount,
minCoreCountPerNode,
minDbNodeStoragePerNodeGb,
minMemoryPerNodeGb,
minNodeCount,
minStorageCount,
minimumCoreCount,
shape
FROM google.oracledatabase.db_system_shapes
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>
