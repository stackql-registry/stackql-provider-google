--- 
title: assistant_sessions
hide_title: false
hide_table_of_contents: false
keywords:
  - assistant_sessions
  - ces
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the assistant_sessions resource in the google ces service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>assistant_sessions</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="assistant_sessions" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.ces.assistant_sessions" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

`SELECT` not supported for this resource, use `SHOW METHODS` to view available operations for the resource.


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
    <td><a href="#cancel_assistant_turn"><CopyableCode code="cancel_assistant_turn" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-appsId"><code>appsId</code></a>, <a href="#parameter-assistantSessionsId"><code>assistantSessionsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Cancels the assistant session's in-flight turn, if any: the explicit user stop for a turn running detached from any stream. A cancel landing on a task that does not host the turn preempts it through the session turn epoch instead, ending it within one lease renewal.</td>
</tr>
<tr>
    <td><a href="#stream_chat_ai_assistant"><CopyableCode code="stream_chat_ai_assistant" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-appsId"><code>appsId</code></a>, <a href="#parameter-assistantSessionsId"><code>assistantSessionsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Runs Arc, the AI assistant, for the specified assistant session in a streaming fashion.</td>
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
<tr id="parameter-appsId">
    <td><CopyableCode code="appsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-assistantSessionsId">
    <td><CopyableCode code="assistantSessionsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-locationsId">
    <td><CopyableCode code="locationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
</tbody>
</table>

## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="cancel_assistant_turn"
    values={[
        { label: 'cancel_assistant_turn', value: 'cancel_assistant_turn' },
        { label: 'stream_chat_ai_assistant', value: 'stream_chat_ai_assistant' }
    ]}
>
<TabItem value="cancel_assistant_turn">

Cancels the assistant session's in-flight turn, if any: the explicit user stop for a turn running detached from any stream. A cancel landing on a task that does not host the turn preempts it through the session turn epoch instead, ending it within one lease renewal.

```sql
EXEC google.ces.assistant_sessions.cancel_assistant_turn 
@locationsId='{{ locationsId }}' --required, 
@appsId='{{ appsId }}' --required, 
@assistantSessionsId='{{ assistantSessionsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"turnId": "{{ turnId }}"
}'
;
```
</TabItem>
<TabItem value="stream_chat_ai_assistant">

Runs Arc, the AI assistant, for the specified assistant session in a streaming fashion.

```sql
EXEC google.ces.assistant_sessions.stream_chat_ai_assistant 
@locationsId='{{ locationsId }}' --required, 
@appsId='{{ appsId }}' --required, 
@assistantSessionsId='{{ assistantSessionsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"attachOnly": {{ attachOnly }}, 
"attachedGcsUris": "{{ attachedGcsUris }}", 
"clientCapabilities": "{{ clientCapabilities }}", 
"confirmationResponse": "{{ confirmationResponse }}", 
"contextToken": "{{ contextToken }}", 
"message": "{{ message }}", 
"operationCompletedEvent": "{{ operationCompletedEvent }}", 
"resumeFromSequenceNumber": "{{ resumeFromSequenceNumber }}"
}'
;
```
</TabItem>
</Tabs>
