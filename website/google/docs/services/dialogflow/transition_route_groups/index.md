--- 
title: transition_route_groups
hide_title: false
hide_table_of_contents: false
keywords:
  - transition_route_groups
  - dialogflow
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the transition_route_groups resource in the google dialogflow service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>transition_route_groups</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="transition_route_groups" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dialogflow.transition_route_groups" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_agents_flows_transition_route_groups_get"
    values={[
        { label: 'projects_locations_agents_flows_transition_route_groups_get', value: 'projects_locations_agents_flows_transition_route_groups_get' },
        { label: 'projects_locations_agents_flows_transition_route_groups_list', value: 'projects_locations_agents_flows_transition_route_groups_list' },
        { label: 'projects_locations_agents_transition_route_groups_get', value: 'projects_locations_agents_transition_route_groups_get' },
        { label: 'projects_locations_agents_transition_route_groups_list', value: 'projects_locations_agents_transition_route_groups_list' }
    ]}
>
<TabItem value="projects_locations_agents_flows_transition_route_groups_get">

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
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="transitionRoutes" /></td>
    <td><code>array</code></td>
    <td></td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_agents_flows_transition_route_groups_list">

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
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="transitionRoutes" /></td>
    <td><code>array</code></td>
    <td></td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_agents_transition_route_groups_get">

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
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="transitionRoutes" /></td>
    <td><code>array</code></td>
    <td></td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_agents_transition_route_groups_list">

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
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="transitionRoutes" /></td>
    <td><code>array</code></td>
    <td></td>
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
    <td><a href="#projects_locations_agents_flows_transition_route_groups_get"><CopyableCode code="projects_locations_agents_flows_transition_route_groups_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-flows_id"><code>flows_id</code></a>, <a href="#parameter-transition_route_groups_id"><code>transition_route_groups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-language_code"><code>language_code</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_flows_transition_route_groups_list"><CopyableCode code="projects_locations_agents_flows_transition_route_groups_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-flows_id"><code>flows_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-language_code"><code>language_code</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_transition_route_groups_get"><CopyableCode code="projects_locations_agents_transition_route_groups_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-transition_route_groups_id"><code>transition_route_groups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-language_code"><code>language_code</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_transition_route_groups_list"><CopyableCode code="projects_locations_agents_transition_route_groups_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-language_code"><code>language_code</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_flows_transition_route_groups_create"><CopyableCode code="projects_locations_agents_flows_transition_route_groups_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-flows_id"><code>flows_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-language_code"><code>language_code</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_transition_route_groups_create"><CopyableCode code="projects_locations_agents_transition_route_groups_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-language_code"><code>language_code</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_flows_transition_route_groups_patch"><CopyableCode code="projects_locations_agents_flows_transition_route_groups_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-flows_id"><code>flows_id</code></a>, <a href="#parameter-transition_route_groups_id"><code>transition_route_groups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-language_code"><code>language_code</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_transition_route_groups_patch"><CopyableCode code="projects_locations_agents_transition_route_groups_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-transition_route_groups_id"><code>transition_route_groups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-language_code"><code>language_code</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_flows_transition_route_groups_delete"><CopyableCode code="projects_locations_agents_flows_transition_route_groups_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-flows_id"><code>flows_id</code></a>, <a href="#parameter-transition_route_groups_id"><code>transition_route_groups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-force"><code>force</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_transition_route_groups_delete"><CopyableCode code="projects_locations_agents_transition_route_groups_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-transition_route_groups_id"><code>transition_route_groups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-force"><code>force</code></a></td>
    <td></td>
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
<tr id="parameter-agents_id">
    <td><CopyableCode code="agents_id" /></td>
    <td><code>string</code></td>
    <td> (wire: agentsId)</td>
</tr>
<tr id="parameter-flows_id">
    <td><CopyableCode code="flows_id" /></td>
    <td><code>string</code></td>
    <td> (wire: flowsId)</td>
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
<tr id="parameter-transition_route_groups_id">
    <td><CopyableCode code="transition_route_groups_id" /></td>
    <td><code>string</code></td>
    <td> (wire: transitionRouteGroupsId)</td>
</tr>
<tr id="parameter-force">
    <td><CopyableCode code="force" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr id="parameter-language_code">
    <td><CopyableCode code="language_code" /></td>
    <td><code>string</code></td>
    <td> (wire: languageCode)</td>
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
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_agents_flows_transition_route_groups_get"
    values={[
        { label: 'projects_locations_agents_flows_transition_route_groups_get', value: 'projects_locations_agents_flows_transition_route_groups_get' },
        { label: 'projects_locations_agents_flows_transition_route_groups_list', value: 'projects_locations_agents_flows_transition_route_groups_list' },
        { label: 'projects_locations_agents_transition_route_groups_get', value: 'projects_locations_agents_transition_route_groups_get' },
        { label: 'projects_locations_agents_transition_route_groups_list', value: 'projects_locations_agents_transition_route_groups_list' }
    ]}
