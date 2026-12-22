--- 
title: managed_folders
hide_title: false
hide_table_of_contents: false
keywords:
  - managed_folders
  - storage
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the managed_folders resource in the google storage service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>managed_folders</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="managed_folders" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.storage.managed_folders" /></td></tr>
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
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>The ID of the managed folder, including the bucket name and managed folder name.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The name of the managed folder. Required if not specified by URL parameter.</td>
</tr>
<tr>
    <td><CopyableCode code="bucket" /></td>
    <td><code>string</code></td>
    <td>The name of the bucket containing this managed folder.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (date-time)</code></td>
    <td>The creation time of the managed folder in RFC 3339 format.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>The kind of item this is. For managed folders, this is always storage#managedFolder. (default: storage#managedFolder)</td>
</tr>
<tr>
    <td><CopyableCode code="metageneration" /></td>
    <td><code>string (int64)</code></td>
    <td>The version of the metadata for this managed folder. Used for preconditions and for detecting changes in metadata.</td>
</tr>
<tr>
    <td><CopyableCode code="rapidCacheConfig" /></td>
    <td><code>object</code></td>
    <td>The rapid cache configuration for the managed folder. (id: RapidCacheConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>The link to this managed folder.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (date-time)</code></td>
    <td>The last update time of the managed folder metadata in RFC 3339 format.</td>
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
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>The ID of the managed folder, including the bucket name and managed folder name.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The name of the managed folder. Required if not specified by URL parameter.</td>
</tr>
<tr>
    <td><CopyableCode code="bucket" /></td>
    <td><code>string</code></td>
    <td>The name of the bucket containing this managed folder.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (date-time)</code></td>
    <td>The creation time of the managed folder in RFC 3339 format.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>The kind of item this is. For managed folders, this is always storage#managedFolder. (default: storage#managedFolder)</td>
</tr>
<tr>
    <td><CopyableCode code="metageneration" /></td>
    <td><code>string (int64)</code></td>
    <td>The version of the metadata for this managed folder. Used for preconditions and for detecting changes in metadata.</td>
</tr>
<tr>
    <td><CopyableCode code="rapidCacheConfig" /></td>
    <td><code>object</code></td>
    <td>The rapid cache configuration for the managed folder. (id: RapidCacheConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>The link to this managed folder.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (date-time)</code></td>
    <td>The last update time of the managed folder metadata in RFC 3339 format.</td>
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
    <td><a href="#parameter-bucket"><code>bucket</code></a>, <a href="#parameter-managed_folder"><code>managed_folder</code></a></td>
    <td><a href="#parameter-if_metageneration_match"><code>if_metageneration_match</code></a>, <a href="#parameter-if_metageneration_not_match"><code>if_metageneration_not_match</code></a></td>
    <td>Returns metadata of the specified managed folder.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-bucket"><code>bucket</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-prefix"><code>prefix</code></a></td>
    <td>Lists managed folders in the given bucket.</td>
</tr>
<tr>
    <td><a href="#insert"><CopyableCode code="insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-bucket"><code>bucket</code></a></td>
    <td></td>
    <td>Creates a new managed folder.</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-bucket"><code>bucket</code></a>, <a href="#parameter-managed_folder"><code>managed_folder</code></a></td>
    <td><a href="#parameter-if_metageneration_match"><code>if_metageneration_match</code></a>, <a href="#parameter-if_metageneration_not_match"><code>if_metageneration_not_match</code></a></td>
    <td>Updates a managed folder using patch semantics.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-bucket"><code>bucket</code></a>, <a href="#parameter-managed_folder"><code>managed_folder</code></a></td>
    <td><a href="#parameter-allow_non_empty"><code>allow_non_empty</code></a>, <a href="#parameter-if_metageneration_match"><code>if_metageneration_match</code></a>, <a href="#parameter-if_metageneration_not_match"><code>if_metageneration_not_match</code></a></td>
    <td>Permanently deletes a managed folder.</td>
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
<tr id="parameter-bucket">
    <td><CopyableCode code="bucket" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-managed_folder">
    <td><CopyableCode code="managed_folder" /></td>
    <td><code>string</code></td>
    <td> (wire: managedFolder)</td>
</tr>
<tr id="parameter-allow_non_empty">
    <td><CopyableCode code="allow_non_empty" /></td>
    <td><code>boolean</code></td>
    <td> (wire: allowNonEmpty)</td>
</tr>
<tr id="parameter-if_metageneration_match">
    <td><CopyableCode code="if_metageneration_match" /></td>
    <td><code>string (int64)</code></td>
    <td> (wire: ifMetagenerationMatch)</td>
</tr>
<tr id="parameter-if_metageneration_not_match">
    <td><CopyableCode code="if_metageneration_not_match" /></td>
    <td><code>string (int64)</code></td>
    <td> (wire: ifMetagenerationNotMatch)</td>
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
<tr id="parameter-prefix">
    <td><CopyableCode code="prefix" /></td>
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

Returns metadata of the specified managed folder.

```sql
SELECT
id,
name,
bucket,
createTime,
kind,
metageneration,
rapidCacheConfig,
selfLink,
updateTime
FROM google.storage.managed_folders
WHERE bucket = '{{ bucket }}' -- required
AND managed_folder = '{{ managed_folder }}' -- required
AND if_metageneration_match = '{{ if_metageneration_match }}'
AND if_metageneration_not_match = '{{ if_metageneration_not_match }}'
;
```
</TabItem>
<TabItem value="list">

Lists managed folders in the given bucket.

```sql
SELECT
id,
name,
bucket,
createTime,
kind,
metageneration,
rapidCacheConfig,
selfLink,
updateTime
FROM google.storage.managed_folders
WHERE bucket = '{{ bucket }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND prefix = '{{ prefix }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="insert"
    values={[
        { label: 'insert', value: 'insert' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="insert">

Creates a new managed folder.

```sql
INSERT INTO google.storage.managed_folders (
data__bucket,
data__createTime,
data__id,
data__kind,
data__metageneration,
data__name,
data__rapidCacheConfig,
data__selfLink,
data__updateTime,
bucket
)
SELECT 
'{{ bucket }}',
'{{ createTime }}',
'{{ id }}',
'{{ kind }}',
'{{ metageneration }}',
'{{ name }}',
'{{ rapidCacheConfig }}',
'{{ selfLink }}',
'{{ updateTime }}',
'{{ bucket }}'
RETURNING
id,
name,
bucket,
createTime,
kind,
metageneration,
rapidCacheConfig,
selfLink,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: managed_folders
  props:
    - name: bucket
      value: "{{ bucket }}"
      description: Required parameter for the managed_folders resource.
    - name: bucket
      value: "{{ bucket }}"
      description: |
        The name of the bucket containing this managed folder.
    - name: createTime
      value: "{{ createTime }}"
      description: |
        The creation time of the managed folder in RFC 3339 format.
    - name: id
      value: "{{ id }}"
      description: |
        The ID of the managed folder, including the bucket name and managed folder name.
    - name: kind
      value: "{{ kind }}"
      description: |
        The kind of item this is. For managed folders, this is always storage#managedFolder.
      default: storage#managedFolder
    - name: metageneration
      value: "{{ metageneration }}"
      description: |
        The version of the metadata for this managed folder. Used for preconditions and for detecting changes in metadata.
    - name: name
      value: "{{ name }}"
      description: |
        The name of the managed folder. Required if not specified by URL parameter.
    - name: rapidCacheConfig
      description: |
        The rapid cache configuration for the managed folder.
      value:
        policies: "{{ policies }}"
    - name: selfLink
      value: "{{ selfLink }}"
      description: |
        The link to this managed folder.
    - name: updateTime
      value: "{{ updateTime }}"
      description: |
        The last update time of the managed folder metadata in RFC 3339 format.
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="update"
    values={[
        { label: 'update', value: 'update' }
    ]}
>
<TabItem value="update">

Updates a managed folder using patch semantics.

```sql
UPDATE google.storage.managed_folders
SET 
data__bucket = '{{ bucket }}',
data__createTime = '{{ createTime }}',
data__id = '{{ id }}',
data__kind = '{{ kind }}',
data__metageneration = '{{ metageneration }}',
data__name = '{{ name }}',
data__rapidCacheConfig = '{{ rapidCacheConfig }}',
data__selfLink = '{{ selfLink }}',
data__updateTime = '{{ updateTime }}'
WHERE 
bucket = '{{ bucket }}' --required
AND managed_folder = '{{ managed_folder }}' --required
AND if_metageneration_match = '{{ if_metageneration_match}}'
AND if_metageneration_not_match = '{{ if_metageneration_not_match}}'
RETURNING
id,
name,
bucket,
createTime,
kind,
metageneration,
rapidCacheConfig,
selfLink,
updateTime;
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

Permanently deletes a managed folder.

```sql
DELETE FROM google.storage.managed_folders
WHERE bucket = '{{ bucket }}' --required
AND managed_folder = '{{ managed_folder }}' --required
AND allow_non_empty = '{{ allow_non_empty }}'
AND if_metageneration_match = '{{ if_metageneration_match }}'
AND if_metageneration_not_match = '{{ if_metageneration_not_match }}'
;
```
</TabItem>
</Tabs>
