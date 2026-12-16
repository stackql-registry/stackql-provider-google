--- 
title: volumes
hide_title: false
hide_table_of_contents: false
keywords:
  - volumes
  - file
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the volumes resource in the google file service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>volumes</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="volumes" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.file.volumes" /></td></tr>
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
    <td>Identifier. The resource name of the volume, in the format `projects/&#123;project&#125;/locations/&#123;location&#125;/volumePools/&#123;volume_pool&#125;/volumes/&#123;volume&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the volume was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A description of the volume with 2048 characters or less. Requests with longer descriptions will be rejected.</td>
</tr>
<tr>
    <td><CopyableCode code="ipAcls" /></td>
    <td><code>array</code></td>
    <td>Optional. User-defined permissions protecting mount points.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Resource labels to represent user provided metadata.</td>
</tr>
<tr>
    <td><CopyableCode code="mountPoint" /></td>
    <td><code>object</code></td>
    <td>Output only. The mount point of the volume. (id: MountPoint)</td>
</tr>
<tr>
    <td><CopyableCode code="quotaMib" /></td>
    <td><code>string (int64)</code></td>
    <td>Optional. The maximum size of the volume in mebibytes (MiB).</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Optional. The state of the volume. This field is caller-settable via `UpdateVolume` to transition a volume from `HOT` to `COLD` (freezing the volume). In `CreateVolume`, this field is output-only: the volume is created as `HOT` when `ip_acls` is non-empty. When `ip_acls` is empty, the volume may be created `WARM` with no `mount_point` until `ip_acls` are set with `UpdateVolume`. (STATE_UNSPECIFIED, CREATING, HOT, WARM, COLD)</td>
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
    <td>Identifier. The resource name of the volume, in the format `projects/&#123;project&#125;/locations/&#123;location&#125;/volumePools/&#123;volume_pool&#125;/volumes/&#123;volume&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the volume was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A description of the volume with 2048 characters or less. Requests with longer descriptions will be rejected.</td>
</tr>
<tr>
    <td><CopyableCode code="ipAcls" /></td>
    <td><code>array</code></td>
    <td>Optional. User-defined permissions protecting mount points.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Resource labels to represent user provided metadata.</td>
</tr>
<tr>
    <td><CopyableCode code="mountPoint" /></td>
    <td><code>object</code></td>
    <td>Output only. The mount point of the volume. (id: MountPoint)</td>
</tr>
<tr>
    <td><CopyableCode code="quotaMib" /></td>
    <td><code>string (int64)</code></td>
    <td>Optional. The maximum size of the volume in mebibytes (MiB).</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Optional. The state of the volume. This field is caller-settable via `UpdateVolume` to transition a volume from `HOT` to `COLD` (freezing the volume). In `CreateVolume`, this field is output-only: the volume is created as `HOT` when `ip_acls` is non-empty. When `ip_acls` is empty, the volume may be created `WARM` with no `mount_point` until `ip_acls` are set with `UpdateVolume`. (STATE_UNSPECIFIED, CREATING, HOT, WARM, COLD)</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-volume_pools_id"><code>volume_pools_id</code></a>, <a href="#parameter-volumes_id"><code>volumes_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets the details of a specific volume.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-volume_pools_id"><code>volume_pools_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all volumes for a specified volume pool.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-volume_pools_id"><code>volume_pools_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-volume_id"><code>volume_id</code></a></td>
    <td>Creates a volume.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-volume_pools_id"><code>volume_pools_id</code></a>, <a href="#parameter-volumes_id"><code>volumes_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the settings of a specific volume.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-volume_pools_id"><code>volume_pools_id</code></a>, <a href="#parameter-volumes_id"><code>volumes_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a volume.</td>
</tr>
<tr>
    <td><a href="#unfreeze"><CopyableCode code="unfreeze" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-volumePoolsId"><code>volumePoolsId</code></a>, <a href="#parameter-volumesId"><code>volumesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Unfreezes a volume.</td>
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
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-volumePoolsId">
    <td><CopyableCode code="volumePoolsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-volume_pools_id">
    <td><CopyableCode code="volume_pools_id" /></td>
    <td><code>string</code></td>
    <td> (wire: volumePoolsId)</td>
</tr>
<tr id="parameter-volumesId">
    <td><CopyableCode code="volumesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-volumes_id">
    <td><CopyableCode code="volumes_id" /></td>
    <td><code>string</code></td>
    <td> (wire: volumesId)</td>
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
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
<tr id="parameter-volume_id">
    <td><CopyableCode code="volume_id" /></td>
    <td><code>string</code></td>
    <td> (wire: volumeId)</td>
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

