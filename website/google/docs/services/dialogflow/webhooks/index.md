--- 
title: webhooks
hide_title: false
hide_table_of_contents: false
keywords:
  - webhooks
  - dialogflow
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the webhooks resource in the google dialogflow service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>webhooks</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="webhooks" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dialogflow.webhooks" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_agents_webhooks_get"
    values={[
        { label: 'projects_locations_agents_webhooks_get', value: 'projects_locations_agents_webhooks_get' },
        { label: 'projects_locations_agents_webhooks_list', value: 'projects_locations_agents_webhooks_list' }
    ]}
>
<TabItem value="projects_locations_agents_webhooks_get">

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
    <td><CopyableCode code="disabled" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="genericWebService" /></td>
    <td><code>object</code></td>
    <td> (id: GoogleCloudDialogflowCxV3WebhookGenericWebService)</td>
</tr>
<tr>
    <td><CopyableCode code="serviceDirectory" /></td>
    <td><code>object</code></td>
    <td> (id: GoogleCloudDialogflowCxV3WebhookServiceDirectoryConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="timeout" /></td>
    <td><code>string (google-duration)</code></td>
    <td></td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_agents_webhooks_list">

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
    <td><CopyableCode code="disabled" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="genericWebService" /></td>
    <td><code>object</code></td>
    <td> (id: GoogleCloudDialogflowCxV3WebhookGenericWebService)</td>
</tr>
<tr>
    <td><CopyableCode code="serviceDirectory" /></td>
    <td><code>object</code></td>
    <td> (id: GoogleCloudDialogflowCxV3WebhookServiceDirectoryConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="timeout" /></td>
    <td><code>string (google-duration)</code></td>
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
    <td><a href="#projects_locations_agents_webhooks_get"><CopyableCode code="projects_locations_agents_webhooks_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-webhooks_id"><code>webhooks_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_webhooks_list"><CopyableCode code="projects_locations_agents_webhooks_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_webhooks_create"><CopyableCode code="projects_locations_agents_webhooks_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_webhooks_patch"><CopyableCode code="projects_locations_agents_webhooks_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-webhooks_id"><code>webhooks_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_webhooks_delete"><CopyableCode code="projects_locations_agents_webhooks_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-webhooks_id"><code>webhooks_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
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
<tr id="parameter-webhooks_id">
    <td><CopyableCode code="webhooks_id" /></td>
    <td><code>string</code></td>
    <td> (wire: webhooksId)</td>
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
    defaultValue="projects_locations_agents_webhooks_get"
    values={[
        { label: 'projects_locations_agents_webhooks_get', value: 'projects_locations_agents_webhooks_get' },
        { label: 'projects_locations_agents_webhooks_list', value: 'projects_locations_agents_webhooks_list' }
    ]}
>
<TabItem value="projects_locations_agents_webhooks_get">

Successful response

```sql
SELECT
name,
disabled,
displayName,
genericWebService,
serviceDirectory,
timeout
FROM google.dialogflow.webhooks
WHERE locations_id = '{{ locations_id }}' -- required
AND agents_id = '{{ agents_id }}' -- required
AND webhooks_id = '{{ webhooks_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_agents_webhooks_list">

Successful response

```sql
SELECT
name,
disabled,
displayName,
genericWebService,
serviceDirectory,
timeout
FROM google.dialogflow.webhooks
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
    defaultValue="projects_locations_agents_webhooks_create"
    values={[
        { label: 'projects_locations_agents_webhooks_create', value: 'projects_locations_agents_webhooks_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_agents_webhooks_create">

No description available.

```sql
INSERT INTO google.dialogflow.webhooks (
data__disabled,
data__displayName,
data__genericWebService,
data__name,
data__serviceDirectory,
data__timeout,
locations_id,
agents_id,
projectsId
)
SELECT 
{{ disabled }},
'{{ displayName }}',
'{{ genericWebService }}',
'{{ name }}',
'{{ serviceDirectory }}',
'{{ timeout }}',
'{{ locations_id }}',
'{{ agents_id }}',
'{{ projectsId }}'
RETURNING
name,
disabled,
displayName,
genericWebService,
serviceDirectory,
timeout
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: webhooks
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the webhooks resource.
    - name: agents_id
      value: "{{ agents_id }}"
      description: Required parameter for the webhooks resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the webhooks resource.
    - name: disabled
      value: {{ disabled }}
    - name: displayName
      value: "{{ displayName }}"
    - name: genericWebService
      value:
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
    - name: name
      value: "{{ name }}"
    - name: serviceDirectory
      value:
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
        service: "{{ service }}"
    - name: timeout
      value: "{{ timeout }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_agents_webhooks_patch"
    values={[
        { label: 'projects_locations_agents_webhooks_patch', value: 'projects_locations_agents_webhooks_patch' }
    ]}
>
<TabItem value="projects_locations_agents_webhooks_patch">

No description available.

```sql
UPDATE google.dialogflow.webhooks
SET 
data__disabled = {{ disabled }},
data__displayName = '{{ displayName }}',
data__genericWebService = '{{ genericWebService }}',
data__name = '{{ name }}',
data__serviceDirectory = '{{ serviceDirectory }}',
data__timeout = '{{ timeout }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND agents_id = '{{ agents_id }}' --required
AND webhooks_id = '{{ webhooks_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
disabled,
displayName,
genericWebService,
serviceDirectory,
timeout;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_agents_webhooks_delete"
    values={[
        { label: 'projects_locations_agents_webhooks_delete', value: 'projects_locations_agents_webhooks_delete' }
    ]}
>
<TabItem value="projects_locations_agents_webhooks_delete">

No description available.

```sql
DELETE FROM google.dialogflow.webhooks
WHERE locations_id = '{{ locations_id }}' --required
AND agents_id = '{{ agents_id }}' --required
AND webhooks_id = '{{ webhooks_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND force = '{{ force }}'
;
```
</TabItem>
</Tabs>
