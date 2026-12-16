--- 
title: reports
hide_title: false
hide_table_of_contents: false
keywords:
  - reports
  - observability
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the reports resource in the google observability service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>reports</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="reports" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.observability.reports" /></td></tr>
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
    <td>Identifier. The resource name of the report. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/reports/&#123;report&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. When the report was created.</td>
</tr>
<tr>
    <td><CopyableCode code="creatorUsername" /></td>
    <td><code>string</code></td>
    <td>Output only. The username of the user who created the report. This may be an email or a formatted subject and identity pool identifier. The following are examples: alice.smith@example.com alice.smith@example.com (global/workforcePools/example-com-us-employees) my-workload (projects/1234/locations/global/workloadIdentityPools/example-workload-pool) This value may be empty if the creating user was deleted, or if the username is otherwise unavailable.</td>
</tr>
<tr>
    <td><CopyableCode code="dashboard" /></td>
    <td><code>string</code></td>
    <td>Required. The dashboard to render in the report. Note that dashboards are snapshotted on report creation, so changes to the dashboard after report creation will not be reflected in the report. For example: //monitoring.googleapis.com/projects/my-project/dashboards/my-dashboard</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A description of the report. Useful for documenting how the report is intended to be used.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. The human readable name of the report. The maximum length is 63 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="latestRunTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. When the report was last successfully run.</td>
</tr>
<tr>
    <td><CopyableCode code="recipientEmails" /></td>
    <td><code>array</code></td>
    <td>Optional. The list of email addresses to receive the report.</td>
</tr>
<tr>
    <td><CopyableCode code="renderingOptions" /></td>
    <td><code>object</code></td>
    <td>Optional. Rendering options for the report. (id: RenderingOptions)</td>
</tr>
<tr>
    <td><CopyableCode code="reportType" /></td>
    <td><code>string</code></td>
    <td>Optional. The type of the report. (REPORT_TYPE_UNSPECIFIED, PNG, PDF, HTML)</td>
</tr>
<tr>
    <td><CopyableCode code="schedulingJob" /></td>
    <td><code>string</code></td>
    <td>Optional. The associated cloud scheduling job, if this is a scheduled report. For example: cloudscheduler.googleapis.com/projects/my-project/locations/global/jobs/my-job</td>
</tr>
<tr>
    <td><CopyableCode code="timeWindow" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Optional. The time window of the report data, ending at the time the report is generated. If not specified, defaults to the last 7 days.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. When the report was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="updaterUsername" /></td>
    <td><code>string</code></td>
    <td>Output only. The username of the user who updated the report. This may be an email or a formatted subject and identity pool identifier. The following are examples: alice.smith@example.com alice.smith@example.com (global/workforcePools/example-com-us-employees) my-workload (projects/1234/locations/global/workloadIdentityPools/example-workload-pool) This value may be empty if the updating user was deleted, or if the username is otherwise unavailable.</td>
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
    <td>Identifier. The resource name of the report. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/reports/&#123;report&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. When the report was created.</td>
</tr>
<tr>
    <td><CopyableCode code="creatorUsername" /></td>
    <td><code>string</code></td>
    <td>Output only. The username of the user who created the report. This may be an email or a formatted subject and identity pool identifier. The following are examples: alice.smith@example.com alice.smith@example.com (global/workforcePools/example-com-us-employees) my-workload (projects/1234/locations/global/workloadIdentityPools/example-workload-pool) This value may be empty if the creating user was deleted, or if the username is otherwise unavailable.</td>
</tr>
<tr>
    <td><CopyableCode code="dashboard" /></td>
    <td><code>string</code></td>
    <td>Required. The dashboard to render in the report. Note that dashboards are snapshotted on report creation, so changes to the dashboard after report creation will not be reflected in the report. For example: //monitoring.googleapis.com/projects/my-project/dashboards/my-dashboard</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A description of the report. Useful for documenting how the report is intended to be used.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. The human readable name of the report. The maximum length is 63 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="latestRunTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. When the report was last successfully run.</td>
</tr>
<tr>
    <td><CopyableCode code="recipientEmails" /></td>
    <td><code>array</code></td>
    <td>Optional. The list of email addresses to receive the report.</td>
</tr>
<tr>
    <td><CopyableCode code="renderingOptions" /></td>
    <td><code>object</code></td>
    <td>Optional. Rendering options for the report. (id: RenderingOptions)</td>
</tr>
<tr>
    <td><CopyableCode code="reportType" /></td>
    <td><code>string</code></td>
    <td>Optional. The type of the report. (REPORT_TYPE_UNSPECIFIED, PNG, PDF, HTML)</td>
</tr>
<tr>
    <td><CopyableCode code="schedulingJob" /></td>
    <td><code>string</code></td>
    <td>Optional. The associated cloud scheduling job, if this is a scheduled report. For example: cloudscheduler.googleapis.com/projects/my-project/locations/global/jobs/my-job</td>
