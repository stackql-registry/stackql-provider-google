--- 
title: group_stats
hide_title: false
hide_table_of_contents: false
keywords:
  - group_stats
  - clouderrorreporting
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the group_stats resource in the google clouderrorreporting service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>group_stats</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="group_stats" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.clouderrorreporting.group_stats" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_group_stats_list"
    values={[
        { label: 'projects_locations_group_stats_list', value: 'projects_locations_group_stats_list' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="projects_locations_group_stats_list">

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
    <td><CopyableCode code="affectedServices" /></td>
    <td><code>array</code></td>
    <td>Service contexts with a non-zero error count for the given filter criteria. This list can be truncated if multiple services are affected. Refer to `num_affected_services` for the total count.</td>
</tr>
<tr>
    <td><CopyableCode code="affectedUsersCount" /></td>
    <td><code>string (int64)</code></td>
    <td>Approximate number of affected users in the given group that match the filter criteria. Users are distinguished by data in the ErrorContext of the individual error events, such as their login name or their remote IP address in case of HTTP requests. The number of affected users can be zero even if the number of errors is non-zero if no data was provided from which the affected user could be deduced. Users are counted based on data in the request context that was provided in the error report. If more users are implicitly affected, such as due to a crash of the whole service, this is not reflected here.</td>
</tr>
<tr>
    <td><CopyableCode code="count" /></td>
    <td><code>string (int64)</code></td>
    <td>Approximate total number of events in the given group that match the filter criteria.</td>
</tr>
<tr>
    <td><CopyableCode code="firstSeenTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Approximate first occurrence that was ever seen for this group and which matches the given filter criteria, ignoring the time_range that was specified in the request.</td>
</tr>
<tr>
    <td><CopyableCode code="group" /></td>
    <td><code>object</code></td>
    <td>Group data that is independent of the filter criteria. (id: ErrorGroup)</td>
</tr>
<tr>
    <td><CopyableCode code="lastSeenTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Approximate last occurrence that was ever seen for this group and which matches the given filter criteria, ignoring the time_range that was specified in the request.</td>
</tr>
<tr>
    <td><CopyableCode code="numAffectedServices" /></td>
    <td><code>integer (int32)</code></td>
    <td>The total number of services with a non-zero error count for the given filter criteria.</td>
</tr>
<tr>
    <td><CopyableCode code="representative" /></td>
    <td><code>object</code></td>
    <td>An arbitrary event that is chosen as representative for the whole group. The representative event is intended to be used as a quick preview for the whole group. Events in the group are usually sufficiently similar to each other such that showing an arbitrary representative provides insight into the characteristics of the group as a whole. (id: ErrorEvent)</td>
</tr>
<tr>
    <td><CopyableCode code="timedCounts" /></td>
    <td><code>array</code></td>
    <td>Approximate number of occurrences over time. Timed counts returned by ListGroups are guaranteed to be: - Inside the requested time interval - Non-overlapping, and - Ordered by ascending time.</td>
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
    <td><CopyableCode code="affectedServices" /></td>
    <td><code>array</code></td>
    <td>Service contexts with a non-zero error count for the given filter criteria. This list can be truncated if multiple services are affected. Refer to `num_affected_services` for the total count.</td>
</tr>
<tr>
    <td><CopyableCode code="affectedUsersCount" /></td>
    <td><code>string (int64)</code></td>
    <td>Approximate number of affected users in the given group that match the filter criteria. Users are distinguished by data in the ErrorContext of the individual error events, such as their login name or their remote IP address in case of HTTP requests. The number of affected users can be zero even if the number of errors is non-zero if no data was provided from which the affected user could be deduced. Users are counted based on data in the request context that was provided in the error report. If more users are implicitly affected, such as due to a crash of the whole service, this is not reflected here.</td>
</tr>
<tr>
    <td><CopyableCode code="count" /></td>
    <td><code>string (int64)</code></td>
    <td>Approximate total number of events in the given group that match the filter criteria.</td>
</tr>
<tr>
    <td><CopyableCode code="firstSeenTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Approximate first occurrence that was ever seen for this group and which matches the given filter criteria, ignoring the time_range that was specified in the request.</td>
</tr>
<tr>
    <td><CopyableCode code="group" /></td>
    <td><code>object</code></td>
    <td>Group data that is independent of the filter criteria. (id: ErrorGroup)</td>
</tr>
<tr>
    <td><CopyableCode code="lastSeenTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Approximate last occurrence that was ever seen for this group and which matches the given filter criteria, ignoring the time_range that was specified in the request.</td>
</tr>
<tr>
    <td><CopyableCode code="numAffectedServices" /></td>
    <td><code>integer (int32)</code></td>
    <td>The total number of services with a non-zero error count for the given filter criteria.</td>
</tr>
<tr>
    <td><CopyableCode code="representative" /></td>
    <td><code>object</code></td>
    <td>An arbitrary event that is chosen as representative for the whole group. The representative event is intended to be used as a quick preview for the whole group. Events in the group are usually sufficiently similar to each other such that showing an arbitrary representative provides insight into the characteristics of the group as a whole. (id: ErrorEvent)</td>
</tr>
<tr>
    <td><CopyableCode code="timedCounts" /></td>
    <td><code>array</code></td>
    <td>Approximate number of occurrences over time. Timed counts returned by ListGroups are guaranteed to be: - Inside the requested time interval - Non-overlapping, and - Ordered by ascending time.</td>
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
    <td><a href="#projects_locations_group_stats_list"><CopyableCode code="projects_locations_group_stats_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-alignment"><code>alignment</code></a>, <a href="#parameter-alignment_time"><code>alignment_time</code></a>, <a href="#parameter-group_id"><code>group_id</code></a>, <a href="#parameter-order"><code>order</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-service_filter.resource_type"><code>service_filter.resource_type</code></a>, <a href="#parameter-service_filter.service"><code>service_filter.service</code></a>, <a href="#parameter-service_filter.version"><code>service_filter.version</code></a>, <a href="#parameter-time_range.period"><code>time_range.period</code></a>, <a href="#parameter-timed_count_duration"><code>timed_count_duration</code></a></td>
    <td>Lists the specified groups.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-alignment"><code>alignment</code></a>, <a href="#parameter-alignment_time"><code>alignment_time</code></a>, <a href="#parameter-group_id"><code>group_id</code></a>, <a href="#parameter-order"><code>order</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-service_filter.resource_type"><code>service_filter.resource_type</code></a>, <a href="#parameter-service_filter.service"><code>service_filter.service</code></a>, <a href="#parameter-service_filter.version"><code>service_filter.version</code></a>, <a href="#parameter-time_range.period"><code>time_range.period</code></a>, <a href="#parameter-timed_count_duration"><code>timed_count_duration</code></a></td>
    <td>Lists the specified groups.</td>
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
<tr id="parameter-alignment">
    <td><CopyableCode code="alignment" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-alignment_time">
    <td><CopyableCode code="alignment_time" /></td>
    <td><code>string (google-datetime)</code></td>
    <td> (wire: alignmentTime)</td>
</tr>
<tr id="parameter-group_id">
    <td><CopyableCode code="group_id" /></td>
    <td><code>string</code></td>
    <td> (wire: groupId)</td>
</tr>
<tr id="parameter-order">
    <td><CopyableCode code="order" /></td>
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
<tr id="parameter-service_filter.resource_type">
    <td><CopyableCode code="service_filter.resource_type" /></td>
    <td><code>string</code></td>
    <td> (wire: serviceFilter.resourceType)</td>
</tr>
<tr id="parameter-service_filter.service">
    <td><CopyableCode code="service_filter.service" /></td>
    <td><code>string</code></td>
    <td> (wire: serviceFilter.service)</td>
</tr>
<tr id="parameter-service_filter.version">
    <td><CopyableCode code="service_filter.version" /></td>
    <td><code>string</code></td>
    <td> (wire: serviceFilter.version)</td>
</tr>
<tr id="parameter-time_range.period">
    <td><CopyableCode code="time_range.period" /></td>
    <td><code>string</code></td>
    <td> (wire: timeRange.period)</td>
</tr>
<tr id="parameter-timed_count_duration">
    <td><CopyableCode code="timed_count_duration" /></td>
    <td><code>string (google-duration)</code></td>
    <td> (wire: timedCountDuration)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_group_stats_list"
    values={[
        { label: 'projects_locations_group_stats_list', value: 'projects_locations_group_stats_list' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="projects_locations_group_stats_list">

Lists the specified groups.

```sql
SELECT
affectedServices,
affectedUsersCount,
count,
firstSeenTime,
group,
lastSeenTime,
numAffectedServices,
representative,
timedCounts
FROM google.clouderrorreporting.group_stats
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND alignment = '{{ alignment }}'
AND alignment_time = '{{ alignment_time }}'
AND group_id = '{{ group_id }}'
AND order = '{{ order }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND service_filter.resource_type = '{{ service_filter.resource_type }}'
AND service_filter.service = '{{ service_filter.service }}'
AND service_filter.version = '{{ service_filter.version }}'
AND time_range.period = '{{ time_range.period }}'
AND timed_count_duration = '{{ timed_count_duration }}'
;
```
</TabItem>
<TabItem value="list">

Lists the specified groups.

```sql
SELECT
affectedServices,
affectedUsersCount,
count,
firstSeenTime,
group,
lastSeenTime,
numAffectedServices,
representative,
timedCounts
FROM google.clouderrorreporting.group_stats
WHERE projectsId = '{{ projectsId }}' -- required
AND alignment = '{{ alignment }}'
AND alignment_time = '{{ alignment_time }}'
AND group_id = '{{ group_id }}'
AND order = '{{ order }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND service_filter.resource_type = '{{ service_filter.resource_type }}'
AND service_filter.service = '{{ service_filter.service }}'
AND service_filter.version = '{{ service_filter.version }}'
AND time_range.period = '{{ time_range.period }}'
AND timed_count_duration = '{{ timed_count_duration }}'
;
```
</TabItem>
</Tabs>
