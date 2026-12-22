--- 
title: indexes
hide_title: false
hide_table_of_contents: false
keywords:
  - indexes
  - firestore
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the indexes resource in the google firestore service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>indexes</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="indexes" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.firestore.indexes" /></td></tr>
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
    <td>A server-defined name for this index. Output only. When used in the google.firestore.admin.v1.Index resource, the value is of the form: `projects/&#123;project_id&#125;/databases/&#123;database_id&#125;/collectionGroups/&#123;collection_id&#125;/indexes/&#123;index_id&#125;` When used in the google.firestore.admin.v1.Field resource, the value is empty.</td>
</tr>
<tr>
    <td><CopyableCode code="apiScope" /></td>
    <td><code>string</code></td>
    <td>The API scope supported by this index. (ANY_API, DATASTORE_MODE_API, MONGODB_COMPATIBLE_API)</td>
</tr>
<tr>
    <td><CopyableCode code="density" /></td>
    <td><code>string</code></td>
    <td>Immutable. The density configuration of the index. (DENSITY_UNSPECIFIED, SPARSE_ALL, SPARSE_ANY, DENSE)</td>
</tr>
<tr>
    <td><CopyableCode code="fields" /></td>
    <td><code>array</code></td>
    <td>The fields supported by this index. At most 100 fields may be specified. In Standard edition databases only: - At least 2 fields must be specified. - The last field entry is always for the field path `__name__`. If, on creation, `__name__` was not specified as the last field, it will be added automatically with the same direction as that of the last field defined. If the final field in the index is not directional, the `__name__` will be ordered ASCENDING (unless explicitly specified).</td>
</tr>
<tr>
    <td><CopyableCode code="multikey" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether the index is multikey. By default, the index is not multikey. For non-multikey indexes, none of the paths in the index definition reach or traverse an array, except via an explicit array index. For multikey indexes, at most one of the paths in the index definition reach or traverse an array, except via an explicit array index. Violations will result in errors. Note this field only applies to index with MONGODB_COMPATIBLE_API ApiScope.</td>
</tr>
<tr>
    <td><CopyableCode code="queryScope" /></td>
    <td><code>string</code></td>
    <td>Indexes with a collection query scope specified allow queries against a collection that is the child of a specific document, specified at query time, and that has the same collection ID. Indexes with a collection group query scope specified allow queries against all collections descended from a specific document, specified at query time, and that have the same collection ID as this index. (QUERY_SCOPE_UNSPECIFIED, COLLECTION, COLLECTION_GROUP, COLLECTION_RECURSIVE)</td>
</tr>
<tr>
    <td><CopyableCode code="searchIndexOptions" /></td>
    <td><code>object</code></td>
    <td>Optional. Options for search indexes that are at the index definition level. This field is only currently supported for indexes with MONGODB_COMPATIBLE_API ApiScope. (id: GoogleFirestoreAdminV1SearchIndexOptions)</td>
