--- 
title: recent_queries
hide_title: false
hide_table_of_contents: false
keywords:
  - recent_queries
  - logging
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the recent_queries resource in the google logging service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>recent_queries</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="recent_queries" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.logging.recent_queries" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="billing_accounts_locations_recent_queries_list"
    values={[
        { label: 'billing_accounts_locations_recent_queries_list', value: 'billing_accounts_locations_recent_queries_list' },
        { label: 'folders_locations_recent_queries_list', value: 'folders_locations_recent_queries_list' },
        { label: 'organizations_locations_recent_queries_list', value: 'organizations_locations_recent_queries_list' },
        { label: 'projects_locations_recent_queries_list', value: 'projects_locations_recent_queries_list' }
    ]}
>
<TabItem value="billing_accounts_locations_recent_queries_list">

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
    <td>Output only. Resource name of the recent query.In the format: "projects/[PROJECT_ID]/locations/[LOCATION_ID]/recentQueries/[QUERY_ID]" For a list of supported locations, see Supported Regions (https://docs.cloud.google.com/logging/docs/region-support)The QUERY_ID is a system generated alphanumeric ID.</td>
</tr>
<tr>
    <td><CopyableCode code="lastRunTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when this query was last run.</td>
</tr>
<tr>
    <td><CopyableCode code="loggingQuery" /></td>
    <td><code>object</code></td>
    <td>Logging query that can be executed in Logs Explorer or via Logging API. (id: LoggingQuery)</td>
</tr>
<tr>
    <td><CopyableCode code="opsAnalyticsQuery" /></td>
    <td><code>object</code></td>
    <td>Analytics query that can be executed in Log Analytics. (id: OpsAnalyticsQuery)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="folders_locations_recent_queries_list">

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
    <td>Output only. Resource name of the recent query.In the format: "projects/[PROJECT_ID]/locations/[LOCATION_ID]/recentQueries/[QUERY_ID]" For a list of supported locations, see Supported Regions (https://docs.cloud.google.com/logging/docs/region-support)The QUERY_ID is a system generated alphanumeric ID.</td>
</tr>
<tr>
    <td><CopyableCode code="lastRunTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when this query was last run.</td>
</tr>
<tr>
    <td><CopyableCode code="loggingQuery" /></td>
    <td><code>object</code></td>
    <td>Logging query that can be executed in Logs Explorer or via Logging API. (id: LoggingQuery)</td>
</tr>
<tr>
    <td><CopyableCode code="opsAnalyticsQuery" /></td>
    <td><code>object</code></td>
    <td>Analytics query that can be executed in Log Analytics. (id: OpsAnalyticsQuery)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_recent_queries_list">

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
    <td>Output only. Resource name of the recent query.In the format: "projects/[PROJECT_ID]/locations/[LOCATION_ID]/recentQueries/[QUERY_ID]" For a list of supported locations, see Supported Regions (https://docs.cloud.google.com/logging/docs/region-support)The QUERY_ID is a system generated alphanumeric ID.</td>
</tr>
<tr>
    <td><CopyableCode code="lastRunTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when this query was last run.</td>
</tr>
<tr>
    <td><CopyableCode code="loggingQuery" /></td>
    <td><code>object</code></td>
    <td>Logging query that can be executed in Logs Explorer or via Logging API. (id: LoggingQuery)</td>
</tr>
<tr>
    <td><CopyableCode code="opsAnalyticsQuery" /></td>
    <td><code>object</code></td>
    <td>Analytics query that can be executed in Log Analytics. (id: OpsAnalyticsQuery)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_recent_queries_list">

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
    <td>Output only. Resource name of the recent query.In the format: "projects/[PROJECT_ID]/locations/[LOCATION_ID]/recentQueries/[QUERY_ID]" For a list of supported locations, see Supported Regions (https://docs.cloud.google.com/logging/docs/region-support)The QUERY_ID is a system generated alphanumeric ID.</td>
</tr>
<tr>
    <td><CopyableCode code="lastRunTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when this query was last run.</td>
</tr>
<tr>
    <td><CopyableCode code="loggingQuery" /></td>
    <td><code>object</code></td>
    <td>Logging query that can be executed in Logs Explorer or via Logging API. (id: LoggingQuery)</td>
</tr>
<tr>
    <td><CopyableCode code="opsAnalyticsQuery" /></td>
    <td><code>object</code></td>
    <td>Analytics query that can be executed in Log Analytics. (id: OpsAnalyticsQuery)</td>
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
    <td><a href="#billing_accounts_locations_recent_queries_list"><CopyableCode code="billing_accounts_locations_recent_queries_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-billing_accounts_id"><code>billing_accounts_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the RecentQueries that were created by the user making the request.</td>
</tr>
<tr>
    <td><a href="#folders_locations_recent_queries_list"><CopyableCode code="folders_locations_recent_queries_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the RecentQueries that were created by the user making the request.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_recent_queries_list"><CopyableCode code="organizations_locations_recent_queries_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the RecentQueries that were created by the user making the request.</td>
</tr>
<tr>
    <td><a href="#projects_locations_recent_queries_list"><CopyableCode code="projects_locations_recent_queries_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the RecentQueries that were created by the user making the request.</td>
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
<tr id="parameter-billing_accounts_id">
    <td><CopyableCode code="billing_accounts_id" /></td>
    <td><code>string</code></td>
    <td> (wire: billingAccountsId)</td>
</tr>
<tr id="parameter-folders_id">
    <td><CopyableCode code="folders_id" /></td>
    <td><code>string</code></td>
    <td> (wire: foldersId)</td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-projects_id">
    <td><CopyableCode code="projects_id" /></td>
    <td><code>string</code></td>
    <td> (wire: projectsId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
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
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="billing_accounts_locations_recent_queries_list"
    values={[
        { label: 'billing_accounts_locations_recent_queries_list', value: 'billing_accounts_locations_recent_queries_list' },
        { label: 'folders_locations_recent_queries_list', value: 'folders_locations_recent_queries_list' },
        { label: 'organizations_locations_recent_queries_list', value: 'organizations_locations_recent_queries_list' },
        { label: 'projects_locations_recent_queries_list', value: 'projects_locations_recent_queries_list' }
    ]}
>
<TabItem value="billing_accounts_locations_recent_queries_list">

Lists the RecentQueries that were created by the user making the request.

```sql
SELECT
name,
lastRunTime,
loggingQuery,
opsAnalyticsQuery
FROM google.logging.recent_queries
WHERE billing_accounts_id = '{{ billing_accounts_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="folders_locations_recent_queries_list">

Lists the RecentQueries that were created by the user making the request.

```sql
SELECT
name,
lastRunTime,
loggingQuery,
opsAnalyticsQuery
FROM google.logging.recent_queries
WHERE folders_id = '{{ folders_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="organizations_locations_recent_queries_list">

Lists the RecentQueries that were created by the user making the request.

```sql
SELECT
name,
lastRunTime,
loggingQuery,
opsAnalyticsQuery
FROM google.logging.recent_queries
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_locations_recent_queries_list">

Lists the RecentQueries that were created by the user making the request.

```sql
SELECT
name,
lastRunTime,
loggingQuery,
opsAnalyticsQuery
FROM google.logging.recent_queries
WHERE projects_id = '{{ projects_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>
