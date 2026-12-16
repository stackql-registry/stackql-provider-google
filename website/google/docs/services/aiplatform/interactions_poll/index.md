--- 
title: interactions_poll
hide_title: false
hide_table_of_contents: false
keywords:
  - interactions_poll
  - aiplatform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the interactions_poll resource in the google aiplatform service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>interactions_poll</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="interactions_poll" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.aiplatform.interactions_poll" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get_poll"
    values={[
        { label: 'get_poll', value: 'get_poll' }
    ]}
>
<TabItem value="get_poll">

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
    <td>Required. Output only. A unique identifier for the interaction completion.</td>
</tr>
<tr>
    <td><CopyableCode code="agentInteraction" /></td>
    <td><code>object</code></td>
    <td>Interaction for generating the completion using agents. (id: GenaiVertexV1AgentInteraction)</td>
</tr>
<tr>
    <td><CopyableCode code="content" /></td>
    <td><code>object</code></td>
    <td>The content of the response. (id: GenaiVertexV1Content)</td>
</tr>
<tr>
    <td><CopyableCode code="continuationToken" /></td>
    <td><code>string (byte)</code></td>
    <td>Opaque token to resume a long decode. Output: set when status is REQUIRES_CONTINUATION and decoding can be resumed. Input: pass the latest token back unchanged when creating the next interaction to continue decoding.</td>
</tr>
<tr>
    <td><CopyableCode code="created" /></td>
    <td><code>string</code></td>
    <td>Required. Output only. The time at which the response was created in ISO 8601 format (YYYY-MM-DDThh:mm:ssZ).</td>
</tr>
<tr>
    <td><CopyableCode code="envId" /></td>
    <td><code>string</code></td>
    <td>The environment ID for the interaction. Can be 'remote' for default environment.</td>
</tr>
<tr>
    <td><CopyableCode code="environmentId" /></td>
    <td><code>string</code></td>
    <td>Output only. The environment ID for the interaction. Only populated if environment config is set in the request.</td>
</tr>
<tr>
    <td><CopyableCode code="errors" /></td>
    <td><code>array</code></td>
    <td>Output only. Diagnostic faults / platform errors recorded on the interaction.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints) and can only contain lowercase letters, numeric characters, underscores, and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.</td>
</tr>
<tr>
    <td><CopyableCode code="modelInteraction" /></td>
    <td><code>object</code></td>
    <td>Interaction for generating the completion using models. (id: GenaiVertexV1ModelInteraction)</td>
</tr>
<tr>
    <td><CopyableCode code="previousInteractionId" /></td>
    <td><code>string</code></td>
    <td>The ID of the previous interaction, if any.</td>
</tr>
<tr>
    <td><CopyableCode code="responseFormatList" /></td>
    <td><code>object</code></td>
    <td> (id: GenaiVertexV1ResponseFormatList)</td>
</tr>
<tr>
    <td><CopyableCode code="responseFormatSingleton" /></td>
    <td><code>object</code></td>
    <td> (id: GenaiVertexV1ResponseFormat)</td>
</tr>
<tr>
    <td><CopyableCode code="safetySettings" /></td>
    <td><code>array</code></td>
    <td>Safety settings for the interaction.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceTier" /></td>
    <td><code>string</code></td>
    <td>The service tier for the interaction. (SERVICE_TIER_UNSPECIFIED, SERVICE_TIER_FLEX, SERVICE_TIER_STANDARD, SERVICE_TIER_PRIORITY, SERVICE_TIER_DEFERRED)</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>Required. Output only. The status of the interaction. (UNSPECIFIED, IN_PROGRESS, REQUIRES_ACTION, COMPLETED, FAILED, CANCELLED, INCOMPLETE, QUEUED, REQUIRES_CONTINUATION)</td>
</tr>
<tr>
    <td><CopyableCode code="stepList" /></td>
    <td><code>object</code></td>
    <td>Input only. The steps for the interaction. (id: GenaiVertexV1StepList)</td>
</tr>
<tr>
    <td><CopyableCode code="steps" /></td>
    <td><code>array</code></td>
    <td>Required. Output only. The steps that make up the interaction, when included in the response.</td>
</tr>
<tr>
    <td><CopyableCode code="stringContent" /></td>
    <td><code>string</code></td>
    <td>A string input for the interaction, it will be processed as a single text input.</td>
</tr>
<tr>
    <td><CopyableCode code="systemInstruction" /></td>
    <td><code>string</code></td>
    <td>System instruction for the interaction.</td>
</tr>
<tr>
    <td><CopyableCode code="tools" /></td>
    <td><code>array</code></td>
    <td>A list of tool declarations the model may call during interaction.</td>
</tr>
<tr>
    <td><CopyableCode code="updated" /></td>
    <td><code>string</code></td>
    <td>Required. Output only. The time at which the response was last updated in ISO 8601 format (YYYY-MM-DDThh:mm:ssZ).</td>
</tr>
<tr>
    <td><CopyableCode code="usage" /></td>
    <td><code>object</code></td>
    <td>Output only. Statistics on the interaction request's token usage. (id: GenaiVertexV1InteractionUsage)</td>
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
    <td><a href="#get_poll"><CopyableCode code="get_poll" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-interactions_id"><code>interactions_id</code></a></td>
    <td><a href="#parameter-last_event_id"><code>last_event_id</code></a>, <a href="#parameter-stream"><code>stream</code></a></td>
    <td>Fully typed proto, unary version of GetInteraction that returns Interaction proto.</td>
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
<tr id="parameter-interactions_id">
    <td><CopyableCode code="interactions_id" /></td>
    <td><code>string</code></td>
    <td> (wire: interactionsId)</td>
</tr>
<tr id="parameter-last_event_id">
    <td><CopyableCode code="last_event_id" /></td>
    <td><code>string</code></td>
    <td> (wire: lastEventId)</td>
</tr>
<tr id="parameter-stream">
    <td><CopyableCode code="stream" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get_poll"
    values={[
        { label: 'get_poll', value: 'get_poll' }
    ]}
>
<TabItem value="get_poll">

Fully typed proto, unary version of GetInteraction that returns Interaction proto.

```sql
SELECT
id,
agentInteraction,
content,
continuationToken,
created,
envId,
environmentId,
errors,
labels,
modelInteraction,
previousInteractionId,
responseFormatList,
responseFormatSingleton,
safetySettings,
serviceTier,
status,
stepList,
steps,
stringContent,
systemInstruction,
tools,
updated,
usage
FROM google.aiplatform.interactions_poll
WHERE interactions_id = '{{ interactions_id }}' -- required
AND last_event_id = '{{ last_event_id }}'
AND stream = '{{ stream }}'
;
```
</TabItem>
</Tabs>
