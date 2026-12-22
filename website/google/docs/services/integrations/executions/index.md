--- 
title: executions
hide_title: false
hide_table_of_contents: false
keywords:
  - executions
  - integrations
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the executions resource in the google integrations service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>executions</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="executions" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.integrations.executions" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_integrations_executions_list"
    values={[
        { label: 'projects_locations_integrations_executions_list', value: 'projects_locations_integrations_executions_list' }
    ]}
>
<TabItem value="projects_locations_integrations_executions_list">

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
    <td>Identifier. Execution resource name.</td>
</tr>
<tr>
    <td><CopyableCode code="cloudLoggingDetails" /></td>
    <td><code>object</code></td>
    <td>Cloud Logging details for the integration version (id: GoogleCloudIntegrationsV2CloudLoggingDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="containTaskVariables" /></td>
    <td><code>boolean</code></td>
    <td>Indicates if the task execution contains variables.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time the execution is created.</td>
</tr>
<tr>
    <td><CopyableCode code="executionAttemptStats" /></td>
    <td><code>array</code></td>
    <td>Start and end time of each execution attempt.</td>
</tr>
<tr>
    <td><CopyableCode code="integrationVersionNumber" /></td>
    <td><code>string (int64)</code></td>
    <td>Indicates which snapshot of integration is used for this execution.</td>
</tr>
<tr>
    <td><CopyableCode code="integrationVersionUserLabel" /></td>
    <td><code>string</code></td>
    <td>Optional. User-defined label that annotates the executed integration version.</td>
</tr>
<tr>
    <td><CopyableCode code="replayInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Replay info for the execution (id: GoogleCloudIntegrationsV2ExecutionReplayInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="requestVariables" /></td>
    <td><code>object</code></td>
    <td>Optional. Variables provided in the request.</td>
</tr>
<tr>
    <td><CopyableCode code="responseVariables" /></td>
    <td><code>object</code></td>
    <td>Optional. Variables returned as part of the response.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Status of the execution. (STATE_UNSPECIFIED, ON_HOLD, IN_PROCESS, SUCCEEDED, FAILED, CANCELLED, RETRY_ON_HOLD, SUSPENDED)</td>
</tr>
<tr>
    <td><CopyableCode code="taskExecutions" /></td>
    <td><code>array</code></td>
    <td>Optional. List of task executions.</td>
</tr>
<tr>
    <td><CopyableCode code="triggerId" /></td>
    <td><code>string</code></td>
    <td>The ID of the trigger invoked at the start of the execution.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time the execution is recently updated.</td>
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
    <td><a href="#projects_locations_integrations_executions_list"><CopyableCode code="projects_locations_integrations_executions_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-integrations_id"><code>integrations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-read_mask"><code>read_mask</code></a></td>
    <td>Lists the results of all the integration executions. The response includes the same information as the [execution log](https://cloud.google.com/application-integration/docs/viewing-logs) in the Integration UI.</td>
</tr>
<tr>
    <td><a href="#projects_locations_integrations_executions_troubleshoot"><CopyableCode code="projects_locations_integrations_executions_troubleshoot" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-integrationsId"><code>integrationsId</code></a>, <a href="#parameter-executionsId"><code>executionsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>View detailed explanation of why an integration execution failed, using LLM</td>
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
<tr id="parameter-executionsId">
    <td><CopyableCode code="executionsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-integrationsId">
    <td><CopyableCode code="integrationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-integrations_id">
    <td><CopyableCode code="integrations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: integrationsId)</td>
</tr>
<tr id="parameter-locationsId">
    <td><CopyableCode code="locationsId" /></td>
    <td><code>string</code></td>
    <td></td>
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
<tr id="parameter-read_mask">
    <td><CopyableCode code="read_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: readMask)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_integrations_executions_list"
    values={[
        { label: 'projects_locations_integrations_executions_list', value: 'projects_locations_integrations_executions_list' }
    ]}
>
<TabItem value="projects_locations_integrations_executions_list">

Lists the results of all the integration executions. The response includes the same information as the [execution log](https://cloud.google.com/application-integration/docs/viewing-logs) in the Integration UI.

```sql
SELECT
name,
cloudLoggingDetails,
containTaskVariables,
createTime,
executionAttemptStats,
integrationVersionNumber,
integrationVersionUserLabel,
replayInfo,
requestVariables,
responseVariables,
state,
taskExecutions,
triggerId,
updateTime
FROM google.integrations.executions
WHERE locations_id = '{{ locations_id }}' -- required
AND integrations_id = '{{ integrations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND read_mask = '{{ read_mask }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="projects_locations_integrations_executions_troubleshoot"
    values={[
        { label: 'projects_locations_integrations_executions_troubleshoot', value: 'projects_locations_integrations_executions_troubleshoot' }
    ]}
>
<TabItem value="projects_locations_integrations_executions_troubleshoot">

View detailed explanation of why an integration execution failed, using LLM

```sql
EXEC google.integrations.executions.projects_locations_integrations_executions_troubleshoot 
@locationsId='{{ locationsId }}' --required, 
@integrationsId='{{ integrationsId }}' --required, 
@executionsId='{{ executionsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