Gets the details of a specific volume.

```sql
SELECT
name,
createTime,
description,
ipAcls,
labels,
mountPoint,
quotaMib,
state
FROM google.file.volumes
WHERE locations_id = '{{ locations_id }}' -- required
AND volume_pools_id = '{{ volume_pools_id }}' -- required
AND volumes_id = '{{ volumes_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists all volumes for a specified volume pool.

```sql
SELECT
name,
createTime,
description,
ipAcls,
labels,
mountPoint,
quotaMib,
state
FROM google.file.volumes
WHERE locations_id = '{{ locations_id }}' -- required
AND volume_pools_id = '{{ volume_pools_id }}' -- required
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

Creates a volume.

```sql
INSERT INTO google.file.volumes (
data__description,
data__ipAcls,
data__labels,
data__name,
data__quotaMib,
data__state,
locations_id,
volume_pools_id,
projectsId,
volume_id
)
SELECT 
'{{ description }}',
'{{ ipAcls }}',
'{{ labels }}',
'{{ name }}',
'{{ quotaMib }}',
'{{ state }}',
'{{ locations_id }}',
'{{ volume_pools_id }}',
'{{ projectsId }}',
'{{ volume_id }}'
RETURNING
name,
createTime,
description,
ipAcls,
labels,
mountPoint,
quotaMib,
state
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: volumes
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the volumes resource.
    - name: volume_pools_id
      value: "{{ volume_pools_id }}"
      description: Required parameter for the volumes resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the volumes resource.
    - name: description
      value: "{{ description }}"
      description: |
        Optional. A description of the volume with 2048 characters or less. Requests with longer descriptions will be rejected.
    - name: ipAcls
      description: |
        Optional. User-defined permissions protecting mount points.
      value:
        - accessMode: "{{ accessMode }}"
          anonGid: "{{ anonGid }}"
          anonUid: "{{ anonUid }}"
          ipRanges: "{{ ipRanges }}"
          network: "{{ network }}"
          squashMode: "{{ squashMode }}"
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Resource labels to represent user provided metadata.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name of the volume, in the format \`projects/{project}/locations/{location}/volumePools/{volume_pool}/volumes/{volume}\`.
    - name: quotaMib
      value: "{{ quotaMib }}"
      description: |
        Optional. The maximum size of the volume in mebibytes (MiB).
    - name: state
      value: "{{ state }}"
      description: |
        Optional. The state of the volume. This field is caller-settable via \`UpdateVolume\` to transition a volume from \`HOT\` to \`COLD\` (freezing the volume). In \`CreateVolume\`, this field is output-only: the volume is created as \`HOT\` when \`ip_acls\` is non-empty. When \`ip_acls\` is empty, the volume may be created \`WARM\` with no \`mount_point\` until \`ip_acls\` are set with \`UpdateVolume\`.
      valid_values: ['STATE_UNSPECIFIED', 'CREATING', 'HOT', 'WARM', 'COLD']
    - name: volume_id
      value: "{{ volume_id }}"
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

Updates the settings of a specific volume.

```sql
UPDATE google.file.volumes
SET 
data__description = '{{ description }}',
data__ipAcls = '{{ ipAcls }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__quotaMib = '{{ quotaMib }}',
data__state = '{{ state }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND volume_pools_id = '{{ volume_pools_id }}' --required
AND volumes_id = '{{ volumes_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
createTime,
description,
ipAcls,
labels,
mountPoint,
quotaMib,
state;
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

Deletes a volume.

```sql
DELETE FROM google.file.volumes
WHERE locations_id = '{{ locations_id }}' --required
AND volume_pools_id = '{{ volume_pools_id }}' --required
AND volumes_id = '{{ volumes_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="unfreeze"
    values={[
        { label: 'unfreeze', value: 'unfreeze' }
    ]}
>
<TabItem value="unfreeze">

Unfreezes a volume.

```sql
EXEC google.file.volumes.unfreeze 
@locationsId='{{ locationsId }}' --required, 
@volumePoolsId='{{ volumePoolsId }}' --required, 
@volumesId='{{ volumesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"ipAcls": "{{ ipAcls }}", 
"quota": "{{ quota }}", 
"requestId": "{{ requestId }}"
}'
;
```
</TabItem>
</Tabs>
