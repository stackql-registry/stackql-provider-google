--- 
title: tabledata
hide_title: false
hide_table_of_contents: false
keywords:
  - tabledata
  - bigquery
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the tabledata resource in the google bigquery service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>tabledata</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="tabledata" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.bigquery.tabledata" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' }
    ]}
>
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
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>A hash of this page of results.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>The resource type of the response. (default: bigquery#tableDataList)</td>
</tr>
<tr>
    <td><CopyableCode code="pageToken" /></td>
    <td><code>string</code></td>
    <td>A token used for paging results. Providing this token instead of the startIndex parameter can help you retrieve stable results when an underlying table is changing.</td>
</tr>
<tr>
    <td><CopyableCode code="rows" /></td>
    <td><code>array</code></td>
    <td>Rows of results.</td>
</tr>
<tr>
    <td><CopyableCode code="totalRows" /></td>
    <td><code>string (int64)</code></td>
    <td>Total rows of the entire table. In order to show default value 0 we have to present it as string.</td>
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
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-dataset_id"><code>dataset_id</code></a>, <a href="#parameter-table_id"><code>table_id</code></a>, <a href="#parameter-projectId"><code>projectId</code></a></td>
    <td><a href="#parameter-format_options.timestamp_output_format"><code>format_options.timestamp_output_format</code></a>, <a href="#parameter-format_options.use_int_64_timestamp"><code>format_options.use_int_64_timestamp</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-selected_fields"><code>selected_fields</code></a>, <a href="#parameter-start_index"><code>start_index</code></a></td>
    <td>List the content of a table in rows. # IAM Permissions Requires the `bigquery.tables.getData` permission on the table.</td>
</tr>
<tr>
    <td><a href="#insert_all"><CopyableCode code="insert_all" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-dataset_id"><code>dataset_id</code></a>, <a href="#parameter-table_id"><code>table_id</code></a>, <a href="#parameter-projectId"><code>projectId</code></a></td>
    <td></td>
    <td>Streams data into BigQuery one record at a time without needing to run a load job. # IAM Permissions Requires the following IAM permission(s) to use this method: - `bigquery.tables.updateData` on the table. - `bigquery.tables.get` on the table. - `bigquery.datasets.get` on the dataset.</td>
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
<tr id="parameter-dataset_id">
    <td><CopyableCode code="dataset_id" /></td>
    <td><code>string</code></td>
    <td> (wire: datasetId)</td>
</tr>
<tr id="parameter-projectId">
    <td><CopyableCode code="projectId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-table_id">
    <td><CopyableCode code="table_id" /></td>
    <td><code>string</code></td>
    <td> (wire: tableId)</td>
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
<tr id="parameter-selected_fields">
    <td><CopyableCode code="selected_fields" /></td>
    <td><code>string</code></td>
    <td> (wire: selectedFields)</td>
</tr>
<tr id="parameter-start_index">
    <td><CopyableCode code="start_index" /></td>
    <td><code>string (uint64)</code></td>
    <td> (wire: startIndex)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="list">

List the content of a table in rows. # IAM Permissions Requires the `bigquery.tables.getData` permission on the table.

```sql
SELECT
etag,
kind,
pageToken,
rows,
totalRows
FROM google.bigquery.tabledata
WHERE dataset_id = '{{ dataset_id }}' -- required
AND table_id = '{{ table_id }}' -- required
AND projectId = '{{ projectId }}' -- required
AND format_options.timestamp_output_format = '{{ format_options.timestamp_output_format }}'
AND format_options.use_int_64_timestamp = '{{ format_options.use_int_64_timestamp }}'
AND max_results = '{{ max_results }}'
AND page_token = '{{ page_token }}'
AND selected_fields = '{{ selected_fields }}'
AND start_index = '{{ start_index }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="insert_all"
    values={[
        { label: 'insert_all', value: 'insert_all' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="insert_all">

Streams data into BigQuery one record at a time without needing to run a load job. # IAM Permissions Requires the following IAM permission(s) to use this method: - `bigquery.tables.updateData` on the table. - `bigquery.tables.get` on the table. - `bigquery.datasets.get` on the dataset.

```sql
INSERT INTO google.bigquery.tabledata (
data__ignoreUnknownValues,
data__kind,
data__rows,
data__skipInvalidRows,
data__templateSuffix,
data__traceId,
dataset_id,
table_id,
projectId
)
SELECT 
{{ ignoreUnknownValues }},
'{{ kind }}',
'{{ rows }}',
{{ skipInvalidRows }},
'{{ templateSuffix }}',
'{{ traceId }}',
'{{ dataset_id }}',
'{{ table_id }}',
'{{ projectId }}'
RETURNING
insertErrors,
kind
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: tabledata
  props:
    - name: dataset_id
      value: "{{ dataset_id }}"
      description: Required parameter for the tabledata resource.
    - name: table_id
      value: "{{ table_id }}"
      description: Required parameter for the tabledata resource.
    - name: projectId
      value: "{{ projectId }}"
      description: Required parameter for the tabledata resource.
    - name: ignoreUnknownValues
      value: {{ ignoreUnknownValues }}
      description: |
        Optional. Accept rows that contain values that do not match the schema. The unknown values are ignored. Default is false, which treats unknown values as errors.
    - name: kind
      value: "{{ kind }}"
      description: |
        Optional. The resource type of the response. The value is not checked at the backend. Historically, it has been set to "bigquery#tableDataInsertAllRequest" but you are not required to set it.
      default: bigquery#tableDataInsertAllRequest
    - name: rows
      value:
        - insertId: "{{ insertId }}"
          json: "{{ json }}"
    - name: skipInvalidRows
      value: {{ skipInvalidRows }}
      description: |
        Optional. Insert all valid rows of a request, even if invalid rows exist. The default value is false, which causes the entire request to fail if any invalid rows exist.
    - name: templateSuffix
      value: "{{ templateSuffix }}"
      description: |
        Optional. If specified, treats the destination table as a base template, and inserts the rows into an instance table named "{destination}{templateSuffix}". BigQuery will manage creation of the instance table, using the schema of the base template table. See https://cloud.google.com/bigquery/streaming-data-into-bigquery#template-tables for considerations when working with templates tables.
    - name: traceId
      value: "{{ traceId }}"
      description: |
        Optional. Unique request trace id. Used for debugging purposes only. It is case-sensitive, limited to up to 36 ASCII characters. A UUID is recommended.
`}</CodeBlock>

</TabItem>
</Tabs>
