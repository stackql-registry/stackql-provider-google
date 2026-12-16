--- 
title: time_series
hide_title: false
hide_table_of_contents: false
keywords:
  - time_series
  - aiplatform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the time_series resource in the google aiplatform service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>time_series</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="time_series" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.aiplatform.time_series" /></td></tr>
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
    <td>Output only. Name of the TensorboardTimeSeries.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this TensorboardTimeSeries was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Description of this TensorboardTimeSeries.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. User provided name of this TensorboardTimeSeries. This value should be unique among all TensorboardTimeSeries resources belonging to the same TensorboardRun resource (parent resource).</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Used to perform a consistent read-modify-write updates. If not set, a blind "overwrite" update happens.</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>object</code></td>
    <td>Output only. Scalar, Tensor, or Blob metadata for this TensorboardTimeSeries. (id: GoogleCloudAiplatformV1TensorboardTimeSeriesMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="pluginData" /></td>
    <td><code>string (byte)</code></td>
    <td>Data of the current plugin, with the size limited to 65KB.</td>
</tr>
<tr>
    <td><CopyableCode code="pluginName" /></td>
    <td><code>string</code></td>
    <td>Immutable. Name of the plugin this time series pertain to. Such as Scalar, Tensor, Blob</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this TensorboardTimeSeries was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="valueType" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. Type of TensorboardTimeSeries value. (VALUE_TYPE_UNSPECIFIED, SCALAR, TENSOR, BLOB_SEQUENCE)</td>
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
    <td>Output only. Name of the TensorboardTimeSeries.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this TensorboardTimeSeries was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Description of this TensorboardTimeSeries.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. User provided name of this TensorboardTimeSeries. This value should be unique among all TensorboardTimeSeries resources belonging to the same TensorboardRun resource (parent resource).</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Used to perform a consistent read-modify-write updates. If not set, a blind "overwrite" update happens.</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>object</code></td>
    <td>Output only. Scalar, Tensor, or Blob metadata for this TensorboardTimeSeries. (id: GoogleCloudAiplatformV1TensorboardTimeSeriesMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="pluginData" /></td>
    <td><code>string (byte)</code></td>
    <td>Data of the current plugin, with the size limited to 65KB.</td>
</tr>
<tr>
    <td><CopyableCode code="pluginName" /></td>
    <td><code>string</code></td>
    <td>Immutable. Name of the plugin this time series pertain to. Such as Scalar, Tensor, Blob</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this TensorboardTimeSeries was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="valueType" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. Type of TensorboardTimeSeries value. (VALUE_TYPE_UNSPECIFIED, SCALAR, TENSOR, BLOB_SEQUENCE)</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-tensorboards_id"><code>tensorboards_id</code></a>, <a href="#parameter-experiments_id"><code>experiments_id</code></a>, <a href="#parameter-runs_id"><code>runs_id</code></a>, <a href="#parameter-time_series_id"><code>time_series_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a TensorboardTimeSeries.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-tensorboards_id"><code>tensorboards_id</code></a>, <a href="#parameter-experiments_id"><code>experiments_id</code></a>, <a href="#parameter-runs_id"><code>runs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-read_mask"><code>read_mask</code></a></td>
    <td>Lists TensorboardTimeSeries in a Location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-tensorboards_id"><code>tensorboards_id</code></a>, <a href="#parameter-experiments_id"><code>experiments_id</code></a>, <a href="#parameter-runs_id"><code>runs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-tensorboard_time_series_id"><code>tensorboard_time_series_id</code></a></td>
    <td>Creates a TensorboardTimeSeries.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-tensorboards_id"><code>tensorboards_id</code></a>, <a href="#parameter-experiments_id"><code>experiments_id</code></a>, <a href="#parameter-runs_id"><code>runs_id</code></a>, <a href="#parameter-time_series_id"><code>time_series_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a TensorboardTimeSeries.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-tensorboards_id"><code>tensorboards_id</code></a>, <a href="#parameter-experiments_id"><code>experiments_id</code></a>, <a href="#parameter-runs_id"><code>runs_id</code></a>, <a href="#parameter-time_series_id"><code>time_series_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a TensorboardTimeSeries.</td>
</tr>
<tr>
    <td><a href="#export_tensorboard_time_series"><CopyableCode code="export_tensorboard_time_series" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-tensorboardsId"><code>tensorboardsId</code></a>, <a href="#parameter-experimentsId"><code>experimentsId</code></a>, <a href="#parameter-runsId"><code>runsId</code></a>, <a href="#parameter-timeSeriesId"><code>timeSeriesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Exports a TensorboardTimeSeries' data. Data is returned in paginated responses.</td>
</tr>
<tr>
    <td><a href="#read"><CopyableCode code="read" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-tensorboardsId"><code>tensorboardsId</code></a>, <a href="#parameter-experimentsId"><code>experimentsId</code></a>, <a href="#parameter-runsId"><code>runsId</code></a>, <a href="#parameter-timeSeriesId"><code>timeSeriesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-maxDataPoints"><code>maxDataPoints</code></a></td>
    <td>Reads a TensorboardTimeSeries' data. By default, if the number of data points stored is less than 1000, all data is returned. Otherwise, 1000 data points is randomly selected from this time series and returned. This value can be changed by changing max_data_points, which can't be greater than 10k.</td>
</tr>
<tr>
    <td><a href="#read_blob_data"><CopyableCode code="read_blob_data" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-tensorboardsId"><code>tensorboardsId</code></a>, <a href="#parameter-experimentsId"><code>experimentsId</code></a>, <a href="#parameter-runsId"><code>runsId</code></a>, <a href="#parameter-timeSeriesId"><code>timeSeriesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-blobIds"><code>blobIds</code></a></td>
    <td>Gets bytes of TensorboardBlobs. This is to allow reading blob data stored in consumer project's Cloud Storage bucket without users having to obtain Cloud Storage access permission.</td>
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
<tr id="parameter-experimentsId">
    <td><CopyableCode code="experimentsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-experiments_id">
    <td><CopyableCode code="experiments_id" /></td>
    <td><code>string</code></td>
    <td> (wire: experimentsId)</td>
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
<tr id="parameter-runsId">
    <td><CopyableCode code="runsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-runs_id">
    <td><CopyableCode code="runs_id" /></td>
    <td><code>string</code></td>
    <td> (wire: runsId)</td>
</tr>
<tr id="parameter-tensorboardsId">
    <td><CopyableCode code="tensorboardsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-tensorboards_id">
    <td><CopyableCode code="tensorboards_id" /></td>
    <td><code>string</code></td>
    <td> (wire: tensorboardsId)</td>
</tr>
<tr id="parameter-timeSeriesId">
    <td><CopyableCode code="timeSeriesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-time_series_id">
    <td><CopyableCode code="time_series_id" /></td>
    <td><code>string</code></td>
    <td> (wire: timeSeriesId)</td>
</tr>
<tr id="parameter-blobIds">
    <td><CopyableCode code="blobIds" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-maxDataPoints">
    <td><CopyableCode code="maxDataPoints" /></td>
    <td><code>integer (int32)</code></td>
    <td></td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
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
<tr id="parameter-read_mask">
    <td><CopyableCode code="read_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: readMask)</td>
</tr>
<tr id="parameter-tensorboard_time_series_id">
    <td><CopyableCode code="tensorboard_time_series_id" /></td>
    <td><code>string</code></td>
    <td> (wire: tensorboardTimeSeriesId)</td>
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
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Gets a TensorboardTimeSeries.

```sql
SELECT
name,
createTime,
description,
displayName,
etag,
metadata,
pluginData,
pluginName,
updateTime,
valueType
FROM google.aiplatform.time_series
WHERE locations_id = '{{ locations_id }}' -- required
AND tensorboards_id = '{{ tensorboards_id }}' -- required
AND experiments_id = '{{ experiments_id }}' -- required
AND runs_id = '{{ runs_id }}' -- required
AND time_series_id = '{{ time_series_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists TensorboardTimeSeries in a Location.

```sql
SELECT
name,
createTime,
description,
displayName,
etag,
metadata,
pluginData,
pluginName,
updateTime,
valueType
FROM google.aiplatform.time_series
WHERE locations_id = '{{ locations_id }}' -- required
AND tensorboards_id = '{{ tensorboards_id }}' -- required
AND experiments_id = '{{ experiments_id }}' -- required
AND runs_id = '{{ runs_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND read_mask = '{{ read_mask }}'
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

Creates a TensorboardTimeSeries.

```sql
INSERT INTO google.aiplatform.time_series (
data__description,
data__displayName,
data__etag,
data__pluginData,
data__pluginName,
data__valueType,
locations_id,
tensorboards_id,
experiments_id,
runs_id,
projectsId,
tensorboard_time_series_id
)
SELECT 
'{{ description }}',
'{{ displayName }}',
'{{ etag }}',
'{{ pluginData }}',
'{{ pluginName }}',
'{{ valueType }}',
'{{ locations_id }}',
'{{ tensorboards_id }}',
'{{ experiments_id }}',
'{{ runs_id }}',
'{{ projectsId }}',
'{{ tensorboard_time_series_id }}'
RETURNING
name,
createTime,
description,
displayName,
etag,
metadata,
pluginData,
pluginName,
updateTime,
valueType
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: time_series
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the time_series resource.
    - name: tensorboards_id
      value: "{{ tensorboards_id }}"
      description: Required parameter for the time_series resource.
    - name: experiments_id
      value: "{{ experiments_id }}"
      description: Required parameter for the time_series resource.
    - name: runs_id
      value: "{{ runs_id }}"
      description: Required parameter for the time_series resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the time_series resource.
    - name: description
      value: "{{ description }}"
      description: |
        Description of this TensorboardTimeSeries.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Required. User provided name of this TensorboardTimeSeries. This value should be unique among all TensorboardTimeSeries resources belonging to the same TensorboardRun resource (parent resource).
    - name: etag
      value: "{{ etag }}"
      description: |
        Used to perform a consistent read-modify-write updates. If not set, a blind "overwrite" update happens.
    - name: pluginData
      value: "{{ pluginData }}"
      description: |
        Data of the current plugin, with the size limited to 65KB.
    - name: pluginName
      value: "{{ pluginName }}"
      description: |
        Immutable. Name of the plugin this time series pertain to. Such as Scalar, Tensor, Blob
    - name: valueType
      value: "{{ valueType }}"
      description: |
        Required. Immutable. Type of TensorboardTimeSeries value.
      valid_values: ['VALUE_TYPE_UNSPECIFIED', 'SCALAR', 'TENSOR', 'BLOB_SEQUENCE']
    - name: tensorboard_time_series_id
      value: "{{ tensorboard_time_series_id }}"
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

Updates a TensorboardTimeSeries.

```sql
UPDATE google.aiplatform.time_series
SET 
data__description = '{{ description }}',
data__displayName = '{{ displayName }}',
data__etag = '{{ etag }}',
data__pluginData = '{{ pluginData }}',
data__pluginName = '{{ pluginName }}',
data__valueType = '{{ valueType }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND tensorboards_id = '{{ tensorboards_id }}' --required
AND experiments_id = '{{ experiments_id }}' --required
AND runs_id = '{{ runs_id }}' --required
AND time_series_id = '{{ time_series_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
createTime,
description,
displayName,
etag,
metadata,
pluginData,
pluginName,
updateTime,
valueType;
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

Deletes a TensorboardTimeSeries.

```sql
DELETE FROM google.aiplatform.time_series
WHERE locations_id = '{{ locations_id }}' --required
AND tensorboards_id = '{{ tensorboards_id }}' --required
AND experiments_id = '{{ experiments_id }}' --required
AND runs_id = '{{ runs_id }}' --required
AND time_series_id = '{{ time_series_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="export_tensorboard_time_series"
    values={[
        { label: 'export_tensorboard_time_series', value: 'export_tensorboard_time_series' },
        { label: 'read', value: 'read' },
        { label: 'read_blob_data', value: 'read_blob_data' }
    ]}
>
<TabItem value="export_tensorboard_time_series">

Exports a TensorboardTimeSeries' data. Data is returned in paginated responses.

```sql
EXEC google.aiplatform.time_series.export_tensorboard_time_series 
@locationsId='{{ locationsId }}' --required, 
@tensorboardsId='{{ tensorboardsId }}' --required, 
@experimentsId='{{ experimentsId }}' --required, 
@runsId='{{ runsId }}' --required, 
@timeSeriesId='{{ timeSeriesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"filter": "{{ filter }}", 
"orderBy": "{{ orderBy }}", 
"pageSize": {{ pageSize }}, 
"pageToken": "{{ pageToken }}"
}'
;
```
</TabItem>
<TabItem value="read">

Reads a TensorboardTimeSeries' data. By default, if the number of data points stored is less than 1000, all data is returned. Otherwise, 1000 data points is randomly selected from this time series and returned. This value can be changed by changing max_data_points, which can't be greater than 10k.

```sql
EXEC google.aiplatform.time_series.read 
@locationsId='{{ locationsId }}' --required, 
@tensorboardsId='{{ tensorboardsId }}' --required, 
@experimentsId='{{ experimentsId }}' --required, 
@runsId='{{ runsId }}' --required, 
@timeSeriesId='{{ timeSeriesId }}' --required, 
@projectsId='{{ projectsId }}' --required, 
@filter='{{ filter }}', 
@maxDataPoints='{{ maxDataPoints }}'
;
```
</TabItem>
<TabItem value="read_blob_data">

Gets bytes of TensorboardBlobs. This is to allow reading blob data stored in consumer project's Cloud Storage bucket without users having to obtain Cloud Storage access permission.

```sql
EXEC google.aiplatform.time_series.read_blob_data 
@locationsId='{{ locationsId }}' --required, 
@tensorboardsId='{{ tensorboardsId }}' --required, 
@experimentsId='{{ experimentsId }}' --required, 
@runsId='{{ runsId }}' --required, 
@timeSeriesId='{{ timeSeriesId }}' --required, 
@projectsId='{{ projectsId }}' --required, 
@blobIds='{{ blobIds }}'
;
```
</TabItem>
</Tabs>