</tr>
<tr>
    <td><CopyableCode code="shardCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. The number of physical shards for the index. In Cloud Firestore, data and index entries are stored in contiguous, ordered key ranges called splits. While document keys within a collection are hashed to distribute write traffic across splits, secondary index entries are ordered lexicographically by their indexed field values. When an index contains fields with sequential or monotonically increasing or decreasing values (such as timestamps or auto-incrementing IDs), every incoming index write targets the boundary of the index keyspace on a single split. Because sequential writes continuously advance to the newest split at the edge of the range, automatic load-based splitting cannot divide the write traffic across storage servers. Under high write rates, this concentration creates an append hotspot on that single split, resulting in elevated write latency, contention errors, and transaction aborts. Sharded indexes solve this write bottleneck by hash partitioning the secondary index keyspace. When `shard_count` is configured to N, Firestore automatically prepends a virtual computed shard field (with values from 0 to N-1) as the leading field of the index. This splits a single sequential key range into N independent key ranges, uniformly scattering adjacent writes across distinct splits and storage servers to enable linear write scaling. Query trade-offs: Hash partitioning trades query performance for write throughput. Because matching index entries are scattered across all shards, queries executing against a sharded index cannot read from a single contiguous range. The query engine must fan out parallel seeks across all N shards and merge the ordered results. Even index point lookups and queries with `LIMIT 1` must seek across all N shards. Sizing and best practices: - Indexes cannot be updated in-place. `shard_count` is immutable once an index is created; to "reshard" an index, create a new index with the desired `shard_count` and delete the original index. - Use sharded indexes only for indexes experiencing write bottlenecks (typically exceeding 500-1,000 writes/sec) on sequential or timestamp fields. - Do not shard indexes on uniformly distributed fields (such as UUIDs or hash tokens), where writes naturally spread across splits without sharding. Sharding uniform indexes adds query overhead without improving write throughput. - Do not shard read-heavy or low-write collections. - Size `shard_count` based on expected peak write throughput. Because a single split sustains roughly 500-1,000 writes/sec on sequential keys, estimate `shard_count ≈ ceil(peak_write_qps / 500)`. - e.g., 4 for up to ~2,000-4,000 writes/sec, 16 for up to ~10,000+ writes/sec. - Setting an excessively high shard count produces diminishing write returns while needlessly increasing read latency and seek costs. If &lt;= 1, the index is unsharded (1 physical shard).</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The serving state of the index. (STATE_UNSPECIFIED, CREATING, READY, NEEDS_REPAIR)</td>
</tr>
<tr>
    <td><CopyableCode code="unique" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether it is an unique index. Unique index ensures all values for the indexed field(s) are unique across documents.</td>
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
    <td>A server-defined name for this index. Output only. When used in the google.firestore.admin.v1.Index resource, the value is of the form: `projects/&#123;project_id&#125;/databases/&#123;database_id&#125;/collectionGroups/&#123;collection_id&#125;/indexes/&#123;index_id&#125;` When used in the google.firestore.admin.v1.Field resource, the value is empty.</td>
</tr>
<tr>
    <td><CopyableCode code="apiScope" /></td>
    <td><code>string</code></td>
    <td>The API scope supported by this index. (ANY_API, DATASTORE_MODE_API, MONGODB_COMPATIBLE_API)</td>
</tr>
<tr>
    <td><CopyableCode code="density" /></td>
    <td><code>string</code></td>
    <td>Immutable. The density configuration of the index. (DENSITY_UNSPECIFIED, SPARSE_ALL, SPARSE_ANY, DENSE)</td>
</tr>
<tr>
    <td><CopyableCode code="fields" /></td>
    <td><code>array</code></td>
    <td>The fields supported by this index. At most 100 fields may be specified. In Standard edition databases only: - At least 2 fields must be specified. - The last field entry is always for the field path `__name__`. If, on creation, `__name__` was not specified as the last field, it will be added automatically with the same direction as that of the last field defined. If the final field in the index is not directional, the `__name__` will be ordered ASCENDING (unless explicitly specified).</td>
</tr>
<tr>
    <td><CopyableCode code="multikey" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether the index is multikey. By default, the index is not multikey. For non-multikey indexes, none of the paths in the index definition reach or traverse an array, except via an explicit array index. For multikey indexes, at most one of the paths in the index definition reach or traverse an array, except via an explicit array index. Violations will result in errors. Note this field only applies to index with MONGODB_COMPATIBLE_API ApiScope.</td>
</tr>
<tr>
    <td><CopyableCode code="queryScope" /></td>
    <td><code>string</code></td>
    <td>Indexes with a collection query scope specified allow queries against a collection that is the child of a specific document, specified at query time, and that has the same collection ID. Indexes with a collection group query scope specified allow queries against all collections descended from a specific document, specified at query time, and that have the same collection ID as this index. (QUERY_SCOPE_UNSPECIFIED, COLLECTION, COLLECTION_GROUP, COLLECTION_RECURSIVE)</td>
