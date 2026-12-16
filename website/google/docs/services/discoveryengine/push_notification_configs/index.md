--- 
title: push_notification_configs
hide_title: false
hide_table_of_contents: false
keywords:
  - push_notification_configs
  - discoveryengine
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the push_notification_configs resource in the google discoveryengine service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>push_notification_configs</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="push_notification_configs" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.discoveryengine.push_notification_configs" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_collections_engines_assistants_agents_a2a_v1_tasks_push_notification_configs_get"
    values={[
        { label: 'projects_locations_collections_engines_assistants_agents_a2a_v1_tasks_push_notification_configs_get', value: 'projects_locations_collections_engines_assistants_agents_a2a_v1_tasks_push_notification_configs_get' },
        { label: 'projects_locations_collections_engines_assistants_agents_a2a_v1_tasks_push_notification_configs_list', value: 'projects_locations_collections_engines_assistants_agents_a2a_v1_tasks_push_notification_configs_list' }
    ]}
>
<TabItem value="projects_locations_collections_engines_assistants_agents_a2a_v1_tasks_push_notification_configs_get">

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
    <td>The resource name of the config. Format: tasks/&#123;task_id&#125;/pushNotificationConfigs/&#123;config_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="pushNotificationConfig" /></td>
    <td><code>object</code></td>
    <td>The push notification configuration details. (id: A2aV1PushNotificationConfig)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_collections_engines_assistants_agents_a2a_v1_tasks_push_notification_configs_list">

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
    <td>The resource name of the config. Format: tasks/&#123;task_id&#125;/pushNotificationConfigs/&#123;config_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="pushNotificationConfig" /></td>
    <td><code>object</code></td>
    <td>The push notification configuration details. (id: A2aV1PushNotificationConfig)</td>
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
    <td><a href="#projects_locations_collections_engines_assistants_agents_a2a_v1_tasks_push_notification_configs_get"><CopyableCode code="projects_locations_collections_engines_assistants_agents_a2a_v1_tasks_push_notification_configs_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-engines_id"><code>engines_id</code></a>, <a href="#parameter-assistants_id"><code>assistants_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-tasks_id"><code>tasks_id</code></a>, <a href="#parameter-push_notification_configs_id"><code>push_notification_configs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Get a push notification config for a task.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_engines_assistants_agents_a2a_v1_tasks_push_notification_configs_list"><CopyableCode code="projects_locations_collections_engines_assistants_agents_a2a_v1_tasks_push_notification_configs_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-engines_id"><code>engines_id</code></a>, <a href="#parameter-assistants_id"><code>assistants_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-tasks_id"><code>tasks_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Get a list of push notifications configured for a task.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_engines_assistants_agents_a2a_v1_tasks_push_notification_configs_create"><CopyableCode code="projects_locations_collections_engines_assistants_agents_a2a_v1_tasks_push_notification_configs_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-engines_id"><code>engines_id</code></a>, <a href="#parameter-assistants_id"><code>assistants_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-tasks_id"><code>tasks_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-config_id"><code>config_id</code></a></td>
    <td>Set a push notification config for a task.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_engines_assistants_agents_a2a_v1_tasks_push_notification_configs_delete"><CopyableCode code="projects_locations_collections_engines_assistants_agents_a2a_v1_tasks_push_notification_configs_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-engines_id"><code>engines_id</code></a>, <a href="#parameter-assistants_id"><code>assistants_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-tasks_id"><code>tasks_id</code></a>, <a href="#parameter-push_notification_configs_id"><code>push_notification_configs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Delete a push notification config for a task.</td>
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
<tr id="parameter-assistants_id">
    <td><CopyableCode code="assistants_id" /></td>
    <td><code>string</code></td>
    <td> (wire: assistantsId)</td>
</tr>
<tr id="parameter-collections_id">
    <td><CopyableCode code="collections_id" /></td>
    <td><code>string</code></td>
    <td> (wire: collectionsId)</td>
</tr>
<tr id="parameter-engines_id">
    <td><CopyableCode code="engines_id" /></td>
    <td><code>string</code></td>
    <td> (wire: enginesId)</td>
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
<tr id="parameter-push_notification_configs_id">
    <td><CopyableCode code="push_notification_configs_id" /></td>
    <td><code>string</code></td>
    <td> (wire: pushNotificationConfigsId)</td>
</tr>
<tr id="parameter-tasks_id">
    <td><CopyableCode code="tasks_id" /></td>
    <td><code>string</code></td>
    <td> (wire: tasksId)</td>
