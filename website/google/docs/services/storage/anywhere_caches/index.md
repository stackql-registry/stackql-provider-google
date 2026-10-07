--- 
title: anywhere_caches
hide_title: false
hide_table_of_contents: false
keywords:
  - anywhere_caches
  - storage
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

Creates, updates, deletes, gets or lists an <code>anywhere_caches</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="anywhere_caches" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.storage.anywhere_caches" /></td></tr>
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
    <td>The ID of the resource, including the project number, bucket name and anywhere cache ID.</td>
</tr>
<tr>
    <td><CopyableCode code="admissionPolicy" /></td>
    <td><code>string</code></td>
    <td>The cache-level entry admission policy.</td>
</tr>
<tr>
    <td><CopyableCode code="anywhereCacheId" /></td>
    <td><code>string</code></td>
    <td>The ID of the Anywhere cache instance.</td>
</tr>
<tr>
    <td><CopyableCode code="bucket" /></td>
    <td><code>string</code></td>
    <td>The name of the bucket containing this cache instance.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (date-time)</code></td>
    <td>The creation time of the cache instance in RFC 3339 format.</td>
</tr>
<tr>
    <td><CopyableCode code="ingestOnWrite" /></td>
    <td><code>boolean</code></td>
    <td>Specifies whether objects are ingested into the cache upon write.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>The kind of item this is. For Anywhere Cache, this is always storage#anywhereCache. (default: storage#anywhereCache)</td>
</tr>
<tr>
    <td><CopyableCode code="pendingUpdate" /></td>
    <td><code>boolean</code></td>
    <td>True if the cache instance has an active Update long-running operation.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>The link to this cache instance.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>The current state of the cache instance.</td>
</tr>
<tr>
    <td><CopyableCode code="ttl" /></td>
    <td><code>string (google-duration)</code></td>
    <td>The TTL of all cache entries in whole seconds. e.g., "7200s". </td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (date-time)</code></td>
    <td>The modification time of the cache instance metadata in RFC 3339 format.</td>
</tr>
<tr>
    <td><CopyableCode code="zone" /></td>
    <td><code>string</code></td>
    <td>The zone in which the cache instance is running. For example, us-central1-a.</td>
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
    <td>The ID of the resource, including the project number, bucket name and anywhere cache ID.</td>
</tr>
<tr>
    <td><CopyableCode code="admissionPolicy" /></td>
    <td><code>string</code></td>
    <td>The cache-level entry admission policy.</td>
</tr>
<tr>
    <td><CopyableCode code="anywhereCacheId" /></td>
    <td><code>string</code></td>
    <td>The ID of the Anywhere cache instance.</td>
</tr>
<tr>
    <td><CopyableCode code="bucket" /></td>
    <td><code>string</code></td>
    <td>The name of the bucket containing this cache instance.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (date-time)</code></td>
    <td>The creation time of the cache instance in RFC 3339 format.</td>
</tr>
<tr>
    <td><CopyableCode code="ingestOnWrite" /></td>
    <td><code>boolean</code></td>
    <td>Specifies whether objects are ingested into the cache upon write.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>The kind of item this is. For Anywhere Cache, this is always storage#anywhereCache. (default: storage#anywhereCache)</td>
</tr>
<tr>
    <td><CopyableCode code="pendingUpdate" /></td>
    <td><code>boolean</code></td>
    <td>True if the cache instance has an active Update long-running operation.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>The link to this cache instance.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>The current state of the cache instance.</td>
</tr>
<tr>
    <td><CopyableCode code="ttl" /></td>
    <td><code>string (google-duration)</code></td>
    <td>The TTL of all cache entries in whole seconds. e.g., "7200s". </td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (date-time)</code></td>
    <td>The modification time of the cache instance metadata in RFC 3339 format.</td>