</tr>
<tr>
    <td><CopyableCode code="searchIndexOptions" /></td>
    <td><code>object</code></td>
    <td>Optional. Options for search indexes that are at the index definition level. This field is only currently supported for indexes with MONGODB_COMPATIBLE_API ApiScope. (id: GoogleFirestoreAdminV1SearchIndexOptions)</td>
</tr>
<tr>
    <td><CopyableCode code="shardCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. The number of physical shards for the index. In Cloud Firestore, data and index entries are stored in contiguous, ordered key ranges called splits. While document keys within a collection are hashed to distribute write traffic across splits, secondary index entries are ordered lexicographically by their indexed field values. When an index contains fields with sequential or monotonically increasing or decreasing values (such as timestamps or auto-incrementing IDs), every incoming index write targets the boundary of the index keyspace on a single split. Because sequential writes continuously advance to the newest split at the edge of the range, automatic load-based splitting cannot divide the write traffic across storage servers. Under high write rates, this concentration creates an append hotspot on that single split, resulting in elevated write latency, contention errors, and transaction aborts. Sharded indexes solve this write bottleneck by hash partitioning the secondary index keyspace. When `shard_count` is configured to N, Firestore automatically prepends a virtual computed shard field (with values from 0 to N-1) as the leading field of the index. This splits a single sequential key range into N independent key ranges, uniformly scattering adjacent writes across distinct splits and storage servers to enable linear write scaling. Query trade-offs: Hash partitioning trades query performance for write throughput. Because matching index entries are scattered across all shards, queries executing against a sharded index cannot read from a single contiguous range. The query engine must fan out parallel seeks across all N shards and merge the ordered results. Even index point lookups and queries with `LIMIT 1` must seek across all N shards. Sizing and best practices: - Indexes cannot be updated in-place. `shard_count` is immutable once an index is created; to "reshard" an index, create a new index with the desired `shard_count` and delete the original index. - Use sharded indexes only for indexes experiencing write bottlenecks (typically exceeding 500-1,000 writes/sec) on sequential or timestamp fields. - Do not shard indexes on uniformly distributed fields (such as UUIDs or hash tokens), where writes naturally spread across splits without sharding. Sharding uniform indexes adds query overhead without improving write throughput. - Do not shard read-heavy or low-write collections. - Size `shard_count` based on expected peak write throughput. Because a single split sustains roughly 500-1,000 writes/sec on sequential keys, estimate `shard_count ≈ ceil(peak_write_qps / 500)`. - e.g., 4 for up to ~2,000-4,000 writes/sec, 16 for up to ~10,000+ writes/sec. - Setting an excessively high shard count produces diminishing write returns while needlessly increasing read latency and seek costs. If &lt;= 1, the index is unsharded (1 physical shard).</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The serving state of the index. (STATE_UNSPECIFIED, CREATING, READY, NEEDS_REPAIR)</td>
</tr>
<tr>
    <td><CopyableCode code="unique" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether it is an unique index. Unique index ensures all values for the indexed field(s) are unique across documents.</td>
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
    <td><a href="#parameter-databases_id"><code>databases_id</code></a>, <a href="#parameter-collection_groups_id"><code>collection_groups_id</code></a>, <a href="#parameter-indexes_id"><code>indexes_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a composite index.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-databases_id"><code>databases_id</code></a>, <a href="#parameter-collection_groups_id"><code>collection_groups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists composite indexes.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-databases_id"><code>databases_id</code></a>, <a href="#parameter-collection_groups_id"><code>collection_groups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a composite index. This returns a google.longrunning.Operation which may be used to track the status of the creation. The metadata for the operation will be the type IndexOperationMetadata.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-databases_id"><code>databases_id</code></a>, <a href="#parameter-collection_groups_id"><code>collection_groups_id</code></a>, <a href="#parameter-indexes_id"><code>indexes_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a composite index.</td>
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
<tr id="parameter-collection_groups_id">
    <td><CopyableCode code="collection_groups_id" /></td>
    <td><code>string</code></td>
    <td> (wire: collectionGroupsId)</td>
</tr>
<tr id="parameter-databases_id">
    <td><CopyableCode code="databases_id" /></td>
    <td><code>string</code></td>
    <td> (wire: databasesId)</td>
