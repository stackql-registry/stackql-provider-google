--- 
title: query_results
hide_title: false
hide_table_of_contents: false
keywords:
  - query_results
  - bigquery
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the query_results resource in the google bigquery service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>query_results</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="query_results" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.bigquery.query_results" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get_query_results"
    values={[
        { label: 'get_query_results', value: 'get_query_results' }
    ]}
>
<TabItem value="get_query_results">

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
    <td><CopyableCode code="cacheHit" /></td>
    <td><code>boolean</code></td>
    <td>Whether the query result was fetched from the query cache.</td>
</tr>
<tr>
    <td><CopyableCode code="errors" /></td>
    <td><code>array</code></td>
    <td>Output only. The first errors or warnings encountered during the running of the job. The final message includes the number of errors that caused the process to stop. Errors here do not necessarily mean that the job has completed or was unsuccessful. For more information about error messages, see [Error messages](https://cloud.google.com/bigquery/docs/error-messages).</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>A hash of this response.</td>
</tr>
<tr>
    <td><CopyableCode code="jobComplete" /></td>
    <td><code>boolean</code></td>
    <td>Whether the query has completed or not. If rows or totalRows are present, this will always be true. If this is false, totalRows will not be available.</td>
</tr>
<tr>
    <td><CopyableCode code="jobReference" /></td>
    <td><code>object</code></td>
    <td>Reference to the BigQuery Job that was created to run the query. This field will be present even if the original request timed out, in which case GetQueryResults can be used to read the results once the query has completed. Since this API only returns the first page of results, subsequent pages can be fetched via the same mechanism (GetQueryResults). (id: JobReference)</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>The resource type of the response. (default: bigquery#getQueryResultsResponse)</td>
</tr>
<tr>
    <td><CopyableCode code="numDmlAffectedRows" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The number of rows affected by a DML statement. Present only for DML statements INSERT, UPDATE or DELETE.</td>
</tr>
<tr>
    <td><CopyableCode code="pageToken" /></td>
    <td><code>string</code></td>
    <td>A token used for paging results. When this token is non-empty, it indicates additional results are available.</td>
</tr>
<tr>
    <td><CopyableCode code="rows" /></td>
    <td><code>array</code></td>
    <td>An object with as many results as can be contained within the maximum permitted reply size. To get any additional rows, you can call GetQueryResults and specify the jobReference returned above. Present only when the query completes successfully. The REST-based representation of this data leverages a series of JSON f,v objects for indicating fields and values.</td>
</tr>
<tr>
    <td><CopyableCode code="schema" /></td>
    <td><code>object</code></td>
    <td>The schema of the results. Present only when the query completes successfully. (id: TableSchema)</td>
</tr>
<tr>
    <td><CopyableCode code="totalBytesProcessed" /></td>
    <td><code>string (int64)</code></td>
    <td>The total number of bytes processed for this query.</td>
</tr>
<tr>
    <td><CopyableCode code="totalRows" /></td>
    <td><code>string (uint64)</code></td>
    <td>The total number of rows in the complete query result set, which can be more than the number of rows in this single page of results. Present only when the query completes successfully.</td>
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
    <td><a href="#get_query_results"><CopyableCode code="get_query_results" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-job_id"><code>job_id</code></a>, <a href="#parameter-projectId"><code>projectId</code></a></td>
    <td><a href="#parameter-format_options.timestamp_output_format"><code>format_options.timestamp_output_format</code></a>, <a href="#parameter-format_options.use_int_64_timestamp"><code>format_options.use_int_64_timestamp</code></a>, <a href="#parameter-location"><code>location</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-start_index"><code>start_index</code></a>, <a href="#parameter-timeout_ms"><code>timeout_ms</code></a></td>
    <td>RPC to get the results of a query job. # IAM Permissions Requires the following IAM permission(s) to use this method: - `bigquery.jobs.get` on the job. - `bigquery.tables.getData` on the destination table. If the user matches the creator of the job, the following IAM permission(s) are required instead: - `bigquery.jobs.create` on the project. - `bigquery.tables.getData` on the destination table.</td>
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
<tr id="parameter-job_id">
    <td><CopyableCode code="job_id" /></td>
    <td><code>string</code></td>
    <td> (wire: jobId)</td>
</tr>
<tr id="parameter-projectId">
    <td><CopyableCode code="projectId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-format_options.timestamp_output_format">
    <td><CopyableCode code="format_options.timestamp_output_format" /></td>
    <td><code>string</code></td>
    <td> (wire: formatOptions.timestampOutputFormat)</td>
</tr>
<tr id="parameter-format_options.use_int_64_timestamp">
    <td><CopyableCode code="format_options.use_int_64_timestamp" /></td>
    <td><code>boolean</code></td>
    <td> (wire: formatOptions.useInt64Timestamp)</td>
</tr>
<tr id="parameter-location">
    <td><CopyableCode code="location" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-max_results">
    <td><CopyableCode code="max_results" /></td>
    <td><code>integer (uint32)</code></td>
    <td> (wire: maxResults)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-start_index">
    <td><CopyableCode code="start_index" /></td>
    <td><code>string (uint64)</code></td>
    <td> (wire: startIndex)</td>
</tr>
<tr id="parameter-timeout_ms">
    <td><CopyableCode code="timeout_ms" /></td>
    <td><code>integer (uint32)</code></td>
    <td> (wire: timeoutMs)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get_query_results"
    values={[
        { label: 'get_query_results', value: 'get_query_results' }
    ]}
>
<TabItem value="get_query_results">

RPC to get the results of a query job. # IAM Permissions Requires the following IAM permission(s) to use this method: - `bigquery.jobs.get` on the job. - `bigquery.tables.getData` on the destination table. If the user matches the creator of the job, the following IAM permission(s) are required instead: - `bigquery.jobs.create` on the project. - `bigquery.tables.getData` on the destination table.

```sql
SELECT
cacheHit,
errors,
etag,
jobComplete,
jobReference,
kind,
numDmlAffectedRows,
pageToken,
rows,
schema,
totalBytesProcessed,
totalRows
FROM google.bigquery.query_results
WHERE job_id = '{{ job_id }}' -- required
AND projectId = '{{ projectId }}' -- required
AND format_options.timestamp_output_format = '{{ format_options.timestamp_output_format }}'
AND format_options.use_int_64_timestamp = '{{ format_options.use_int_64_timestamp }}'
AND location = '{{ location }}'
AND max_results = '{{ max_results }}'
AND page_token = '{{ page_token }}'
AND start_index = '{{ start_index }}'
AND timeout_ms = '{{ timeout_ms }}'
;
```
</TabItem>
</Tabs>
