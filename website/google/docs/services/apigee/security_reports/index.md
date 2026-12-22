--- 
title: security_reports
hide_title: false
hide_table_of_contents: false
keywords:
  - security_reports
  - apigee
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the security_reports resource in the google apigee service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>security_reports</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="security_reports" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.apigee.security_reports" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="organizations_environments_security_reports_get"
    values={[
        { label: 'organizations_environments_security_reports_get', value: 'organizations_environments_security_reports_get' },
        { label: 'organizations_environments_security_reports_list', value: 'organizations_environments_security_reports_list' }
    ]}
>
<TabItem value="organizations_environments_security_reports_get">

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
    <td><CopyableCode code="created" /></td>
    <td><code>string</code></td>
    <td>Creation time of the query.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Display Name specified by the user.</td>
</tr>
<tr>
    <td><CopyableCode code="envgroupHostname" /></td>
    <td><code>string</code></td>
    <td>Hostname is available only when query is executed at host level.</td>
</tr>
<tr>
    <td><CopyableCode code="error" /></td>
    <td><code>string</code></td>
    <td>Error is set when query fails.</td>
</tr>
<tr>
    <td><CopyableCode code="executionTime" /></td>
    <td><code>string</code></td>
    <td>ExecutionTime is available only after the query is completed.</td>
