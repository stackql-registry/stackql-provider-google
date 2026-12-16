--- 
title: analyzed_sessions
hide_title: false
hide_table_of_contents: false
keywords:
  - analyzed_sessions
  - aiplatform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the analyzed_sessions resource in the google aiplatform service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>analyzed_sessions</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="analyzed_sessions" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.aiplatform.analyzed_sessions" /></td></tr>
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
    <td>Identifier. The resource name of the AnalyzedSession.</td>
</tr>
<tr>
    <td><CopyableCode code="agentDisplayName" /></td>
    <td><code>string</code></td>
    <td>Output only. The human-readable display name of the MonitoredAgent that owns this session. May be empty when the session's agent is not enrolled as a MonitoredAgent; the `agent_resource_name` is always present and can be used as a fallback identifier.</td>
</tr>
<tr>
    <td><CopyableCode code="agentResourceName" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name or identifier of the agent that ran this session. Matches `AgentResource.agent` on the corresponding `MonitoredAgent`, so the format depends on that agent's `AgentResource.agent_type`. For the format of each agent type, see AgentResource.agent.</td>
</tr>
<tr>
    <td><CopyableCode code="agentState" /></td>
    <td><code>string</code></td>
    <td>Output only. The current enablement state of the MonitoredAgent that owns this session (for example, ACTIVE, DISABLED, or ENABLING). Defaults to ENABLEMENT_STATE_UNSPECIFIED when the agent is not enrolled or its state is unknown. (ENABLEMENT_STATE_UNSPECIFIED, ACTIVE, ENABLING, DISABLED)</td>
</tr>
<tr>
    <td><CopyableCode code="agentType" /></td>
    <td><code>string</code></td>
    <td>Output only. The runtime that the agent which ran this session is hosted on (for example, `CLOUD_RUN_SERVICE`). `AGENT_TYPE_UNSPECIFIED` means the runtime is unknown to this service -- the agent is not enrolled as a `MonitoredAgent`, or was enrolled before its runtime was recorded. That is distinct from `AGENT_TYPE_OTHER`, which means the runtime is known and is not one of the other enumerated runtimes. (AGENT_TYPE_UNSPECIFIED, REASONING_ENGINE, CLOUD_RUN_SERVICE, GKE_WORKLOAD, GCE_INSTANCE, AGENT_TYPE_OTHER, AWS, AZURE)</td>
</tr>
<tr>
    <td><CopyableCode code="assessment" /></td>
    <td><code>object</code></td>
    <td>Output only. Overall security assessment. Populated only in FULL view. (id: GoogleCloudAiplatformV1Assessment)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation time of the session.</td>
</tr>
<tr>
    <td><CopyableCode code="latestAnalyzedTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The latest analyzed time of the session.</td>
</tr>
<tr>
    <td><CopyableCode code="location" /></td>
    <td><code>string</code></td>
    <td>Output only. The region of the agent that ran this session, in the same form as `AgentResource.location` (for example, `us-central1`). Empty when the agent is not enrolled or its location is unknown.</td>
</tr>
<tr>
    <td><CopyableCode code="sessionId" /></td>
    <td><code>string</code></td>
    <td>Output only. The session ID.</td>
</tr>
<tr>
    <td><CopyableCode code="sessionState" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the session. (SESSION_STATE_UNSPECIFIED, SESSION_STATE_UNANALYZED, SESSION_STATE_NOT_FLAGGED, SESSION_STATE_FLAGGED, SESSION_STATE_LLM_UNFLAGGED)</td>
</tr>
<tr>
    <td><CopyableCode code="severities" /></td>
    <td><code>object</code></td>
    <td>Output only. Map of the detectors that flagged this session, grouped by severity. The key is the string representation of `Severity`. Populated only for flagged sessions, in both views. In AgentAnomalyDetectionService.ListAnalyzedSessions responses, the map holds only the session's highest severity.</td>
</tr>
<tr>
    <td><CopyableCode code="userId" /></td>
    <td><code>string</code></td>
    <td>Output only. The user ID.</td>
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
    <td>Identifier. The resource name of the AnalyzedSession.</td>
</tr>
<tr>
    <td><CopyableCode code="agentDisplayName" /></td>
    <td><code>string</code></td>
    <td>Output only. The human-readable display name of the MonitoredAgent that owns this session. May be empty when the session's agent is not enrolled as a MonitoredAgent; the `agent_resource_name` is always present and can be used as a fallback identifier.</td>
</tr>
<tr>
    <td><CopyableCode code="agentResourceName" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name or identifier of the agent that ran this session. Matches `AgentResource.agent` on the corresponding `MonitoredAgent`, so the format depends on that agent's `AgentResource.agent_type`. For the format of each agent type, see AgentResource.agent.</td>
</tr>
<tr>
    <td><CopyableCode code="agentState" /></td>
    <td><code>string</code></td>
    <td>Output only. The current enablement state of the MonitoredAgent that owns this session (for example, ACTIVE, DISABLED, or ENABLING). Defaults to ENABLEMENT_STATE_UNSPECIFIED when the agent is not enrolled or its state is unknown. (ENABLEMENT_STATE_UNSPECIFIED, ACTIVE, ENABLING, DISABLED)</td>
</tr>
<tr>
    <td><CopyableCode code="agentType" /></td>
    <td><code>string</code></td>
    <td>Output only. The runtime that the agent which ran this session is hosted on (for example, `CLOUD_RUN_SERVICE`). `AGENT_TYPE_UNSPECIFIED` means the runtime is unknown to this service -- the agent is not enrolled as a `MonitoredAgent`, or was enrolled before its runtime was recorded. That is distinct from `AGENT_TYPE_OTHER`, which means the runtime is known and is not one of the other enumerated runtimes. (AGENT_TYPE_UNSPECIFIED, REASONING_ENGINE, CLOUD_RUN_SERVICE, GKE_WORKLOAD, GCE_INSTANCE, AGENT_TYPE_OTHER, AWS, AZURE)</td>