>
<TabItem value="projects_locations_agents_flows_transition_route_groups_get">

Successful response

```sql
SELECT
name,
displayName,
transitionRoutes
FROM google.dialogflow.transition_route_groups
WHERE locations_id = '{{ locations_id }}' -- required
AND agents_id = '{{ agents_id }}' -- required
AND flows_id = '{{ flows_id }}' -- required
AND transition_route_groups_id = '{{ transition_route_groups_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND language_code = '{{ language_code }}'
;
```
</TabItem>
<TabItem value="projects_locations_agents_flows_transition_route_groups_list">

Successful response

```sql
SELECT
name,
displayName,
transitionRoutes
FROM google.dialogflow.transition_route_groups
WHERE locations_id = '{{ locations_id }}' -- required
AND agents_id = '{{ agents_id }}' -- required
AND flows_id = '{{ flows_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND language_code = '{{ language_code }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_locations_agents_transition_route_groups_get">

Successful response

```sql
SELECT
name,
displayName,
transitionRoutes
FROM google.dialogflow.transition_route_groups
WHERE locations_id = '{{ locations_id }}' -- required
AND agents_id = '{{ agents_id }}' -- required
AND transition_route_groups_id = '{{ transition_route_groups_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND language_code = '{{ language_code }}'
;
```
</TabItem>
<TabItem value="projects_locations_agents_transition_route_groups_list">

Successful response

```sql
SELECT
name,
displayName,
transitionRoutes
FROM google.dialogflow.transition_route_groups
WHERE locations_id = '{{ locations_id }}' -- required
AND agents_id = '{{ agents_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND language_code = '{{ language_code }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_locations_agents_flows_transition_route_groups_create"
    values={[
        { label: 'projects_locations_agents_flows_transition_route_groups_create', value: 'projects_locations_agents_flows_transition_route_groups_create' },
        { label: 'projects_locations_agents_transition_route_groups_create', value: 'projects_locations_agents_transition_route_groups_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_agents_flows_transition_route_groups_create">

No description available.

```sql
INSERT INTO google.dialogflow.transition_route_groups (
data__displayName,
data__name,
data__transitionRoutes,
locations_id,
agents_id,
flows_id,
projectsId,
language_code
)
SELECT 
'{{ displayName }}',
'{{ name }}',
'{{ transitionRoutes }}',
'{{ locations_id }}',
'{{ agents_id }}',
'{{ flows_id }}',
'{{ projectsId }}',
'{{ language_code }}'
RETURNING
name,
displayName,
transitionRoutes
;
```
</TabItem>
<TabItem value="projects_locations_agents_transition_route_groups_create">

No description available.

```sql
INSERT INTO google.dialogflow.transition_route_groups (
data__displayName,
data__name,
data__transitionRoutes,
locations_id,
agents_id,
projectsId,
language_code
)
SELECT 
'{{ displayName }}',
'{{ name }}',
'{{ transitionRoutes }}',
'{{ locations_id }}',
'{{ agents_id }}',
'{{ projectsId }}',
'{{ language_code }}'
RETURNING
name,
displayName,
transitionRoutes
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: transition_route_groups
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the transition_route_groups resource.
    - name: agents_id
      value: "{{ agents_id }}"
      description: Required parameter for the transition_route_groups resource.
    - name: flows_id
      value: "{{ flows_id }}"
      description: Required parameter for the transition_route_groups resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the transition_route_groups resource.
    - name: displayName
      value: "{{ displayName }}"
    - name: name
      value: "{{ name }}"
    - name: transitionRoutes
      value:
        - condition: "{{ condition }}"
          description: "{{ description }}"
          intent: "{{ intent }}"
          name: "{{ name }}"
          targetFlow: "{{ targetFlow }}"
          targetPage: "{{ targetPage }}"
          triggerFulfillment:
            advancedSettings:
              audioExportGcsDestination:
                uri: "{{ uri }}"
              dtmfSettings:
                enabled: {{ enabled }}
                endpointingTimeoutDuration: "{{ endpointingTimeoutDuration }}"
                finishDigit: "{{ finishDigit }}"
                interdigitTimeoutDuration: "{{ interdigitTimeoutDuration }}"
                maxDigits: {{ maxDigits }}
              loggingSettings:
                enableConsentBasedRedaction: {{ enableConsentBasedRedaction }}
                enableInteractionLogging: {{ enableInteractionLogging }}
                enableStackdriverLogging: {{ enableStackdriverLogging }}
              speechSettings:
                endpointerSensitivity: {{ endpointerSensitivity }}
                models: "{{ models }}"
                noSpeechTimeout: "{{ noSpeechTimeout }}"
                useTimeoutBasedEndpointing: {{ useTimeoutBasedEndpointing }}
            codeBlockFunction: "{{ codeBlockFunction }}"
            conditionalCases:
              - cases: "{{ cases }}"
            enableGenerativeFallback: {{ enableGenerativeFallback }}
            generators:
              - generator: "{{ generator }}"
                inputParameters: "{{ inputParameters }}"
                outputParameter: "{{ outputParameter }}"
            messages:
              - channel: "{{ channel }}"
                conversationSuccess:
                  metadata: "{{ metadata }}"
                endInteraction: "{{ endInteraction }}"
                knowledgeInfoCard: "{{ knowledgeInfoCard }}"
                liveAgentHandoff:
                  metadata: "{{ metadata }}"
                mixedAudio:
                  segments:
                    - allowPlaybackInterruption: {{ allowPlaybackInterruption }}
                      audio: "{{ audio }}"
                      uri: "{{ uri }}"
                outputAudioText:
                  allowPlaybackInterruption: {{ allowPlaybackInterruption }}
                  ssml: "{{ ssml }}"
                  text: "{{ text }}"
                payload: "{{ payload }}"
                playAudio:
                  allowPlaybackInterruption: {{ allowPlaybackInterruption }}
                  audioUri: "{{ audioUri }}"
                responseType: "{{ responseType }}"
                telephonyTransferCall:
                  phoneNumber: "{{ phoneNumber }}"
                text:
                  allowPlaybackInterruption: {{ allowPlaybackInterruption }}
                  text:
                    - "{{ text }}"
                toolCall:
                  action: "{{ action }}"
                  inputParameters: "{{ inputParameters }}"
                  tool: "{{ tool }}"
            returnPartialResponses: {{ returnPartialResponses }}
            setParameterActions:
              - parameter: "{{ parameter }}"
                value: "{{ value }}"
            tag: "{{ tag }}"
            webhook: "{{ webhook }}"
    - name: language_code
      value: "{{ language_code }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_agents_flows_transition_route_groups_patch"
    values={[
        { label: 'projects_locations_agents_flows_transition_route_groups_patch', value: 'projects_locations_agents_flows_transition_route_groups_patch' },
        { label: 'projects_locations_agents_transition_route_groups_patch', value: 'projects_locations_agents_transition_route_groups_patch' }
    ]}
>
<TabItem value="projects_locations_agents_flows_transition_route_groups_patch">

No description available.

```sql
UPDATE google.dialogflow.transition_route_groups
SET 
data__displayName = '{{ displayName }}',
data__name = '{{ name }}',
data__transitionRoutes = '{{ transitionRoutes }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND agents_id = '{{ agents_id }}' --required
AND flows_id = '{{ flows_id }}' --required
AND transition_route_groups_id = '{{ transition_route_groups_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND language_code = '{{ language_code}}'
AND update_mask = '{{ update_mask}}'
RETURNING
name,
displayName,
transitionRoutes;
```
</TabItem>
<TabItem value="projects_locations_agents_transition_route_groups_patch">

No description available.

```sql
UPDATE google.dialogflow.transition_route_groups
SET 
data__displayName = '{{ displayName }}',
data__name = '{{ name }}',
data__transitionRoutes = '{{ transitionRoutes }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND agents_id = '{{ agents_id }}' --required
AND transition_route_groups_id = '{{ transition_route_groups_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND language_code = '{{ language_code}}'
AND update_mask = '{{ update_mask}}'
RETURNING
name,
displayName,
transitionRoutes;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_agents_flows_transition_route_groups_delete"
    values={[
        { label: 'projects_locations_agents_flows_transition_route_groups_delete', value: 'projects_locations_agents_flows_transition_route_groups_delete' },
        { label: 'projects_locations_agents_transition_route_groups_delete', value: 'projects_locations_agents_transition_route_groups_delete' }
    ]}
>
<TabItem value="projects_locations_agents_flows_transition_route_groups_delete">

No description available.

```sql
DELETE FROM google.dialogflow.transition_route_groups
WHERE locations_id = '{{ locations_id }}' --required
AND agents_id = '{{ agents_id }}' --required
AND flows_id = '{{ flows_id }}' --required
AND transition_route_groups_id = '{{ transition_route_groups_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND force = '{{ force }}'
;
```
</TabItem>
<TabItem value="projects_locations_agents_transition_route_groups_delete">

No description available.

```sql
DELETE FROM google.dialogflow.transition_route_groups
WHERE locations_id = '{{ locations_id }}' --required
AND agents_id = '{{ agents_id }}' --required
AND transition_route_groups_id = '{{ transition_route_groups_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND force = '{{ force }}'
;
```
</TabItem>
</Tabs>