</tr>
<tr>
    <td><CopyableCode code="timeWindow" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Optional. The time window of the report data, ending at the time the report is generated. If not specified, defaults to the last 7 days.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. When the report was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="updaterUsername" /></td>
    <td><code>string</code></td>
    <td>Output only. The username of the user who updated the report. This may be an email or a formatted subject and identity pool identifier. The following are examples: alice.smith@example.com alice.smith@example.com (global/workforcePools/example-com-us-employees) my-workload (projects/1234/locations/global/workloadIdentityPools/example-workload-pool) This value may be empty if the updating user was deleted, or if the username is otherwise unavailable.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-reports_id"><code>reports_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Report Endpoints Gets a Report resource.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists Report resources</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-report_id"><code>report_id</code></a></td>
    <td>Create a Report.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-reports_id"><code>reports_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a Report resource.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-reports_id"><code>reports_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a Report resource.</td>
</tr>
<tr>
    <td><a href="#send"><CopyableCode code="send" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-reportsId"><code>reportsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Sends a Report resource via email.</td>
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
<tr id="parameter-reportsId">
    <td><CopyableCode code="reportsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-reports_id">
    <td><CopyableCode code="reports_id" /></td>
    <td><code>string</code></td>
    <td> (wire: reportsId)</td>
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
<tr id="parameter-report_id">
    <td><CopyableCode code="report_id" /></td>
    <td><code>string</code></td>
    <td> (wire: reportId)</td>
</tr>
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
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

Report Endpoints Gets a Report resource.

```sql
SELECT
name,
createTime,
creatorUsername,
dashboard,
description,
displayName,
etag,
latestRunTime,
recipientEmails,
renderingOptions,
reportType,
schedulingJob,
timeWindow,
updateTime,
updaterUsername
FROM google.observability.reports
WHERE locations_id = '{{ locations_id }}' -- required
AND reports_id = '{{ reports_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists Report resources

```sql
SELECT
name,
createTime,
creatorUsername,
dashboard,
description,
displayName,
etag,
latestRunTime,
recipientEmails,
renderingOptions,
reportType,
schedulingJob,
timeWindow,
updateTime,
updaterUsername
FROM google.observability.reports
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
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

Create a Report.

```sql
INSERT INTO google.observability.reports (
data__dashboard,
data__description,
data__displayName,
data__etag,
data__name,
data__recipientEmails,
data__renderingOptions,
data__reportType,
data__schedulingJob,
data__timeWindow,
locations_id,
projectsId,
report_id
)
SELECT 
'{{ dashboard }}',
'{{ description }}',
'{{ displayName }}',
'{{ etag }}',
'{{ name }}',
'{{ recipientEmails }}',
'{{ renderingOptions }}',
'{{ reportType }}',
'{{ schedulingJob }}',
'{{ timeWindow }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ report_id }}'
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
- name: reports
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the reports resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the reports resource.
    - name: dashboard
      value: "{{ dashboard }}"
      description: |
        Required. The dashboard to render in the report. Note that dashboards are snapshotted on report creation, so changes to the dashboard after report creation will not be reflected in the report. For example: //monitoring.googleapis.com/projects/my-project/dashboards/my-dashboard
    - name: description
      value: "{{ description }}"
      description: |
        Optional. A description of the report. Useful for documenting how the report is intended to be used.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Optional. The human readable name of the report. The maximum length is 63 characters.
    - name: etag
      value: "{{ etag }}"
      description: |
        Optional. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name of the report. Format: projects/{project}/locations/{location}/reports/{report}
    - name: recipientEmails
      value:
        - "{{ recipientEmails }}"
      description: |
        Optional. The list of email addresses to receive the report.
    - name: renderingOptions
      description: |
        Optional. Rendering options for the report.
      value:
        collapsibleGroupsExpanded: {{ collapsibleGroupsExpanded }}
        legendsIncluded: {{ legendsIncluded }}
    - name: reportType
      value: "{{ reportType }}"
      description: |
        Optional. The type of the report.
      valid_values: ['REPORT_TYPE_UNSPECIFIED', 'PNG', 'PDF', 'HTML']
    - name: schedulingJob
      value: "{{ schedulingJob }}"
      description: |
        Optional. The associated cloud scheduling job, if this is a scheduled report. For example: cloudscheduler.googleapis.com/projects/my-project/locations/global/jobs/my-job
    - name: timeWindow
      value: "{{ timeWindow }}"
      description: |
        Optional. The time window of the report data, ending at the time the report is generated. If not specified, defaults to the last 7 days.
    - name: report_id
      value: "{{ report_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="patch"
    values={[
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="patch">

Updates a Report resource.

```sql
UPDATE google.observability.reports
SET 
data__dashboard = '{{ dashboard }}',
data__description = '{{ description }}',
data__displayName = '{{ displayName }}',
data__etag = '{{ etag }}',
data__name = '{{ name }}',
data__recipientEmails = '{{ recipientEmails }}',
data__renderingOptions = '{{ renderingOptions }}',
data__reportType = '{{ reportType }}',
data__schedulingJob = '{{ schedulingJob }}',
data__timeWindow = '{{ timeWindow }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND reports_id = '{{ reports_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
done,
error,
metadata,
response;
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

Deletes a Report resource.

```sql
DELETE FROM google.observability.reports
WHERE locations_id = '{{ locations_id }}' --required
AND reports_id = '{{ reports_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="send"
    values={[
        { label: 'send', value: 'send' }
    ]}
>
<TabItem value="send">

Sends a Report resource via email.

```sql
EXEC google.observability.reports.send 
@locationsId='{{ locationsId }}' --required, 
@reportsId='{{ reportsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