</tr>
<tr>
    <td><CopyableCode code="zone" /></td>
    <td><code>string</code></td>
    <td>The zone in which the cache instance is running. For example, us-central1-a.</td>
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
    <td><a href="#parameter-bucket"><code>bucket</code></a>, <a href="#parameter-anywhere_cache_id"><code>anywhere_cache_id</code></a></td>
    <td></td>
    <td>Returns the metadata of an Anywhere Cache instance.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-bucket"><code>bucket</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Returns a list of Anywhere Cache instances of the bucket matching the criteria.</td>
</tr>
<tr>
    <td><a href="#insert"><CopyableCode code="insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-bucket"><code>bucket</code></a></td>
    <td></td>
    <td>Creates an Anywhere Cache instance.</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-bucket"><code>bucket</code></a>, <a href="#parameter-anywhere_cache_id"><code>anywhere_cache_id</code></a></td>
    <td></td>
    <td>Updates the config of an Anywhere Cache instance.</td>
</tr>
<tr>
    <td><a href="#disable"><CopyableCode code="disable" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-bucket"><code>bucket</code></a>, <a href="#parameter-anywhereCacheId"><code>anywhereCacheId</code></a></td>
    <td></td>
    <td>Disables an Anywhere Cache instance.</td>
</tr>
<tr>
    <td><a href="#pause"><CopyableCode code="pause" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-bucket"><code>bucket</code></a>, <a href="#parameter-anywhereCacheId"><code>anywhereCacheId</code></a></td>
    <td></td>
    <td>Pauses an Anywhere Cache instance.</td>
</tr>
<tr>
    <td><a href="#resume"><CopyableCode code="resume" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-bucket"><code>bucket</code></a>, <a href="#parameter-anywhereCacheId"><code>anywhereCacheId</code></a></td>
    <td></td>
    <td>Resumes a paused or disabled Anywhere Cache instance.</td>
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
<tr id="parameter-anywhereCacheId">
    <td><CopyableCode code="anywhereCacheId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-anywhere_cache_id">
    <td><CopyableCode code="anywhere_cache_id" /></td>
    <td><code>string</code></td>
    <td> (wire: anywhereCacheId)</td>
</tr>
<tr id="parameter-bucket">
    <td><CopyableCode code="bucket" /></td>
    <td><code>string</code></td>
    <td></td>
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

Returns the metadata of an Anywhere Cache instance.

```sql
SELECT
id,
admissionPolicy,
anywhereCacheId,
bucket,
createTime,
ingestOnWrite,
kind,
pendingUpdate,
selfLink,
state,
ttl,
updateTime,
zone
FROM google.storage.anywhere_caches
WHERE bucket = '{{ bucket }}' -- required
AND anywhere_cache_id = '{{ anywhere_cache_id }}' -- required
;
```
</TabItem>
<TabItem value="list">

Returns a list of Anywhere Cache instances of the bucket matching the criteria.

