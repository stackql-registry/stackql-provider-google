--- 
title: host_queries_result_view
hide_title: false
hide_table_of_contents: false
keywords:
  - host_queries_result_view
  - apigee
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the host_queries_result_view resource in the google apigee service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>host_queries_result_view</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="host_queries_result_view" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.apigee.host_queries_result_view" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="organizations_host_queries_get_result_view"
    values={[
        { label: 'organizations_host_queries_get_result_view', value: 'organizations_host_queries_get_result_view' }
    ]}
>
<TabItem value="organizations_host_queries_get_result_view">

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
    <td><CopyableCode code="code" /></td>
    <td><code>integer (int32)</code></td>
    <td>Error code when there is a failure.</td>
</tr>
<tr>
    <td><CopyableCode code="error" /></td>
    <td><code>string</code></td>
    <td>Error message when there is a failure.</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>object</code></td>
    <td>Metadata contains information like metrics, dimenstions etc of the AsyncQuery. (id: GoogleCloudApigeeV1QueryMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="rows" /></td>
    <td><code>array</code></td>
    <td>Rows of query result. Each row is a JSON object. Example: &#123;sum(message_count): 1, developer_app: "(not set)",…&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>State of retrieving ResultView.</td>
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
    <td><a href="#organizations_host_queries_get_result_view"><CopyableCode code="organizations_host_queries_get_result_view" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-host_queries_id"><code>host_queries_id</code></a></td>
    <td></td>
    <td></td>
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
<tr id="parameter-host_queries_id">
    <td><CopyableCode code="host_queries_id" /></td>
    <td><code>string</code></td>
    <td> (wire: hostQueriesId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="organizations_host_queries_get_result_view"
    values={[
        { label: 'organizations_host_queries_get_result_view', value: 'organizations_host_queries_get_result_view' }
    ]}
>
<TabItem value="organizations_host_queries_get_result_view">

Successful response

```sql
SELECT
code,
error,
metadata,
rows,
state
FROM google.apigee.host_queries_result_view
WHERE organizations_id = '{{ organizations_id }}' -- required
AND host_queries_id = '{{ host_queries_id }}' -- required
;
```
</TabItem>
</Tabs>
