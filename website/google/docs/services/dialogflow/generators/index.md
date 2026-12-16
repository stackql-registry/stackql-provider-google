--- 
title: generators
hide_title: false
hide_table_of_contents: false
keywords:
  - generators
  - dialogflow
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the generators resource in the google dialogflow service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>generators</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="generators" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dialogflow.generators" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_agents_generators_get"
    values={[
        { label: 'projects_locations_agents_generators_get', value: 'projects_locations_agents_generators_get' },
        { label: 'projects_locations_agents_generators_list', value: 'projects_locations_agents_generators_list' }
    ]}
>
<TabItem value="projects_locations_agents_generators_get">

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
    <td><CopyableCode code="llmModelSettings" /></td>
    <td><code>object</code></td>
    <td> (id: GoogleCloudDialogflowCxV3LlmModelSettings)</td>
</tr>
<tr>
    <td><CopyableCode code="modelParameter" /></td>
    <td><code>object</code></td>
    <td> (id: GoogleCloudDialogflowCxV3GeneratorModelParameter)</td>
</tr>
<tr>
    <td><CopyableCode code="placeholders" /></td>
    <td><code>array</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="promptText" /></td>
    <td><code>object</code></td>
    <td> (id: GoogleCloudDialogflowCxV3Phrase)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_agents_generators_list">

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
    <td><CopyableCode code="llmModelSettings" /></td>
    <td><code>object</code></td>
    <td> (id: GoogleCloudDialogflowCxV3LlmModelSettings)</td>
</tr>
<tr>
    <td><CopyableCode code="modelParameter" /></td>
    <td><code>object</code></td>
    <td> (id: GoogleCloudDialogflowCxV3GeneratorModelParameter)</td>
</tr>
<tr>
    <td><CopyableCode code="placeholders" /></td>
    <td><code>array</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="promptText" /></td>
    <td><code>object</code></td>
    <td> (id: GoogleCloudDialogflowCxV3Phrase)</td>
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
    <td><a href="#projects_locations_agents_generators_get"><CopyableCode code="projects_locations_agents_generators_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-generators_id"><code>generators_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-language_code"><code>language_code</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_generators_list"><CopyableCode code="projects_locations_agents_generators_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-language_code"><code>language_code</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_generators_create"><CopyableCode code="projects_locations_agents_generators_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-language_code"><code>language_code</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_generators_patch"><CopyableCode code="projects_locations_agents_generators_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-generators_id"><code>generators_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-language_code"><code>language_code</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_generators_delete"><CopyableCode code="projects_locations_agents_generators_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-generators_id"><code>generators_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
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
<tr id="parameter-generators_id">
    <td><CopyableCode code="generators_id" /></td>
    <td><code>string</code></td>
    <td> (wire: generatorsId)</td>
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
    defaultValue="projects_locations_agents_generators_get"
    values={[
        { label: 'projects_locations_agents_generators_get', value: 'projects_locations_agents_generators_get' },
        { label: 'projects_locations_agents_generators_list', value: 'projects_locations_agents_generators_list' }
    ]}
>
<TabItem value="projects_locations_agents_generators_get">

Successful response

```sql
SELECT
name,
displayName,
llmModelSettings,
modelParameter,
placeholders,
promptText
FROM google.dialogflow.generators
WHERE locations_id = '{{ locations_id }}' -- required
AND agents_id = '{{ agents_id }}' -- required
AND generators_id = '{{ generators_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND language_code = '{{ language_code }}'
;
```
</TabItem>
<TabItem value="projects_locations_agents_generators_list">

Successful response

```sql
SELECT
name,
displayName,
llmModelSettings,
modelParameter,
placeholders,
promptText
FROM google.dialogflow.generators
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
    defaultValue="projects_locations_agents_generators_create"
    values={[
        { label: 'projects_locations_agents_generators_create', value: 'projects_locations_agents_generators_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_agents_generators_create">

No description available.

```sql
INSERT INTO google.dialogflow.generators (
data__displayName,
data__llmModelSettings,
data__modelParameter,
data__name,
data__placeholders,
data__promptText,
locations_id,
agents_id,
projectsId,
language_code
)
SELECT 
'{{ displayName }}',
'{{ llmModelSettings }}',
'{{ modelParameter }}',
'{{ name }}',
'{{ placeholders }}',
'{{ promptText }}',
'{{ locations_id }}',
'{{ agents_id }}',
'{{ projectsId }}',
'{{ language_code }}'
RETURNING
name,
displayName,
llmModelSettings,
modelParameter,
placeholders,
promptText
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: generators
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the generators resource.
    - name: agents_id
      value: "{{ agents_id }}"
      description: Required parameter for the generators resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the generators resource.
    - name: displayName
      value: "{{ displayName }}"
    - name: llmModelSettings
      value:
        model: "{{ model }}"
        promptText: "{{ promptText }}"
    - name: modelParameter
      value:
        maxDecodeSteps: {{ maxDecodeSteps }}
        temperature: {{ temperature }}
        topK: {{ topK }}
        topP: {{ topP }}
    - name: name
      value: "{{ name }}"
    - name: placeholders
      value:
        - id: "{{ id }}"
          name: "{{ name }}"
    - name: promptText
      value:
        text: "{{ text }}"
    - name: language_code
      value: "{{ language_code }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_agents_generators_patch"
    values={[
        { label: 'projects_locations_agents_generators_patch', value: 'projects_locations_agents_generators_patch' }
    ]}
>
<TabItem value="projects_locations_agents_generators_patch">

No description available.

```sql
UPDATE google.dialogflow.generators
SET 
data__displayName = '{{ displayName }}',
data__llmModelSettings = '{{ llmModelSettings }}',
data__modelParameter = '{{ modelParameter }}',
data__name = '{{ name }}',
data__placeholders = '{{ placeholders }}',
data__promptText = '{{ promptText }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND agents_id = '{{ agents_id }}' --required
AND generators_id = '{{ generators_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND language_code = '{{ language_code}}'
AND update_mask = '{{ update_mask}}'
RETURNING
name,
displayName,
llmModelSettings,
modelParameter,
placeholders,
promptText;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_agents_generators_delete"
    values={[
        { label: 'projects_locations_agents_generators_delete', value: 'projects_locations_agents_generators_delete' }
    ]}
>
<TabItem value="projects_locations_agents_generators_delete">

No description available.

```sql
DELETE FROM google.dialogflow.generators
WHERE locations_id = '{{ locations_id }}' --required
AND agents_id = '{{ agents_id }}' --required
AND generators_id = '{{ generators_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND force = '{{ force }}'
;
```
</TabItem>
</Tabs>
