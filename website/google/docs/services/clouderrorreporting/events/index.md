--- 
title: events
hide_title: false
hide_table_of_contents: false
keywords:
  - events
  - clouderrorreporting
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the events resource in the google clouderrorreporting service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>events</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="events" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.clouderrorreporting.events" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_events_list"
    values={[
        { label: 'projects_locations_events_list', value: 'projects_locations_events_list' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="projects_locations_events_list">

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
    <td><CopyableCode code="context" /></td>
    <td><code>object</code></td>
    <td>Data about the context in which the error occurred. (id: ErrorContext)</td>
</tr>
<tr>
    <td><CopyableCode code="eventTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Time when the event occurred as provided in the error report. If the report did not contain a timestamp, the time the error was received by the Error Reporting system is used.</td>
</tr>
<tr>
    <td><CopyableCode code="message" /></td>
    <td><code>string</code></td>
    <td>The stack trace that was reported or logged by the service.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceContext" /></td>
    <td><code>object</code></td>
    <td>The `ServiceContext` for which this error was reported. (id: ServiceContext)</td>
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
    <td><CopyableCode code="context" /></td>
    <td><code>object</code></td>
    <td>Data about the context in which the error occurred. (id: ErrorContext)</td>
</tr>
<tr>
    <td><CopyableCode code="eventTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Time when the event occurred as provided in the error report. If the report did not contain a timestamp, the time the error was received by the Error Reporting system is used.</td>
</tr>
<tr>
    <td><CopyableCode code="message" /></td>
    <td><code>string</code></td>
    <td>The stack trace that was reported or logged by the service.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceContext" /></td>
    <td><code>object</code></td>
    <td>The `ServiceContext` for which this error was reported. (id: ServiceContext)</td>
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
    <td><a href="#projects_locations_events_list"><CopyableCode code="projects_locations_events_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-group_id"><code>group_id</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-service_filter.resource_type"><code>service_filter.resource_type</code></a>, <a href="#parameter-service_filter.service"><code>service_filter.service</code></a>, <a href="#parameter-service_filter.version"><code>service_filter.version</code></a>, <a href="#parameter-time_range.period"><code>time_range.period</code></a></td>
    <td>Lists the specified events.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-group_id"><code>group_id</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-service_filter.resource_type"><code>service_filter.resource_type</code></a>, <a href="#parameter-service_filter.service"><code>service_filter.service</code></a>, <a href="#parameter-service_filter.version"><code>service_filter.version</code></a>, <a href="#parameter-time_range.period"><code>time_range.period</code></a></td>
    <td>Lists the specified events.</td>
</tr>
<tr>
    <td><a href="#projects_locations_delete_events"><CopyableCode code="projects_locations_delete_events" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes all error events of a given project.</td>
</tr>
<tr>
    <td><a href="#delete_events"><CopyableCode code="delete_events" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes all error events of a given project.</td>
</tr>
<tr>
    <td><a href="#report"><CopyableCode code="report" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Report an individual error event and record the event to a log. This endpoint accepts **either** an OAuth token, **or** an [API key](https://support.google.com/cloud/answer/6158862) for authentication. To use an API key, append it to the URL as the value of a `key` parameter. For example: `POST https://clouderrorreporting.googleapis.com/v1beta1/&#123;projectName&#125;/events:report?key=123ABC456` **Note:** [Error Reporting] (https://cloud.google.com/error-reporting) is a service built on Cloud Logging and can analyze log entries when all of the following are true: * Customer-managed encryption keys (CMEK) are disabled on the log bucket. * The log bucket satisfies one of the following: * The log bucket is stored in the same project where the logs originated. * The logs were routed to a project, and then that project stored those logs in a log bucket that it owns.</td>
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
<tr id="parameter-group_id">
    <td><CopyableCode code="group_id" /></td>
    <td><code>string</code></td>
    <td> (wire: groupId)</td>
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
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_events_list"
    values={[
        { label: 'projects_locations_events_list', value: 'projects_locations_events_list' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="projects_locations_events_list">

Lists the specified events.

```sql
SELECT
context,
eventTime,
message,
serviceContext
FROM google.clouderrorreporting.events
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND group_id = '{{ group_id }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND service_filter.resource_type = '{{ service_filter.resource_type }}'
AND service_filter.service = '{{ service_filter.service }}'
AND service_filter.version = '{{ service_filter.version }}'
AND time_range.period = '{{ time_range.period }}'
;
```
</TabItem>
<TabItem value="list">

Lists the specified events.

```sql
SELECT
context,
eventTime,
message,
serviceContext
FROM google.clouderrorreporting.events
WHERE projectsId = '{{ projectsId }}' -- required
AND group_id = '{{ group_id }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND service_filter.resource_type = '{{ service_filter.resource_type }}'
AND service_filter.service = '{{ service_filter.service }}'
AND service_filter.version = '{{ service_filter.version }}'
AND time_range.period = '{{ time_range.period }}'
;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_delete_events"
    values={[
        { label: 'projects_locations_delete_events', value: 'projects_locations_delete_events' },
        { label: 'delete_events', value: 'delete_events' }
    ]}
>
<TabItem value="projects_locations_delete_events">

Deletes all error events of a given project.

```sql
DELETE FROM google.clouderrorreporting.events
WHERE locations_id = '{{ locations_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="delete_events">

Deletes all error events of a given project.

```sql
DELETE FROM google.clouderrorreporting.events
WHERE projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="report"
    values={[
        { label: 'report', value: 'report' }
    ]}
>
<TabItem value="report">

Report an individual error event and record the event to a log. This endpoint accepts **either** an OAuth token, **or** an [API key](https://support.google.com/cloud/answer/6158862) for authentication. To use an API key, append it to the URL as the value of a `key` parameter. For example: `POST https://clouderrorreporting.googleapis.com/v1beta1/&#123;projectName&#125;/events:report?key=123ABC456` **Note:** [Error Reporting] (https://cloud.google.com/error-reporting) is a service built on Cloud Logging and can analyze log entries when all of the following are true: * Customer-managed encryption keys (CMEK) are disabled on the log bucket. * The log bucket satisfies one of the following: * The log bucket is stored in the same project where the logs originated. * The logs were routed to a project, and then that project stored those logs in a log bucket that it owns.

```sql
EXEC google.clouderrorreporting.events.report 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"context": "{{ context }}", 
"eventTime": "{{ eventTime }}", 
"message": "{{ message }}", 
"serviceContext": "{{ serviceContext }}"
}'
;
```
</TabItem>
</Tabs>