</tr>
<tr>
    <td><CopyableCode code="queryParams" /></td>
    <td><code>object</code></td>
    <td>Contains information like metrics, dimenstions etc of the Security Report. (id: GoogleCloudApigeeV1SecurityReportMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="reportDefinitionId" /></td>
    <td><code>string</code></td>
    <td>Report Definition ID.</td>
</tr>
<tr>
    <td><CopyableCode code="result" /></td>
    <td><code>object</code></td>
    <td>Result is available only after the query is completed. (id: GoogleCloudApigeeV1SecurityReportResultMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="resultFileSize" /></td>
    <td><code>string</code></td>
    <td>ResultFileSize is available only after the query is completed.</td>
</tr>
<tr>
    <td><CopyableCode code="resultRows" /></td>
    <td><code>string (int64)</code></td>
    <td>ResultRows is available only after the query is completed.</td>
</tr>
<tr>
    <td><CopyableCode code="self" /></td>
    <td><code>string</code></td>
    <td>Self link of the query. Example: `/organizations/myorg/environments/myenv/securityReports/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd` or following format if query is running at host level: `/organizations/myorg/hostSecurityReports/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd`</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Query state could be "enqueued", "running", "completed", "expired" and "failed".</td>
</tr>
<tr>
    <td><CopyableCode code="updated" /></td>
    <td><code>string</code></td>
    <td>Output only. Last updated timestamp for the query.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_environments_security_reports_list">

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
    <td><CopyableCode code="created" /></td>
    <td><code>string</code></td>
    <td>Creation time of the query.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Display Name specified by the user.</td>
</tr>
<tr>
    <td><CopyableCode code="envgroupHostname" /></td>
    <td><code>string</code></td>
    <td>Hostname is available only when query is executed at host level.</td>
</tr>
<tr>
    <td><CopyableCode code="error" /></td>
    <td><code>string</code></td>
    <td>Error is set when query fails.</td>
</tr>
<tr>
    <td><CopyableCode code="executionTime" /></td>
    <td><code>string</code></td>
    <td>ExecutionTime is available only after the query is completed.</td>
</tr>
<tr>
    <td><CopyableCode code="queryParams" /></td>
    <td><code>object</code></td>
    <td>Contains information like metrics, dimenstions etc of the Security Report. (id: GoogleCloudApigeeV1SecurityReportMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="reportDefinitionId" /></td>
    <td><code>string</code></td>
    <td>Report Definition ID.</td>
</tr>
<tr>
    <td><CopyableCode code="result" /></td>
    <td><code>object</code></td>
    <td>Result is available only after the query is completed. (id: GoogleCloudApigeeV1SecurityReportResultMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="resultFileSize" /></td>
    <td><code>string</code></td>
    <td>ResultFileSize is available only after the query is completed.</td>
</tr>
<tr>
    <td><CopyableCode code="resultRows" /></td>
    <td><code>string (int64)</code></td>
    <td>ResultRows is available only after the query is completed.</td>
</tr>
<tr>
    <td><CopyableCode code="self" /></td>
    <td><code>string</code></td>
    <td>Self link of the query. Example: `/organizations/myorg/environments/myenv/securityReports/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd` or following format if query is running at host level: `/organizations/myorg/hostSecurityReports/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd`</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Query state could be "enqueued", "running", "completed", "expired" and "failed".</td>
</tr>
<tr>
    <td><CopyableCode code="updated" /></td>
    <td><code>string</code></td>
    <td>Output only. Last updated timestamp for the query.</td>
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
    <td><a href="#organizations_environments_security_reports_get"><CopyableCode code="organizations_environments_security_reports_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-environments_id"><code>environments_id</code></a>, <a href="#parameter-security_reports_id"><code>security_reports_id</code></a></td>
    <td></td>
    <td>Get security report status If the query is still in progress, the `state` is set to "running" After the query has completed successfully, `state` is set to "completed"</td>
</tr>
<tr>
    <td><a href="#organizations_environments_security_reports_list"><CopyableCode code="organizations_environments_security_reports_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-environments_id"><code>environments_id</code></a></td>
    <td><a href="#parameter-dataset"><code>dataset</code></a>, <a href="#parameter-from"><code>from</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-status"><code>status</code></a>, <a href="#parameter-submitted_by"><code>submitted_by</code></a>, <a href="#parameter-to"><code>to</code></a></td>
    <td>Return a list of Security Reports</td>
</tr>
<tr>
    <td><a href="#organizations_environments_security_reports_create"><CopyableCode code="organizations_environments_security_reports_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-environments_id"><code>environments_id</code></a></td>
    <td></td>
    <td>Submit a report request to be processed in the background. If the submission succeeds, the API returns a 200 status and an ID that refer to the report request. In addition to the HTTP status 200, the `state` of "enqueued" means that the request succeeded.</td>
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
<tr id="parameter-environments_id">
    <td><CopyableCode code="environments_id" /></td>
    <td><code>string</code></td>
    <td> (wire: environmentsId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-security_reports_id">
    <td><CopyableCode code="security_reports_id" /></td>
    <td><code>string</code></td>
    <td> (wire: securityReportsId)</td>
</tr>
<tr id="parameter-dataset">
    <td><CopyableCode code="dataset" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-from">
    <td><CopyableCode code="from" /></td>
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
<tr id="parameter-status">
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-submitted_by">
    <td><CopyableCode code="submitted_by" /></td>
    <td><code>string</code></td>
    <td> (wire: submittedBy)</td>
</tr>
<tr id="parameter-to">
    <td><CopyableCode code="to" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="organizations_environments_security_reports_get"
    values={[
        { label: 'organizations_environments_security_reports_get', value: 'organizations_environments_security_reports_get' },
        { label: 'organizations_environments_security_reports_list', value: 'organizations_environments_security_reports_list' }
    ]}
>
<TabItem value="organizations_environments_security_reports_get">

Get security report status If the query is still in progress, the `state` is set to "running" After the query has completed successfully, `state` is set to "completed"

```sql
SELECT
created,
displayName,
envgroupHostname,
error,
executionTime,
queryParams,
reportDefinitionId,
result,
resultFileSize,
resultRows,
self,
state,
updated
FROM google.apigee.security_reports
WHERE organizations_id = '{{ organizations_id }}' -- required
AND environments_id = '{{ environments_id }}' -- required
AND security_reports_id = '{{ security_reports_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_environments_security_reports_list">

Return a list of Security Reports

```sql
SELECT
created,
displayName,
envgroupHostname,
error,
executionTime,
queryParams,
reportDefinitionId,
result,
resultFileSize,
resultRows,
self,
state,
updated
FROM google.apigee.security_reports
WHERE organizations_id = '{{ organizations_id }}' -- required
AND environments_id = '{{ environments_id }}' -- required
AND dataset = '{{ dataset }}'
AND from = '{{ from }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND status = '{{ status }}'
AND submitted_by = '{{ submitted_by }}'
AND to = '{{ to }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="organizations_environments_security_reports_create"
    values={[
        { label: 'organizations_environments_security_reports_create', value: 'organizations_environments_security_reports_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="organizations_environments_security_reports_create">

Submit a report request to be processed in the background. If the submission succeeds, the API returns a 200 status and an ID that refer to the report request. In addition to the HTTP status 200, the `state` of "enqueued" means that the request succeeded.

```sql
INSERT INTO google.apigee.security_reports (
data__csvDelimiter,
data__dimensions,
data__displayName,
data__envgroupHostname,
data__filter,
data__groupByTimeUnit,
data__limit,
data__metrics,
data__mimeType,
data__reportDefinitionId,
data__timeRange,
organizations_id,
environments_id
)
SELECT 
'{{ csvDelimiter }}',
'{{ dimensions }}',
'{{ displayName }}',
'{{ envgroupHostname }}',
'{{ filter }}',
'{{ groupByTimeUnit }}',
{{ limit }},
'{{ metrics }}',
'{{ mimeType }}',
'{{ reportDefinitionId }}',
'{{ timeRange }}',
'{{ organizations_id }}',
'{{ environments_id }}'
RETURNING
created,
displayName,
envgroupHostname,
error,
executionTime,
queryParams,
reportDefinitionId,
result,
resultFileSize,
resultRows,
self,
state,
updated
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: security_reports
  props:
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the security_reports resource.
    - name: environments_id
      value: "{{ environments_id }}"
      description: Required parameter for the security_reports resource.
    - name: csvDelimiter
      value: "{{ csvDelimiter }}"
      description: |
        Delimiter used in the CSV file, if \`outputFormat\` is set to \`csv\`. Defaults to the \`,\` (comma) character. Supported delimiter characters include comma (\`,\`), pipe (\`|\`), and tab (\`t\`).
    - name: dimensions
      value:
        - "{{ dimensions }}"
      description: |
        A list of dimensions. https://docs.apigee.com/api-platform/analytics/analytics-reference#dimensions
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Security Report display name which users can specify.
    - name: envgroupHostname
      value: "{{ envgroupHostname }}"
      description: |
        Hostname needs to be specified if query intends to run at host level. This field is only allowed when query is submitted by CreateHostSecurityReport where analytics data will be grouped by organization and hostname.
    - name: filter
      value: "{{ filter }}"
      description: |
        Boolean expression that can be used to filter data. Filter expressions can be combined using AND/OR terms and should be fully parenthesized to avoid ambiguity. See Analytics metrics, dimensions, and filters reference https://docs.apigee.com/api-platform/analytics/analytics-reference for more information on the fields available to filter on. For more information on the tokens that you use to build filter expressions, see Filter expression syntax. https://docs.apigee.com/api-platform/analytics/asynch-reports-api#filter-expression-syntax
    - name: groupByTimeUnit
      value: "{{ groupByTimeUnit }}"
      description: |
        Time unit used to group the result set. Valid values include: second, minute, hour, day, week, or month. If a query includes groupByTimeUnit, then the result is an aggregation based on the specified time unit and the resultant timestamp does not include milliseconds precision. If a query omits groupByTimeUnit, then the resultant timestamp includes milliseconds precision.
    - name: limit
      value: {{ limit }}
      description: |
        Maximum number of rows that can be returned in the result.
    - name: metrics
      description: |
        A list of Metrics.
      value:
        - aggregationFunction: "{{ aggregationFunction }}"
          alias: "{{ alias }}"
          name: "{{ name }}"
          operator: "{{ operator }}"
          value: "{{ value }}"
    - name: mimeType
      value: "{{ mimeType }}"
      description: |
        Valid values include: \`csv\` or \`json\`. Defaults to \`json\`. Note: Configure the delimiter for CSV output using the csvDelimiter property.
    - name: reportDefinitionId
      value: "{{ reportDefinitionId }}"
      description: |
        Report Definition ID.
    - name: timeRange
      value: "{{ timeRange }}"
      description: |
        Required. Time range for the query. Can use the following predefined strings to specify the time range: \`last60minutes\` \`last24hours\` \`last7days\` Or, specify the timeRange as a structure describing start and end timestamps in the ISO format: yyyy-mm-ddThh:mm:ssZ. Example: "timeRange": { "start": "2018-07-29T00:13:00Z", "end": "2018-08-01T00:18:00Z" }
`}</CodeBlock>

</TabItem>
</Tabs>
