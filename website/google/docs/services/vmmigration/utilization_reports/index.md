--- 
title: utilization_reports
hide_title: false
hide_table_of_contents: false
keywords:
  - utilization_reports
  - vmmigration
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the utilization_reports resource in the google vmmigration service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>utilization_reports</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="utilization_reports" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.vmmigration.utilization_reports" /></td></tr>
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
    <td>Output only. The report unique name.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the report was created (this refers to the time of the request, not the time the report creation completed).</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>The report display name, as assigned by the user.</td>
</tr>
<tr>
    <td><CopyableCode code="error" /></td>
    <td><code>object</code></td>
    <td>The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors). (id: Status)</td>
</tr>
<tr>
    <td><CopyableCode code="frameEndTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The point in time when the time frame ends. Notice that the time frame is counted backwards. For instance if the "frame_end_time" value is 2021/01/20 and the time frame is WEEK then the report covers the week between 2021/01/20 and 2021/01/14.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Current state of the report. (STATE_UNSPECIFIED, CREATING, SUCCEEDED, FAILED)</td>
</tr>
<tr>
    <td><CopyableCode code="stateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the state was last set.</td>
</tr>
<tr>
    <td><CopyableCode code="timeFrame" /></td>
    <td><code>string</code></td>
    <td>Time frame of the report. (TIME_FRAME_UNSPECIFIED, WEEK, MONTH, YEAR)</td>
</tr>
<tr>
    <td><CopyableCode code="vmCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Total number of VMs included in the report.</td>
</tr>
<tr>
    <td><CopyableCode code="vms" /></td>
    <td><code>array</code></td>
    <td>List of utilization information per VM. When sent as part of the request, the "vm_id" field is used in order to specify which VMs to include in the report. In that case all other fields are ignored.</td>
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
    <td>Output only. The report unique name.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the report was created (this refers to the time of the request, not the time the report creation completed).</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>The report display name, as assigned by the user.</td>
</tr>
<tr>
    <td><CopyableCode code="error" /></td>
    <td><code>object</code></td>
    <td>The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors). (id: Status)</td>
</tr>
<tr>
    <td><CopyableCode code="frameEndTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The point in time when the time frame ends. Notice that the time frame is counted backwards. For instance if the "frame_end_time" value is 2021/01/20 and the time frame is WEEK then the report covers the week between 2021/01/20 and 2021/01/14.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Current state of the report. (STATE_UNSPECIFIED, CREATING, SUCCEEDED, FAILED)</td>
</tr>
<tr>
    <td><CopyableCode code="stateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the state was last set.</td>
</tr>
<tr>
    <td><CopyableCode code="timeFrame" /></td>
    <td><code>string</code></td>
    <td>Time frame of the report. (TIME_FRAME_UNSPECIFIED, WEEK, MONTH, YEAR)</td>
</tr>
<tr>
    <td><CopyableCode code="vmCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Total number of VMs included in the report.</td>
</tr>
<tr>
    <td><CopyableCode code="vms" /></td>
    <td><code>array</code></td>
    <td>List of utilization information per VM. When sent as part of the request, the "vm_id" field is used in order to specify which VMs to include in the report. In that case all other fields are ignored.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-sources_id"><code>sources_id</code></a>, <a href="#parameter-utilization_reports_id"><code>utilization_reports_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-view"><code>view</code></a></td>
    <td>Gets a single Utilization Report.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-sources_id"><code>sources_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-view"><code>view</code></a></td>
    <td>Lists Utilization Reports of the given Source.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-sources_id"><code>sources_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-utilization_report_id"><code>utilization_report_id</code></a></td>
    <td>Creates a new UtilizationReport.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-sources_id"><code>sources_id</code></a>, <a href="#parameter-utilization_reports_id"><code>utilization_reports_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a single Utilization Report.</td>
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
<tr id="parameter-sources_id">
    <td><CopyableCode code="sources_id" /></td>
    <td><code>string</code></td>
    <td> (wire: sourcesId)</td>