</tr>
<tr id="parameter-indexes_id">
    <td><CopyableCode code="indexes_id" /></td>
    <td><code>string</code></td>
    <td> (wire: indexesId)</td>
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

Gets a composite index.

```sql
SELECT
name,
apiScope,
density,
fields,
multikey,
queryScope,
searchIndexOptions,
shardCount,
state,
unique
FROM google.firestore.indexes
WHERE databases_id = '{{ databases_id }}' -- required
AND collection_groups_id = '{{ collection_groups_id }}' -- required
AND indexes_id = '{{ indexes_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists composite indexes.

```sql
SELECT
name,
apiScope,
density,
fields,
multikey,
queryScope,
searchIndexOptions,
shardCount,
state,
unique
FROM google.firestore.indexes
WHERE databases_id = '{{ databases_id }}' -- required
AND collection_groups_id = '{{ collection_groups_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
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

Creates a composite index. This returns a google.longrunning.Operation which may be used to track the status of the creation. The metadata for the operation will be the type IndexOperationMetadata.

```sql
INSERT INTO google.firestore.indexes (
data__apiScope,
data__density,
data__fields,
data__multikey,
data__name,
data__queryScope,
data__searchIndexOptions,
data__shardCount,
data__state,
data__unique,
databases_id,
collection_groups_id,
projectsId
)
SELECT 
'{{ apiScope }}',
'{{ density }}',
'{{ fields }}',
{{ multikey }},
'{{ name }}',
'{{ queryScope }}',
'{{ searchIndexOptions }}',
{{ shardCount }},
'{{ state }}',
{{ unique }},
'{{ databases_id }}',
'{{ collection_groups_id }}',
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
- name: indexes
  props:
    - name: databases_id
      value: "{{ databases_id }}"
      description: Required parameter for the indexes resource.
    - name: collection_groups_id
      value: "{{ collection_groups_id }}"
      description: Required parameter for the indexes resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the indexes resource.
    - name: apiScope
      value: "{{ apiScope }}"
      description: |
        The API scope supported by this index.
      valid_values: ['ANY_API', 'DATASTORE_MODE_API', 'MONGODB_COMPATIBLE_API']
    - name: density
      value: "{{ density }}"
      description: |
        Immutable. The density configuration of the index.
      valid_values: ['DENSITY_UNSPECIFIED', 'SPARSE_ALL', 'SPARSE_ANY', 'DENSE']
    - name: fields
      description: |
        The fields supported by this index. At most 100 fields may be specified. In Standard edition databases only: - At least 2 fields must be specified. - The last field entry is always for the field path \`__name__\`. If, on creation, \`__name__\` was not specified as the last field, it will be added automatically with the same direction as that of the last field defined. If the final field in the index is not directional, the \`__name__\` will be ordered ASCENDING (unless explicitly specified).
      value:
        - arrayConfig: "{{ arrayConfig }}"
          fieldPath: "{{ fieldPath }}"
          order: "{{ order }}"
          searchConfig:
            geoSpec:
              geoJsonIndexingDisabled: {{ geoJsonIndexingDisabled }}
            textSpec:
              indexSpecs:
                - indexType: "{{ indexType }}"
                  matchType: "{{ matchType }}"
          vectorConfig:
            dimension: {{ dimension }}
            flat: "{{ flat }}"
    - name: multikey
      value: {{ multikey }}
      description: |
        Optional. Whether the index is multikey. By default, the index is not multikey. For non-multikey indexes, none of the paths in the index definition reach or traverse an array, except via an explicit array index. For multikey indexes, at most one of the paths in the index definition reach or traverse an array, except via an explicit array index. Violations will result in errors. Note this field only applies to index with MONGODB_COMPATIBLE_API ApiScope.
    - name: name
      value: "{{ name }}"
      description: |
        A server-defined name for this index. Output only. When used in the google.firestore.admin.v1.Index resource, the value is of the form: \`projects/{project_id}/databases/{database_id}/collectionGroups/{collection_id}/indexes/{index_id}\` When used in the google.firestore.admin.v1.Field resource, the value is empty.
    - name: queryScope
      value: "{{ queryScope }}"
      description: |
        Indexes with a collection query scope specified allow queries against a collection that is the child of a specific document, specified at query time, and that has the same collection ID. Indexes with a collection group query scope specified allow queries against all collections descended from a specific document, specified at query time, and that have the same collection ID as this index.
      valid_values: ['QUERY_SCOPE_UNSPECIFIED', 'COLLECTION', 'COLLECTION_GROUP', 'COLLECTION_RECURSIVE']
    - name: searchIndexOptions
      description: |
        Optional. Options for search indexes that are at the index definition level. This field is only currently supported for indexes with MONGODB_COMPATIBLE_API ApiScope.
      value:
        textLanguage: "{{ textLanguage }}"
        textLanguageOverrideFieldPath: "{{ textLanguageOverrideFieldPath }}"
    - name: shardCount
      value: {{ shardCount }}
      description: |
        Optional. The number of physical shards for the index. In Cloud Firestore, data and index entries are stored in contiguous, ordered key ranges called splits. While document keys within a collection are hashed to distribute write traffic across splits, secondary index entries are ordered lexicographically by their indexed field values. When an index contains fields with sequential or monotonically increasing or decreasing values (such as timestamps or auto-incrementing IDs), every incoming index write targets the boundary of the index keyspace on a single split. Because sequential writes continuously advance to the newest split at the edge of the range, automatic load-based splitting cannot divide the write traffic across storage servers. Under high write rates, this concentration creates an append hotspot on that single split, resulting in elevated write latency, contention errors, and transaction aborts. Sharded indexes solve this write bottleneck by hash partitioning the secondary index keyspace. When \`shard_count\` is configured to N, Firestore automatically prepends a virtual computed shard field (with values from 0 to N-1) as the leading field of the index. This splits a single sequential key range into N independent key ranges, uniformly scattering adjacent writes across distinct splits and storage servers to enable linear write scaling. Query trade-offs: Hash partitioning trades query performance for write throughput. Because matching index entries are scattered across all shards, queries executing against a sharded index cannot read from a single contiguous range. The query engine must fan out parallel seeks across all N shards and merge the ordered results. Even index point lookups and queries with \`LIMIT 1\` must seek across all N shards. Sizing and best practices: - Indexes cannot be updated in-place. \`shard_count\` is immutable once an index is created; to "reshard" an index, create a new index with the desired \`shard_count\` and delete the original index. - Use sharded indexes only for indexes experiencing write bottlenecks (typically exceeding 500-1,000 writes/sec) on sequential or timestamp fields. - Do not shard indexes on uniformly distributed fields (such as UUIDs or hash tokens), where writes naturally spread across splits without sharding. Sharding uniform indexes adds query overhead without improving write throughput. - Do not shard read-heavy or low-write collections. - Size \`shard_count\` based on expected peak write throughput. Because a single split sustains roughly 500-1,000 writes/sec on sequential keys, estimate \`shard_count ≈ ceil(peak_write_qps / 500)\`. - e.g., 4 for up to ~2,000-4,000 writes/sec, 16 for up to ~10,000+ writes/sec. - Setting an excessively high shard count produces diminishing write returns while needlessly increasing read latency and seek costs. If <= 1, the index is unsharded (1 physical shard).
    - name: state
      value: "{{ state }}"
      description: |
        Output only. The serving state of the index.
      valid_values: ['STATE_UNSPECIFIED', 'CREATING', 'READY', 'NEEDS_REPAIR']
    - name: unique
      value: {{ unique }}
      description: |
        Optional. Whether it is an unique index. Unique index ensures all values for the indexed field(s) are unique across documents.
`}</CodeBlock>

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

Deletes a composite index.

```sql
DELETE FROM google.firestore.indexes
WHERE databases_id = '{{ databases_id }}' --required
AND collection_groups_id = '{{ collection_groups_id }}' --required
AND indexes_id = '{{ indexes_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
