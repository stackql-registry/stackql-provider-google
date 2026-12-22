--- 
title: versions
hide_title: false
hide_table_of_contents: false
keywords:
  - versions
  - dialogflow
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the versions resource in the google dialogflow service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>versions</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="versions" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dialogflow.versions" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_agents_flows_versions_get"
    values={[
        { label: 'projects_locations_agents_flows_versions_get', value: 'projects_locations_agents_flows_versions_get' },
        { label: 'projects_locations_agents_playbooks_versions_get', value: 'projects_locations_agents_playbooks_versions_get' },
        { label: 'projects_locations_agents_tools_versions_get', value: 'projects_locations_agents_tools_versions_get' },
        { label: 'projects_locations_agents_flows_versions_list', value: 'projects_locations_agents_flows_versions_list' },
        { label: 'projects_locations_agents_playbooks_versions_list', value: 'projects_locations_agents_playbooks_versions_list' },
        { label: 'projects_locations_agents_tools_versions_list', value: 'projects_locations_agents_tools_versions_list' }
    ]}
>
<TabItem value="projects_locations_agents_flows_versions_get">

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
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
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
    <td><CopyableCode code="nluSettings" /></td>
    <td><code>object</code></td>
    <td> (id: GoogleCloudDialogflowCxV3NluSettings)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td> (STATE_UNSPECIFIED, RUNNING, SUCCEEDED, FAILED)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_agents_playbooks_versions_get">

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
    <td><CopyableCode code="examples" /></td>
    <td><code>array</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="playbook" /></td>
    <td><code>object</code></td>
    <td> (id: GoogleCloudDialogflowCxV3Playbook)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td></td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_agents_tools_versions_get">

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
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="tool" /></td>
    <td><code>object</code></td>
    <td> (id: GoogleCloudDialogflowCxV3Tool)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td></td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_agents_flows_versions_list">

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
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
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
    <td><CopyableCode code="nluSettings" /></td>
    <td><code>object</code></td>
    <td> (id: GoogleCloudDialogflowCxV3NluSettings)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td> (STATE_UNSPECIFIED, RUNNING, SUCCEEDED, FAILED)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_agents_playbooks_versions_list">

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
    <td><CopyableCode code="examples" /></td>
    <td><code>array</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="playbook" /></td>
    <td><code>object</code></td>
    <td> (id: GoogleCloudDialogflowCxV3Playbook)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td></td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_agents_tools_versions_list">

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
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="tool" /></td>
    <td><code>object</code></td>
    <td> (id: GoogleCloudDialogflowCxV3Tool)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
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
    <td><a href="#projects_locations_agents_flows_versions_get"><CopyableCode code="projects_locations_agents_flows_versions_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-flows_id"><code>flows_id</code></a>, <a href="#parameter-versions_id"><code>versions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_playbooks_versions_get"><CopyableCode code="projects_locations_agents_playbooks_versions_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-playbooks_id"><code>playbooks_id</code></a>, <a href="#parameter-versions_id"><code>versions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_tools_versions_get"><CopyableCode code="projects_locations_agents_tools_versions_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-tools_id"><code>tools_id</code></a>, <a href="#parameter-versions_id"><code>versions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_flows_versions_list"><CopyableCode code="projects_locations_agents_flows_versions_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-flows_id"><code>flows_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_playbooks_versions_list"><CopyableCode code="projects_locations_agents_playbooks_versions_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-playbooks_id"><code>playbooks_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_tools_versions_list"><CopyableCode code="projects_locations_agents_tools_versions_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-tools_id"><code>tools_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_flows_versions_create"><CopyableCode code="projects_locations_agents_flows_versions_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-flows_id"><code>flows_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_playbooks_versions_create"><CopyableCode code="projects_locations_agents_playbooks_versions_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-playbooks_id"><code>playbooks_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_tools_versions_create"><CopyableCode code="projects_locations_agents_tools_versions_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-tools_id"><code>tools_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_flows_versions_patch"><CopyableCode code="projects_locations_agents_flows_versions_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-flows_id"><code>flows_id</code></a>, <a href="#parameter-versions_id"><code>versions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_flows_versions_delete"><CopyableCode code="projects_locations_agents_flows_versions_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-flows_id"><code>flows_id</code></a>, <a href="#parameter-versions_id"><code>versions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_playbooks_versions_delete"><CopyableCode code="projects_locations_agents_playbooks_versions_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-playbooks_id"><code>playbooks_id</code></a>, <a href="#parameter-versions_id"><code>versions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_tools_versions_delete"><CopyableCode code="projects_locations_agents_tools_versions_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-tools_id"><code>tools_id</code></a>, <a href="#parameter-versions_id"><code>versions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-force"><code>force</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_flows_versions_compare_versions"><CopyableCode code="projects_locations_agents_flows_versions_compare_versions" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-agentsId"><code>agentsId</code></a>, <a href="#parameter-flowsId"><code>flowsId</code></a>, <a href="#parameter-versionsId"><code>versionsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_flows_versions_load"><CopyableCode code="projects_locations_agents_flows_versions_load" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-agentsId"><code>agentsId</code></a>, <a href="#parameter-flowsId"><code>flowsId</code></a>, <a href="#parameter-versionsId"><code>versionsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_playbooks_versions_restore"><CopyableCode code="projects_locations_agents_playbooks_versions_restore" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-agentsId"><code>agentsId</code></a>, <a href="#parameter-playbooksId"><code>playbooksId</code></a>, <a href="#parameter-versionsId"><code>versionsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_locations_agents_tools_versions_restore"><CopyableCode code="projects_locations_agents_tools_versions_restore" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-agentsId"><code>agentsId</code></a>, <a href="#parameter-toolsId"><code>toolsId</code></a>, <a href="#parameter-versionsId"><code>versionsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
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
<tr id="parameter-flowsId">
    <td><CopyableCode code="flowsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-flows_id">
    <td><CopyableCode code="flows_id" /></td>
    <td><code>string</code></td>
    <td> (wire: flowsId)</td>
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
<tr id="parameter-playbooksId">
    <td><CopyableCode code="playbooksId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-playbooks_id">
    <td><CopyableCode code="playbooks_id" /></td>
    <td><code>string</code></td>
    <td> (wire: playbooksId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-toolsId">
    <td><CopyableCode code="toolsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-tools_id">
    <td><CopyableCode code="tools_id" /></td>
    <td><code>string</code></td>
    <td> (wire: toolsId)</td>
</tr>
<tr id="parameter-versionsId">
    <td><CopyableCode code="versionsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-versions_id">
    <td><CopyableCode code="versions_id" /></td>
    <td><code>string</code></td>
    <td> (wire: versionsId)</td>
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
    defaultValue="projects_locations_agents_flows_versions_get"
    values={[
        { label: 'projects_locations_agents_flows_versions_get', value: 'projects_locations_agents_flows_versions_get' },
        { label: 'projects_locations_agents_playbooks_versions_get', value: 'projects_locations_agents_playbooks_versions_get' },
        { label: 'projects_locations_agents_tools_versions_get', value: 'projects_locations_agents_tools_versions_get' },
        { label: 'projects_locations_agents_flows_versions_list', value: 'projects_locations_agents_flows_versions_list' },
        { label: 'projects_locations_agents_playbooks_versions_list', value: 'projects_locations_agents_playbooks_versions_list' },
        { label: 'projects_locations_agents_tools_versions_list', value: 'projects_locations_agents_tools_versions_list' }
    ]}
>
<TabItem value="projects_locations_agents_flows_versions_get">

Successful response

```sql
SELECT
name,
createTime,
description,
displayName,
nluSettings,
state
FROM google.dialogflow.versions
WHERE locations_id = '{{ locations_id }}' -- required
AND agents_id = '{{ agents_id }}' -- required
AND flows_id = '{{ flows_id }}' -- required
AND versions_id = '{{ versions_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_agents_playbooks_versions_get">

Successful response

```sql
SELECT
name,
description,
examples,
playbook,
updateTime
FROM google.dialogflow.versions
WHERE locations_id = '{{ locations_id }}' -- required
AND agents_id = '{{ agents_id }}' -- required
AND playbooks_id = '{{ playbooks_id }}' -- required
AND versions_id = '{{ versions_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_agents_tools_versions_get">

Successful response

```sql
SELECT
name,
createTime,
displayName,
tool,
updateTime
FROM google.dialogflow.versions
WHERE locations_id = '{{ locations_id }}' -- required
AND agents_id = '{{ agents_id }}' -- required
AND tools_id = '{{ tools_id }}' -- required
AND versions_id = '{{ versions_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_agents_flows_versions_list">

Successful response

```sql
SELECT
name,
createTime,
description,
displayName,
nluSettings,
state
FROM google.dialogflow.versions
WHERE locations_id = '{{ locations_id }}' -- required
AND agents_id = '{{ agents_id }}' -- required
AND flows_id = '{{ flows_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_locations_agents_playbooks_versions_list">

Successful response

```sql
SELECT
name,
description,
examples,
playbook,
updateTime
FROM google.dialogflow.versions
WHERE locations_id = '{{ locations_id }}' -- required
AND agents_id = '{{ agents_id }}' -- required
AND playbooks_id = '{{ playbooks_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_locations_agents_tools_versions_list">

Successful response

```sql
SELECT
name,
createTime,
displayName,
tool,
updateTime
FROM google.dialogflow.versions
WHERE locations_id = '{{ locations_id }}' -- required
AND agents_id = '{{ agents_id }}' -- required
AND tools_id = '{{ tools_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_locations_agents_flows_versions_create"
    values={[
        { label: 'projects_locations_agents_flows_versions_create', value: 'projects_locations_agents_flows_versions_create' },
        { label: 'projects_locations_agents_playbooks_versions_create', value: 'projects_locations_agents_playbooks_versions_create' },
        { label: 'projects_locations_agents_tools_versions_create', value: 'projects_locations_agents_tools_versions_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_agents_flows_versions_create">

No description available.

```sql
INSERT INTO google.dialogflow.versions (
data__description,
data__displayName,
data__name,
locations_id,
agents_id,
flows_id,
projectsId
)
SELECT 
'{{ description }}',
'{{ displayName }}',
'{{ name }}',
'{{ locations_id }}',
'{{ agents_id }}',
'{{ flows_id }}',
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
<TabItem value="projects_locations_agents_playbooks_versions_create">

No description available.

```sql
INSERT INTO google.dialogflow.versions (
data__description,
data__name,
locations_id,
agents_id,
playbooks_id,
projectsId
)
SELECT 
'{{ description }}',
'{{ name }}',
'{{ locations_id }}',
'{{ agents_id }}',
'{{ playbooks_id }}',
'{{ projectsId }}'
RETURNING
name,
description,
examples,
playbook,
updateTime
;
```
</TabItem>
<TabItem value="projects_locations_agents_tools_versions_create">

No description available.

```sql
INSERT INTO google.dialogflow.versions (
data__displayName,
data__name,
data__tool,
locations_id,
agents_id,
tools_id,
projectsId
)
SELECT 
'{{ displayName }}',
'{{ name }}',
'{{ tool }}',
'{{ locations_id }}',
'{{ agents_id }}',
'{{ tools_id }}',
'{{ projectsId }}'
RETURNING
name,
createTime,
displayName,
tool,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: versions
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the versions resource.
    - name: agents_id
      value: "{{ agents_id }}"
      description: Required parameter for the versions resource.
    - name: flows_id
      value: "{{ flows_id }}"
      description: Required parameter for the versions resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the versions resource.
    - name: playbooks_id
      value: "{{ playbooks_id }}"
      description: Required parameter for the versions resource.
    - name: tools_id
      value: "{{ tools_id }}"
      description: Required parameter for the versions resource.
    - name: description
      value: "{{ description }}"
    - name: displayName
      value: "{{ displayName }}"
    - name: name
      value: "{{ name }}"
    - name: tool
      value:
        dataStoreSpec:
          dataStoreConnections:
            - dataStore: "{{ dataStore }}"
              dataStoreType: "{{ dataStoreType }}"
              documentProcessingMode: "{{ documentProcessingMode }}"
          fallbackPrompt: "{{ fallbackPrompt }}"
        description: "{{ description }}"
        displayName: "{{ displayName }}"
        functionSpec:
          inputSchema: "{{ inputSchema }}"
          outputSchema: "{{ outputSchema }}"
        name: "{{ name }}"
        openApiSpec:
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
        toolType: "{{ toolType }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_agents_flows_versions_patch"
    values={[
        { label: 'projects_locations_agents_flows_versions_patch', value: 'projects_locations_agents_flows_versions_patch' }
    ]}
>
<TabItem value="projects_locations_agents_flows_versions_patch">

No description available.

```sql
UPDATE google.dialogflow.versions
SET 
data__description = '{{ description }}',
data__displayName = '{{ displayName }}',
data__name = '{{ name }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND agents_id = '{{ agents_id }}' --required
AND flows_id = '{{ flows_id }}' --required
AND versions_id = '{{ versions_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
createTime,
description,
displayName,
nluSettings,
state;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_agents_flows_versions_delete"
    values={[
        { label: 'projects_locations_agents_flows_versions_delete', value: 'projects_locations_agents_flows_versions_delete' },
        { label: 'projects_locations_agents_playbooks_versions_delete', value: 'projects_locations_agents_playbooks_versions_delete' },
        { label: 'projects_locations_agents_tools_versions_delete', value: 'projects_locations_agents_tools_versions_delete' }
    ]}
>
<TabItem value="projects_locations_agents_flows_versions_delete">

No description available.

```sql
DELETE FROM google.dialogflow.versions
WHERE locations_id = '{{ locations_id }}' --required
AND agents_id = '{{ agents_id }}' --required
AND flows_id = '{{ flows_id }}' --required
AND versions_id = '{{ versions_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_agents_playbooks_versions_delete">

No description available.

```sql
DELETE FROM google.dialogflow.versions
WHERE locations_id = '{{ locations_id }}' --required
AND agents_id = '{{ agents_id }}' --required
AND playbooks_id = '{{ playbooks_id }}' --required
AND versions_id = '{{ versions_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_agents_tools_versions_delete">

No description available.

```sql
DELETE FROM google.dialogflow.versions
WHERE locations_id = '{{ locations_id }}' --required
AND agents_id = '{{ agents_id }}' --required
AND tools_id = '{{ tools_id }}' --required
AND versions_id = '{{ versions_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND force = '{{ force }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="projects_locations_agents_flows_versions_compare_versions"
    values={[
        { label: 'projects_locations_agents_flows_versions_compare_versions', value: 'projects_locations_agents_flows_versions_compare_versions' },
        { label: 'projects_locations_agents_flows_versions_load', value: 'projects_locations_agents_flows_versions_load' },
        { label: 'projects_locations_agents_playbooks_versions_restore', value: 'projects_locations_agents_playbooks_versions_restore' },
        { label: 'projects_locations_agents_tools_versions_restore', value: 'projects_locations_agents_tools_versions_restore' }
    ]}
>
<TabItem value="projects_locations_agents_flows_versions_compare_versions">

Successful response

```sql
EXEC google.dialogflow.versions.projects_locations_agents_flows_versions_compare_versions 
@locationsId='{{ locationsId }}' --required, 
@agentsId='{{ agentsId }}' --required, 
@flowsId='{{ flowsId }}' --required, 
@versionsId='{{ versionsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"languageCode": "{{ languageCode }}", 
"targetVersion": "{{ targetVersion }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_agents_flows_versions_load">

Successful response

```sql
EXEC google.dialogflow.versions.projects_locations_agents_flows_versions_load 
@locationsId='{{ locationsId }}' --required, 
@agentsId='{{ agentsId }}' --required, 
@flowsId='{{ flowsId }}' --required, 
@versionsId='{{ versionsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"allowOverrideAgentResources": {{ allowOverrideAgentResources }}
}'
;
```
</TabItem>
<TabItem value="projects_locations_agents_playbooks_versions_restore">

Successful response

```sql
EXEC google.dialogflow.versions.projects_locations_agents_playbooks_versions_restore 
@locationsId='{{ locationsId }}' --required, 
@agentsId='{{ agentsId }}' --required, 
@playbooksId='{{ playbooksId }}' --required, 
@versionsId='{{ versionsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_agents_tools_versions_restore">

Successful response

```sql
EXEC google.dialogflow.versions.projects_locations_agents_tools_versions_restore 
@locationsId='{{ locationsId }}' --required, 
@agentsId='{{ agentsId }}' --required, 
@toolsId='{{ toolsId }}' --required, 
@versionsId='{{ versionsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