</tr>
<tr id="parameter-config_id">
    <td><CopyableCode code="config_id" /></td>
    <td><code>string</code></td>
    <td> (wire: configId)</td>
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
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_collections_engines_assistants_agents_a2a_v1_tasks_push_notification_configs_get"
    values={[
        { label: 'projects_locations_collections_engines_assistants_agents_a2a_v1_tasks_push_notification_configs_get', value: 'projects_locations_collections_engines_assistants_agents_a2a_v1_tasks_push_notification_configs_get' },
        { label: 'projects_locations_collections_engines_assistants_agents_a2a_v1_tasks_push_notification_configs_list', value: 'projects_locations_collections_engines_assistants_agents_a2a_v1_tasks_push_notification_configs_list' }
    ]}
>
<TabItem value="projects_locations_collections_engines_assistants_agents_a2a_v1_tasks_push_notification_configs_get">

Get a push notification config for a task.

```sql
SELECT
name,
pushNotificationConfig
FROM google.discoveryengine.push_notification_configs
WHERE locations_id = '{{ locations_id }}' -- required
AND collections_id = '{{ collections_id }}' -- required
AND engines_id = '{{ engines_id }}' -- required
AND assistants_id = '{{ assistants_id }}' -- required
AND agents_id = '{{ agents_id }}' -- required
AND tasks_id = '{{ tasks_id }}' -- required
AND push_notification_configs_id = '{{ push_notification_configs_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_collections_engines_assistants_agents_a2a_v1_tasks_push_notification_configs_list">

Get a list of push notifications configured for a task.

```sql
SELECT
name,
pushNotificationConfig
FROM google.discoveryengine.push_notification_configs
WHERE locations_id = '{{ locations_id }}' -- required
AND collections_id = '{{ collections_id }}' -- required
AND engines_id = '{{ engines_id }}' -- required
AND assistants_id = '{{ assistants_id }}' -- required
AND agents_id = '{{ agents_id }}' -- required
AND tasks_id = '{{ tasks_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_locations_collections_engines_assistants_agents_a2a_v1_tasks_push_notification_configs_create"
    values={[
        { label: 'projects_locations_collections_engines_assistants_agents_a2a_v1_tasks_push_notification_configs_create', value: 'projects_locations_collections_engines_assistants_agents_a2a_v1_tasks_push_notification_configs_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_collections_engines_assistants_agents_a2a_v1_tasks_push_notification_configs_create">

Set a push notification config for a task.

```sql
INSERT INTO google.discoveryengine.push_notification_configs (
data__name,
data__pushNotificationConfig,
locations_id,
collections_id,
engines_id,
assistants_id,
agents_id,
tasks_id,
projectsId,
config_id
)
SELECT 
'{{ name }}',
'{{ pushNotificationConfig }}',
'{{ locations_id }}',
'{{ collections_id }}',
'{{ engines_id }}',
'{{ assistants_id }}',
'{{ agents_id }}',
'{{ tasks_id }}',
'{{ projectsId }}',
'{{ config_id }}'
RETURNING
name,
pushNotificationConfig
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: push_notification_configs
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the push_notification_configs resource.
    - name: collections_id
      value: "{{ collections_id }}"
      description: Required parameter for the push_notification_configs resource.
    - name: engines_id
      value: "{{ engines_id }}"
      description: Required parameter for the push_notification_configs resource.
    - name: assistants_id
      value: "{{ assistants_id }}"
      description: Required parameter for the push_notification_configs resource.
    - name: agents_id
      value: "{{ agents_id }}"
      description: Required parameter for the push_notification_configs resource.
    - name: tasks_id
      value: "{{ tasks_id }}"
      description: Required parameter for the push_notification_configs resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the push_notification_configs resource.
    - name: name
      value: "{{ name }}"
      description: |
        The resource name of the config. Format: tasks/{task_id}/pushNotificationConfigs/{config_id}
    - name: pushNotificationConfig
      description: |
        The push notification configuration details.
      value:
        authentication:
          credentials: "{{ credentials }}"
          schemes:
            - "{{ schemes }}"
        id: "{{ id }}"
        token: "{{ token }}"
        url: "{{ url }}"
    - name: config_id
      value: "{{ config_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_collections_engines_assistants_agents_a2a_v1_tasks_push_notification_configs_delete"
    values={[
        { label: 'projects_locations_collections_engines_assistants_agents_a2a_v1_tasks_push_notification_configs_delete', value: 'projects_locations_collections_engines_assistants_agents_a2a_v1_tasks_push_notification_configs_delete' }
    ]}
>
<TabItem value="projects_locations_collections_engines_assistants_agents_a2a_v1_tasks_push_notification_configs_delete">

Delete a push notification config for a task.

```sql
DELETE FROM google.discoveryengine.push_notification_configs
WHERE locations_id = '{{ locations_id }}' --required
AND collections_id = '{{ collections_id }}' --required
AND engines_id = '{{ engines_id }}' --required
AND assistants_id = '{{ assistants_id }}' --required
AND agents_id = '{{ agents_id }}' --required
AND tasks_id = '{{ tasks_id }}' --required
AND push_notification_configs_id = '{{ push_notification_configs_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