```sql
SELECT
id,
admissionPolicy,
anywhereCacheId,
bucket,
createTime,
ingestOnWrite,
kind,
pendingUpdate,
selfLink,
state,
ttl,
updateTime,
zone
FROM google.storage.anywhere_caches
WHERE bucket = '{{ bucket }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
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

Creates an Anywhere Cache instance.

```sql
INSERT INTO google.storage.anywhere_caches (
data__admissionPolicy,
data__anywhereCacheId,
data__bucket,
data__createTime,
data__id,
data__ingestOnWrite,
data__kind,
data__pendingUpdate,
data__selfLink,
data__state,
data__ttl,
data__updateTime,
data__zone,
bucket
)
SELECT 
'{{ admissionPolicy }}',
'{{ anywhereCacheId }}',
'{{ bucket }}',
'{{ createTime }}',
'{{ id }}',
{{ ingestOnWrite }},
'{{ kind }}',
{{ pendingUpdate }},
'{{ selfLink }}',
'{{ state }}',
'{{ ttl }}',
'{{ updateTime }}',
'{{ zone }}',
'{{ bucket }}'
RETURNING
name,
done,
error,
kind,
metadata,
response,
selfLink
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: anywhere_caches
  props:
    - name: bucket
      value: "{{ bucket }}"
      description: Required parameter for the anywhere_caches resource.
    - name: admissionPolicy
      value: "{{ admissionPolicy }}"
      description: |
        The cache-level entry admission policy.
    - name: anywhereCacheId
      value: "{{ anywhereCacheId }}"
      description: |
        The ID of the Anywhere cache instance.
    - name: bucket
      value: "{{ bucket }}"
      description: |
        The name of the bucket containing this cache instance.
    - name: createTime
      value: "{{ createTime }}"
      description: |
        The creation time of the cache instance in RFC 3339 format.
    - name: id
      value: "{{ id }}"
      description: |
        The ID of the resource, including the project number, bucket name and anywhere cache ID.
    - name: ingestOnWrite
      value: {{ ingestOnWrite }}
      description: |
        Specifies whether objects are ingested into the cache upon write.
    - name: kind
      value: "{{ kind }}"
      description: |
        The kind of item this is. For Anywhere Cache, this is always storage#anywhereCache.
      default: storage#anywhereCache
    - name: pendingUpdate
      value: {{ pendingUpdate }}
      description: |
        True if the cache instance has an active Update long-running operation.
    - name: selfLink
      value: "{{ selfLink }}"
      description: |
        The link to this cache instance.
    - name: state
      value: "{{ state }}"
      description: |
        The current state of the cache instance.
    - name: ttl
      value: "{{ ttl }}"
      description: |
        The TTL of all cache entries in whole seconds. e.g., "7200s".
    - name: updateTime
      value: "{{ updateTime }}"
      description: |
        The modification time of the cache instance metadata in RFC 3339 format.
    - name: zone
      value: "{{ zone }}"
      description: |
        The zone in which the cache instance is running. For example, us-central1-a.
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

Updates the config of an Anywhere Cache instance.

```sql
UPDATE google.storage.anywhere_caches
SET 
data__admissionPolicy = '{{ admissionPolicy }}',
data__anywhereCacheId = '{{ anywhereCacheId }}',
data__bucket = '{{ bucket }}',
data__createTime = '{{ createTime }}',
data__id = '{{ id }}',
data__ingestOnWrite = {{ ingestOnWrite }},
data__kind = '{{ kind }}',
data__pendingUpdate = {{ pendingUpdate }},
data__selfLink = '{{ selfLink }}',
data__state = '{{ state }}',
data__ttl = '{{ ttl }}',
data__updateTime = '{{ updateTime }}',
data__zone = '{{ zone }}'
WHERE 
bucket = '{{ bucket }}' --required
AND anywhere_cache_id = '{{ anywhere_cache_id }}' --required
RETURNING
name,
done,
error,
kind,
metadata,
response,
selfLink;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="disable"
    values={[
        { label: 'disable', value: 'disable' },
        { label: 'pause', value: 'pause' },
        { label: 'resume', value: 'resume' }
    ]}
>
<TabItem value="disable">

Disables an Anywhere Cache instance.

```sql
EXEC google.storage.anywhere_caches.disable 
@bucket='{{ bucket }}' --required, 
@anywhereCacheId='{{ anywhereCacheId }}' --required
;
```
</TabItem>
<TabItem value="pause">

Pauses an Anywhere Cache instance.

```sql
EXEC google.storage.anywhere_caches.pause 
@bucket='{{ bucket }}' --required, 
@anywhereCacheId='{{ anywhereCacheId }}' --required
;
```
</TabItem>
<TabItem value="resume">

Resumes a paused or disabled Anywhere Cache instance.

```sql
EXEC google.storage.anywhere_caches.resume 
@bucket='{{ bucket }}' --required, 
@anywhereCacheId='{{ anywhereCacheId }}' --required
;
```
</TabItem>
</Tabs>
