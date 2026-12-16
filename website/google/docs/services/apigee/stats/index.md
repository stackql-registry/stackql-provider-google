--- 
title: stats
hide_title: false
hide_table_of_contents: false
keywords:
  - stats
  - apigee
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the stats resource in the google apigee service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>stats</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="stats" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.apigee.stats" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="organizations_environments_stats_get"
    values={[
        { label: 'organizations_environments_stats_get', value: 'organizations_environments_stats_get' }
    ]}
>
<TabItem value="organizations_environments_stats_get">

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
    <td><CopyableCode code="environments" /></td>
    <td><code>array</code></td>
    <td>List of query results on the environment level.</td>
</tr>
<tr>
    <td><CopyableCode code="hosts" /></td>
    <td><code>array</code></td>
    <td>List of query results grouped by host.</td>
</tr>
<tr>
    <td><CopyableCode code="metaData" /></td>
    <td><code>object</code></td>
    <td>Metadata information. (id: GoogleCloudApigeeV1Metadata)</td>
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
    <td><a href="#organizations_environments_stats_get"><CopyableCode code="organizations_environments_stats_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-environments_id"><code>environments_id</code></a>, <a href="#parameter-stats_id"><code>stats_id</code></a></td>
    <td><a href="#parameter-accuracy"><code>accuracy</code></a>, <a href="#parameter-agg_table"><code>agg_table</code></a>, <a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-limit"><code>limit</code></a>, <a href="#parameter-offset"><code>offset</code></a>, <a href="#parameter-realtime"><code>realtime</code></a>, <a href="#parameter-select"><code>select</code></a>, <a href="#parameter-sonar"><code>sonar</code></a>, <a href="#parameter-sort"><code>sort</code></a>, <a href="#parameter-sortby"><code>sortby</code></a>, <a href="#parameter-time_range"><code>time_range</code></a>, <a href="#parameter-time_unit"><code>time_unit</code></a>, <a href="#parameter-topk"><code>topk</code></a>, <a href="#parameter-ts_ascending"><code>ts_ascending</code></a>, <a href="#parameter-tzo"><code>tzo</code></a></td>
    <td>Retrieve metrics grouped by dimensions. The types of metrics you can retrieve include traffic, message counts, API call latency, response size, and cache hits and counts. Dimensions let you view metrics in meaningful groups. You can optionally pass dimensions as path parameters to the `stats` API. If dimensions are not specified, the metrics are computed on the entire set of data for the given time range.</td>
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
<tr id="parameter-environments_id">
    <td><CopyableCode code="environments_id" /></td>
    <td><code>string</code></td>
    <td> (wire: environmentsId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-stats_id">
    <td><CopyableCode code="stats_id" /></td>
    <td><code>string</code></td>
    <td> (wire: statsId)</td>
</tr>
<tr id="parameter-accuracy">
    <td><CopyableCode code="accuracy" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-agg_table">
    <td><CopyableCode code="agg_table" /></td>
    <td><code>string</code></td>
    <td> (wire: aggTable)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-limit">
    <td><CopyableCode code="limit" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-offset">
    <td><CopyableCode code="offset" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-realtime">
    <td><CopyableCode code="realtime" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr id="parameter-select">
    <td><CopyableCode code="select" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-sonar">
    <td><CopyableCode code="sonar" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr id="parameter-sort">
    <td><CopyableCode code="sort" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-sortby">
    <td><CopyableCode code="sortby" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-time_range">
    <td><CopyableCode code="time_range" /></td>
    <td><code>string</code></td>
    <td> (wire: timeRange)</td>
</tr>
<tr id="parameter-time_unit">
    <td><CopyableCode code="time_unit" /></td>
    <td><code>string</code></td>
    <td> (wire: timeUnit)</td>
</tr>
<tr id="parameter-topk">
    <td><CopyableCode code="topk" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-ts_ascending">
    <td><CopyableCode code="ts_ascending" /></td>
    <td><code>boolean</code></td>
    <td> (wire: tsAscending)</td>
</tr>
<tr id="parameter-tzo">
    <td><CopyableCode code="tzo" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="organizations_environments_stats_get"
    values={[
        { label: 'organizations_environments_stats_get', value: 'organizations_environments_stats_get' }
    ]}
>
<TabItem value="organizations_environments_stats_get">

Retrieve metrics grouped by dimensions. The types of metrics you can retrieve include traffic, message counts, API call latency, response size, and cache hits and counts. Dimensions let you view metrics in meaningful groups. You can optionally pass dimensions as path parameters to the `stats` API. If dimensions are not specified, the metrics are computed on the entire set of data for the given time range.

```sql
SELECT
environments,
hosts,
metaData
FROM google.apigee.stats
WHERE organizations_id = '{{ organizations_id }}' -- required
AND environments_id = '{{ environments_id }}' -- required
AND stats_id = '{{ stats_id }}' -- required
AND accuracy = '{{ accuracy }}'
AND agg_table = '{{ agg_table }}'
AND filter = '{{ filter }}'
AND limit = '{{ limit }}'
AND offset = '{{ offset }}'
AND realtime = '{{ realtime }}'
AND select = '{{ select }}'
AND sonar = '{{ sonar }}'
AND sort = '{{ sort }}'
AND sortby = '{{ sortby }}'
AND time_range = '{{ time_range }}'
AND time_unit = '{{ time_unit }}'
AND topk = '{{ topk }}'
AND ts_ascending = '{{ ts_ascending }}'
AND tzo = '{{ tzo }}'
;
```
</TabItem>
</Tabs>
