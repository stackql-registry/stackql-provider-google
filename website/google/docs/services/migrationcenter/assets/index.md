--- 
title: assets
hide_title: false
hide_table_of_contents: false
keywords:
  - assets
  - migrationcenter
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the assets resource in the google migrationcenter service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>assets</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="assets" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.migrationcenter.assets" /></td></tr>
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
    <td>Output only. The full name of the asset.</td>
</tr>
<tr>
    <td><CopyableCode code="assignedGroups" /></td>
    <td><code>array</code></td>
    <td>Output only. The list of groups that the asset is assigned to.</td>
</tr>
<tr>
    <td><CopyableCode code="attributes" /></td>
    <td><code>object</code></td>
    <td>Generic asset attributes.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the asset was created.</td>
</tr>
<tr>
    <td><CopyableCode code="databaseDeploymentDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. Asset information specific for database deployments. (id: DatabaseDeploymentDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="databaseDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. Asset information specific for logical databases. (id: DatabaseDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="hidden" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Indicates if the asset is hidden.</td>
</tr>
<tr>
    <td><CopyableCode code="hideReason" /></td>
    <td><code>string</code></td>
    <td>Optional. An optional reason for marking this asset as hidden.</td>
</tr>
<tr>
    <td><CopyableCode code="hideTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the asset was marked as hidden.</td>
</tr>
<tr>
    <td><CopyableCode code="insightList" /></td>
    <td><code>object</code></td>
    <td>Output only. The list of insights associated with the asset. (id: InsightList)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Labels as key value pairs.</td>
</tr>
<tr>
    <td><CopyableCode code="machineDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. Asset information specific for virtual and physical machines. (id: MachineDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="performanceData" /></td>
    <td><code>object</code></td>
    <td>Output only. Performance data for the asset. (id: AssetPerformanceData)</td>
</tr>
<tr>
    <td><CopyableCode code="sources" /></td>
    <td><code>array</code></td>
    <td>Output only. The list of sources contributing to the asset.</td>
</tr>
<tr>
    <td><CopyableCode code="title" /></td>
    <td><code>string</code></td>
    <td>Output only. Server generated human readable name of the asset.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the asset was last updated.</td>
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
    <td>Output only. The full name of the asset.</td>
</tr>
<tr>
    <td><CopyableCode code="assignedGroups" /></td>
    <td><code>array</code></td>
    <td>Output only. The list of groups that the asset is assigned to.</td>
</tr>
<tr>
    <td><CopyableCode code="attributes" /></td>
    <td><code>object</code></td>
    <td>Generic asset attributes.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the asset was created.</td>
</tr>
<tr>
    <td><CopyableCode code="databaseDeploymentDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. Asset information specific for database deployments. (id: DatabaseDeploymentDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="databaseDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. Asset information specific for logical databases. (id: DatabaseDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="hidden" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Indicates if the asset is hidden.</td>
</tr>
<tr>
    <td><CopyableCode code="hideReason" /></td>
    <td><code>string</code></td>
    <td>Optional. An optional reason for marking this asset as hidden.</td>
</tr>
<tr>
    <td><CopyableCode code="hideTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the asset was marked as hidden.</td>
</tr>
<tr>
    <td><CopyableCode code="insightList" /></td>
    <td><code>object</code></td>
    <td>Output only. The list of insights associated with the asset. (id: InsightList)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Labels as key value pairs.</td>
</tr>
<tr>
    <td><CopyableCode code="machineDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. Asset information specific for virtual and physical machines. (id: MachineDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="performanceData" /></td>
    <td><code>object</code></td>
    <td>Output only. Performance data for the asset. (id: AssetPerformanceData)</td>
</tr>
<tr>
    <td><CopyableCode code="sources" /></td>
    <td><code>array</code></td>
    <td>Output only. The list of sources contributing to the asset.</td>
</tr>
<tr>
    <td><CopyableCode code="title" /></td>
    <td><code>string</code></td>
    <td>Output only. Server generated human readable name of the asset.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the asset was last updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-assets_id"><code>assets_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-view"><code>view</code></a></td>
    <td>Gets the details of an asset.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-show_hidden"><code>show_hidden</code></a>, <a href="#parameter-view"><code>view</code></a></td>
    <td>Lists all the assets in a given project and location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-assets_id"><code>assets_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the parameters of an asset.</td>
</tr>
<tr>
    <td><a href="#batch_update"><CopyableCode code="batch_update" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Updates the parameters of a list of assets.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-assets_id"><code>assets_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes an asset.</td>
</tr>
<tr>
    <td><a href="#batch_delete"><CopyableCode code="batch_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes list of Assets.</td>
</tr>
<tr>
    <td><a href="#aggregate_values"><CopyableCode code="aggregate_values" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Aggregates the requested fields based on provided function.</td>
</tr>
<tr>
    <td><a href="#report_asset_frames"><CopyableCode code="report_asset_frames" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-source"><code>source</code></a></td>
    <td>Reports a set of frames.</td>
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
<tr id="parameter-assets_id">
    <td><CopyableCode code="assets_id" /></td>
    <td><code>string</code></td>
    <td> (wire: assetsId)</td>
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
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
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
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
</tr>
<tr id="parameter-show_hidden">
    <td><CopyableCode code="show_hidden" /></td>
    <td><code>boolean</code></td>
    <td> (wire: showHidden)</td>
</tr>
<tr id="parameter-source">
    <td><CopyableCode code="source" /></td>
    <td><code>string</code></td>
    <td></td>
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

Gets the details of an asset.

```sql
SELECT
name,
assignedGroups,
attributes,
createTime,
databaseDeploymentDetails,
databaseDetails,
hidden,
hideReason,
hideTime,
insightList,
labels,
machineDetails,
performanceData,
sources,
title,
updateTime
FROM google.migrationcenter.assets
WHERE locations_id = '{{ locations_id }}' -- required
AND assets_id = '{{ assets_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND view = '{{ view }}'
;
```
</TabItem>
<TabItem value="list">

Lists all the assets in a given project and location.

```sql
SELECT
name,
assignedGroups,
attributes,
createTime,
databaseDeploymentDetails,
databaseDetails,
hidden,
hideReason,
hideTime,
insightList,
labels,
machineDetails,
performanceData,
sources,
title,
updateTime
FROM google.migrationcenter.assets
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND show_hidden = '{{ show_hidden }}'
AND view = '{{ view }}'
;
```
</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="patch"
    values={[
        { label: 'patch', value: 'patch' },
        { label: 'batch_update', value: 'batch_update' }
    ]}
>
<TabItem value="patch">

Updates the parameters of an asset.

```sql
UPDATE google.migrationcenter.assets
SET 
data__attributes = '{{ attributes }}',
data__hidden = {{ hidden }},
data__hideReason = '{{ hideReason }}',
data__labels = '{{ labels }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND assets_id = '{{ assets_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id}}'
AND update_mask = '{{ update_mask}}'
RETURNING
name,
assignedGroups,
attributes,
createTime,
databaseDeploymentDetails,
databaseDetails,
hidden,
hideReason,
hideTime,
insightList,
labels,
machineDetails,
performanceData,
sources,
title,
updateTime;
```
</TabItem>
<TabItem value="batch_update">

Updates the parameters of a list of assets.

```sql
UPDATE google.migrationcenter.assets
SET 
data__requests = '{{ requests }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND projectsId = '{{ projectsId }}' --required
RETURNING
assets;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' },
        { label: 'batch_delete', value: 'batch_delete' }
    ]}
>
<TabItem value="delete">

Deletes an asset.

```sql
DELETE FROM google.migrationcenter.assets
WHERE locations_id = '{{ locations_id }}' --required
AND assets_id = '{{ assets_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
<TabItem value="batch_delete">

Deletes list of Assets.

```sql
DELETE FROM google.migrationcenter.assets
WHERE locations_id = '{{ locations_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="aggregate_values"
    values={[
        { label: 'aggregate_values', value: 'aggregate_values' },
        { label: 'report_asset_frames', value: 'report_asset_frames' }
    ]}
>
<TabItem value="aggregate_values">

Aggregates the requested fields based on provided function.

```sql
EXEC google.migrationcenter.assets.aggregate_values 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"aggregations": "{{ aggregations }}", 
"filter": "{{ filter }}", 
"showHidden": {{ showHidden }}
}'
;
```
</TabItem>
<TabItem value="report_asset_frames">

Reports a set of frames.

```sql
EXEC google.migrationcenter.assets.report_asset_frames 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required, 
@source='{{ source }}' 
@@json=
'{
"framesData": "{{ framesData }}"
}'
;
```
</TabItem>
</Tabs>
