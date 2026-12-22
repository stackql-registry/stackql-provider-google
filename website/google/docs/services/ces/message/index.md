--- 
title: message
hide_title: false
hide_table_of_contents: false
keywords:
  - message
  - ces
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the message resource in the google ces service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>message</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="message" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.ces.message" /></td></tr>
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
    <td><a href="#projects_locations_apps_deployments_message_send"><CopyableCode code="projects_locations_apps_deployments_message_send" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-appsId"><code>appsId</code></a>, <a href="#parameter-deploymentsId"><code>deploymentsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Sends a message to an agent.</td>
</tr>
<tr>
    <td><a href="#projects_locations_apps_deployments_message_stream"><CopyableCode code="projects_locations_apps_deployments_message_stream" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-appsId"><code>appsId</code></a>, <a href="#parameter-deploymentsId"><code>deploymentsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Sends a streaming message to an agent, allowing for real-time interaction and status updates. Streaming version of `SendMessage`</td>
</tr>
<tr>
    <td><a href="#projects_locations_apps_versions_message_send"><CopyableCode code="projects_locations_apps_versions_message_send" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-appsId"><code>appsId</code></a>, <a href="#parameter-versionsId"><code>versionsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Sends a message to an agent.</td>
</tr>
<tr>
    <td><a href="#projects_locations_apps_versions_message_stream"><CopyableCode code="projects_locations_apps_versions_message_stream" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-appsId"><code>appsId</code></a>, <a href="#parameter-versionsId"><code>versionsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Sends a streaming message to an agent, allowing for real-time interaction and status updates. Streaming version of `SendMessage`</td>
</tr>
<tr>
    <td><a href="#send"><CopyableCode code="send" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-appsId"><code>appsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Sends a message to an agent.</td>
</tr>
<tr>
    <td><a href="#stream"><CopyableCode code="stream" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-appsId"><code>appsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Sends a streaming message to an agent, allowing for real-time interaction and status updates. Streaming version of `SendMessage`</td>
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
<tr id="parameter-deploymentsId">
    <td><CopyableCode code="deploymentsId" /></td>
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
<tr id="parameter-versionsId">
    <td><CopyableCode code="versionsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
</tbody>
</table>

## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="projects_locations_apps_deployments_message_send"
    values={[
        { label: 'projects_locations_apps_deployments_message_send', value: 'projects_locations_apps_deployments_message_send' },
        { label: 'projects_locations_apps_deployments_message_stream', value: 'projects_locations_apps_deployments_message_stream' },
        { label: 'projects_locations_apps_versions_message_send', value: 'projects_locations_apps_versions_message_send' },
        { label: 'projects_locations_apps_versions_message_stream', value: 'projects_locations_apps_versions_message_stream' },
        { label: 'send', value: 'send' },
        { label: 'stream', value: 'stream' }
    ]}
>
<TabItem value="projects_locations_apps_deployments_message_send">

Sends a message to an agent.

```sql
EXEC google.ces.message.projects_locations_apps_deployments_message_send 
@locationsId='{{ locationsId }}' --required, 
@appsId='{{ appsId }}' --required, 
@deploymentsId='{{ deploymentsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"configuration": "{{ configuration }}", 
"message": "{{ message }}", 
"metadata": "{{ metadata }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_apps_deployments_message_stream">

Sends a streaming message to an agent, allowing for real-time interaction and status updates. Streaming version of `SendMessage`

```sql
EXEC google.ces.message.projects_locations_apps_deployments_message_stream 
@locationsId='{{ locationsId }}' --required, 
@appsId='{{ appsId }}' --required, 
@deploymentsId='{{ deploymentsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"configuration": "{{ configuration }}", 
"message": "{{ message }}", 
"metadata": "{{ metadata }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_apps_versions_message_send">

Sends a message to an agent.

```sql
EXEC google.ces.message.projects_locations_apps_versions_message_send 
@locationsId='{{ locationsId }}' --required, 
@appsId='{{ appsId }}' --required, 
@versionsId='{{ versionsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"configuration": "{{ configuration }}", 
"message": "{{ message }}", 
"metadata": "{{ metadata }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_apps_versions_message_stream">

Sends a streaming message to an agent, allowing for real-time interaction and status updates. Streaming version of `SendMessage`

```sql
EXEC google.ces.message.projects_locations_apps_versions_message_stream 
@locationsId='{{ locationsId }}' --required, 
@appsId='{{ appsId }}' --required, 
@versionsId='{{ versionsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"configuration": "{{ configuration }}", 
"message": "{{ message }}", 
"metadata": "{{ metadata }}"
}'
;
```
</TabItem>
<TabItem value="send">

Sends a message to an agent.

```sql
EXEC google.ces.message.send 
@locationsId='{{ locationsId }}' --required, 
@appsId='{{ appsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"configuration": "{{ configuration }}", 
"message": "{{ message }}", 
"metadata": "{{ metadata }}"
}'
;
```
</TabItem>
<TabItem value="stream">

Sends a streaming message to an agent, allowing for real-time interaction and status updates. Streaming version of `SendMessage`

```sql
EXEC google.ces.message.stream 
@locationsId='{{ locationsId }}' --required, 
@appsId='{{ appsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"configuration": "{{ configuration }}", 
"message": "{{ message }}", 
"metadata": "{{ metadata }}"
}'
;
```
</TabItem>
</Tabs>
