--- 
title: analyzed_invocations
hide_title: false
hide_table_of_contents: false
keywords:
  - analyzed_invocations
  - aiplatform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the analyzed_invocations resource in the google aiplatform service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>analyzed_invocations</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="analyzed_invocations" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.aiplatform.analyzed_invocations" /></td></tr>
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
    <td>Identifier. The resource name of the AnalyzedInvocation.</td>
</tr>
<tr>
    <td><CopyableCode code="assessment" /></td>
    <td><code>object</code></td>
    <td>Output only. The assessment of the invocation. (id: GoogleCloudAiplatformV1Assessment)</td>
</tr>
<tr>
    <td><CopyableCode code="invocationId" /></td>
    <td><code>string</code></td>
    <td>Output only. The invocation ID.</td>
</tr>
<tr>
    <td><CopyableCode code="invocationState" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the invocation. (INVOCATION_STATE_UNSPECIFIED, INVOCATION_STATE_ANOMALOUS, INVOCATION_STATE_NOT_ANOMALOUS)</td>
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
    <td>Identifier. The resource name of the AnalyzedInvocation.</td>
</tr>
<tr>
    <td><CopyableCode code="assessment" /></td>
    <td><code>object</code></td>
    <td>Output only. The assessment of the invocation. (id: GoogleCloudAiplatformV1Assessment)</td>
</tr>
<tr>
    <td><CopyableCode code="invocationId" /></td>
    <td><code>string</code></td>
    <td>Output only. The invocation ID.</td>
</tr>
<tr>
    <td><CopyableCode code="invocationState" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the invocation. (INVOCATION_STATE_UNSPECIFIED, INVOCATION_STATE_ANOMALOUS, INVOCATION_STATE_NOT_ANOMALOUS)</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-monitored_agents_id"><code>monitored_agents_id</code></a>, <a href="#parameter-analyzed_sessions_id"><code>analyzed_sessions_id</code></a>, <a href="#parameter-analyzed_invocations_id"><code>analyzed_invocations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets the details of a specific AnalyzedInvocation.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-monitored_agents_id"><code>monitored_agents_id</code></a>, <a href="#parameter-analyzed_sessions_id"><code>analyzed_sessions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists AnalyzedInvocations in a MonitoredAgent's AnalyzedSession.</td>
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
<tr id="parameter-analyzed_invocations_id">
    <td><CopyableCode code="analyzed_invocations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: analyzedInvocationsId)</td>
</tr>
<tr id="parameter-analyzed_sessions_id">
    <td><CopyableCode code="analyzed_sessions_id" /></td>
    <td><code>string</code></td>
    <td> (wire: analyzedSessionsId)</td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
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

Gets the details of a specific AnalyzedInvocation.

```sql
SELECT
name,
assessment,
invocationId,
invocationState
FROM google.aiplatform.analyzed_invocations
WHERE locations_id = '{{ locations_id }}' -- required
AND monitored_agents_id = '{{ monitored_agents_id }}' -- required
AND analyzed_sessions_id = '{{ analyzed_sessions_id }}' -- required
AND analyzed_invocations_id = '{{ analyzed_invocations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists AnalyzedInvocations in a MonitoredAgent's AnalyzedSession.

```sql
SELECT
name,
assessment,
invocationId,
invocationState
FROM google.aiplatform.analyzed_invocations
WHERE locations_id = '{{ locations_id }}' -- required
AND monitored_agents_id = '{{ monitored_agents_id }}' -- required
AND analyzed_sessions_id = '{{ analyzed_sessions_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>
