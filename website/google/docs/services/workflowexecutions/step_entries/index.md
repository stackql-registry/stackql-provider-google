--- 
title: step_entries
hide_title: false
hide_table_of_contents: false
keywords:
  - step_entries
  - workflowexecutions
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the step_entries resource in the google workflowexecutions service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>step_entries</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="step_entries" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.workflowexecutions.step_entries" /></td></tr>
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
    <td>Output only. The full resource name of the step entry. Each step entry has a unique entry ID, which is a monotonically increasing counter. Step entry names have the format: `projects/&#123;project&#125;/locations/&#123;location&#125;/workflows/&#123;workflow&#125;/executions/&#123;execution&#125;/stepEntries/&#123;step_entry&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation time of the step entry.</td>
</tr>
<tr>
    <td><CopyableCode code="entryId" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The numeric ID of this step entry, used for navigation.</td>
</tr>
<tr>
    <td><CopyableCode code="exception" /></td>
    <td><code>object</code></td>
    <td>Output only. The exception thrown by the step entry. (id: Exception)</td>
</tr>
<tr>
    <td><CopyableCode code="navigationInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. The NavigationInfo associated with this step. (id: NavigationInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="routine" /></td>
    <td><code>string</code></td>
    <td>Output only. The name of the routine this step entry belongs to. A routine name is the subworkflow name defined in the YAML source code. The top level routine name is `main`.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the step entry. (STATE_UNSPECIFIED, STATE_IN_PROGRESS, STATE_SUCCEEDED, STATE_FAILED, STATE_CANCELLED)</td>
</tr>
<tr>
    <td><CopyableCode code="step" /></td>
    <td><code>string</code></td>
    <td>Output only. The name of the step this step entry belongs to.</td>
</tr>
<tr>
    <td><CopyableCode code="stepEntryMetadata" /></td>
    <td><code>object</code></td>
    <td>Output only. The StepEntryMetadata associated with this step. (id: StepEntryMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="stepType" /></td>
    <td><code>string</code></td>
    <td>Output only. The type of the step this step entry belongs to. (STEP_TYPE_UNSPECIFIED, STEP_ASSIGN, STEP_STD_LIB_CALL, STEP_CONNECTOR_CALL, STEP_SUBWORKFLOW_CALL, STEP_CALL, STEP_SWITCH, STEP_CONDITION, STEP_FOR, STEP_FOR_ITERATION, STEP_PARALLEL_FOR, STEP_PARALLEL_BRANCH, STEP_PARALLEL_BRANCH_ENTRY, STEP_TRY_RETRY_EXCEPT, STEP_TRY, STEP_RETRY, STEP_EXCEPT, STEP_RETURN, STEP_RAISE, STEP_GOTO)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The most recently updated time of the step entry.</td>
</tr>
<tr>
    <td><CopyableCode code="variableData" /></td>
    <td><code>object</code></td>
    <td>Output only. The VariableData associated with this step. (id: VariableData)</td>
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
    <td>Output only. The full resource name of the step entry. Each step entry has a unique entry ID, which is a monotonically increasing counter. Step entry names have the format: `projects/&#123;project&#125;/locations/&#123;location&#125;/workflows/&#123;workflow&#125;/executions/&#123;execution&#125;/stepEntries/&#123;step_entry&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation time of the step entry.</td>
</tr>
<tr>
    <td><CopyableCode code="entryId" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The numeric ID of this step entry, used for navigation.</td>
</tr>
<tr>
    <td><CopyableCode code="exception" /></td>
    <td><code>object</code></td>
    <td>Output only. The exception thrown by the step entry. (id: Exception)</td>
</tr>
<tr>
    <td><CopyableCode code="navigationInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. The NavigationInfo associated with this step. (id: NavigationInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="routine" /></td>
    <td><code>string</code></td>
    <td>Output only. The name of the routine this step entry belongs to. A routine name is the subworkflow name defined in the YAML source code. The top level routine name is `main`.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the step entry. (STATE_UNSPECIFIED, STATE_IN_PROGRESS, STATE_SUCCEEDED, STATE_FAILED, STATE_CANCELLED)</td>
