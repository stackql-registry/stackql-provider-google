--- 
title: debugsessions
hide_title: false
hide_table_of_contents: false
keywords:
  - debugsessions
  - apigee
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the debugsessions resource in the google apigee service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>debugsessions</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="debugsessions" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.apigee.debugsessions" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="organizations_environments_apis_revisions_debugsessions_get"
    values={[
        { label: 'organizations_environments_apis_revisions_debugsessions_get', value: 'organizations_environments_apis_revisions_debugsessions_get' },
        { label: 'organizations_environments_apis_revisions_debugsessions_list', value: 'organizations_environments_apis_revisions_debugsessions_list' },
        { label: 'organizations_apis_debugsessions_list', value: 'organizations_apis_debugsessions_list' }
    ]}
>
<TabItem value="organizations_environments_apis_revisions_debugsessions_get">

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
    <td>A unique ID for this DebugSession.</td>
</tr>
<tr>
    <td><CopyableCode code="count" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. The number of request to be traced. Min = 1, Max = 15, Default = 10.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The first transaction creation timestamp, recorded by UAP.</td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td>Optional. A conditional statement which is evaluated against the request message to determine if it should be traced. Syntax matches that of on API Proxy bundle flow Condition.</td>
</tr>
<tr>
    <td><CopyableCode code="timeout" /></td>
    <td><code>string (int64)</code></td>
    <td>Optional. The time in seconds after which this DebugSession should end. This value will override the value in query param, if both are provided.</td>
</tr>
<tr>
    <td><CopyableCode code="tracesize" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. The maximum number of bytes captured from the response payload. Min = 0, Max = 5120, Default = 5120.</td>
</tr>
<tr>
    <td><CopyableCode code="validity" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. The length of time, in seconds, that this debug session is valid, starting from when it's received in the control plane. Min = 1, Max = 15, Default = 10.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_environments_apis_revisions_debugsessions_list">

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
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>The debug session ID.</td>
</tr>
<tr>
    <td><CopyableCode code="timestampMs" /></td>
    <td><code>string (int64)</code></td>
    <td>The first transaction creation timestamp in millisecond, recorded by UAP.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_apis_debugsessions_list">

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
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>The debug session ID.</td>
</tr>
<tr>
    <td><CopyableCode code="apiProxyRevisionId" /></td>
    <td><code>string</code></td>
    <td>The revision ID of the deployed API proxy.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The first transaction creation timestamp in millisecond, recorded by UAP.</td>
</tr>
<tr>
    <td><CopyableCode code="environmentId" /></td>
    <td><code>string</code></td>
    <td>The environment ID of the deployed API proxy.</td>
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
    <td><a href="#organizations_environments_apis_revisions_debugsessions_get"><CopyableCode code="organizations_environments_apis_revisions_debugsessions_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-environments_id"><code>environments_id</code></a>, <a href="#parameter-apis_id"><code>apis_id</code></a>, <a href="#parameter-revisions_id"><code>revisions_id</code></a>, <a href="#parameter-debugsessions_id"><code>debugsessions_id</code></a></td>
    <td></td>
    <td>Retrieves a debug session.</td>
</tr>
<tr>
    <td><a href="#organizations_environments_apis_revisions_debugsessions_list"><CopyableCode code="organizations_environments_apis_revisions_debugsessions_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-environments_id"><code>environments_id</code></a>, <a href="#parameter-apis_id"><code>apis_id</code></a>, <a href="#parameter-revisions_id"><code>revisions_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists debug sessions that are currently active in the given API Proxy revision.</td>
</tr>
<tr>
    <td><a href="#organizations_apis_debugsessions_list"><CopyableCode code="organizations_apis_debugsessions_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-apis_id"><code>apis_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists debug sessions that are currently active in the given API Proxy.</td>
</tr>
<tr>
    <td><a href="#organizations_environments_apis_revisions_debugsessions_create"><CopyableCode code="organizations_environments_apis_revisions_debugsessions_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-environments_id"><code>environments_id</code></a>, <a href="#parameter-apis_id"><code>apis_id</code></a>, <a href="#parameter-revisions_id"><code>revisions_id</code></a></td>
    <td><a href="#parameter-timeout"><code>timeout</code></a></td>
    <td>Creates a debug session for a deployed API Proxy revision.</td>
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
<tr id="parameter-apis_id">
    <td><CopyableCode code="apis_id" /></td>
    <td><code>string</code></td>
    <td> (wire: apisId)</td>
</tr>
<tr id="parameter-debugsessions_id">
    <td><CopyableCode code="debugsessions_id" /></td>
    <td><code>string</code></td>
    <td> (wire: debugsessionsId)</td>
