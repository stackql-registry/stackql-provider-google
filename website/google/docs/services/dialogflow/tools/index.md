--- 
title: tools
hide_title: false
hide_table_of_contents: false
keywords:
  - tools
  - dialogflow
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the tools resource in the google dialogflow service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>tools</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="tools" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dialogflow.tools" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_agents_tools_get"
    values={[
        { label: 'projects_locations_agents_tools_get', value: 'projects_locations_agents_tools_get' },
        { label: 'projects_locations_agents_tools_list', value: 'projects_locations_agents_tools_list' }
    ]}
>
<TabItem value="projects_locations_agents_tools_get">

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
    <td><CopyableCode code="dataStoreSpec" /></td>
    <td><code>object</code></td>
    <td> (id: GoogleCloudDialogflowCxV3ToolDataStoreTool)</td>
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
    <td><CopyableCode code="functionSpec" /></td>
    <td><code>object</code></td>
    <td> (id: GoogleCloudDialogflowCxV3ToolFunctionTool)</td>
</tr>
<tr>
    <td><CopyableCode code="openApiSpec" /></td>
    <td><code>object</code></td>
    <td> (id: GoogleCloudDialogflowCxV3ToolOpenApiTool)</td>
</tr>
<tr>
    <td><CopyableCode code="toolType" /></td>
    <td><code>string</code></td>
    <td> (TOOL_TYPE_UNSPECIFIED, CUSTOMIZED_TOOL, BUILTIN_TOOL)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_agents_tools_list">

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
    <td><CopyableCode code="dataStoreSpec" /></td>
    <td><code>object</code></td>
    <td> (id: GoogleCloudDialogflowCxV3ToolDataStoreTool)</td>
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
    <td><CopyableCode code="functionSpec" /></td>
    <td><code>object</code></td>
    <td> (id: GoogleCloudDialogflowCxV3ToolFunctionTool)</td>
</tr>
<tr>
    <td><CopyableCode code="openApiSpec" /></td>
    <td><code>object</code></td>
    <td> (id: GoogleCloudDialogflowCxV3ToolOpenApiTool)</td>
</tr>
<tr>
    <td><CopyableCode code="toolType" /></td>
    <td><code>string</code></td>
    <td> (TOOL_TYPE_UNSPECIFIED, CUSTOMIZED_TOOL, BUILTIN_TOOL)</td>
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
    <td><a href="#projects_locations_agents_tools_get"><CopyableCode code="projects_locations_agents_tools_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-tools_id"><code>tools_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_tools_list"><CopyableCode code="projects_locations_agents_tools_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_tools_create"><CopyableCode code="projects_locations_agents_tools_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_tools_patch"><CopyableCode code="projects_locations_agents_tools_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-tools_id"><code>tools_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_tools_delete"><CopyableCode code="projects_locations_agents_tools_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-tools_id"><code>tools_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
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
<tr id="parameter-tools_id">
    <td><CopyableCode code="tools_id" /></td>
    <td><code>string</code></td>
    <td> (wire: toolsId)</td>
</tr>
<tr id="parameter-force">
    <td><CopyableCode code="force" /></td>
    <td><code>boolean</code></td>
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
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_agents_tools_get"
    values={[
        { label: 'projects_locations_agents_tools_get', value: 'projects_locations_agents_tools_get' },
        { label: 'projects_locations_agents_tools_list', value: 'projects_locations_agents_tools_list' }
    ]}
>
<TabItem value="projects_locations_agents_tools_get">

Successful response