</tr>
<tr>
    <td><CopyableCode code="step" /></td>
    <td><code>string</code></td>
    <td>Output only. The name of the step this step entry belongs to.</td>
</tr>
<tr>
    <td><CopyableCode code="stepEntryMetadata" /></td>
    <td><code>object</code></td>
    <td>Output only. The StepEntryMetadata associated with this step. (id: StepEntryMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="stepType" /></td>
    <td><code>string</code></td>
    <td>Output only. The type of the step this step entry belongs to. (STEP_TYPE_UNSPECIFIED, STEP_ASSIGN, STEP_STD_LIB_CALL, STEP_CONNECTOR_CALL, STEP_SUBWORKFLOW_CALL, STEP_CALL, STEP_SWITCH, STEP_CONDITION, STEP_FOR, STEP_FOR_ITERATION, STEP_PARALLEL_FOR, STEP_PARALLEL_BRANCH, STEP_PARALLEL_BRANCH_ENTRY, STEP_TRY_RETRY_EXCEPT, STEP_TRY, STEP_RETRY, STEP_EXCEPT, STEP_RETURN, STEP_RAISE, STEP_GOTO)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The most recently updated time of the step entry.</td>
</tr>
<tr>
    <td><CopyableCode code="variableData" /></td>
    <td><code>object</code></td>
    <td>Output only. The VariableData associated with this step. (id: VariableData)</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workflows_id"><code>workflows_id</code></a>, <a href="#parameter-executions_id"><code>executions_id</code></a>, <a href="#parameter-step_entries_id"><code>step_entries_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-view"><code>view</code></a></td>
    <td>Gets a step entry.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workflows_id"><code>workflows_id</code></a>, <a href="#parameter-executions_id"><code>executions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-skip"><code>skip</code></a>, <a href="#parameter-view"><code>view</code></a></td>
    <td>Lists step entries for the corresponding workflow execution. Returned entries are ordered by their create_time.</td>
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
<tr id="parameter-executions_id">
    <td><CopyableCode code="executions_id" /></td>
    <td><code>string</code></td>
    <td> (wire: executionsId)</td>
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
<tr id="parameter-step_entries_id">
    <td><CopyableCode code="step_entries_id" /></td>
    <td><code>string</code></td>
    <td> (wire: stepEntriesId)</td>
</tr>
<tr id="parameter-workflows_id">
    <td><CopyableCode code="workflows_id" /></td>
    <td><code>string</code></td>
    <td> (wire: workflowsId)</td>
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
<tr id="parameter-skip">
    <td><CopyableCode code="skip" /></td>
    <td><code>integer (int32)</code></td>
    <td></td>
</tr>
<tr id="parameter-view">
    <td><CopyableCode code="view" /></td>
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

Gets a step entry.

```sql
SELECT
name,
createTime,
entryId,
exception,
navigationInfo,
routine,
state,
step,
stepEntryMetadata,
stepType,
updateTime,
variableData
FROM google.workflowexecutions.step_entries
WHERE locations_id = '{{ locations_id }}' -- required
AND workflows_id = '{{ workflows_id }}' -- required
AND executions_id = '{{ executions_id }}' -- required
AND step_entries_id = '{{ step_entries_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND view = '{{ view }}'
;
```
</TabItem>
<TabItem value="list">

Lists step entries for the corresponding workflow execution. Returned entries are ordered by their create_time.

```sql
SELECT
name,
createTime,
entryId,
exception,
navigationInfo,
routine,
state,
step,
stepEntryMetadata,
stepType,
updateTime,
variableData
FROM google.workflowexecutions.step_entries
WHERE locations_id = '{{ locations_id }}' -- required
AND workflows_id = '{{ workflows_id }}' -- required
AND executions_id = '{{ executions_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND skip = '{{ skip }}'
AND view = '{{ view }}'
;
```
</TabItem>
</Tabs>