</tr>
<tr>
    <td><CopyableCode code="assessment" /></td>
    <td><code>object</code></td>
    <td>Output only. Overall security assessment. Populated only in FULL view. (id: GoogleCloudAiplatformV1Assessment)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation time of the session.</td>
</tr>
<tr>
    <td><CopyableCode code="latestAnalyzedTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The latest analyzed time of the session.</td>
</tr>
<tr>
    <td><CopyableCode code="location" /></td>
    <td><code>string</code></td>
    <td>Output only. The region of the agent that ran this session, in the same form as `AgentResource.location` (for example, `us-central1`). Empty when the agent is not enrolled or its location is unknown.</td>
</tr>
<tr>
    <td><CopyableCode code="sessionId" /></td>
    <td><code>string</code></td>
    <td>Output only. The session ID.</td>
</tr>
<tr>
    <td><CopyableCode code="sessionState" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the session. (SESSION_STATE_UNSPECIFIED, SESSION_STATE_UNANALYZED, SESSION_STATE_NOT_FLAGGED, SESSION_STATE_FLAGGED, SESSION_STATE_LLM_UNFLAGGED)</td>
</tr>
<tr>
    <td><CopyableCode code="severities" /></td>
    <td><code>object</code></td>
    <td>Output only. Map of the detectors that flagged this session, grouped by severity. The key is the string representation of `Severity`. Populated only for flagged sessions, in both views. In AgentAnomalyDetectionService.ListAnalyzedSessions responses, the map holds only the session's highest severity.</td>
</tr>
<tr>
    <td><CopyableCode code="userId" /></td>
    <td><code>string</code></td>
    <td>Output only. The user ID.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-monitored_agents_id"><code>monitored_agents_id</code></a>, <a href="#parameter-analyzed_sessions_id"><code>analyzed_sessions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-view"><code>view</code></a></td>
    <td>Gets the details of a specific AnalyzedSession.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-monitored_agents_id"><code>monitored_agents_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-view"><code>view</code></a></td>
    <td>Lists AnalyzedSessions in a MonitoredAgent.</td>
</tr>
<tr>
    <td><a href="#aggregate"><CopyableCode code="aggregate" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-monitoredAgentsId"><code>monitoredAgentsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-pageSize"><code>pageSize</code></a>, <a href="#parameter-pageToken"><code>pageToken</code></a></td>
    <td>Aggregates AnalyzedSessions across MonitoredAgents. To aggregate across all MonitoredAgents in a location, use the following format for the parent field: `projects/&#123;project&#125;/locations/&#123;location&#125;/monitoredAgents/-`</td>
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
<tr id="parameter-analyzed_sessions_id">
    <td><CopyableCode code="analyzed_sessions_id" /></td>
    <td><code>string</code></td>
    <td> (wire: analyzedSessionsId)</td>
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
<tr id="parameter-monitoredAgentsId">
    <td><CopyableCode code="monitoredAgentsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-monitored_agents_id">
    <td><CopyableCode code="monitored_agents_id" /></td>
    <td><code>string</code></td>
    <td> (wire: monitoredAgentsId)</td>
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
<tr id="parameter-pageSize">
    <td><CopyableCode code="pageSize" /></td>
    <td><code>integer (int32)</code></td>
    <td></td>
</tr>
<tr id="parameter-pageToken">
    <td><CopyableCode code="pageToken" /></td>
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
<tr id="parameter-view">
    <td><CopyableCode code="view" /></td>
    <td><code>string</code></td>
    <td></td>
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

Gets the details of a specific AnalyzedSession.

```sql
SELECT
name,
agentDisplayName,
agentResourceName,
agentState,
agentType,
assessment,
createTime,
latestAnalyzedTime,
location,
sessionId,
sessionState,
severities,
userId
FROM google.aiplatform.analyzed_sessions
WHERE locations_id = '{{ locations_id }}' -- required
AND monitored_agents_id = '{{ monitored_agents_id }}' -- required
AND analyzed_sessions_id = '{{ analyzed_sessions_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND view = '{{ view }}'
;
```
</TabItem>
<TabItem value="list">

Lists AnalyzedSessions in a MonitoredAgent.

```sql
SELECT
name,
agentDisplayName,
agentResourceName,
agentState,
agentType,
assessment,
createTime,
latestAnalyzedTime,
location,
sessionId,
sessionState,
severities,
userId
FROM google.aiplatform.analyzed_sessions
WHERE locations_id = '{{ locations_id }}' -- required
AND monitored_agents_id = '{{ monitored_agents_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND view = '{{ view }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="aggregate"
    values={[
        { label: 'aggregate', value: 'aggregate' }
    ]}
>
<TabItem value="aggregate">

Aggregates AnalyzedSessions across MonitoredAgents. To aggregate across all MonitoredAgents in a location, use the following format for the parent field: `projects/&#123;project&#125;/locations/&#123;location&#125;/monitoredAgents/-`

```sql
EXEC google.aiplatform.analyzed_sessions.aggregate 
@locationsId='{{ locationsId }}' --required, 
@monitoredAgentsId='{{ monitoredAgentsId }}' --required, 
@projectsId='{{ projectsId }}' --required, 
@filter='{{ filter }}', 
@pageSize='{{ pageSize }}', 
@pageToken='{{ pageToken }}'
;
```
</TabItem>
</Tabs>
