--- 
title: access_summaries
hide_title: false
hide_table_of_contents: false
keywords:
  - access_summaries
  - agentidentity
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the access_summaries resource in the google agentidentity service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>access_summaries</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="access_summaries" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.agentidentity.access_summaries" /></td></tr>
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
    <td>Output only. Identifier. The resource name of the access summary.</td>
</tr>
<tr>
    <td><CopyableCode code="authProvider" /></td>
    <td><code>string</code></td>
    <td>Output only. The auth provider that this access summary is associated with.</td>
</tr>
<tr>
    <td><CopyableCode code="authProviderType" /></td>
    <td><code>string</code></td>
    <td>Output only. The auth provider type used to create this access summary. (AUTH_PROVIDER_TYPE_UNSPECIFIED, AUTH_PROVIDER_TYPE_THREE_LEGGED_OAUTH, AUTH_PROVIDER_TYPE_TWO_LEGGED_OAUTH, AUTH_PROVIDER_TYPE_API_KEY, AUTH_PROVIDER_TYPE_GEMINI_ENTERPRISE, AUTH_PROVIDER_TYPE_CROSS_APP_ACCESS, AUTH_PROVIDER_TYPE_CONNECTOR_REFERENCE)</td>
</tr>
<tr>
    <td><CopyableCode code="firstAccessTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The first time this user interacted with this workload, rounded to the previous hour.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels as key-value pairs.</td>
</tr>
<tr>
    <td><CopyableCode code="lastAccessTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The most recent time this user interacted with this workload, rounded to the previous hour.</td>
</tr>
<tr>
    <td><CopyableCode code="purgeTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when this access summary is permanently deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="scopes" /></td>
    <td><code>array</code></td>
    <td>Output only. All scopes that have been used by this user with this workload. The number of scopes is limited to 200.</td>
</tr>
<tr>
    <td><CopyableCode code="tokenUrl" /></td>
    <td><code>string</code></td>
    <td>Output only. The URL of the authentication server that was accessed.</td>
</tr>
<tr>
    <td><CopyableCode code="userId" /></td>
    <td><code>string</code></td>
    <td>Output only. The user ID provided by the workload application for this user. Not verified by Google.</td>
</tr>
<tr>
    <td><CopyableCode code="workloadId" /></td>
    <td><code>string</code></td>
    <td>Output only. The identity bound to the workload that this user interacted with to produce this access summary. Typically an agentic SPIFFE ID.</td>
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
    <td>Output only. Identifier. The resource name of the access summary.</td>
</tr>
<tr>
    <td><CopyableCode code="authProvider" /></td>
    <td><code>string</code></td>
    <td>Output only. The auth provider that this access summary is associated with.</td>
</tr>
<tr>
    <td><CopyableCode code="authProviderType" /></td>
    <td><code>string</code></td>
    <td>Output only. The auth provider type used to create this access summary. (AUTH_PROVIDER_TYPE_UNSPECIFIED, AUTH_PROVIDER_TYPE_THREE_LEGGED_OAUTH, AUTH_PROVIDER_TYPE_TWO_LEGGED_OAUTH, AUTH_PROVIDER_TYPE_API_KEY, AUTH_PROVIDER_TYPE_GEMINI_ENTERPRISE, AUTH_PROVIDER_TYPE_CROSS_APP_ACCESS, AUTH_PROVIDER_TYPE_CONNECTOR_REFERENCE)</td>
</tr>
<tr>
    <td><CopyableCode code="firstAccessTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The first time this user interacted with this workload, rounded to the previous hour.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels as key-value pairs.</td>
</tr>
<tr>
    <td><CopyableCode code="lastAccessTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The most recent time this user interacted with this workload, rounded to the previous hour.</td>
</tr>
<tr>
    <td><CopyableCode code="purgeTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when this access summary is permanently deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="scopes" /></td>
    <td><code>array</code></td>
    <td>Output only. All scopes that have been used by this user with this workload. The number of scopes is limited to 200.</td>
</tr>
<tr>
    <td><CopyableCode code="tokenUrl" /></td>
    <td><code>string</code></td>
    <td>Output only. The URL of the authentication server that was accessed.</td>
</tr>
<tr>
    <td><CopyableCode code="userId" /></td>
    <td><code>string</code></td>
    <td>Output only. The user ID provided by the workload application for this user. Not verified by Google.</td>
</tr>
<tr>
    <td><CopyableCode code="workloadId" /></td>
    <td><code>string</code></td>
    <td>Output only. The identity bound to the workload that this user interacted with to produce this access summary. Typically an agentic SPIFFE ID.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-access_summaries_id"><code>access_summaries_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single access summary.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists access summaries in a given project and location. Supported filters: - `workload_id`: Filter by the SPIFFE ID of the agent. Example: `workload_id="spiffe://example.com/ns/default/sa/my-agent"`</td>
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
<tr id="parameter-access_summaries_id">
    <td><CopyableCode code="access_summaries_id" /></td>
    <td><code>string</code></td>
    <td> (wire: accessSummariesId)</td>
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

Gets details of a single access summary.

```sql
SELECT
name,
authProvider,
authProviderType,
firstAccessTime,
labels,
lastAccessTime,
purgeTime,
scopes,
tokenUrl,
userId,
workloadId
FROM google.agentidentity.access_summaries
WHERE locations_id = '{{ locations_id }}' -- required
AND access_summaries_id = '{{ access_summaries_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists access summaries in a given project and location. Supported filters: - `workload_id`: Filter by the SPIFFE ID of the agent. Example: `workload_id="spiffe://example.com/ns/default/sa/my-agent"`

```sql
SELECT
name,
authProvider,
authProviderType,
firstAccessTime,
labels,
lastAccessTime,
purgeTime,
scopes,
tokenUrl,
userId,
workloadId
FROM google.agentidentity.access_summaries
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>
