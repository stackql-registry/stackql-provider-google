--- 
title: environments
hide_title: false
hide_table_of_contents: false
keywords:
  - environments
  - dialogflow
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the environments resource in the google dialogflow service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>environments</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="environments" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dialogflow.environments" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_agents_environments_get"
    values={[
        { label: 'projects_locations_agents_environments_get', value: 'projects_locations_agents_environments_get' },
        { label: 'projects_locations_agents_environments_list', value: 'projects_locations_agents_environments_list' }
    ]}
>
<TabItem value="projects_locations_agents_environments_get">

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
    <td><CopyableCode code="testCasesConfig" /></td>
    <td><code>object</code></td>
    <td> (id: GoogleCloudDialogflowCxV3EnvironmentTestCasesConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="versionConfigs" /></td>
    <td><code>array</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="webhookConfig" /></td>
    <td><code>object</code></td>
    <td> (id: GoogleCloudDialogflowCxV3EnvironmentWebhookConfig)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_agents_environments_list">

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
    <td><CopyableCode code="testCasesConfig" /></td>
    <td><code>object</code></td>
    <td> (id: GoogleCloudDialogflowCxV3EnvironmentTestCasesConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="versionConfigs" /></td>
    <td><code>array</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="webhookConfig" /></td>
    <td><code>object</code></td>
    <td> (id: GoogleCloudDialogflowCxV3EnvironmentWebhookConfig)</td>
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
    <td><a href="#projects_locations_agents_environments_get"><CopyableCode code="projects_locations_agents_environments_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-environments_id"><code>environments_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_environments_list"><CopyableCode code="projects_locations_agents_environments_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_environments_create"><CopyableCode code="projects_locations_agents_environments_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_environments_patch"><CopyableCode code="projects_locations_agents_environments_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-environments_id"><code>environments_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_environments_delete"><CopyableCode code="projects_locations_agents_environments_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-environments_id"><code>environments_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_environments_deploy_flow"><CopyableCode code="projects_locations_agents_environments_deploy_flow" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-agentsId"><code>agentsId</code></a>, <a href="#parameter-environmentsId"><code>environmentsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_environments_lookup_environment_history"><CopyableCode code="projects_locations_agents_environments_lookup_environment_history" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-agentsId"><code>agentsId</code></a>, <a href="#parameter-environmentsId"><code>environmentsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-pageSize"><code>pageSize</code></a>, <a href="#parameter-pageToken"><code>pageToken</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_environments_run_continuous_test"><CopyableCode code="projects_locations_agents_environments_run_continuous_test" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-agentsId"><code>agentsId</code></a>, <a href="#parameter-environmentsId"><code>environmentsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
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
<tr id="parameter-environmentsId">
    <td><CopyableCode code="environmentsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-environments_id">
    <td><CopyableCode code="environments_id" /></td>
    <td><code>string</code></td>
    <td> (wire: environmentsId)</td>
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
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_agents_environments_get"
    values={[
        { label: 'projects_locations_agents_environments_get', value: 'projects_locations_agents_environments_get' },
        { label: 'projects_locations_agents_environments_list', value: 'projects_locations_agents_environments_list' }
    ]}
>
<TabItem value="projects_locations_agents_environments_get">

Successful response

```sql
SELECT
name,
description,
displayName,
testCasesConfig,
updateTime,
versionConfigs,
webhookConfig
FROM google.dialogflow.environments
WHERE locations_id = '{{ locations_id }}' -- required
AND agents_id = '{{ agents_id }}' -- required
AND environments_id = '{{ environments_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_agents_environments_list">

Successful response

```sql
SELECT
name,
description,
displayName,
testCasesConfig,
updateTime,
versionConfigs,
webhookConfig
FROM google.dialogflow.environments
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
    defaultValue="projects_locations_agents_environments_create"
    values={[
        { label: 'projects_locations_agents_environments_create', value: 'projects_locations_agents_environments_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_agents_environments_create">

No description available.

```sql
INSERT INTO google.dialogflow.environments (
data__description,
data__displayName,
data__name,
data__testCasesConfig,
data__versionConfigs,
data__webhookConfig,
locations_id,
agents_id,
projectsId
)
SELECT 
'{{ description }}',
'{{ displayName }}',
'{{ name }}',
'{{ testCasesConfig }}',
'{{ versionConfigs }}',
'{{ webhookConfig }}',
'{{ locations_id }}',
'{{ agents_id }}',
'{{ projectsId }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: environments
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the environments resource.
    - name: agents_id
      value: "{{ agents_id }}"
      description: Required parameter for the environments resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the environments resource.
    - name: description
      value: "{{ description }}"
    - name: displayName
      value: "{{ displayName }}"
    - name: name
      value: "{{ name }}"
    - name: testCasesConfig
      value:
        enableContinuousRun: {{ enableContinuousRun }}
        enablePredeploymentRun: {{ enablePredeploymentRun }}
        testCases:
          - "{{ testCases }}"
    - name: versionConfigs
      value:
        - version: "{{ version }}"
    - name: webhookConfig
      value:
        webhookOverrides:
          - disabled: {{ disabled }}
            displayName: "{{ displayName }}"
            genericWebService:
              allowedCaCerts:
                - "{{ allowedCaCerts }}"
              httpMethod: "{{ httpMethod }}"
              oauthConfig:
                clientId: "{{ clientId }}"
                clientSecret: "{{ clientSecret }}"
                scopes:
                  - "{{ scopes }}"
                secretVersionForClientSecret: "{{ secretVersionForClientSecret }}"
                tokenEndpoint: "{{ tokenEndpoint }}"
              parameterMapping: "{{ parameterMapping }}"
              password: "{{ password }}"
              requestBody: "{{ requestBody }}"
              requestHeaders: "{{ requestHeaders }}"
              secretVersionForUsernamePassword: "{{ secretVersionForUsernamePassword }}"
              secretVersionsForRequestHeaders: "{{ secretVersionsForRequestHeaders }}"
              serviceAccountAuthConfig:
                serviceAccount: "{{ serviceAccount }}"
              serviceAgentAuth: "{{ serviceAgentAuth }}"
              uri: "{{ uri }}"
              username: "{{ username }}"
              webhookType: "{{ webhookType }}"
            name: "{{ name }}"
            serviceDirectory:
              genericWebService:
                allowedCaCerts:
                  - "{{ allowedCaCerts }}"
                httpMethod: "{{ httpMethod }}"
                oauthConfig:
                  clientId: "{{ clientId }}"
                  clientSecret: "{{ clientSecret }}"
                  scopes: "{{ scopes }}"
                  secretVersionForClientSecret: "{{ secretVersionForClientSecret }}"
                  tokenEndpoint: "{{ tokenEndpoint }}"
                parameterMapping: "{{ parameterMapping }}"
                password: "{{ password }}"
                requestBody: "{{ requestBody }}"
                requestHeaders: "{{ requestHeaders }}"
                secretVersionForUsernamePassword: "{{ secretVersionForUsernamePassword }}"
                secretVersionsForRequestHeaders: "{{ secretVersionsForRequestHeaders }}"
                serviceAccountAuthConfig:
                  serviceAccount: "{{ serviceAccount }}"
                serviceAgentAuth: "{{ serviceAgentAuth }}"
                uri: "{{ uri }}"
                username: "{{ username }}"
                webhookType: "{{ webhookType }}"
              service: "{{ service }}"
            timeout: "{{ timeout }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_agents_environments_patch"
    values={[
        { label: 'projects_locations_agents_environments_patch', value: 'projects_locations_agents_environments_patch' }
    ]}
>
<TabItem value="projects_locations_agents_environments_patch">

No description available.

```sql
UPDATE google.dialogflow.environments
SET 
data__description = '{{ description }}',
data__displayName = '{{ displayName }}',
data__name = '{{ name }}',
data__testCasesConfig = '{{ testCasesConfig }}',
data__versionConfigs = '{{ versionConfigs }}',
data__webhookConfig = '{{ webhookConfig }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND agents_id = '{{ agents_id }}' --required
AND environments_id = '{{ environments_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
done,
error,
metadata,
response;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_agents_environments_delete"
    values={[
        { label: 'projects_locations_agents_environments_delete', value: 'projects_locations_agents_environments_delete' }
    ]}
>
<TabItem value="projects_locations_agents_environments_delete">

No description available.

```sql
DELETE FROM google.dialogflow.environments
WHERE locations_id = '{{ locations_id }}' --required
AND agents_id = '{{ agents_id }}' --required
AND environments_id = '{{ environments_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="projects_locations_agents_environments_deploy_flow"
    values={[
        { label: 'projects_locations_agents_environments_deploy_flow', value: 'projects_locations_agents_environments_deploy_flow' },
        { label: 'projects_locations_agents_environments_lookup_environment_history', value: 'projects_locations_agents_environments_lookup_environment_history' },
        { label: 'projects_locations_agents_environments_run_continuous_test', value: 'projects_locations_agents_environments_run_continuous_test' }
    ]}
>
<TabItem value="projects_locations_agents_environments_deploy_flow">

Successful response

```sql
EXEC google.dialogflow.environments.projects_locations_agents_environments_deploy_flow 
@locationsId='{{ locationsId }}' --required, 
@agentsId='{{ agentsId }}' --required, 
@environmentsId='{{ environmentsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"flowVersion": "{{ flowVersion }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_agents_environments_lookup_environment_history">

Successful response

```sql
EXEC google.dialogflow.environments.projects_locations_agents_environments_lookup_environment_history 
@locationsId='{{ locationsId }}' --required, 
@agentsId='{{ agentsId }}' --required, 
@environmentsId='{{ environmentsId }}' --required, 
@projectsId='{{ projectsId }}' --required, 
@pageSize='{{ pageSize }}', 
@pageToken='{{ pageToken }}'
;
```
</TabItem>
<TabItem value="projects_locations_agents_environments_run_continuous_test">

Successful response

```sql
EXEC google.dialogflow.environments.projects_locations_agents_environments_run_continuous_test 
@locationsId='{{ locationsId }}' --required, 
@agentsId='{{ agentsId }}' --required, 
@environmentsId='{{ environmentsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