```sql
SELECT
name,
dataStoreSpec,
description,
displayName,
functionSpec,
openApiSpec,
toolType
FROM google.dialogflow.tools
WHERE locations_id = '{{ locations_id }}' -- required
AND agents_id = '{{ agents_id }}' -- required
AND tools_id = '{{ tools_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_agents_tools_list">

Successful response

```sql
SELECT
name,
dataStoreSpec,
description,
displayName,
functionSpec,
openApiSpec,
toolType
FROM google.dialogflow.tools
WHERE locations_id = '{{ locations_id }}' -- required
AND agents_id = '{{ agents_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_locations_agents_tools_create"
    values={[
        { label: 'projects_locations_agents_tools_create', value: 'projects_locations_agents_tools_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_agents_tools_create">

No description available.

```sql
INSERT INTO google.dialogflow.tools (
data__dataStoreSpec,
data__description,
data__displayName,
data__functionSpec,
data__name,
data__openApiSpec,
locations_id,
agents_id,
projectsId
)
SELECT 
'{{ dataStoreSpec }}',
'{{ description }}',
'{{ displayName }}',
'{{ functionSpec }}',
'{{ name }}',
'{{ openApiSpec }}',
'{{ locations_id }}',
'{{ agents_id }}',
'{{ projectsId }}'
RETURNING
name,
dataStoreSpec,
description,
displayName,
functionSpec,
openApiSpec,
toolType
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: tools
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the tools resource.
    - name: agents_id
      value: "{{ agents_id }}"
      description: Required parameter for the tools resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the tools resource.
    - name: dataStoreSpec
      value:
        dataStoreConnections:
          - dataStore: "{{ dataStore }}"
            dataStoreType: "{{ dataStoreType }}"
            documentProcessingMode: "{{ documentProcessingMode }}"
        fallbackPrompt: "{{ fallbackPrompt }}"
    - name: description
      value: "{{ description }}"
    - name: displayName
      value: "{{ displayName }}"
    - name: functionSpec
      value:
        inputSchema: "{{ inputSchema }}"
        outputSchema: "{{ outputSchema }}"
    - name: name
      value: "{{ name }}"
    - name: openApiSpec
      value:
        authentication:
          apiKeyConfig:
            apiKey: "{{ apiKey }}"
            keyName: "{{ keyName }}"
            requestLocation: "{{ requestLocation }}"
            secretVersionForApiKey: "{{ secretVersionForApiKey }}"
          bearerTokenConfig:
            secretVersionForToken: "{{ secretVersionForToken }}"
            token: "{{ token }}"
          oauthConfig:
            clientId: "{{ clientId }}"
            clientSecret: "{{ clientSecret }}"
            oauthGrantType: "{{ oauthGrantType }}"
            scopes:
              - "{{ scopes }}"
            secretVersionForClientSecret: "{{ secretVersionForClientSecret }}"
            tokenEndpoint: "{{ tokenEndpoint }}"
          serviceAccountAuthConfig:
            serviceAccount: "{{ serviceAccount }}"
          serviceAgentAuthConfig:
            serviceAgentAuth: "{{ serviceAgentAuth }}"
        serviceDirectoryConfig:
          service: "{{ service }}"
        textSchema: "{{ textSchema }}"
        tlsConfig:
          caCerts:
            - cert: "{{ cert }}"
              displayName: "{{ displayName }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_agents_tools_patch"
    values={[
        { label: 'projects_locations_agents_tools_patch', value: 'projects_locations_agents_tools_patch' }
    ]}
>
<TabItem value="projects_locations_agents_tools_patch">

No description available.

```sql
UPDATE google.dialogflow.tools
SET 
data__dataStoreSpec = '{{ dataStoreSpec }}',
data__description = '{{ description }}',
data__displayName = '{{ displayName }}',
data__functionSpec = '{{ functionSpec }}',
data__name = '{{ name }}',
data__openApiSpec = '{{ openApiSpec }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND agents_id = '{{ agents_id }}' --required
AND tools_id = '{{ tools_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
dataStoreSpec,
description,
displayName,
functionSpec,
openApiSpec,
toolType;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_agents_tools_delete"
    values={[
        { label: 'projects_locations_agents_tools_delete', value: 'projects_locations_agents_tools_delete' }
    ]}
>
<TabItem value="projects_locations_agents_tools_delete">

No description available.

```sql
DELETE FROM google.dialogflow.tools
WHERE locations_id = '{{ locations_id }}' --required
AND agents_id = '{{ agents_id }}' --required
AND tools_id = '{{ tools_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND force = '{{ force }}'
;
```
</TabItem>
</Tabs>
