--- 
title: objects
hide_title: false
hide_table_of_contents: false
keywords:
  - objects
  - datastream
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the objects resource in the google datastream service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>objects</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="objects" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.datastream.objects" /></td></tr>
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
    <td>Output only. Identifier. The object resource's name.</td>
</tr>
<tr>
    <td><CopyableCode code="backfillJob" /></td>
    <td><code>object</code></td>
    <td>The latest backfill job that was initiated for the stream object. (id: BackfillJob)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation time of the object.</td>
</tr>
<tr>
    <td><CopyableCode code="customizationRules" /></td>
    <td><code>array</code></td>
    <td>Output only. The customization rules for the object. These rules are derived from the parent Stream's `rule_sets` and represent the intended configuration for the object.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. Display name.</td>
</tr>
<tr>
    <td><CopyableCode code="errors" /></td>
    <td><code>array</code></td>
    <td>Output only. Active errors on the object.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceObject" /></td>
    <td><code>object</code></td>
    <td>The object identifier in the data source. (id: SourceObjectIdentifier)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update time of the object.</td>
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
    <td>Output only. Identifier. The object resource's name.</td>
</tr>
<tr>
    <td><CopyableCode code="backfillJob" /></td>
    <td><code>object</code></td>
    <td>The latest backfill job that was initiated for the stream object. (id: BackfillJob)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation time of the object.</td>
</tr>
<tr>
    <td><CopyableCode code="customizationRules" /></td>
    <td><code>array</code></td>
    <td>Output only. The customization rules for the object. These rules are derived from the parent Stream's `rule_sets` and represent the intended configuration for the object.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. Display name.</td>
</tr>
<tr>
    <td><CopyableCode code="errors" /></td>
    <td><code>array</code></td>
    <td>Output only. Active errors on the object.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceObject" /></td>
    <td><code>object</code></td>
    <td>The object identifier in the data source. (id: SourceObjectIdentifier)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update time of the object.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-streams_id"><code>streams_id</code></a>, <a href="#parameter-objects_id"><code>objects_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Use this method to get details about a stream object.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-streams_id"><code>streams_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Use this method to list the objects of a specific stream.</td>
</tr>
<tr>
    <td><a href="#lookup"><CopyableCode code="lookup" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-streamsId"><code>streamsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Use this method to look up a stream object by its source object identifier.</td>
</tr>
<tr>
    <td><a href="#start_backfill_job"><CopyableCode code="start_backfill_job" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-streamsId"><code>streamsId</code></a>, <a href="#parameter-objectsId"><code>objectsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Use this method to start a backfill job for the specified stream object.</td>
</tr>
<tr>
    <td><a href="#stop_backfill_job"><CopyableCode code="stop_backfill_job" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-streamsId"><code>streamsId</code></a>, <a href="#parameter-objectsId"><code>objectsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Use this method to stop a backfill job for the specified stream object.</td>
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
<tr id="parameter-objectsId">
    <td><CopyableCode code="objectsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-objects_id">
    <td><CopyableCode code="objects_id" /></td>
    <td><code>string</code></td>
    <td> (wire: objectsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-streamsId">
    <td><CopyableCode code="streamsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-streams_id">
    <td><CopyableCode code="streams_id" /></td>
    <td><code>string</code></td>
    <td> (wire: streamsId)</td>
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
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Use this method to get details about a stream object.

```sql
SELECT
name,
backfillJob,
createTime,
customizationRules,
displayName,
errors,
sourceObject,
updateTime
FROM google.datastream.objects
WHERE locations_id = '{{ locations_id }}' -- required
AND streams_id = '{{ streams_id }}' -- required
AND objects_id = '{{ objects_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Use this method to list the objects of a specific stream.

```sql
SELECT
name,
backfillJob,
createTime,
customizationRules,
displayName,
errors,
sourceObject,
updateTime
FROM google.datastream.objects
WHERE locations_id = '{{ locations_id }}' -- required
AND streams_id = '{{ streams_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="lookup"
    values={[
        { label: 'lookup', value: 'lookup' },
        { label: 'start_backfill_job', value: 'start_backfill_job' },
        { label: 'stop_backfill_job', value: 'stop_backfill_job' }
    ]}
>
<TabItem value="lookup">

Use this method to look up a stream object by its source object identifier.

```sql
EXEC google.datastream.objects.lookup 
@locationsId='{{ locationsId }}' --required, 
@streamsId='{{ streamsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"sourceObjectIdentifier": "{{ sourceObjectIdentifier }}"
}'
;
```
</TabItem>
<TabItem value="start_backfill_job">

Use this method to start a backfill job for the specified stream object.

```sql
EXEC google.datastream.objects.start_backfill_job 
@locationsId='{{ locationsId }}' --required, 
@streamsId='{{ streamsId }}' --required, 
@objectsId='{{ objectsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"eventFilter": "{{ eventFilter }}"
}'
;
```
</TabItem>
<TabItem value="stop_backfill_job">

Use this method to stop a backfill job for the specified stream object.

```sql
EXEC google.datastream.objects.stop_backfill_job 
@locationsId='{{ locationsId }}' --required, 
@streamsId='{{ streamsId }}' --required, 
@objectsId='{{ objectsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
