--- 
title: integrations
hide_title: false
hide_table_of_contents: false
keywords:
  - integrations
  - integrations
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the integrations resource in the google integrations service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>integrations</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="integrations" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.integrations.integrations" /></td></tr>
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
    <td><a href="#projects_locations_integrations_execute"><CopyableCode code="projects_locations_integrations_execute" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-integrationsId"><code>integrationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-requestId"><code>requestId</code></a>, <a href="#parameter-triggerId"><code>triggerId</code></a></td>
    <td>Executes integrations synchronously. The response is not returned until the requested execution is either fulfilled or experienced an error. Only one integration can be executed. Request format URL: https://integrations.googleapis.com/v2/projects/$PROJECT/locations/$LOCATION/integrations/$INTEGRATION_NAME:execute Request payload: (the entire payload is optional unless input variables need to be set.) &#123;"variable1": "hello world", "variable2": 1, "variable3": &#123;"my_json_key": "my json string value" &#125;</td>
</tr>
<tr>
    <td><a href="#projects_locations_integrations_generate_integration_branch"><CopyableCode code="projects_locations_integrations_generate_integration_branch" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-integrationsId"><code>integrationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Generates an integration branch.</td>
</tr>
<tr>
    <td><a href="#projects_locations_integrations_generate_integration_document"><CopyableCode code="projects_locations_integrations_generate_integration_document" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-integrationsId"><code>integrationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Generates documentation for an integration version.</td>
</tr>
<tr>
    <td><a href="#projects_locations_integrations_generate_javascript"><CopyableCode code="projects_locations_integrations_generate_javascript" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-integrationsId"><code>integrationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Generates Javascript code for data mapping.</td>
</tr>
<tr>
    <td><a href="#projects_locations_integrations_recommend_tasks"><CopyableCode code="projects_locations_integrations_recommend_tasks" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-integrationsId"><code>integrationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Recommends tasks to replace a selected task.</td>
</tr>
<tr>
    <td><a href="#projects_locations_integrations_schedule"><CopyableCode code="projects_locations_integrations_schedule" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-integrationsId"><code>integrationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-requestId"><code>requestId</code></a>, <a href="#parameter-scheduleTime"><code>scheduleTime</code></a>, <a href="#parameter-triggerId"><code>triggerId</code></a></td>
    <td>Schedules an integration for execution.</td>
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
<tr id="parameter-integrationsId">
    <td><CopyableCode code="integrationsId" /></td>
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
<tr id="parameter-requestId">
    <td><CopyableCode code="requestId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-scheduleTime">
    <td><CopyableCode code="scheduleTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td></td>
</tr>
<tr id="parameter-triggerId">
    <td><CopyableCode code="triggerId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
</tbody>
</table>

## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="projects_locations_integrations_execute"
    values={[
        { label: 'projects_locations_integrations_execute', value: 'projects_locations_integrations_execute' },
        { label: 'projects_locations_integrations_generate_integration_branch', value: 'projects_locations_integrations_generate_integration_branch' },
        { label: 'projects_locations_integrations_generate_integration_document', value: 'projects_locations_integrations_generate_integration_document' },
        { label: 'projects_locations_integrations_generate_javascript', value: 'projects_locations_integrations_generate_javascript' },
        { label: 'projects_locations_integrations_recommend_tasks', value: 'projects_locations_integrations_recommend_tasks' },
        { label: 'projects_locations_integrations_schedule', value: 'projects_locations_integrations_schedule' }
    ]}
>
<TabItem value="projects_locations_integrations_execute">

Executes integrations synchronously. The response is not returned until the requested execution is either fulfilled or experienced an error. Only one integration can be executed. Request format URL: https://integrations.googleapis.com/v2/projects/$PROJECT/locations/$LOCATION/integrations/$INTEGRATION_NAME:execute Request payload: (the entire payload is optional unless input variables need to be set.) &#123;"variable1": "hello world", "variable2": 1, "variable3": &#123;"my_json_key": "my json string value" &#125;

```sql
EXEC google.integrations.integrations.projects_locations_integrations_execute 
@locationsId='{{ locationsId }}' --required, 
@integrationsId='{{ integrationsId }}' --required, 
@projectsId='{{ projectsId }}' --required, 
@requestId='{{ requestId }}', 
@triggerId='{{ triggerId }}'
;
```
</TabItem>
<TabItem value="projects_locations_integrations_generate_integration_branch">

Generates an integration branch.

```sql
EXEC google.integrations.integrations.projects_locations_integrations_generate_integration_branch 
@locationsId='{{ locationsId }}' --required, 
@integrationsId='{{ integrationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"integrationBranchRequest": "{{ integrationBranchRequest }}", 
"prompt": "{{ prompt }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_integrations_generate_integration_document">

Generates documentation for an integration version.

```sql
EXEC google.integrations.integrations.projects_locations_integrations_generate_integration_document 
@locationsId='{{ locationsId }}' --required, 
@integrationsId='{{ integrationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"integrationDocumentRequest": "{{ integrationDocumentRequest }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_integrations_generate_javascript">

Generates Javascript code for data mapping.

```sql
EXEC google.integrations.integrations.projects_locations_integrations_generate_javascript 
@locationsId='{{ locationsId }}' --required, 
@integrationsId='{{ integrationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"javascriptRequest": "{{ javascriptRequest }}", 
"prompt": "{{ prompt }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_integrations_recommend_tasks">

Recommends tasks to replace a selected task.

```sql
EXEC google.integrations.integrations.projects_locations_integrations_recommend_tasks 
@locationsId='{{ locationsId }}' --required, 
@integrationsId='{{ integrationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"prompt": "{{ prompt }}", 
"replaceTaskRequest": "{{ replaceTaskRequest }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_integrations_schedule">

Schedules an integration for execution.

```sql
EXEC google.integrations.integrations.projects_locations_integrations_schedule 
@locationsId='{{ locationsId }}' --required, 
@integrationsId='{{ integrationsId }}' --required, 
@projectsId='{{ projectsId }}' --required, 
@requestId='{{ requestId }}', 
@scheduleTime='{{ scheduleTime }}', 
@triggerId='{{ triggerId }}'
;
```
</TabItem>
</Tabs>
