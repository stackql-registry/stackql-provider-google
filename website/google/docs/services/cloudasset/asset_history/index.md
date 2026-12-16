--- 
title: asset_history
hide_title: false
hide_table_of_contents: false
keywords:
  - asset_history
  - cloudasset
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the asset_history resource in the google cloudasset service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>asset_history</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="asset_history" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.cloudasset.asset_history" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="batch_get_assets_history"
    values={[
        { label: 'batch_get_assets_history', value: 'batch_get_assets_history' }
    ]}
>
<TabItem value="batch_get_assets_history">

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
    <td><CopyableCode code="assets" /></td>
    <td><code>array</code></td>
    <td>A list of assets with valid time windows.</td>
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
    <td><a href="#batch_get_assets_history"><CopyableCode code="batch_get_assets_history" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-parent_type"><code>parent_type</code></a>, <a href="#parameter-parent"><code>parent</code></a></td>
    <td><a href="#parameter-asset_names"><code>asset_names</code></a>, <a href="#parameter-content_type"><code>content_type</code></a>, <a href="#parameter-read_time_window.end_time"><code>read_time_window.end_time</code></a>, <a href="#parameter-read_time_window.start_time"><code>read_time_window.start_time</code></a>, <a href="#parameter-relationship_types"><code>relationship_types</code></a></td>
    <td>Batch gets the update history of assets that overlap a time window. For IAM_POLICY content, this API outputs history when the asset and its attached IAM POLICY both exist. This can create gaps in the output history. Otherwise, this API outputs history with asset in both non-delete or deleted status. If a specified asset does not exist, this API returns an INVALID_ARGUMENT error.</td>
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
<tr id="parameter-parent">
    <td><CopyableCode code="parent" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-parent_type">
    <td><CopyableCode code="parent_type" /></td>
    <td><code>string</code></td>
    <td> (wire: parentType)</td>
</tr>
<tr id="parameter-asset_names">
    <td><CopyableCode code="asset_names" /></td>
    <td><code>string</code></td>
    <td> (wire: assetNames)</td>
</tr>
<tr id="parameter-content_type">
    <td><CopyableCode code="content_type" /></td>
    <td><code>string</code></td>
    <td> (wire: contentType)</td>
</tr>
<tr id="parameter-read_time_window.end_time">
    <td><CopyableCode code="read_time_window.end_time" /></td>
    <td><code>string (google-datetime)</code></td>
    <td> (wire: readTimeWindow.endTime)</td>
</tr>
<tr id="parameter-read_time_window.start_time">
    <td><CopyableCode code="read_time_window.start_time" /></td>
    <td><code>string (google-datetime)</code></td>
    <td> (wire: readTimeWindow.startTime)</td>
</tr>
<tr id="parameter-relationship_types">
    <td><CopyableCode code="relationship_types" /></td>
    <td><code>string</code></td>
    <td> (wire: relationshipTypes)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="batch_get_assets_history"
    values={[
        { label: 'batch_get_assets_history', value: 'batch_get_assets_history' }
    ]}
>
<TabItem value="batch_get_assets_history">

Batch gets the update history of assets that overlap a time window. For IAM_POLICY content, this API outputs history when the asset and its attached IAM POLICY both exist. This can create gaps in the output history. Otherwise, this API outputs history with asset in both non-delete or deleted status. If a specified asset does not exist, this API returns an INVALID_ARGUMENT error.

```sql
SELECT
assets
FROM google.cloudasset.asset_history
WHERE parent_type = '{{ parent_type }}' -- required
AND parent = '{{ parent }}' -- required
AND asset_names = '{{ asset_names }}'
AND content_type = '{{ content_type }}'
AND read_time_window.end_time = '{{ read_time_window.end_time }}'
AND read_time_window.start_time = '{{ read_time_window.start_time }}'
AND relationship_types = '{{ relationship_types }}'
;
```
</TabItem>
</Tabs>
