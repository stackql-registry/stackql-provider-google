--- 
title: intents
hide_title: false
hide_table_of_contents: false
keywords:
  - intents
  - dialogflow
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the intents resource in the google dialogflow service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>intents</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="intents" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dialogflow.intents" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_agents_intents_get"
    values={[
        { label: 'projects_locations_agents_intents_get', value: 'projects_locations_agents_intents_get' },
        { label: 'projects_locations_agents_intents_list', value: 'projects_locations_agents_intents_list' }
    ]}
>
<TabItem value="projects_locations_agents_intents_get">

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
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="dtmfPattern" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="isFallback" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="parameters" /></td>
    <td><code>array</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="priority" /></td>
    <td><code>integer (int32)</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="trainingPhrases" /></td>
    <td><code>array</code></td>
    <td></td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_agents_intents_list">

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
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="dtmfPattern" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="isFallback" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="parameters" /></td>
    <td><code>array</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="priority" /></td>
    <td><code>integer (int32)</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="trainingPhrases" /></td>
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
    <td><a href="#projects_locations_agents_intents_get"><CopyableCode code="projects_locations_agents_intents_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-intents_id"><code>intents_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-language_code"><code>language_code</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_intents_list"><CopyableCode code="projects_locations_agents_intents_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-intent_view"><code>intent_view</code></a>, <a href="#parameter-language_code"><code>language_code</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_intents_create"><CopyableCode code="projects_locations_agents_intents_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-language_code"><code>language_code</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_intents_patch"><CopyableCode code="projects_locations_agents_intents_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-intents_id"><code>intents_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-language_code"><code>language_code</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_intents_delete"><CopyableCode code="projects_locations_agents_intents_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-intents_id"><code>intents_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_intents_export"><CopyableCode code="projects_locations_agents_intents_export" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-agentsId"><code>agentsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_intents_import"><CopyableCode code="projects_locations_agents_intents_import" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-agentsId"><code>agentsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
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
<tr id="parameter-agentsId">
    <td><CopyableCode code="agentsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-agents_id">
    <td><CopyableCode code="agents_id" /></td>
    <td><code>string</code></td>
    <td> (wire: agentsId)</td>
</tr>
<tr id="parameter-intents_id">
    <td><CopyableCode code="intents_id" /></td>
    <td><code>string</code></td>
    <td> (wire: intentsId)</td>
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
<tr id="parameter-intent_view">
    <td><CopyableCode code="intent_view" /></td>
    <td><code>string</code></td>
    <td> (wire: intentView)</td>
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
    defaultValue="projects_locations_agents_intents_get"
    values={[
        { label: 'projects_locations_agents_intents_get', value: 'projects_locations_agents_intents_get' },
        { label: 'projects_locations_agents_intents_list', value: 'projects_locations_agents_intents_list' }
    ]}
>
<TabItem value="projects_locations_agents_intents_get">

Successful response

```sql
SELECT
name,
description,
displayName,
dtmfPattern,
isFallback,
labels,
parameters,
priority,
trainingPhrases
FROM google.dialogflow.intents
WHERE locations_id = '{{ locations_id }}' -- required
AND agents_id = '{{ agents_id }}' -- required
AND intents_id = '{{ intents_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND language_code = '{{ language_code }}'
;
```
</TabItem>
<TabItem value="projects_locations_agents_intents_list">

Successful response