</tr>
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
<tr id="parameter-revisions_id">
    <td><CopyableCode code="revisions_id" /></td>
    <td><code>string</code></td>
    <td> (wire: revisionsId)</td>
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
<tr id="parameter-timeout">
    <td><CopyableCode code="timeout" /></td>
    <td><code>string (int64)</code></td>
    <td></td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="organizations_environments_apis_revisions_debugsessions_get"
    values={[
        { label: 'organizations_environments_apis_revisions_debugsessions_get', value: 'organizations_environments_apis_revisions_debugsessions_get' },
        { label: 'organizations_environments_apis_revisions_debugsessions_list', value: 'organizations_environments_apis_revisions_debugsessions_list' },
        { label: 'organizations_apis_debugsessions_list', value: 'organizations_apis_debugsessions_list' }
    ]}
>
<TabItem value="organizations_environments_apis_revisions_debugsessions_get">

Retrieves a debug session.

```sql
SELECT
name,
count,
createTime,
filter,
timeout,
tracesize,
validity
FROM google.apigee.debugsessions
WHERE organizations_id = '{{ organizations_id }}' -- required
AND environments_id = '{{ environments_id }}' -- required
AND apis_id = '{{ apis_id }}' -- required
AND revisions_id = '{{ revisions_id }}' -- required
AND debugsessions_id = '{{ debugsessions_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_environments_apis_revisions_debugsessions_list">

Lists debug sessions that are currently active in the given API Proxy revision.

```sql
SELECT
id,
timestampMs
FROM google.apigee.debugsessions
WHERE organizations_id = '{{ organizations_id }}' -- required
AND environments_id = '{{ environments_id }}' -- required
AND apis_id = '{{ apis_id }}' -- required
AND revisions_id = '{{ revisions_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="organizations_apis_debugsessions_list">

Lists debug sessions that are currently active in the given API Proxy.

```sql
SELECT
id,
apiProxyRevisionId,
createTime,
environmentId
FROM google.apigee.debugsessions
WHERE organizations_id = '{{ organizations_id }}' -- required
AND apis_id = '{{ apis_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="organizations_environments_apis_revisions_debugsessions_create"
    values={[
        { label: 'organizations_environments_apis_revisions_debugsessions_create', value: 'organizations_environments_apis_revisions_debugsessions_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="organizations_environments_apis_revisions_debugsessions_create">

Creates a debug session for a deployed API Proxy revision.

```sql
INSERT INTO google.apigee.debugsessions (
data__count,
data__filter,
data__name,
data__timeout,
data__tracesize,
data__validity,
organizations_id,
environments_id,
apis_id,
revisions_id,
timeout
)
SELECT 
{{ count }},
'{{ filter }}',
'{{ name }}',
'{{ timeout }}',
{{ tracesize }},
{{ validity }},
'{{ organizations_id }}',
'{{ environments_id }}',
'{{ apis_id }}',
'{{ revisions_id }}',
'{{ timeout }}'
RETURNING
name,
count,
createTime,
filter,
timeout,
tracesize,
validity
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: debugsessions
  props:
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the debugsessions resource.
    - name: environments_id
      value: "{{ environments_id }}"
      description: Required parameter for the debugsessions resource.
    - name: apis_id
      value: "{{ apis_id }}"
      description: Required parameter for the debugsessions resource.
    - name: revisions_id
      value: "{{ revisions_id }}"
      description: Required parameter for the debugsessions resource.
    - name: count
      value: {{ count }}
      description: |
        Optional. The number of request to be traced. Min = 1, Max = 15, Default = 10.
    - name: filter
      value: "{{ filter }}"
      description: |
        Optional. A conditional statement which is evaluated against the request message to determine if it should be traced. Syntax matches that of on API Proxy bundle flow Condition.
    - name: name
      value: "{{ name }}"
      description: |
        A unique ID for this DebugSession.
    - name: timeout
      value: "{{ timeout }}"
      description: |
        Optional. The time in seconds after which this DebugSession should end. This value will override the value in query param, if both are provided.
    - name: tracesize
      value: {{ tracesize }}
      description: |
        Optional. The maximum number of bytes captured from the response payload. Min = 0, Max = 5120, Default = 5120.
    - name: validity
      value: {{ validity }}
      description: |
        Optional. The length of time, in seconds, that this debug session is valid, starting from when it's received in the control plane. Min = 1, Max = 15, Default = 10.
    - name: timeout
      value: "{{ timeout }}"
`}</CodeBlock>

</TabItem>
</Tabs>
