--- 
title: data_source_references
hide_title: false
hide_table_of_contents: false
keywords:
  - data_source_references
  - backupdr
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: Query, deploy and manage google resources using SQL
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>data_source_references</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="data_source_references" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.backupdr.data_source_references" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'fetch_for_resource_type', value: 'fetch_for_resource_type' },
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
    <td>Identifier. The resource name of the DataSourceReference. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/dataSourceReferences/&#123;data_source_reference&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the DataSourceReference was created.</td>
</tr>
<tr>
    <td><CopyableCode code="dataSource" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the DataSource. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/backupVaults/&#123;backupVault&#125;/dataSources/&#123;dataSource&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="dataSourceBackupConfigInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Information of backup configuration on the DataSource. (id: DataSourceBackupConfigInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="dataSourceBackupConfigState" /></td>
    <td><code>string</code></td>
    <td>Output only. The backup configuration state of the DataSource. (BACKUP_CONFIG_STATE_UNSPECIFIED, ACTIVE, PASSIVE)</td>
</tr>
<tr>
    <td><CopyableCode code="dataSourceBackupCount" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. Number of backups in the DataSource.</td>
</tr>
<tr>
    <td><CopyableCode code="dataSourceGcpResourceInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. The Google Cloud resource that the DataSource is associated with. (id: DataSourceGcpResourceInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="totalStoredBytes" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. Total size of the storage used by all backup resources for the referenced datasource.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="fetch_for_resource_type">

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
    <td><CopyableCode code="dataSourceReferences" /></td>
    <td><code>array</code></td>
    <td>The DataSourceReferences from the specified parent.</td>
</tr>
<tr>
    <td><CopyableCode code="nextPageToken" /></td>
    <td><code>string</code></td>
    <td>A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.</td>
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
    <td>Identifier. The resource name of the DataSourceReference. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/dataSourceReferences/&#123;data_source_reference&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the DataSourceReference was created.</td>
</tr>
<tr>
    <td><CopyableCode code="dataSource" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the DataSource. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/backupVaults/&#123;backupVault&#125;/dataSources/&#123;dataSource&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="dataSourceBackupConfigInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Information of backup configuration on the DataSource. (id: DataSourceBackupConfigInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="dataSourceBackupConfigState" /></td>
    <td><code>string</code></td>
    <td>Output only. The backup configuration state of the DataSource. (BACKUP_CONFIG_STATE_UNSPECIFIED, ACTIVE, PASSIVE)</td>
</tr>
<tr>
    <td><CopyableCode code="dataSourceBackupCount" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. Number of backups in the DataSource.</td>
</tr>
<tr>
    <td><CopyableCode code="dataSourceGcpResourceInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. The Google Cloud resource that the DataSource is associated with. (id: DataSourceGcpResourceInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="totalStoredBytes" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. Total size of the storage used by all backup resources for the referenced datasource.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_source_references_id"><code>data_source_references_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single DataSourceReference.</td>
</tr>
<tr>
    <td><a href="#fetch_for_resource_type"><CopyableCode code="fetch_for_resource_type" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-resource_type"><code>resource_type</code></a></td>
    <td>Fetch DataSourceReferences for a given project, location and resource type.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists DataSourceReferences for a given project and location.</td>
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
<tr id="parameter-data_source_references_id">
    <td><CopyableCode code="data_source_references_id" /></td>
    <td><code>string</code></td>
    <td> (wire: dataSourceReferencesId)</td>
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
<tr id="parameter-resource_type">
    <td><CopyableCode code="resource_type" /></td>
    <td><code>string</code></td>
    <td> (wire: resourceType)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'fetch_for_resource_type', value: 'fetch_for_resource_type' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Gets details of a single DataSourceReference.

```sql
SELECT
name,
createTime,
dataSource,
dataSourceBackupConfigInfo,
dataSourceBackupConfigState,
dataSourceBackupCount,
dataSourceGcpResourceInfo,
totalStoredBytes
FROM google.backupdr.data_source_references
WHERE locations_id = '{{ locations_id }}' -- required
AND data_source_references_id = '{{ data_source_references_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="fetch_for_resource_type">

Fetch DataSourceReferences for a given project, location and resource type.

```sql
SELECT
dataSourceReferences,
nextPageToken
FROM google.backupdr.data_source_references
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND resource_type = '{{ resource_type }}'
;
```
</TabItem>
<TabItem value="list">

Lists DataSourceReferences for a given project and location.

```sql
SELECT
name,
createTime,
dataSource,
dataSourceBackupConfigInfo,
dataSourceBackupConfigState,
dataSourceBackupCount,
dataSourceGcpResourceInfo,
totalStoredBytes
FROM google.backupdr.data_source_references
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>
