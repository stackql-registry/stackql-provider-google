--- 
title: messages
hide_title: false
hide_table_of_contents: false
keywords:
  - messages
  - dataflow
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the messages resource in the google dataflow service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>messages</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="messages" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dataflow.messages" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_jobs_messages_list"
    values={[
        { label: 'projects_locations_jobs_messages_list', value: 'projects_locations_jobs_messages_list' },
        { label: 'projects_jobs_messages_list', value: 'projects_jobs_messages_list' }
    ]}
>
<TabItem value="projects_locations_jobs_messages_list">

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
    <td>Deprecated.</td>
</tr>
<tr>
    <td><CopyableCode code="messageImportance" /></td>
    <td><code>string</code></td>
    <td>Importance level of the message. (JOB_MESSAGE_IMPORTANCE_UNKNOWN, JOB_MESSAGE_DEBUG, JOB_MESSAGE_DETAILED, JOB_MESSAGE_BASIC, JOB_MESSAGE_WARNING, JOB_MESSAGE_ERROR)</td>
</tr>
<tr>
    <td><CopyableCode code="messageText" /></td>
    <td><code>string</code></td>
    <td>The text of the message.</td>
</tr>
<tr>
    <td><CopyableCode code="time" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The timestamp of the message.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_jobs_messages_list">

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
    <td>Deprecated.</td>
</tr>
<tr>
    <td><CopyableCode code="messageImportance" /></td>
    <td><code>string</code></td>
    <td>Importance level of the message. (JOB_MESSAGE_IMPORTANCE_UNKNOWN, JOB_MESSAGE_DEBUG, JOB_MESSAGE_DETAILED, JOB_MESSAGE_BASIC, JOB_MESSAGE_WARNING, JOB_MESSAGE_ERROR)</td>
</tr>
<tr>
    <td><CopyableCode code="messageText" /></td>
    <td><code>string</code></td>
    <td>The text of the message.</td>
</tr>
<tr>
    <td><CopyableCode code="time" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The timestamp of the message.</td>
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
    <td><a href="#projects_locations_jobs_messages_list"><CopyableCode code="projects_locations_jobs_messages_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-location"><code>location</code></a>, <a href="#parameter-job_id"><code>job_id</code></a>, <a href="#parameter-projectId"><code>projectId</code></a></td>
    <td><a href="#parameter-end_time"><code>end_time</code></a>, <a href="#parameter-minimum_importance"><code>minimum_importance</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-start_time"><code>start_time</code></a></td>
    <td>Request the job status. To request the status of a job, we recommend using `projects.locations.jobs.messages.list` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.messages.list` is not recommended, as you can only request the status of jobs that are running in `us-central1`. # IAM Permissions Requires the `dataflow.messages.list` permission on the job.</td>
</tr>
<tr>
    <td><a href="#projects_jobs_messages_list"><CopyableCode code="projects_jobs_messages_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-job_id"><code>job_id</code></a>, <a href="#parameter-projectId"><code>projectId</code></a></td>
    <td><a href="#parameter-end_time"><code>end_time</code></a>, <a href="#parameter-location"><code>location</code></a>, <a href="#parameter-minimum_importance"><code>minimum_importance</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-start_time"><code>start_time</code></a></td>
    <td>Request the job status. To request the status of a job, we recommend using `projects.locations.jobs.messages.list` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.messages.list` is not recommended, as you can only request the status of jobs that are running in `us-central1`. # IAM Permissions Requires the `dataflow.messages.list` permission on the job.</td>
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
<tr id="parameter-location">
    <td><CopyableCode code="location" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-projectId">
    <td><CopyableCode code="projectId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-end_time">
    <td><CopyableCode code="end_time" /></td>
    <td><code>string (google-datetime)</code></td>
    <td> (wire: endTime)</td>
</tr>
<tr id="parameter-location">
    <td><CopyableCode code="location" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-minimum_importance">
    <td><CopyableCode code="minimum_importance" /></td>
    <td><code>string</code></td>
    <td> (wire: minimumImportance)</td>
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
<tr id="parameter-start_time">
    <td><CopyableCode code="start_time" /></td>
    <td><code>string (google-datetime)</code></td>
    <td> (wire: startTime)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_jobs_messages_list"
    values={[
        { label: 'projects_locations_jobs_messages_list', value: 'projects_locations_jobs_messages_list' },
        { label: 'projects_jobs_messages_list', value: 'projects_jobs_messages_list' }
    ]}
>
<TabItem value="projects_locations_jobs_messages_list">

Request the job status. To request the status of a job, we recommend using `projects.locations.jobs.messages.list` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.messages.list` is not recommended, as you can only request the status of jobs that are running in `us-central1`. # IAM Permissions Requires the `dataflow.messages.list` permission on the job.

```sql
SELECT
id,
messageImportance,
messageText,
time
FROM google.dataflow.messages
WHERE location = '{{ location }}' -- required
AND job_id = '{{ job_id }}' -- required
AND projectId = '{{ projectId }}' -- required
AND end_time = '{{ end_time }}'
AND minimum_importance = '{{ minimum_importance }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND start_time = '{{ start_time }}'
;
```
</TabItem>
<TabItem value="projects_jobs_messages_list">

Request the job status. To request the status of a job, we recommend using `projects.locations.jobs.messages.list` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.messages.list` is not recommended, as you can only request the status of jobs that are running in `us-central1`. # IAM Permissions Requires the `dataflow.messages.list` permission on the job.

```sql
SELECT
id,
messageImportance,
messageText,
time
FROM google.dataflow.messages
WHERE job_id = '{{ job_id }}' -- required
AND projectId = '{{ projectId }}' -- required
AND end_time = '{{ end_time }}'
AND location = '{{ location }}'
AND minimum_importance = '{{ minimum_importance }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND start_time = '{{ start_time }}'
;
```
</TabItem>
</Tabs>
