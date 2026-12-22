--- 
title: revisions
hide_title: false
hide_table_of_contents: false
keywords:
  - revisions
  - aiplatform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the revisions resource in the google aiplatform service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>revisions</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="revisions" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.aiplatform.revisions" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'projects_locations_reasoning_engines_memories_revisions_get', value: 'projects_locations_reasoning_engines_memories_revisions_get' },
        { label: 'list', value: 'list' },
        { label: 'projects_locations_reasoning_engines_memories_revisions_list', value: 'projects_locations_reasoning_engines_memories_revisions_list' }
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
    <td>Identifier. Represents the resource name of the Memory Revision. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/reasoningEngines/&#123;reasoning_engine&#125;/memories/&#123;memory&#125;/revisions/&#123;memory_revision&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="context" /></td>
    <td><code>string</code></td>
    <td>Output only. Represents the context of the Memory Revision. The context may include context from both the historical revisions and the extracted content.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Represents the timestamp when this Memory Revision was created.</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Represents the timestamp of when this resource is considered expired.</td>
</tr>
<tr>
    <td><CopyableCode code="extractedMemories" /></td>
    <td><code>array</code></td>
    <td>Output only. Represents the extracted memories from the source content before consolidation when the memory was updated via GenerateMemories. This information was used to modify an existing Memory via Consolidation.</td>
</tr>
<tr>
    <td><CopyableCode code="fact" /></td>
    <td><code>string</code></td>
    <td>Output only. Represents the fact of the Memory Revision. This corresponds to the `fact` field of the parent Memory at the time of revision creation.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Output only. Represents the labels of the Memory Revision. These labels are applied to the MemoryRevision when it is created based on `GenerateMemoriesRequest.revision_labels`.</td>
</tr>
<tr>
    <td><CopyableCode code="structuredData" /></td>
    <td><code>object</code></td>
    <td>Output only. Represents the structured value of the memory at the time of revision creation.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_reasoning_engines_memories_revisions_get">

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
    <td>Identifier. Represents the resource name of the Memory Revision. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/reasoningEngines/&#123;reasoning_engine&#125;/memories/&#123;memory&#125;/revisions/&#123;memory_revision&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="context" /></td>
    <td><code>string</code></td>
    <td>Output only. Represents the context of the Memory Revision. The context may include context from both the historical revisions and the extracted content.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Represents the timestamp when this Memory Revision was created.</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Represents the timestamp of when this resource is considered expired.</td>
</tr>
<tr>
    <td><CopyableCode code="extractedMemories" /></td>
    <td><code>array</code></td>
    <td>Output only. Represents the extracted memories from the source content before consolidation when the memory was updated via GenerateMemories. This information was used to modify an existing Memory via Consolidation.</td>
</tr>
<tr>
    <td><CopyableCode code="fact" /></td>
    <td><code>string</code></td>
    <td>Output only. Represents the fact of the Memory Revision. This corresponds to the `fact` field of the parent Memory at the time of revision creation.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Output only. Represents the labels of the Memory Revision. These labels are applied to the MemoryRevision when it is created based on `GenerateMemoriesRequest.revision_labels`.</td>
</tr>
<tr>
    <td><CopyableCode code="structuredData" /></td>
    <td><code>object</code></td>
    <td>Output only. Represents the structured value of the memory at the time of revision creation.</td>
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
    <td>Identifier. Represents the resource name of the Memory Revision. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/reasoningEngines/&#123;reasoning_engine&#125;/memories/&#123;memory&#125;/revisions/&#123;memory_revision&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="context" /></td>
    <td><code>string</code></td>
    <td>Output only. Represents the context of the Memory Revision. The context may include context from both the historical revisions and the extracted content.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Represents the timestamp when this Memory Revision was created.</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Represents the timestamp of when this resource is considered expired.</td>
</tr>
<tr>
    <td><CopyableCode code="extractedMemories" /></td>
    <td><code>array</code></td>
    <td>Output only. Represents the extracted memories from the source content before consolidation when the memory was updated via GenerateMemories. This information was used to modify an existing Memory via Consolidation.</td>
</tr>
<tr>
    <td><CopyableCode code="fact" /></td>
    <td><code>string</code></td>
    <td>Output only. Represents the fact of the Memory Revision. This corresponds to the `fact` field of the parent Memory at the time of revision creation.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Output only. Represents the labels of the Memory Revision. These labels are applied to the MemoryRevision when it is created based on `GenerateMemoriesRequest.revision_labels`.</td>
</tr>
<tr>
    <td><CopyableCode code="structuredData" /></td>
    <td><code>object</code></td>
    <td>Output only. Represents the structured value of the memory at the time of revision creation.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_reasoning_engines_memories_revisions_list">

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
    <td>Identifier. Represents the resource name of the Memory Revision. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/reasoningEngines/&#123;reasoning_engine&#125;/memories/&#123;memory&#125;/revisions/&#123;memory_revision&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="context" /></td>
    <td><code>string</code></td>
    <td>Output only. Represents the context of the Memory Revision. The context may include context from both the historical revisions and the extracted content.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Represents the timestamp when this Memory Revision was created.</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Represents the timestamp of when this resource is considered expired.</td>
