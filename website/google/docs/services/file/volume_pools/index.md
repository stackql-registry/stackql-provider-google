--- 
title: volume_pools
hide_title: false
hide_table_of_contents: false
keywords:
  - volume_pools
  - file
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the volume_pools resource in the google file service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>volume_pools</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="volume_pools" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.file.volume_pools" /></td></tr>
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
    <td>Identifier. The resource name of the volume pool, in the format `projects/&#123;project&#125;/locations/&#123;location&#125;/volumePools/&#123;volume_pool&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="activeVolumeCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. The number of active volumes. Default: 100.</td>
</tr>
<tr>
    <td><CopyableCode code="activeVolumeIops" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. The number of IOPs provisioned per active volume.</td>
</tr>
<tr>
    <td><CopyableCode code="autoFreezeDelay" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Optional. How long a volume stays `WARM` after it is deactivated before it is automatically frozen (moved to `COLD`). Must be positive if set. Default: 7 days.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the volume pool was created.</td>
</tr>
<tr>
    <td><CopyableCode code="defaultVolumeQuotaMib" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. The default quota per volume in MiB. Must be between 100 MiB and 102400 MiB (100 GiB). Default: 1024 MiB.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A description of the volume pool with 2048 characters or less.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Resource labels to represent user provided metadata.</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>Required. The VPC network to which the VolumePool should be attached. Only Private Service Connect (PSC) is supported.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the volume pool. (STATE_UNSPECIFIED, READY, DELETING, INVALID)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. System-assigned unique identifier for the volume pool.</td>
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
    <td>Identifier. The resource name of the volume pool, in the format `projects/&#123;project&#125;/locations/&#123;location&#125;/volumePools/&#123;volume_pool&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="activeVolumeCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. The number of active volumes. Default: 100.</td>
</tr>
<tr>
    <td><CopyableCode code="activeVolumeIops" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. The number of IOPs provisioned per active volume.</td>
</tr>
<tr>
    <td><CopyableCode code="autoFreezeDelay" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Optional. How long a volume stays `WARM` after it is deactivated before it is automatically frozen (moved to `COLD`). Must be positive if set. Default: 7 days.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the volume pool was created.</td>
</tr>
<tr>
    <td><CopyableCode code="defaultVolumeQuotaMib" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. The default quota per volume in MiB. Must be between 100 MiB and 102400 MiB (100 GiB). Default: 1024 MiB.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A description of the volume pool with 2048 characters or less.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Resource labels to represent user provided metadata.</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>Required. The VPC network to which the VolumePool should be attached. Only Private Service Connect (PSC) is supported.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the volume pool. (STATE_UNSPECIFIED, READY, DELETING, INVALID)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. System-assigned unique identifier for the volume pool.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-volume_pools_id"><code>volume_pools_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets the details of a specific volume pool.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all volume pools in a project for either a specified location or for all locations.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-volume_pool_id"><code>volume_pool_id</code></a></td>
    <td>Creates a volume pool.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-volume_pools_id"><code>volume_pools_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the settings of a specific volume pool.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-volume_pools_id"><code>volume_pools_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-force"><code>force</code></a></td>
    <td>Deletes a volume pool.</td>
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
<tr id="parameter-volume_pools_id">
    <td><CopyableCode code="volume_pools_id" /></td>
    <td><code>string</code></td>
    <td> (wire: volumePoolsId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-force">
    <td><CopyableCode code="force" /></td>
    <td><code>boolean</code></td>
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
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
<tr id="parameter-volume_pool_id">
    <td><CopyableCode code="volume_pool_id" /></td>
    <td><code>string</code></td>
    <td> (wire: volumePoolId)</td>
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

Gets the details of a specific volume pool.

```sql
SELECT
name,
activeVolumeCount,
activeVolumeIops,
autoFreezeDelay,
createTime,
defaultVolumeQuotaMib,
description,
labels,
network,
state,
uid
FROM google.file.volume_pools
WHERE locations_id = '{{ locations_id }}' -- required
AND volume_pools_id = '{{ volume_pools_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists all volume pools in a project for either a specified location or for all locations.

```sql
SELECT
name,
activeVolumeCount,
activeVolumeIops,
autoFreezeDelay,
createTime,
defaultVolumeQuotaMib,
description,
labels,
network,
state,
uid
FROM google.file.volume_pools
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


## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a volume pool.

```sql
INSERT INTO google.file.volume_pools (
data__activeVolumeCount,
data__activeVolumeIops,
data__autoFreezeDelay,
data__defaultVolumeQuotaMib,
data__description,
data__labels,
data__name,
data__network,
locations_id,
projectsId,
volume_pool_id
)
SELECT 
{{ activeVolumeCount }},
{{ activeVolumeIops }},
'{{ autoFreezeDelay }}',
{{ defaultVolumeQuotaMib }},
'{{ description }}',
'{{ labels }}',
'{{ name }}',
'{{ network }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ volume_pool_id }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: volume_pools
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the volume_pools resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the volume_pools resource.
    - name: activeVolumeCount
      value: {{ activeVolumeCount }}
      description: |
        Optional. The number of active volumes. Default: 100.
    - name: activeVolumeIops
      value: {{ activeVolumeIops }}
      description: |
        Optional. The number of IOPs provisioned per active volume.
    - name: autoFreezeDelay
      value: "{{ autoFreezeDelay }}"
      description: |
        Optional. How long a volume stays \`WARM\` after it is deactivated before it is automatically frozen (moved to \`COLD\`). Must be positive if set. Default: 7 days.
    - name: defaultVolumeQuotaMib
      value: {{ defaultVolumeQuotaMib }}
      description: |
        Optional. The default quota per volume in MiB. Must be between 100 MiB and 102400 MiB (100 GiB). Default: 1024 MiB.
    - name: description
      value: "{{ description }}"
      description: |
        Optional. A description of the volume pool with 2048 characters or less.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Resource labels to represent user provided metadata.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name of the volume pool, in the format \`projects/{project}/locations/{location}/volumePools/{volume_pool}\`.
    - name: network
      value: "{{ network }}"
      description: |
        Required. The VPC network to which the VolumePool should be attached. Only Private Service Connect (PSC) is supported.
    - name: volume_pool_id
      value: "{{ volume_pool_id }}"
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

Updates the settings of a specific volume pool.

```sql
UPDATE google.file.volume_pools
SET 
data__activeVolumeCount = {{ activeVolumeCount }},
data__activeVolumeIops = {{ activeVolumeIops }},
data__autoFreezeDelay = '{{ autoFreezeDelay }}',
data__defaultVolumeQuotaMib = {{ defaultVolumeQuotaMib }},
data__description = '{{ description }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__network = '{{ network }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND volume_pools_id = '{{ volume_pools_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
done,
error,
metadata,
response;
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

Deletes a volume pool.

```sql
DELETE FROM google.file.volume_pools
WHERE locations_id = '{{ locations_id }}' --required
AND volume_pools_id = '{{ volume_pools_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND force = '{{ force }}'
;
```
</TabItem>
</Tabs>
