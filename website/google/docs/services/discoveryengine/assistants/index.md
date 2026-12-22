--- 
title: assistants
hide_title: false
hide_table_of_contents: false
keywords:
  - assistants
  - discoveryengine
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the assistants resource in the google discoveryengine service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>assistants</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="assistants" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.discoveryengine.assistants" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_collections_engines_assistants_get"
    values={[
        { label: 'projects_locations_collections_engines_assistants_get', value: 'projects_locations_collections_engines_assistants_get' },
        { label: 'projects_locations_collections_engines_assistants_list', value: 'projects_locations_collections_engines_assistants_list' }
    ]}
>
<TabItem value="projects_locations_collections_engines_assistants_get">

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
    <td>Immutable. Resource name of the assistant. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/collections/&#123;collection&#125;/engines/&#123;engine&#125;/assistants/&#123;assistant&#125;` It must be a UTF-8 encoded string with a length limit of 1024 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Represents the time when this Assistant was created.</td>
</tr>
<tr>
    <td><CopyableCode code="customerPolicy" /></td>
    <td><code>object</code></td>
    <td>Optional. Customer policy for the assistant. (id: GoogleCloudDiscoveryengineV1AssistantCustomerPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="defaultWebGroundingToggleOff" /></td>
    <td><code>boolean</code></td>
    <td>Optional. This field controls the default web grounding toggle for end users if `web_grounding_type` is set to `WEB_GROUNDING_TYPE_GOOGLE_SEARCH` or `WEB_GROUNDING_TYPE_ENTERPRISE_WEB_SEARCH`. By default, this field is set to false. If `web_grounding_type` is `WEB_GROUNDING_TYPE_GOOGLE_SEARCH` or `WEB_GROUNDING_TYPE_ENTERPRISE_WEB_SEARCH`, end users will have web grounding enabled by default on UI. If true, grounding toggle will be disabled by default on UI. End users can still enable web grounding in the UI if web grounding is enabled.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description for additional information. Expected to be shown on the configuration UI, not to the users of the assistant.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The assistant display name. It must be a UTF-8 encoded string with a length limit of 128 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="enabledTools" /></td>
    <td><code>object</code></td>
    <td>Optional. The enabled tools on this assistant. The keys are data connector resource names, in the format `projects/&#123;project&#125;/locations/&#123;location&#125;/collections/&#123;collection&#125;/dataConnector`. The values are the tools that the admin enabled on that connector. Admins can selectively enable tools on any of the connectors that they created in the project. For example: ``` &#123; "projects/my-project/locations/global/collections/jira1/dataConnector": &#123; "toolInfo": [ &#123; "toolName": "create_jira_issue", "toolDisplayName": "Create Jira issue" &#125;, &#123; "toolName": "update_jira_issue", "toolDisplayName": "Update Jira issue" &#125; ] &#125; &#125; ```</td>
</tr>
<tr>
    <td><CopyableCode code="generationConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for the generation of the assistant response. (id: GoogleCloudDiscoveryengineV1AssistantGenerationConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Represents the time when this Assistant was most recently updated.</td>
</tr>
<tr>
    <td><CopyableCode code="webGroundingType" /></td>
    <td><code>string</code></td>
    <td>Optional. The type of web grounding to use. (WEB_GROUNDING_TYPE_UNSPECIFIED, WEB_GROUNDING_TYPE_DISABLED, WEB_GROUNDING_TYPE_GOOGLE_SEARCH, WEB_GROUNDING_TYPE_ENTERPRISE_WEB_SEARCH)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_collections_engines_assistants_list">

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
    <td>Immutable. Resource name of the assistant. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/collections/&#123;collection&#125;/engines/&#123;engine&#125;/assistants/&#123;assistant&#125;` It must be a UTF-8 encoded string with a length limit of 1024 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Represents the time when this Assistant was created.</td>
</tr>
<tr>
    <td><CopyableCode code="customerPolicy" /></td>
    <td><code>object</code></td>
    <td>Optional. Customer policy for the assistant. (id: GoogleCloudDiscoveryengineV1AssistantCustomerPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="defaultWebGroundingToggleOff" /></td>
    <td><code>boolean</code></td>
    <td>Optional. This field controls the default web grounding toggle for end users if `web_grounding_type` is set to `WEB_GROUNDING_TYPE_GOOGLE_SEARCH` or `WEB_GROUNDING_TYPE_ENTERPRISE_WEB_SEARCH`. By default, this field is set to false. If `web_grounding_type` is `WEB_GROUNDING_TYPE_GOOGLE_SEARCH` or `WEB_GROUNDING_TYPE_ENTERPRISE_WEB_SEARCH`, end users will have web grounding enabled by default on UI. If true, grounding toggle will be disabled by default on UI. End users can still enable web grounding in the UI if web grounding is enabled.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description for additional information. Expected to be shown on the configuration UI, not to the users of the assistant.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The assistant display name. It must be a UTF-8 encoded string with a length limit of 128 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="enabledTools" /></td>
    <td><code>object</code></td>
    <td>Optional. The enabled tools on this assistant. The keys are data connector resource names, in the format `projects/&#123;project&#125;/locations/&#123;location&#125;/collections/&#123;collection&#125;/dataConnector`. The values are the tools that the admin enabled on that connector. Admins can selectively enable tools on any of the connectors that they created in the project. For example: ``` &#123; "projects/my-project/locations/global/collections/jira1/dataConnector": &#123; "toolInfo": [ &#123; "toolName": "create_jira_issue", "toolDisplayName": "Create Jira issue" &#125;, &#123; "toolName": "update_jira_issue", "toolDisplayName": "Update Jira issue" &#125; ] &#125; &#125; ```</td>
</tr>
<tr>
    <td><CopyableCode code="generationConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for the generation of the assistant response. (id: GoogleCloudDiscoveryengineV1AssistantGenerationConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Represents the time when this Assistant was most recently updated.</td>
</tr>
<tr>
    <td><CopyableCode code="webGroundingType" /></td>
    <td><code>string</code></td>
    <td>Optional. The type of web grounding to use. (WEB_GROUNDING_TYPE_UNSPECIFIED, WEB_GROUNDING_TYPE_DISABLED, WEB_GROUNDING_TYPE_GOOGLE_SEARCH, WEB_GROUNDING_TYPE_ENTERPRISE_WEB_SEARCH)</td>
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
    <td><a href="#projects_locations_collections_engines_assistants_get"><CopyableCode code="projects_locations_collections_engines_assistants_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-engines_id"><code>engines_id</code></a>, <a href="#parameter-assistants_id"><code>assistants_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets an Assistant.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_engines_assistants_list"><CopyableCode code="projects_locations_collections_engines_assistants_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-engines_id"><code>engines_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all Assistants under an Engine.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_engines_assistants_create"><CopyableCode code="projects_locations_collections_engines_assistants_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-engines_id"><code>engines_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-assistant_id"><code>assistant_id</code></a></td>
    <td>Creates an Assistant.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_engines_assistants_patch"><CopyableCode code="projects_locations_collections_engines_assistants_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-engines_id"><code>engines_id</code></a>, <a href="#parameter-assistants_id"><code>assistants_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates an Assistant</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_engines_assistants_delete"><CopyableCode code="projects_locations_collections_engines_assistants_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-engines_id"><code>engines_id</code></a>, <a href="#parameter-assistants_id"><code>assistants_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes an Assistant.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_engines_assistants_stream_assist"><CopyableCode code="projects_locations_collections_engines_assistants_stream_assist" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-collectionsId"><code>collectionsId</code></a>, <a href="#parameter-enginesId"><code>enginesId</code></a>, <a href="#parameter-assistantsId"><code>assistantsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Assists the user with a query in a streaming fashion.</td>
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
<tr id="parameter-assistantsId">
    <td><CopyableCode code="assistantsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-assistants_id">
    <td><CopyableCode code="assistants_id" /></td>
    <td><code>string</code></td>
    <td> (wire: assistantsId)</td>
</tr>
<tr id="parameter-collectionsId">
    <td><CopyableCode code="collectionsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-collections_id">
    <td><CopyableCode code="collections_id" /></td>
    <td><code>string</code></td>
    <td> (wire: collectionsId)</td>
</tr>
<tr id="parameter-enginesId">
    <td><CopyableCode code="enginesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-engines_id">
    <td><CopyableCode code="engines_id" /></td>
    <td><code>string</code></td>
    <td> (wire: enginesId)</td>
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
<tr id="parameter-assistant_id">
    <td><CopyableCode code="assistant_id" /></td>
    <td><code>string</code></td>
    <td> (wire: assistantId)</td>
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
    defaultValue="projects_locations_collections_engines_assistants_get"
    values={[
        { label: 'projects_locations_collections_engines_assistants_get', value: 'projects_locations_collections_engines_assistants_get' },
        { label: 'projects_locations_collections_engines_assistants_list', value: 'projects_locations_collections_engines_assistants_list' }
    ]}
>
<TabItem value="projects_locations_collections_engines_assistants_get">

Gets an Assistant.

```sql
SELECT
name,
createTime,
customerPolicy,
defaultWebGroundingToggleOff,
description,
displayName,
enabledTools,
generationConfig,
updateTime,
webGroundingType
FROM google.discoveryengine.assistants
WHERE locations_id = '{{ locations_id }}' -- required
AND collections_id = '{{ collections_id }}' -- required
AND engines_id = '{{ engines_id }}' -- required
AND assistants_id = '{{ assistants_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_collections_engines_assistants_list">

Lists all Assistants under an Engine.

```sql
SELECT
name,
createTime,
customerPolicy,
defaultWebGroundingToggleOff,
description,
displayName,
enabledTools,
generationConfig,
updateTime,
webGroundingType
FROM google.discoveryengine.assistants
WHERE locations_id = '{{ locations_id }}' -- required
AND collections_id = '{{ collections_id }}' -- required
AND engines_id = '{{ engines_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_locations_collections_engines_assistants_create"
    values={[
        { label: 'projects_locations_collections_engines_assistants_create', value: 'projects_locations_collections_engines_assistants_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_collections_engines_assistants_create">

Creates an Assistant.

```sql
INSERT INTO google.discoveryengine.assistants (
data__customerPolicy,
data__defaultWebGroundingToggleOff,
data__description,
data__displayName,
data__enabledTools,
data__generationConfig,
data__name,
data__webGroundingType,
locations_id,
collections_id,
engines_id,
projectsId,
assistant_id
)
SELECT 
'{{ customerPolicy }}',
{{ defaultWebGroundingToggleOff }},
'{{ description }}',
'{{ displayName }}',
'{{ enabledTools }}',
'{{ generationConfig }}',
'{{ name }}',
'{{ webGroundingType }}',
'{{ locations_id }}',
'{{ collections_id }}',
'{{ engines_id }}',
'{{ projectsId }}',
'{{ assistant_id }}'
RETURNING
name,
createTime,
customerPolicy,
defaultWebGroundingToggleOff,
description,
displayName,
enabledTools,
generationConfig,
updateTime,
webGroundingType
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: assistants
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the assistants resource.
    - name: collections_id
      value: "{{ collections_id }}"
      description: Required parameter for the assistants resource.
    - name: engines_id
      value: "{{ engines_id }}"
      description: Required parameter for the assistants resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the assistants resource.
    - name: customerPolicy
      description: |
        Optional. Customer policy for the assistant.
      value:
        bannedPhrases:
          - ignoreDiacritics: {{ ignoreDiacritics }}
            matchType: "{{ matchType }}"
            phrase: "{{ phrase }}"
        dataProtectionPolicy:
          sensitiveDataProtectionPolicy:
            policy: "{{ policy }}"
        modelArmorConfig:
          failureMode: "{{ failureMode }}"
          responseTemplate: "{{ responseTemplate }}"
          userPromptTemplate: "{{ userPromptTemplate }}"
    - name: defaultWebGroundingToggleOff
      value: {{ defaultWebGroundingToggleOff }}
      description: |
        Optional. This field controls the default web grounding toggle for end users if \`web_grounding_type\` is set to \`WEB_GROUNDING_TYPE_GOOGLE_SEARCH\` or \`WEB_GROUNDING_TYPE_ENTERPRISE_WEB_SEARCH\`. By default, this field is set to false. If \`web_grounding_type\` is \`WEB_GROUNDING_TYPE_GOOGLE_SEARCH\` or \`WEB_GROUNDING_TYPE_ENTERPRISE_WEB_SEARCH\`, end users will have web grounding enabled by default on UI. If true, grounding toggle will be disabled by default on UI. End users can still enable web grounding in the UI if web grounding is enabled.
    - name: description
      value: "{{ description }}"
      description: |
        Optional. Description for additional information. Expected to be shown on the configuration UI, not to the users of the assistant.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Required. The assistant display name. It must be a UTF-8 encoded string with a length limit of 128 characters.
    - name: enabledTools
      value: "{{ enabledTools }}"
      description: |
        Optional. The enabled tools on this assistant. The keys are data connector resource names, in the format \`projects/{project}/locations/{location}/collections/{collection}/dataConnector\`. The values are the tools that the admin enabled on that connector. Admins can selectively enable tools on any of the connectors that they created in the project. For example: \`\`\` { "projects/my-project/locations/global/collections/jira1/dataConnector": { "toolInfo": [ { "toolName": "create_jira_issue", "toolDisplayName": "Create Jira issue" }, { "toolName": "update_jira_issue", "toolDisplayName": "Update Jira issue" } ] } } \`\`\`
    - name: generationConfig
      description: |
        Optional. Configuration for the generation of the assistant response.
      value:
        allowedModelIds:
          - "{{ allowedModelIds }}"
        defaultLanguage: "{{ defaultLanguage }}"
        defaultModelId: "{{ defaultModelId }}"
        systemInstruction:
          additionalSystemInstruction: "{{ additionalSystemInstruction }}"
    - name: name
      value: "{{ name }}"
      description: |
        Immutable. Resource name of the assistant. Format: \`projects/{project}/locations/{location}/collections/{collection}/engines/{engine}/assistants/{assistant}\` It must be a UTF-8 encoded string with a length limit of 1024 characters.
    - name: webGroundingType
      value: "{{ webGroundingType }}"
      description: |
        Optional. The type of web grounding to use.
      valid_values: ['WEB_GROUNDING_TYPE_UNSPECIFIED', 'WEB_GROUNDING_TYPE_DISABLED', 'WEB_GROUNDING_TYPE_GOOGLE_SEARCH', 'WEB_GROUNDING_TYPE_ENTERPRISE_WEB_SEARCH']
    - name: assistant_id
      value: "{{ assistant_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_collections_engines_assistants_patch"
    values={[
        { label: 'projects_locations_collections_engines_assistants_patch', value: 'projects_locations_collections_engines_assistants_patch' }
    ]}
>
<TabItem value="projects_locations_collections_engines_assistants_patch">

Updates an Assistant

```sql
UPDATE google.discoveryengine.assistants
SET 
data__customerPolicy = '{{ customerPolicy }}',
data__defaultWebGroundingToggleOff = {{ defaultWebGroundingToggleOff }},
data__description = '{{ description }}',
data__displayName = '{{ displayName }}',
data__enabledTools = '{{ enabledTools }}',
data__generationConfig = '{{ generationConfig }}',
data__name = '{{ name }}',
data__webGroundingType = '{{ webGroundingType }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND collections_id = '{{ collections_id }}' --required
AND engines_id = '{{ engines_id }}' --required
AND assistants_id = '{{ assistants_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
createTime,
customerPolicy,
defaultWebGroundingToggleOff,
description,
displayName,
enabledTools,
generationConfig,
updateTime,
webGroundingType;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_collections_engines_assistants_delete"
    values={[
        { label: 'projects_locations_collections_engines_assistants_delete', value: 'projects_locations_collections_engines_assistants_delete' }
    ]}
>
<TabItem value="projects_locations_collections_engines_assistants_delete">

Deletes an Assistant.

```sql
DELETE FROM google.discoveryengine.assistants
WHERE locations_id = '{{ locations_id }}' --required
AND collections_id = '{{ collections_id }}' --required
AND engines_id = '{{ engines_id }}' --required
AND assistants_id = '{{ assistants_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="projects_locations_collections_engines_assistants_stream_assist"
    values={[
        { label: 'projects_locations_collections_engines_assistants_stream_assist', value: 'projects_locations_collections_engines_assistants_stream_assist' }
    ]}
>
<TabItem value="projects_locations_collections_engines_assistants_stream_assist">

Assists the user with a query in a streaming fashion.

```sql
EXEC google.discoveryengine.assistants.projects_locations_collections_engines_assistants_stream_assist 
@locationsId='{{ locationsId }}' --required, 
@collectionsId='{{ collectionsId }}' --required, 
@enginesId='{{ enginesId }}' --required, 
@assistantsId='{{ assistantsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"agentsSpec": "{{ agentsSpec }}", 
"generationSpec": "{{ generationSpec }}", 
"query": "{{ query }}", 
"session": "{{ session }}", 
"toolsSpec": "{{ toolsSpec }}", 
"userMetadata": "{{ userMetadata }}"
}'
;
```
</TabItem>
</Tabs>
