--- 
title: perf_metrics_summary
hide_title: false
hide_table_of_contents: false
keywords:
  - perf_metrics_summary
  - toolresults
  - firebase
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the perf_metrics_summary resource in the firebase toolresults service using SQL"
custom_edit_url: null
image: /img/stackql-firebase-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>perf_metrics_summary</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="perf_metrics_summary" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="firebase.toolresults.perf_metrics_summary" /></td></tr>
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
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-project_id"><code>project_id</code></a>, <a href="#parameter-history_id"><code>history_id</code></a>, <a href="#parameter-execution_id"><code>execution_id</code></a>, <a href="#parameter-step_id"><code>step_id</code></a></td>
    <td></td>
    <td>Creates a PerfMetricsSummary resource. Returns the existing one if it has already been created. May return any of the following error code(s): - NOT_FOUND - The containing Step does not exist</td>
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
<tr id="parameter-step_id">
    <td><CopyableCode code="step_id" /></td>
    <td><code>string</code></td>
    <td> (wire: stepId)</td>
</tr>
</tbody>
</table>

## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a PerfMetricsSummary resource. Returns the existing one if it has already been created. May return any of the following error code(s): - NOT_FOUND - The containing Step does not exist

```sql
INSERT INTO firebase.toolresults.perf_metrics_summary (
data__appStartTime,
data__executionId,
data__graphicsStats,
data__historyId,
data__perfEnvironment,
data__perfMetrics,
data__projectId,
data__stepId,
project_id,
history_id,
execution_id,
step_id
)
SELECT 
'{{ appStartTime }}',
'{{ executionId }}',
'{{ graphicsStats }}',
'{{ historyId }}',
'{{ perfEnvironment }}',
'{{ perfMetrics }}',
'{{ projectId }}',
'{{ stepId }}',
'{{ project_id }}',
'{{ history_id }}',
'{{ execution_id }}',
'{{ step_id }}'
RETURNING
appStartTime,
executionId,
graphicsStats,
historyId,
perfEnvironment,
perfMetrics,
projectId,
stepId
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: perf_metrics_summary
  props:
    - name: project_id
      value: "{{ project_id }}"
      description: Required parameter for the perf_metrics_summary resource.
    - name: history_id
      value: "{{ history_id }}"
      description: Required parameter for the perf_metrics_summary resource.
    - name: execution_id
      value: "{{ execution_id }}"
      description: Required parameter for the perf_metrics_summary resource.
    - name: step_id
      value: "{{ step_id }}"
      description: Required parameter for the perf_metrics_summary resource.
    - name: appStartTime
      value:
        fullyDrawnTime:
          nanos: {{ nanos }}
          seconds: "{{ seconds }}"
        initialDisplayTime:
          nanos: {{ nanos }}
          seconds: "{{ seconds }}"
    - name: executionId
      value: "{{ executionId }}"
      description: |
        A tool results execution ID. @OutputOnly
    - name: graphicsStats
      description: |
        Graphics statistics for the entire run. Statistics are reset at the beginning of the run and collected at the end of the run.
      value:
        buckets:
          - frameCount: "{{ frameCount }}"
            renderMillis: "{{ renderMillis }}"
        highInputLatencyCount: "{{ highInputLatencyCount }}"
        jankyFrames: "{{ jankyFrames }}"
        missedVsyncCount: "{{ missedVsyncCount }}"
        p50Millis: "{{ p50Millis }}"
        p90Millis: "{{ p90Millis }}"
        p95Millis: "{{ p95Millis }}"
        p99Millis: "{{ p99Millis }}"
        slowBitmapUploadCount: "{{ slowBitmapUploadCount }}"
        slowDrawCount: "{{ slowDrawCount }}"
        slowUiThreadCount: "{{ slowUiThreadCount }}"
        totalFrames: "{{ totalFrames }}"
    - name: historyId
      value: "{{ historyId }}"
      description: |
        A tool results history ID. @OutputOnly
    - name: perfEnvironment
      description: |
        Describes the environment in which the performance metrics were collected
      value:
        cpuInfo:
          cpuProcessor: "{{ cpuProcessor }}"
          cpuSpeedInGhz: {{ cpuSpeedInGhz }}
          numberOfCores: {{ numberOfCores }}
        memoryInfo:
          memoryCapInKibibyte: "{{ memoryCapInKibibyte }}"
          memoryTotalInKibibyte: "{{ memoryTotalInKibibyte }}"
    - name: perfMetrics
      value:
        - "{{ perfMetrics }}"
      description: |
        Set of resource collected
    - name: projectId
      value: "{{ projectId }}"
      description: |
        The cloud project @OutputOnly
    - name: stepId
      value: "{{ stepId }}"
      description: |
        A tool results step ID. @OutputOnly
`}</CodeBlock>

</TabItem>
</Tabs>
