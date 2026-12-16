--- 
title: runtime_revisions
hide_title: false
hide_table_of_contents: false
keywords:
  - runtime_revisions
  - aiplatform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the runtime_revisions resource in the google aiplatform service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>runtime_revisions</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="runtime_revisions" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.aiplatform.runtime_revisions" /></td></tr>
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
    <td><a href="#query"><CopyableCode code="query" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-reasoningEnginesId"><code>reasoningEnginesId</code></a>, <a href="#parameter-runtimeRevisionsId"><code>runtimeRevisionsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Queries using a reasoning engine.</td>
</tr>
<tr>
    <td><a href="#reasoning_engines_runtime_revisions_query"><CopyableCode code="reasoning_engines_runtime_revisions_query" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-reasoningEnginesId"><code>reasoningEnginesId</code></a>, <a href="#parameter-runtimeRevisionsId"><code>runtimeRevisionsId</code></a></td>
    <td></td>
    <td>Queries using a reasoning engine.</td>
</tr>
<tr>
    <td><a href="#reasoning_engines_runtime_revisions_stream_query"><CopyableCode code="reasoning_engines_runtime_revisions_stream_query" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-reasoningEnginesId"><code>reasoningEnginesId</code></a>, <a href="#parameter-runtimeRevisionsId"><code>runtimeRevisionsId</code></a></td>
    <td></td>
    <td>Streams queries using a reasoning engine.</td>
</tr>
<tr>
    <td><a href="#stream_query"><CopyableCode code="stream_query" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-reasoningEnginesId"><code>reasoningEnginesId</code></a>, <a href="#parameter-runtimeRevisionsId"><code>runtimeRevisionsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Streams queries using a reasoning engine.</td>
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
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-reasoningEnginesId">
    <td><CopyableCode code="reasoningEnginesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-runtimeRevisionsId">
    <td><CopyableCode code="runtimeRevisionsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
</tbody>
</table>

## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="query"
    values={[
        { label: 'query', value: 'query' },
        { label: 'reasoning_engines_runtime_revisions_query', value: 'reasoning_engines_runtime_revisions_query' },
        { label: 'reasoning_engines_runtime_revisions_stream_query', value: 'reasoning_engines_runtime_revisions_stream_query' },
        { label: 'stream_query', value: 'stream_query' }
    ]}
>
<TabItem value="query">

Queries using a reasoning engine.

```sql
EXEC google.aiplatform.runtime_revisions.query 
@locationsId='{{ locationsId }}' --required, 
@reasoningEnginesId='{{ reasoningEnginesId }}' --required, 
@runtimeRevisionsId='{{ runtimeRevisionsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"classMethod": "{{ classMethod }}", 
"input": "{{ input }}"
}'
;
```
</TabItem>
<TabItem value="reasoning_engines_runtime_revisions_query">

Queries using a reasoning engine.

```sql
EXEC google.aiplatform.runtime_revisions.reasoning_engines_runtime_revisions_query 
@reasoningEnginesId='{{ reasoningEnginesId }}' --required, 
@runtimeRevisionsId='{{ runtimeRevisionsId }}' --required 
@@json=
'{
"classMethod": "{{ classMethod }}", 
"input": "{{ input }}"
}'
;
```
</TabItem>
<TabItem value="reasoning_engines_runtime_revisions_stream_query">

Streams queries using a reasoning engine.

```sql
EXEC google.aiplatform.runtime_revisions.reasoning_engines_runtime_revisions_stream_query 
@reasoningEnginesId='{{ reasoningEnginesId }}' --required, 
@runtimeRevisionsId='{{ runtimeRevisionsId }}' --required 
@@json=
'{
"classMethod": "{{ classMethod }}", 
"input": "{{ input }}"
}'
;
```
</TabItem>
<TabItem value="stream_query">

Streams queries using a reasoning engine.

```sql
EXEC google.aiplatform.runtime_revisions.stream_query 
@locationsId='{{ locationsId }}' --required, 
@reasoningEnginesId='{{ reasoningEnginesId }}' --required, 
@runtimeRevisionsId='{{ runtimeRevisionsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"classMethod": "{{ classMethod }}", 
"input": "{{ input }}"
}'
;
```
</TabItem>
</Tabs>