```sql
SELECT
name,
description,
displayName,
dtmfPattern,
isFallback,
labels,
parameters,
priority,
trainingPhrases
FROM google.dialogflow.intents
WHERE locations_id = '{{ locations_id }}' -- required
AND agents_id = '{{ agents_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND intent_view = '{{ intent_view }}'
AND language_code = '{{ language_code }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_locations_agents_intents_create"
    values={[
        { label: 'projects_locations_agents_intents_create', value: 'projects_locations_agents_intents_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_agents_intents_create">

No description available.

```sql
INSERT INTO google.dialogflow.intents (
data__description,
data__displayName,
data__dtmfPattern,
data__isFallback,
data__labels,
data__name,
data__parameters,
data__priority,
data__trainingPhrases,
locations_id,
agents_id,
projectsId,
language_code
)
SELECT 
'{{ description }}',
'{{ displayName }}',
'{{ dtmfPattern }}',
{{ isFallback }},
'{{ labels }}',
'{{ name }}',
'{{ parameters }}',
{{ priority }},
'{{ trainingPhrases }}',
'{{ locations_id }}',
'{{ agents_id }}',
'{{ projectsId }}',
'{{ language_code }}'
RETURNING
name,
description,
displayName,
dtmfPattern,
isFallback,
labels,
parameters,
priority,
trainingPhrases
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: intents
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the intents resource.
    - name: agents_id
      value: "{{ agents_id }}"
      description: Required parameter for the intents resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the intents resource.
    - name: description
      value: "{{ description }}"
    - name: displayName
      value: "{{ displayName }}"
    - name: dtmfPattern
      value: "{{ dtmfPattern }}"
    - name: isFallback
      value: {{ isFallback }}
    - name: labels
      value: "{{ labels }}"
    - name: name
      value: "{{ name }}"
    - name: parameters
      value:
        - entityType: "{{ entityType }}"
          id: "{{ id }}"
          isList: {{ isList }}
          redact: {{ redact }}
    - name: priority
      value: {{ priority }}
    - name: trainingPhrases
      value:
        - id: "{{ id }}"
          parts: "{{ parts }}"
          repeatCount: {{ repeatCount }}
    - name: language_code
      value: "{{ language_code }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_agents_intents_patch"
    values={[
        { label: 'projects_locations_agents_intents_patch', value: 'projects_locations_agents_intents_patch' }
    ]}
>
<TabItem value="projects_locations_agents_intents_patch">

No description available.

```sql
UPDATE google.dialogflow.intents
SET 
data__description = '{{ description }}',
data__displayName = '{{ displayName }}',
data__dtmfPattern = '{{ dtmfPattern }}',
data__isFallback = {{ isFallback }},
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__parameters = '{{ parameters }}',
data__priority = {{ priority }},
data__trainingPhrases = '{{ trainingPhrases }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND agents_id = '{{ agents_id }}' --required
AND intents_id = '{{ intents_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND language_code = '{{ language_code}}'
AND update_mask = '{{ update_mask}}'
RETURNING
name,
description,
displayName,
dtmfPattern,
isFallback,
labels,
parameters,
priority,
trainingPhrases;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_agents_intents_delete"
    values={[
        { label: 'projects_locations_agents_intents_delete', value: 'projects_locations_agents_intents_delete' }
    ]}
>
<TabItem value="projects_locations_agents_intents_delete">

No description available.

```sql
DELETE FROM google.dialogflow.intents
WHERE locations_id = '{{ locations_id }}' --required
AND agents_id = '{{ agents_id }}' --required
AND intents_id = '{{ intents_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="projects_locations_agents_intents_export"
    values={[
        { label: 'projects_locations_agents_intents_export', value: 'projects_locations_agents_intents_export' },
        { label: 'projects_locations_agents_intents_import', value: 'projects_locations_agents_intents_import' }
    ]}
>
<TabItem value="projects_locations_agents_intents_export">

Successful response

```sql
EXEC google.dialogflow.intents.projects_locations_agents_intents_export 
@locationsId='{{ locationsId }}' --required, 
@agentsId='{{ agentsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"dataFormat": "{{ dataFormat }}", 
"intents": "{{ intents }}", 
"intentsContentInline": {{ intentsContentInline }}, 
"intentsUri": "{{ intentsUri }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_agents_intents_import">

Successful response

```sql
EXEC google.dialogflow.intents.projects_locations_agents_intents_import 
@locationsId='{{ locationsId }}' --required, 
@agentsId='{{ agentsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"intentsContent": "{{ intentsContent }}", 
"intentsUri": "{{ intentsUri }}", 
"mergeOption": "{{ mergeOption }}"
}'
;
```
</TabItem>
</Tabs>
