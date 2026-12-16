--- 
title: task_executions
hide_title: false
hide_table_of_contents: false
keywords:
  - task_executions
  - integrations
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the task_executions resource in the google integrations service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>task_executions</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="task_executions" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.integrations.task_executions" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_integrations_executions_task_executions_get"
    values={[
        { label: 'projects_locations_integrations_executions_task_executions_get', value: 'projects_locations_integrations_executions_task_executions_get' }
    ]}
>
<TabItem value="projects_locations_integrations_executions_task_executions_get">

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
    <td>Identifier. Task execution resource name.</td>
</tr>
<tr>
    <td><CopyableCode code="taskExecutionDetails" /></td>
    <td><code>array</code></td>
    <td>Details of the task execution.</td>
</tr>
<tr>
    <td><CopyableCode code="taskExecutionMetadata" /></td>
    <td><code>object</code></td>
    <td>Optional. Metadata of the task execution. (id: GoogleCloudIntegrationsV2TaskExecutionTaskExecutionMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="variables" /></td>
    <td><code>object</code></td>
    <td>Optional. Variables used during the execution.</td>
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
    <td><a href="#projects_locations_integrations_executions_task_executions_get"><CopyableCode code="projects_locations_integrations_executions_task_executions_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-integrations_id"><code>integrations_id</code></a>, <a href="#parameter-executions_id"><code>executions_id</code></a>, <a href="#parameter-task_executions_id"><code>task_executions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Get a TaskExecution in the specified project.</td>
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
<tr id="parameter-executions_id">
    <td><CopyableCode code="executions_id" /></td>
    <td><code>string</code></td>
    <td> (wire: executionsId)</td>
</tr>
<tr id="parameter-integrations_id">
    <td><CopyableCode code="integrations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: integrationsId)</td>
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
<tr id="parameter-task_executions_id">
    <td><CopyableCode code="task_executions_id" /></td>
    <td><code>string</code></td>
    <td> (wire: taskExecutionsId)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_integrations_executions_task_executions_get"
    values={[
        { label: 'projects_locations_integrations_executions_task_executions_get', value: 'projects_locations_integrations_executions_task_executions_get' }
    ]}
>
<TabItem value="projects_locations_integrations_executions_task_executions_get">

Get a TaskExecution in the specified project.

```sql
SELECT
name,
taskExecutionDetails,
taskExecutionMetadata,
variables
FROM google.integrations.task_executions
WHERE locations_id = '{{ locations_id }}' -- required
AND integrations_id = '{{ integrations_id }}' -- required
AND executions_id = '{{ executions_id }}' -- required
AND task_executions_id = '{{ task_executions_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
</Tabs>
