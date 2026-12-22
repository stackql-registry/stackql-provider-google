--- 
title: saved_queries
hide_title: false
hide_table_of_contents: false
keywords:
  - saved_queries
  - logging
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the saved_queries resource in the google logging service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>saved_queries</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="saved_queries" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.logging.saved_queries" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="billing_accounts_locations_saved_queries_get"
    values={[
        { label: 'billing_accounts_locations_saved_queries_get', value: 'billing_accounts_locations_saved_queries_get' },
        { label: 'folders_locations_saved_queries_get', value: 'folders_locations_saved_queries_get' },
        { label: 'organizations_locations_saved_queries_get', value: 'organizations_locations_saved_queries_get' },
        { label: 'projects_locations_saved_queries_get', value: 'projects_locations_saved_queries_get' },
        { label: 'billing_accounts_locations_saved_queries_list', value: 'billing_accounts_locations_saved_queries_list' },
        { label: 'folders_locations_saved_queries_list', value: 'folders_locations_saved_queries_list' },
        { label: 'organizations_locations_saved_queries_list', value: 'organizations_locations_saved_queries_list' },
        { label: 'projects_locations_saved_queries_list', value: 'projects_locations_saved_queries_list' }
    ]}
>
<TabItem value="billing_accounts_locations_saved_queries_get">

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
    <td>Output only. Resource name of the saved query.In the format: "projects/[PROJECT_ID]/locations/[LOCATION_ID]/savedQueries/[QUERY_ID]" For a list of supported locations, see Supported Regions (https://docs.cloud.google.com/logging/docs/region-support#bucket-regions)After the saved query is created, the location cannot be changed.If the user doesn't provide a QUERY_ID, the system will generate an alphanumeric ID.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the saved query was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A human readable description of the saved query.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The user specified title for the SavedQuery.</td>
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
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the saved query was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="visibility" /></td>
    <td><code>string</code></td>
    <td>Required. The visibility status of this query, which determines its ownership. (VISIBILITY_UNSPECIFIED, PRIVATE, SHARED)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="folders_locations_saved_queries_get">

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
    <td>Output only. Resource name of the saved query.In the format: "projects/[PROJECT_ID]/locations/[LOCATION_ID]/savedQueries/[QUERY_ID]" For a list of supported locations, see Supported Regions (https://docs.cloud.google.com/logging/docs/region-support#bucket-regions)After the saved query is created, the location cannot be changed.If the user doesn't provide a QUERY_ID, the system will generate an alphanumeric ID.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the saved query was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A human readable description of the saved query.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The user specified title for the SavedQuery.</td>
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
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the saved query was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="visibility" /></td>
    <td><code>string</code></td>
    <td>Required. The visibility status of this query, which determines its ownership. (VISIBILITY_UNSPECIFIED, PRIVATE, SHARED)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_saved_queries_get">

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
    <td>Output only. Resource name of the saved query.In the format: "projects/[PROJECT_ID]/locations/[LOCATION_ID]/savedQueries/[QUERY_ID]" For a list of supported locations, see Supported Regions (https://docs.cloud.google.com/logging/docs/region-support#bucket-regions)After the saved query is created, the location cannot be changed.If the user doesn't provide a QUERY_ID, the system will generate an alphanumeric ID.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the saved query was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A human readable description of the saved query.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The user specified title for the SavedQuery.</td>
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
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the saved query was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="visibility" /></td>
    <td><code>string</code></td>
    <td>Required. The visibility status of this query, which determines its ownership. (VISIBILITY_UNSPECIFIED, PRIVATE, SHARED)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_saved_queries_get">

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
    <td>Output only. Resource name of the saved query.In the format: "projects/[PROJECT_ID]/locations/[LOCATION_ID]/savedQueries/[QUERY_ID]" For a list of supported locations, see Supported Regions (https://docs.cloud.google.com/logging/docs/region-support#bucket-regions)After the saved query is created, the location cannot be changed.If the user doesn't provide a QUERY_ID, the system will generate an alphanumeric ID.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the saved query was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A human readable description of the saved query.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The user specified title for the SavedQuery.</td>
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
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the saved query was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="visibility" /></td>
    <td><code>string</code></td>
    <td>Required. The visibility status of this query, which determines its ownership. (VISIBILITY_UNSPECIFIED, PRIVATE, SHARED)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="billing_accounts_locations_saved_queries_list">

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
    <td>Output only. Resource name of the saved query.In the format: "projects/[PROJECT_ID]/locations/[LOCATION_ID]/savedQueries/[QUERY_ID]" For a list of supported locations, see Supported Regions (https://docs.cloud.google.com/logging/docs/region-support#bucket-regions)After the saved query is created, the location cannot be changed.If the user doesn't provide a QUERY_ID, the system will generate an alphanumeric ID.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the saved query was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A human readable description of the saved query.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The user specified title for the SavedQuery.</td>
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
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the saved query was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="visibility" /></td>
    <td><code>string</code></td>
    <td>Required. The visibility status of this query, which determines its ownership. (VISIBILITY_UNSPECIFIED, PRIVATE, SHARED)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="folders_locations_saved_queries_list">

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
    <td>Output only. Resource name of the saved query.In the format: "projects/[PROJECT_ID]/locations/[LOCATION_ID]/savedQueries/[QUERY_ID]" For a list of supported locations, see Supported Regions (https://docs.cloud.google.com/logging/docs/region-support#bucket-regions)After the saved query is created, the location cannot be changed.If the user doesn't provide a QUERY_ID, the system will generate an alphanumeric ID.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the saved query was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A human readable description of the saved query.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The user specified title for the SavedQuery.</td>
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
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the saved query was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="visibility" /></td>
    <td><code>string</code></td>
    <td>Required. The visibility status of this query, which determines its ownership. (VISIBILITY_UNSPECIFIED, PRIVATE, SHARED)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_saved_queries_list">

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
    <td>Output only. Resource name of the saved query.In the format: "projects/[PROJECT_ID]/locations/[LOCATION_ID]/savedQueries/[QUERY_ID]" For a list of supported locations, see Supported Regions (https://docs.cloud.google.com/logging/docs/region-support#bucket-regions)After the saved query is created, the location cannot be changed.If the user doesn't provide a QUERY_ID, the system will generate an alphanumeric ID.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the saved query was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A human readable description of the saved query.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The user specified title for the SavedQuery.</td>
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
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the saved query was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="visibility" /></td>
    <td><code>string</code></td>
    <td>Required. The visibility status of this query, which determines its ownership. (VISIBILITY_UNSPECIFIED, PRIVATE, SHARED)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_saved_queries_list">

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
    <td>Output only. Resource name of the saved query.In the format: "projects/[PROJECT_ID]/locations/[LOCATION_ID]/savedQueries/[QUERY_ID]" For a list of supported locations, see Supported Regions (https://docs.cloud.google.com/logging/docs/region-support#bucket-regions)After the saved query is created, the location cannot be changed.If the user doesn't provide a QUERY_ID, the system will generate an alphanumeric ID.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the saved query was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A human readable description of the saved query.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The user specified title for the SavedQuery.</td>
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
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the saved query was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="visibility" /></td>
    <td><code>string</code></td>
    <td>Required. The visibility status of this query, which determines its ownership. (VISIBILITY_UNSPECIFIED, PRIVATE, SHARED)</td>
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
    <td><a href="#billing_accounts_locations_saved_queries_get"><CopyableCode code="billing_accounts_locations_saved_queries_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-billing_accounts_id"><code>billing_accounts_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-saved_queries_id"><code>saved_queries_id</code></a></td>
    <td></td>
    <td>Returns all data associated with the requested query.</td>
</tr>
<tr>
    <td><a href="#folders_locations_saved_queries_get"><CopyableCode code="folders_locations_saved_queries_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-saved_queries_id"><code>saved_queries_id</code></a></td>
    <td></td>
    <td>Returns all data associated with the requested query.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_saved_queries_get"><CopyableCode code="organizations_locations_saved_queries_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-saved_queries_id"><code>saved_queries_id</code></a></td>
    <td></td>
    <td>Returns all data associated with the requested query.</td>
</tr>
<tr>
    <td><a href="#projects_locations_saved_queries_get"><CopyableCode code="projects_locations_saved_queries_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-saved_queries_id"><code>saved_queries_id</code></a></td>
    <td></td>
    <td>Returns all data associated with the requested query.</td>
</tr>
<tr>
    <td><a href="#billing_accounts_locations_saved_queries_list"><CopyableCode code="billing_accounts_locations_saved_queries_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-billing_accounts_id"><code>billing_accounts_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the SavedQueries that were created by the user making the request.</td>
</tr>
<tr>
    <td><a href="#folders_locations_saved_queries_list"><CopyableCode code="folders_locations_saved_queries_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the SavedQueries that were created by the user making the request.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_saved_queries_list"><CopyableCode code="organizations_locations_saved_queries_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the SavedQueries that were created by the user making the request.</td>
</tr>
<tr>
    <td><a href="#projects_locations_saved_queries_list"><CopyableCode code="projects_locations_saved_queries_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the SavedQueries that were created by the user making the request.</td>
</tr>
<tr>
    <td><a href="#billing_accounts_locations_saved_queries_create"><CopyableCode code="billing_accounts_locations_saved_queries_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-billing_accounts_id"><code>billing_accounts_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-saved_query_id"><code>saved_query_id</code></a></td>
    <td>Creates a new SavedQuery for the user making the request.</td>
</tr>
<tr>
    <td><a href="#folders_locations_saved_queries_create"><CopyableCode code="folders_locations_saved_queries_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-saved_query_id"><code>saved_query_id</code></a></td>
    <td>Creates a new SavedQuery for the user making the request.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_saved_queries_create"><CopyableCode code="organizations_locations_saved_queries_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-saved_query_id"><code>saved_query_id</code></a></td>
    <td>Creates a new SavedQuery for the user making the request.</td>
</tr>
<tr>
    <td><a href="#projects_locations_saved_queries_create"><CopyableCode code="projects_locations_saved_queries_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-saved_query_id"><code>saved_query_id</code></a></td>
    <td>Creates a new SavedQuery for the user making the request.</td>
</tr>
<tr>
    <td><a href="#billing_accounts_locations_saved_queries_patch"><CopyableCode code="billing_accounts_locations_saved_queries_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-billing_accounts_id"><code>billing_accounts_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-saved_queries_id"><code>saved_queries_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates an existing SavedQuery.</td>
</tr>
<tr>
    <td><a href="#folders_locations_saved_queries_patch"><CopyableCode code="folders_locations_saved_queries_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-saved_queries_id"><code>saved_queries_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates an existing SavedQuery.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_saved_queries_patch"><CopyableCode code="organizations_locations_saved_queries_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-saved_queries_id"><code>saved_queries_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates an existing SavedQuery.</td>
</tr>
<tr>
    <td><a href="#projects_locations_saved_queries_patch"><CopyableCode code="projects_locations_saved_queries_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-saved_queries_id"><code>saved_queries_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates an existing SavedQuery.</td>
</tr>
<tr>
    <td><a href="#billing_accounts_locations_saved_queries_delete"><CopyableCode code="billing_accounts_locations_saved_queries_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-billing_accounts_id"><code>billing_accounts_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-saved_queries_id"><code>saved_queries_id</code></a></td>
    <td></td>
    <td>Deletes an existing SavedQuery that was created by the user making the request.</td>
</tr>
<tr>
    <td><a href="#folders_locations_saved_queries_delete"><CopyableCode code="folders_locations_saved_queries_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-saved_queries_id"><code>saved_queries_id</code></a></td>
    <td></td>
    <td>Deletes an existing SavedQuery that was created by the user making the request.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_saved_queries_delete"><CopyableCode code="organizations_locations_saved_queries_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-saved_queries_id"><code>saved_queries_id</code></a></td>
    <td></td>
    <td>Deletes an existing SavedQuery that was created by the user making the request.</td>
</tr>
<tr>
    <td><a href="#projects_locations_saved_queries_delete"><CopyableCode code="projects_locations_saved_queries_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-saved_queries_id"><code>saved_queries_id</code></a></td>
    <td></td>
    <td>Deletes an existing SavedQuery that was created by the user making the request.</td>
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
<tr id="parameter-saved_queries_id">
    <td><CopyableCode code="saved_queries_id" /></td>
    <td><code>string</code></td>
    <td> (wire: savedQueriesId)</td>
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
<tr id="parameter-saved_query_id">
    <td><CopyableCode code="saved_query_id" /></td>
    <td><code>string</code></td>
    <td> (wire: savedQueryId)</td>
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
    defaultValue="billing_accounts_locations_saved_queries_get"
    values={[
        { label: 'billing_accounts_locations_saved_queries_get', value: 'billing_accounts_locations_saved_queries_get' },
        { label: 'folders_locations_saved_queries_get', value: 'folders_locations_saved_queries_get' },
        { label: 'organizations_locations_saved_queries_get', value: 'organizations_locations_saved_queries_get' },
        { label: 'projects_locations_saved_queries_get', value: 'projects_locations_saved_queries_get' },
        { label: 'billing_accounts_locations_saved_queries_list', value: 'billing_accounts_locations_saved_queries_list' },
        { label: 'folders_locations_saved_queries_list', value: 'folders_locations_saved_queries_list' },
        { label: 'organizations_locations_saved_queries_list', value: 'organizations_locations_saved_queries_list' },
        { label: 'projects_locations_saved_queries_list', value: 'projects_locations_saved_queries_list' }
    ]}
>
<TabItem value="billing_accounts_locations_saved_queries_get">

Returns all data associated with the requested query.

```sql
SELECT
name,
createTime,
description,
displayName,
loggingQuery,
opsAnalyticsQuery,
updateTime,
visibility
FROM google.logging.saved_queries
WHERE billing_accounts_id = '{{ billing_accounts_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND saved_queries_id = '{{ saved_queries_id }}' -- required
;
```
</TabItem>
<TabItem value="folders_locations_saved_queries_get">

Returns all data associated with the requested query.

```sql
SELECT
name,
createTime,
description,
displayName,
loggingQuery,
opsAnalyticsQuery,
updateTime,
visibility
FROM google.logging.saved_queries
WHERE folders_id = '{{ folders_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND saved_queries_id = '{{ saved_queries_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_locations_saved_queries_get">

Returns all data associated with the requested query.

```sql
SELECT
name,
createTime,
description,
displayName,
loggingQuery,
opsAnalyticsQuery,
updateTime,
visibility
FROM google.logging.saved_queries
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND saved_queries_id = '{{ saved_queries_id }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_saved_queries_get">

Returns all data associated with the requested query.

```sql
SELECT
name,
createTime,
description,
displayName,
loggingQuery,
opsAnalyticsQuery,
updateTime,
visibility
FROM google.logging.saved_queries
WHERE projects_id = '{{ projects_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND saved_queries_id = '{{ saved_queries_id }}' -- required
;
```
</TabItem>
<TabItem value="billing_accounts_locations_saved_queries_list">

Lists the SavedQueries that were created by the user making the request.

```sql
SELECT
name,
createTime,
description,
displayName,
loggingQuery,
opsAnalyticsQuery,
updateTime,
visibility
FROM google.logging.saved_queries
WHERE billing_accounts_id = '{{ billing_accounts_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="folders_locations_saved_queries_list">

Lists the SavedQueries that were created by the user making the request.

```sql
SELECT
name,
createTime,
description,
displayName,
loggingQuery,
opsAnalyticsQuery,
updateTime,
visibility
FROM google.logging.saved_queries
WHERE folders_id = '{{ folders_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="organizations_locations_saved_queries_list">

Lists the SavedQueries that were created by the user making the request.

```sql
SELECT
name,
createTime,
description,
displayName,
loggingQuery,
opsAnalyticsQuery,
updateTime,
visibility
FROM google.logging.saved_queries
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_locations_saved_queries_list">

Lists the SavedQueries that were created by the user making the request.

```sql
SELECT
name,
createTime,
description,
displayName,
loggingQuery,
opsAnalyticsQuery,
updateTime,
visibility
FROM google.logging.saved_queries
WHERE projects_id = '{{ projects_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="billing_accounts_locations_saved_queries_create"
    values={[
        { label: 'billing_accounts_locations_saved_queries_create', value: 'billing_accounts_locations_saved_queries_create' },
        { label: 'folders_locations_saved_queries_create', value: 'folders_locations_saved_queries_create' },
        { label: 'organizations_locations_saved_queries_create', value: 'organizations_locations_saved_queries_create' },
        { label: 'projects_locations_saved_queries_create', value: 'projects_locations_saved_queries_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="billing_accounts_locations_saved_queries_create">

Creates a new SavedQuery for the user making the request.

```sql
INSERT INTO google.logging.saved_queries (
data__description,
data__displayName,
data__loggingQuery,
data__opsAnalyticsQuery,
data__visibility,
billing_accounts_id,
locations_id,
saved_query_id
)
SELECT 
'{{ description }}',
'{{ displayName }}',
'{{ loggingQuery }}',
'{{ opsAnalyticsQuery }}',
'{{ visibility }}',
'{{ billing_accounts_id }}',
'{{ locations_id }}',
'{{ saved_query_id }}'
RETURNING
name,
createTime,
description,
displayName,
loggingQuery,
opsAnalyticsQuery,
updateTime,
visibility
;
```
</TabItem>
<TabItem value="folders_locations_saved_queries_create">

Creates a new SavedQuery for the user making the request.

```sql
INSERT INTO google.logging.saved_queries (
data__description,
data__displayName,
data__loggingQuery,
data__opsAnalyticsQuery,
data__visibility,
folders_id,
locations_id,
saved_query_id
)
SELECT 
'{{ description }}',
'{{ displayName }}',
'{{ loggingQuery }}',
'{{ opsAnalyticsQuery }}',
'{{ visibility }}',
'{{ folders_id }}',
'{{ locations_id }}',
'{{ saved_query_id }}'
RETURNING
name,
createTime,
description,
displayName,
loggingQuery,
opsAnalyticsQuery,
updateTime,
visibility
;
```
</TabItem>
<TabItem value="organizations_locations_saved_queries_create">

Creates a new SavedQuery for the user making the request.

```sql
INSERT INTO google.logging.saved_queries (
data__description,
data__displayName,
data__loggingQuery,
data__opsAnalyticsQuery,
data__visibility,
organizations_id,
locations_id,
saved_query_id
)
SELECT 
'{{ description }}',
'{{ displayName }}',
'{{ loggingQuery }}',
'{{ opsAnalyticsQuery }}',
'{{ visibility }}',
'{{ organizations_id }}',
'{{ locations_id }}',
'{{ saved_query_id }}'
RETURNING
name,
createTime,
description,
displayName,
loggingQuery,
opsAnalyticsQuery,
updateTime,
visibility
;
```
</TabItem>
<TabItem value="projects_locations_saved_queries_create">

Creates a new SavedQuery for the user making the request.

```sql
INSERT INTO google.logging.saved_queries (
data__description,
data__displayName,
data__loggingQuery,
data__opsAnalyticsQuery,
data__visibility,
projects_id,
locations_id,
saved_query_id
)
SELECT 
'{{ description }}',
'{{ displayName }}',
'{{ loggingQuery }}',
'{{ opsAnalyticsQuery }}',
'{{ visibility }}',
'{{ projects_id }}',
'{{ locations_id }}',
'{{ saved_query_id }}'
RETURNING
name,
createTime,
description,
displayName,
loggingQuery,
opsAnalyticsQuery,
updateTime,
visibility
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: saved_queries
  props:
    - name: billing_accounts_id
      value: "{{ billing_accounts_id }}"
      description: Required parameter for the saved_queries resource.
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the saved_queries resource.
    - name: folders_id
      value: "{{ folders_id }}"
      description: Required parameter for the saved_queries resource.
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the saved_queries resource.
    - name: projects_id
      value: "{{ projects_id }}"
      description: Required parameter for the saved_queries resource.
    - name: description
      value: "{{ description }}"
      description: |
        Optional. A human readable description of the saved query.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Required. The user specified title for the SavedQuery.
    - name: loggingQuery
      description: |
        Logging query that can be executed in Logs Explorer or via Logging API.
      value:
        filter: "{{ filter }}"
        summaryFieldEnd: {{ summaryFieldEnd }}
        summaryFieldStart: {{ summaryFieldStart }}
        summaryFields:
          - field: "{{ field }}"
    - name: opsAnalyticsQuery
      description: |
        Analytics query that can be executed in Log Analytics.
      value:
        queryBuilder:
          fieldSources:
            - aliasRef: "{{ aliasRef }}"
              columnType: "{{ columnType }}"
              field: "{{ field }}"
              isJson: {{ isJson }}
              parentPath: "{{ parentPath }}"
              projectedField:
                alias: "{{ alias }}"
                cast: "{{ cast }}"
                field: "{{ field }}"
                operation: "{{ operation }}"
                regexExtraction: "{{ regexExtraction }}"
                sqlAggregationFunction:
                  parameters: "{{ parameters }}"
                  type: "{{ type }}"
                truncationGranularity: "{{ truncationGranularity }}"
                virtualField:
                  underlyingFieldSources: "{{ underlyingFieldSources }}"
                  virtualFieldType: "{{ virtualFieldType }}"
          filter:
            childPredicates:
              - childPredicates: "{{ childPredicates }}"
                leafPredicate:
                  comparator: "{{ comparator }}"
                  fieldSource: "{{ fieldSource }}"
                  fieldSourceValue: "{{ fieldSourceValue }}"
                  isNegation: {{ isNegation }}
                  literalValue: "{{ literalValue }}"
                operatorType: "{{ operatorType }}"
            leafPredicate:
              comparator: "{{ comparator }}"
              fieldSource:
                aliasRef: "{{ aliasRef }}"
                columnType: "{{ columnType }}"
                field: "{{ field }}"
                isJson: {{ isJson }}
                parentPath: "{{ parentPath }}"
                projectedField: "{{ projectedField }}"
              fieldSourceValue:
                aliasRef: "{{ aliasRef }}"
                columnType: "{{ columnType }}"
                field: "{{ field }}"
                isJson: {{ isJson }}
                parentPath: "{{ parentPath }}"
                projectedField: "{{ projectedField }}"
              isNegation: {{ isNegation }}
              literalValue: "{{ literalValue }}"
            operatorType: "{{ operatorType }}"
          limit: "{{ limit }}"
          orderBys:
            - fieldSource:
                aliasRef: "{{ aliasRef }}"
                columnType: "{{ columnType }}"
                field: "{{ field }}"
                isJson: {{ isJson }}
                parentPath: "{{ parentPath }}"
                projectedField:
                  alias: "{{ alias }}"
                  cast: "{{ cast }}"
                  field: "{{ field }}"
                  operation: "{{ operation }}"
                  regexExtraction: "{{ regexExtraction }}"
                  sqlAggregationFunction: "{{ sqlAggregationFunction }}"
                  truncationGranularity: "{{ truncationGranularity }}"
                  virtualField: "{{ virtualField }}"
              sortOrderDirection: "{{ sortOrderDirection }}"
          resourceNames:
            - "{{ resourceNames }}"
          searchTerm: "{{ searchTerm }}"
        sqlQueryText: "{{ sqlQueryText }}"
    - name: visibility
      value: "{{ visibility }}"
      description: |
        Required. The visibility status of this query, which determines its ownership.
      valid_values: ['VISIBILITY_UNSPECIFIED', 'PRIVATE', 'SHARED']
    - name: saved_query_id
      value: "{{ saved_query_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="billing_accounts_locations_saved_queries_patch"
    values={[
        { label: 'billing_accounts_locations_saved_queries_patch', value: 'billing_accounts_locations_saved_queries_patch' },
        { label: 'folders_locations_saved_queries_patch', value: 'folders_locations_saved_queries_patch' },
        { label: 'organizations_locations_saved_queries_patch', value: 'organizations_locations_saved_queries_patch' },
        { label: 'projects_locations_saved_queries_patch', value: 'projects_locations_saved_queries_patch' }
    ]}
>
<TabItem value="billing_accounts_locations_saved_queries_patch">

Updates an existing SavedQuery.

```sql
UPDATE google.logging.saved_queries
SET 
data__description = '{{ description }}',
data__displayName = '{{ displayName }}',
data__loggingQuery = '{{ loggingQuery }}',
data__opsAnalyticsQuery = '{{ opsAnalyticsQuery }}',
data__visibility = '{{ visibility }}'
WHERE 
billing_accounts_id = '{{ billing_accounts_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND saved_queries_id = '{{ saved_queries_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
createTime,
description,
displayName,
loggingQuery,
opsAnalyticsQuery,
updateTime,
visibility;
```
</TabItem>
<TabItem value="folders_locations_saved_queries_patch">

Updates an existing SavedQuery.

```sql
UPDATE google.logging.saved_queries
SET 
data__description = '{{ description }}',
data__displayName = '{{ displayName }}',
data__loggingQuery = '{{ loggingQuery }}',
data__opsAnalyticsQuery = '{{ opsAnalyticsQuery }}',
data__visibility = '{{ visibility }}'
WHERE 
folders_id = '{{ folders_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND saved_queries_id = '{{ saved_queries_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
createTime,
description,
displayName,
loggingQuery,
opsAnalyticsQuery,
updateTime,
visibility;
```
</TabItem>
<TabItem value="organizations_locations_saved_queries_patch">

Updates an existing SavedQuery.

```sql
UPDATE google.logging.saved_queries
SET 
data__description = '{{ description }}',
data__displayName = '{{ displayName }}',
data__loggingQuery = '{{ loggingQuery }}',
data__opsAnalyticsQuery = '{{ opsAnalyticsQuery }}',
data__visibility = '{{ visibility }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND saved_queries_id = '{{ saved_queries_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
createTime,
description,
displayName,
loggingQuery,
opsAnalyticsQuery,
updateTime,
visibility;
```
</TabItem>
<TabItem value="projects_locations_saved_queries_patch">

Updates an existing SavedQuery.

```sql
UPDATE google.logging.saved_queries
SET 
data__description = '{{ description }}',
data__displayName = '{{ displayName }}',
data__loggingQuery = '{{ loggingQuery }}',
data__opsAnalyticsQuery = '{{ opsAnalyticsQuery }}',
data__visibility = '{{ visibility }}'
WHERE 
projects_id = '{{ projects_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND saved_queries_id = '{{ saved_queries_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
createTime,
description,
displayName,
loggingQuery,
opsAnalyticsQuery,
updateTime,
visibility;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="billing_accounts_locations_saved_queries_delete"
    values={[
        { label: 'billing_accounts_locations_saved_queries_delete', value: 'billing_accounts_locations_saved_queries_delete' },
        { label: 'folders_locations_saved_queries_delete', value: 'folders_locations_saved_queries_delete' },
        { label: 'organizations_locations_saved_queries_delete', value: 'organizations_locations_saved_queries_delete' },
        { label: 'projects_locations_saved_queries_delete', value: 'projects_locations_saved_queries_delete' }
    ]}
>
<TabItem value="billing_accounts_locations_saved_queries_delete">

Deletes an existing SavedQuery that was created by the user making the request.

```sql
DELETE FROM google.logging.saved_queries
WHERE billing_accounts_id = '{{ billing_accounts_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND saved_queries_id = '{{ saved_queries_id }}' --required
;
```
</TabItem>
<TabItem value="folders_locations_saved_queries_delete">

Deletes an existing SavedQuery that was created by the user making the request.

```sql
DELETE FROM google.logging.saved_queries
WHERE folders_id = '{{ folders_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND saved_queries_id = '{{ saved_queries_id }}' --required
;
```
</TabItem>
<TabItem value="organizations_locations_saved_queries_delete">

Deletes an existing SavedQuery that was created by the user making the request.

```sql
DELETE FROM google.logging.saved_queries
WHERE organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND saved_queries_id = '{{ saved_queries_id }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_saved_queries_delete">

Deletes an existing SavedQuery that was created by the user making the request.

```sql
DELETE FROM google.logging.saved_queries
WHERE projects_id = '{{ projects_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND saved_queries_id = '{{ saved_queries_id }}' --required
;
```
</TabItem>
</Tabs>