</tr>
<tr id="parameter-utilization_reports_id">
    <td><CopyableCode code="utilization_reports_id" /></td>
    <td><code>string</code></td>
    <td> (wire: utilizationReportsId)</td>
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
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
</tr>
<tr id="parameter-utilization_report_id">
    <td><CopyableCode code="utilization_report_id" /></td>
    <td><code>string</code></td>
    <td> (wire: utilizationReportId)</td>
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

Gets a single Utilization Report.

```sql
SELECT
name,
createTime,
displayName,
error,
frameEndTime,
state,
stateTime,
timeFrame,
vmCount,
vms
FROM google.vmmigration.utilization_reports
WHERE locations_id = '{{ locations_id }}' -- required
AND sources_id = '{{ sources_id }}' -- required
AND utilization_reports_id = '{{ utilization_reports_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND view = '{{ view }}'
;
```
</TabItem>
<TabItem value="list">

Lists Utilization Reports of the given Source.

```sql
SELECT
name,
createTime,
displayName,
error,
frameEndTime,
state,
stateTime,
timeFrame,
vmCount,
vms
FROM google.vmmigration.utilization_reports
WHERE locations_id = '{{ locations_id }}' -- required
AND sources_id = '{{ sources_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND view = '{{ view }}'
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

Creates a new UtilizationReport.

```sql
INSERT INTO google.vmmigration.utilization_reports (
data__displayName,
data__timeFrame,
data__vms,
locations_id,
sources_id,
projectsId,
request_id,
utilization_report_id
)
SELECT 
'{{ displayName }}',
'{{ timeFrame }}',
'{{ vms }}',
'{{ locations_id }}',
'{{ sources_id }}',
'{{ projectsId }}',
'{{ request_id }}',
'{{ utilization_report_id }}'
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
- name: utilization_reports
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the utilization_reports resource.
    - name: sources_id
      value: "{{ sources_id }}"
      description: Required parameter for the utilization_reports resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the utilization_reports resource.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        The report display name, as assigned by the user.
    - name: timeFrame
      value: "{{ timeFrame }}"
      description: |
        Time frame of the report.
      valid_values: ['TIME_FRAME_UNSPECIFIED', 'WEEK', 'MONTH', 'YEAR']
    - name: vms
      description: |
        List of utilization information per VM. When sent as part of the request, the "vm_id" field is used in order to specify which VMs to include in the report. In that case all other fields are ignored.
      value:
        - utilization:
            cpuAveragePercent: {{ cpuAveragePercent }}
            cpuMaxPercent: {{ cpuMaxPercent }}
            diskIoRateAverageKbps: "{{ diskIoRateAverageKbps }}"
            diskIoRateMaxKbps: "{{ diskIoRateMaxKbps }}"
            memoryAveragePercent: {{ memoryAveragePercent }}
            memoryMaxPercent: {{ memoryMaxPercent }}
            networkThroughputAverageKbps: "{{ networkThroughputAverageKbps }}"
            networkThroughputMaxKbps: "{{ networkThroughputMaxKbps }}"
          vmId: "{{ vmId }}"
          vmwareVmDetails:
            architecture: "{{ architecture }}"
            bootOption: "{{ bootOption }}"
            committedStorageMb: "{{ committedStorageMb }}"
            cpuCount: {{ cpuCount }}
            datacenterDescription: "{{ datacenterDescription }}"
            datacenterId: "{{ datacenterId }}"
            diskCount: {{ diskCount }}
            displayName: "{{ displayName }}"
            guestDescription: "{{ guestDescription }}"
            memoryMb: {{ memoryMb }}
            powerState: "{{ powerState }}"
            uuid: "{{ uuid }}"
            vmId: "{{ vmId }}"
    - name: request_id
      value: "{{ request_id }}"
    - name: utilization_report_id
      value: "{{ utilization_report_id }}"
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

Deletes a single Utilization Report.

```sql
DELETE FROM google.vmmigration.utilization_reports
WHERE locations_id = '{{ locations_id }}' --required
AND sources_id = '{{ sources_id }}' --required
AND utilization_reports_id = '{{ utilization_reports_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>