</tr>
<tr>
    <td><CopyableCode code="extractedMemories" /></td>
    <td><code>array</code></td>
    <td>Output only. Represents the extracted memories from the source content before consolidation when the memory was updated via GenerateMemories. This information was used to modify an existing Memory via Consolidation.</td>
</tr>
<tr>
    <td><CopyableCode code="fact" /></td>
    <td><code>string</code></td>
    <td>Output only. Represents the fact of the Memory Revision. This corresponds to the `fact` field of the parent Memory at the time of revision creation.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Output only. Represents the labels of the Memory Revision. These labels are applied to the MemoryRevision when it is created based on `GenerateMemoriesRequest.revision_labels`.</td>
</tr>
<tr>
    <td><CopyableCode code="structuredData" /></td>
    <td><code>object</code></td>
    <td>Output only. Represents the structured value of the memory at the time of revision creation.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-memory_banks_id"><code>memory_banks_id</code></a>, <a href="#parameter-memories_id"><code>memories_id</code></a>, <a href="#parameter-revisions_id"><code>revisions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Get a Memory Revision.</td>
</tr>
<tr>
    <td><a href="#projects_locations_reasoning_engines_memories_revisions_get"><CopyableCode code="projects_locations_reasoning_engines_memories_revisions_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-reasoning_engines_id"><code>reasoning_engines_id</code></a>, <a href="#parameter-memories_id"><code>memories_id</code></a>, <a href="#parameter-revisions_id"><code>revisions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Get a Memory Revision.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-memory_banks_id"><code>memory_banks_id</code></a>, <a href="#parameter-memories_id"><code>memories_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>List Memory Revisions for a Memory.</td>
</tr>
<tr>
    <td><a href="#projects_locations_reasoning_engines_memories_revisions_list"><CopyableCode code="projects_locations_reasoning_engines_memories_revisions_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-reasoning_engines_id"><code>reasoning_engines_id</code></a>, <a href="#parameter-memories_id"><code>memories_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>List Memory Revisions for a Memory.</td>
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
<tr id="parameter-memories_id">
    <td><CopyableCode code="memories_id" /></td>
    <td><code>string</code></td>
    <td> (wire: memoriesId)</td>
</tr>
<tr id="parameter-memory_banks_id">
    <td><CopyableCode code="memory_banks_id" /></td>
    <td><code>string</code></td>
    <td> (wire: memoryBanksId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-reasoning_engines_id">
    <td><CopyableCode code="reasoning_engines_id" /></td>
    <td><code>string</code></td>
    <td> (wire: reasoningEnginesId)</td>
</tr>
<tr id="parameter-revisions_id">
    <td><CopyableCode code="revisions_id" /></td>
    <td><code>string</code></td>
    <td> (wire: revisionsId)</td>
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
        { label: 'projects_locations_reasoning_engines_memories_revisions_get', value: 'projects_locations_reasoning_engines_memories_revisions_get' },
        { label: 'list', value: 'list' },
        { label: 'projects_locations_reasoning_engines_memories_revisions_list', value: 'projects_locations_reasoning_engines_memories_revisions_list' }
    ]}
>
<TabItem value="get">

Get a Memory Revision.

```sql
SELECT
name,
context,
createTime,
expireTime,
extractedMemories,
fact,
labels,
structuredData
FROM google.aiplatform.revisions
WHERE locations_id = '{{ locations_id }}' -- required
AND memory_banks_id = '{{ memory_banks_id }}' -- required
AND memories_id = '{{ memories_id }}' -- required
AND revisions_id = '{{ revisions_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_reasoning_engines_memories_revisions_get">

Get a Memory Revision.

```sql
SELECT
name,
context,
createTime,
expireTime,
extractedMemories,
fact,
labels,
structuredData
FROM google.aiplatform.revisions
WHERE locations_id = '{{ locations_id }}' -- required
AND reasoning_engines_id = '{{ reasoning_engines_id }}' -- required
AND memories_id = '{{ memories_id }}' -- required
AND revisions_id = '{{ revisions_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

List Memory Revisions for a Memory.

```sql
SELECT
name,
context,
createTime,
expireTime,
extractedMemories,
fact,
labels,
structuredData
FROM google.aiplatform.revisions
WHERE locations_id = '{{ locations_id }}' -- required
AND memory_banks_id = '{{ memory_banks_id }}' -- required
AND memories_id = '{{ memories_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_locations_reasoning_engines_memories_revisions_list">

List Memory Revisions for a Memory.

```sql
SELECT
name,
context,
createTime,
expireTime,
extractedMemories,
fact,
labels,
structuredData
FROM google.aiplatform.revisions
WHERE locations_id = '{{ locations_id }}' -- required
AND reasoning_engines_id = '{{ reasoning_engines_id }}' -- required
AND memories_id = '{{ memories_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>
