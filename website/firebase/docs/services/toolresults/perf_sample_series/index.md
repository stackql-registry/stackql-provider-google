--- 
title: perf_sample_series
hide_title: false
hide_table_of_contents: false
keywords:
  - perf_sample_series
  - toolresults
  - firebase
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the perf_sample_series resource in the firebase toolresults service using SQL"
custom_edit_url: null
image: /img/stackql-firebase-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>perf_sample_series</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="perf_sample_series" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="firebase.toolresults.perf_sample_series" /></td></tr>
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
    <td><CopyableCode code="basicPerfSampleSeries" /></td>
    <td><code>object</code></td>
    <td>Basic series represented by a line chart (id: BasicPerfSampleSeries)</td>
</tr>
<tr>
    <td><CopyableCode code="executionId" /></td>
    <td><code>string</code></td>
    <td>A tool results execution ID. @OutputOnly</td>
</tr>
<tr>
    <td><CopyableCode code="historyId" /></td>
    <td><code>string</code></td>
    <td>A tool results history ID. @OutputOnly</td>
</tr>
<tr>
    <td><CopyableCode code="projectId" /></td>
    <td><code>string</code></td>
    <td>The cloud project @OutputOnly</td>
</tr>
<tr>
    <td><CopyableCode code="sampleSeriesId" /></td>
    <td><code>string</code></td>
    <td>A sample series id @OutputOnly</td>
</tr>
<tr>
    <td><CopyableCode code="stepId" /></td>
    <td><code>string</code></td>
    <td>A tool results step ID. @OutputOnly</td>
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
    <td><CopyableCode code="perfSampleSeries" /></td>
    <td><code>array</code></td>
    <td>The resulting PerfSampleSeries sorted by id</td>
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
    <td><a href="#parameter-project_id"><code>project_id</code></a>, <a href="#parameter-history_id"><code>history_id</code></a>, <a href="#parameter-execution_id"><code>execution_id</code></a>, <a href="#parameter-step_id"><code>step_id</code></a>, <a href="#parameter-sample_series_id"><code>sample_series_id</code></a></td>
    <td></td>
    <td>Gets a PerfSampleSeries. May return any of the following error code(s): - NOT_FOUND - The specified PerfSampleSeries does not exist</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-project_id"><code>project_id</code></a>, <a href="#parameter-history_id"><code>history_id</code></a>, <a href="#parameter-execution_id"><code>execution_id</code></a>, <a href="#parameter-step_id"><code>step_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a></td>
    <td>Lists PerfSampleSeries for a given Step. The request provides an optional filter which specifies one or more PerfMetricsType to include in the result; if none returns all. The resulting PerfSampleSeries are sorted by ids. May return any of the following canonical error codes: - NOT_FOUND - The containing Step does not exist</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-project_id"><code>project_id</code></a>, <a href="#parameter-history_id"><code>history_id</code></a>, <a href="#parameter-execution_id"><code>execution_id</code></a>, <a href="#parameter-step_id"><code>step_id</code></a></td>
    <td></td>
    <td>Creates a PerfSampleSeries. May return any of the following error code(s): - ALREADY_EXISTS - PerfMetricSummary already exists for the given Step - NOT_FOUND - The containing Step does not exist</td>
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
<tr id="parameter-execution_id">
    <td><CopyableCode code="execution_id" /></td>
    <td><code>string</code></td>
    <td> (wire: executionId)</td>
</tr>
<tr id="parameter-history_id">
    <td><CopyableCode code="history_id" /></td>
    <td><code>string</code></td>
    <td> (wire: historyId)</td>
</tr>
<tr id="parameter-project_id">
    <td><CopyableCode code="project_id" /></td>
    <td><code>string</code></td>
    <td> (wire: projectId)</td>
</tr>
<tr id="parameter-sample_series_id">
    <td><CopyableCode code="sample_series_id" /></td>
    <td><code>string</code></td>
    <td> (wire: sampleSeriesId)</td>
</tr>
<tr id="parameter-step_id">
    <td><CopyableCode code="step_id" /></td>
    <td><code>string</code></td>
    <td> (wire: stepId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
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

Gets a PerfSampleSeries. May return any of the following error code(s): - NOT_FOUND - The specified PerfSampleSeries does not exist

```sql
SELECT
basicPerfSampleSeries,
executionId,
historyId,
projectId,
sampleSeriesId,
stepId
FROM firebase.toolresults.perf_sample_series
WHERE project_id = '{{ project_id }}' -- required
AND history_id = '{{ history_id }}' -- required
AND execution_id = '{{ execution_id }}' -- required
AND step_id = '{{ step_id }}' -- required
AND sample_series_id = '{{ sample_series_id }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists PerfSampleSeries for a given Step. The request provides an optional filter which specifies one or more PerfMetricsType to include in the result; if none returns all. The resulting PerfSampleSeries are sorted by ids. May return any of the following canonical error codes: - NOT_FOUND - The containing Step does not exist

```sql
SELECT
perfSampleSeries
FROM firebase.toolresults.perf_sample_series
WHERE project_id = '{{ project_id }}' -- required
AND history_id = '{{ history_id }}' -- required
AND execution_id = '{{ execution_id }}' -- required
AND step_id = '{{ step_id }}' -- required
AND filter = '{{ filter }}'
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

Creates a PerfSampleSeries. May return any of the following error code(s): - ALREADY_EXISTS - PerfMetricSummary already exists for the given Step - NOT_FOUND - The containing Step does not exist

```sql
INSERT INTO firebase.toolresults.perf_sample_series (
data__basicPerfSampleSeries,
data__executionId,
data__historyId,
data__projectId,
data__sampleSeriesId,
data__stepId,
project_id,
history_id,
execution_id,
step_id
)
SELECT 
'{{ basicPerfSampleSeries }}',
'{{ executionId }}',
'{{ historyId }}',
'{{ projectId }}',
'{{ sampleSeriesId }}',
'{{ stepId }}',
'{{ project_id }}',
'{{ history_id }}',
'{{ execution_id }}',
'{{ step_id }}'
RETURNING
basicPerfSampleSeries,
executionId,
historyId,
projectId,
sampleSeriesId,
stepId
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: perf_sample_series
  props:
    - name: project_id
      value: "{{ project_id }}"
      description: Required parameter for the perf_sample_series resource.
    - name: history_id
      value: "{{ history_id }}"
      description: Required parameter for the perf_sample_series resource.
    - name: execution_id
      value: "{{ execution_id }}"
      description: Required parameter for the perf_sample_series resource.
    - name: step_id
      value: "{{ step_id }}"
      description: Required parameter for the perf_sample_series resource.
    - name: basicPerfSampleSeries
      description: |
        Basic series represented by a line chart
      value:
        perfMetricType: "{{ perfMetricType }}"
        perfUnit: "{{ perfUnit }}"
        sampleSeriesLabel: "{{ sampleSeriesLabel }}"
    - name: executionId
      value: "{{ executionId }}"
      description: |
        A tool results execution ID. @OutputOnly
    - name: historyId
      value: "{{ historyId }}"
      description: |
        A tool results history ID. @OutputOnly
    - name: projectId
      value: "{{ projectId }}"
      description: |
        The cloud project @OutputOnly
    - name: sampleSeriesId
      value: "{{ sampleSeriesId }}"
      description: |
        A sample series id @OutputOnly
    - name: stepId
      value: "{{ stepId }}"
      description: |
        A tool results step ID. @OutputOnly
`}</CodeBlock>

</TabItem>
</Tabs>
