--- 
title: volumes_from_source
hide_title: false
hide_table_of_contents: false
keywords:
  - volumes_from_source
  - file
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the volumes_from_source resource in the google file service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>volumes_from_source</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="volumes_from_source" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.file.volumes_from_source" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

`SELECT` not supported for this resource, use `SHOW METHODS` to view available operations for the resource.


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
    <td><a href="#create_from_source"><CopyableCode code="create_from_source" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-volume_pools_id"><code>volume_pools_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a volume in a volume pool from an existing data source (such as a Filestore backup).</td>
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
</tbody>
</table>

## `INSERT` examples

<Tabs
    defaultValue="create_from_source"
    values={[
        { label: 'create_from_source', value: 'create_from_source' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create_from_source">

Creates a volume in a volume pool from an existing data source (such as a Filestore backup).

```sql
INSERT INTO google.file.volumes_from_source (
data__backup,
data__ipAcls,
data__quota,
data__requestId,
data__volumeId,
locations_id,
volume_pools_id,
projectsId
)
SELECT 
'{{ backup }}',
'{{ ipAcls }}',
'{{ quota }}',
'{{ requestId }}',
'{{ volumeId }}',
'{{ locations_id }}',
'{{ volume_pools_id }}',
'{{ projectsId }}'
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
- name: volumes_from_source
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the volumes_from_source resource.
    - name: volume_pools_id
      value: "{{ volume_pools_id }}"
      description: Required parameter for the volumes_from_source resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the volumes_from_source resource.
    - name: backup
      value: "{{ backup }}"
      description: |
        The resource name of the backup to create from. Format: projects/{project}/locations/{location}/backups/{backup}
    - name: ipAcls
      description: |
        Optional. IP ACLs defining permissions/ACLs to apply to the newly created volume.
      value:
        - accessMode: "{{ accessMode }}"
          anonGid: "{{ anonGid }}"
          anonUid: "{{ anonUid }}"
          ipRanges: "{{ ipRanges }}"
          network: "{{ network }}"
          squashMode: "{{ squashMode }}"
    - name: quota
      value: "{{ quota }}"
      description: |
        Optional. The limit for how much data can be written to this volume, in MiB.
    - name: requestId
      value: "{{ requestId }}"
      description: |
        Optional. A unique ID used to identify the request, so retries are idempotent. Must be a valid UUID4; the zero UUID (\`00000000-0000-0000-0000-000000000000\`) is not supported.
    - name: volumeId
      value: "{{ volumeId }}"
      description: |
        Required. Unique identifier for the volume which also appears in the volumes resource name.
`}</CodeBlock>

</TabItem>
</Tabs>
