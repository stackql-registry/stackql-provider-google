--- 
title: workflow_configs
hide_title: false
hide_table_of_contents: false
keywords:
  - workflow_configs
  - dataform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the workflow_configs resource in the google dataform service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>workflow_configs</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="workflow_configs" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dataform.workflow_configs" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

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
    <td>Identifier. The workflow config's name.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp of when the WorkflowConfig was created.</td>
</tr>
<tr>
    <td><CopyableCode code="cronSchedule" /></td>
    <td><code>string</code></td>
    <td>Optional. Optional schedule (in cron format) for automatic execution of this workflow config.</td>
</tr>
<tr>
    <td><CopyableCode code="disabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Disables automatic creation of workflow invocations.</td>
</tr>
<tr>
    <td><CopyableCode code="internalMetadata" /></td>
    <td><code>string</code></td>
    <td>Output only. All the metadata information that is used internally to serve the resource. For example: timestamps, flags, status fields, etc. The format of this field is a JSON string.</td>
</tr>
<tr>
    <td><CopyableCode code="invocationConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. If left unset, a default InvocationConfig will be used. (id: InvocationConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="recentScheduledExecutionRecords" /></td>
    <td><code>array</code></td>
    <td>Output only. Records of the 10 most recent scheduled execution attempts, ordered in descending order of `execution_time`. Updated whenever automatic creation of a workflow invocation is triggered by cron_schedule.</td>
</tr>
<tr>
    <td><CopyableCode code="releaseConfig" /></td>
    <td><code>string</code></td>
    <td>Required. The name of the release config whose release_compilation_result should be executed. Must be in the format `projects/*/locations/*/repositories/*/releaseConfigs/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="timeZone" /></td>
    <td><code>string</code></td>
    <td>Optional. Specifies the time zone to be used when interpreting cron_schedule. Must be a time zone name from the [time zone database](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). If left unspecified, the default is `UTC`.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp of when the WorkflowConfig was last updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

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
    <td>Identifier. The workflow config's name.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp of when the WorkflowConfig was created.</td>
</tr>
<tr>
    <td><CopyableCode code="cronSchedule" /></td>
    <td><code>string</code></td>
    <td>Optional. Optional schedule (in cron format) for automatic execution of this workflow config.</td>
</tr>
<tr>
    <td><CopyableCode code="disabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Disables automatic creation of workflow invocations.</td>
</tr>
<tr>
    <td><CopyableCode code="internalMetadata" /></td>
    <td><code>string</code></td>
    <td>Output only. All the metadata information that is used internally to serve the resource. For example: timestamps, flags, status fields, etc. The format of this field is a JSON string.</td>
</tr>
<tr>
    <td><CopyableCode code="invocationConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. If left unset, a default InvocationConfig will be used. (id: InvocationConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="recentScheduledExecutionRecords" /></td>
    <td><code>array</code></td>
    <td>Output only. Records of the 10 most recent scheduled execution attempts, ordered in descending order of `execution_time`. Updated whenever automatic creation of a workflow invocation is triggered by cron_schedule.</td>
</tr>
<tr>
    <td><CopyableCode code="releaseConfig" /></td>
    <td><code>string</code></td>
    <td>Required. The name of the release config whose release_compilation_result should be executed. Must be in the format `projects/*/locations/*/repositories/*/releaseConfigs/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="timeZone" /></td>
    <td><code>string</code></td>
    <td>Optional. Specifies the time zone to be used when interpreting cron_schedule. Must be a time zone name from the [time zone database](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). If left unspecified, the default is `UTC`.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp of when the WorkflowConfig was last updated.</td>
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
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-repositories_id"><code>repositories_id</code></a>, <a href="#parameter-workflow_configs_id"><code>workflow_configs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Fetches a single WorkflowConfig.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-repositories_id"><code>repositories_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists WorkflowConfigs in a given Repository.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-repositories_id"><code>repositories_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-workflow_config_id"><code>workflow_config_id</code></a></td>
    <td>Creates a new WorkflowConfig in a given Repository.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-repositories_id"><code>repositories_id</code></a>, <a href="#parameter-workflow_configs_id"><code>workflow_configs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a single WorkflowConfig. **Note:** *This method does not fully implement [AIP/134](https://google.aip.dev/134). The wildcard entry (\*) is treated as a bad request, and when the `field_mask` is omitted, the request is treated as a full update on all modifiable fields.*</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-repositories_id"><code>repositories_id</code></a>, <a href="#parameter-workflow_configs_id"><code>workflow_configs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a single WorkflowConfig.</td>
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
<tr id="parameter-repositories_id">
    <td><CopyableCode code="repositories_id" /></td>
    <td><code>string</code></td>
    <td> (wire: repositoriesId)</td>
</tr>
<tr id="parameter-workflow_configs_id">
    <td><CopyableCode code="workflow_configs_id" /></td>
    <td><code>string</code></td>
    <td> (wire: workflowConfigsId)</td>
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
<tr id="parameter-workflow_config_id">
    <td><CopyableCode code="workflow_config_id" /></td>
    <td><code>string</code></td>
    <td> (wire: workflowConfigId)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Fetches a single WorkflowConfig.

```sql
SELECT
name,
createTime,
cronSchedule,
disabled,
internalMetadata,
invocationConfig,
recentScheduledExecutionRecords,
releaseConfig,
timeZone,
updateTime
FROM google.dataform.workflow_configs
WHERE locations_id = '{{ locations_id }}' -- required
AND repositories_id = '{{ repositories_id }}' -- required
AND workflow_configs_id = '{{ workflow_configs_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists WorkflowConfigs in a given Repository.

```sql
SELECT
name,
createTime,
cronSchedule,
disabled,
internalMetadata,
invocationConfig,
recentScheduledExecutionRecords,
releaseConfig,
timeZone,
updateTime
FROM google.dataform.workflow_configs
WHERE locations_id = '{{ locations_id }}' -- required
AND repositories_id = '{{ repositories_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a new WorkflowConfig in a given Repository.

```sql
INSERT INTO google.dataform.workflow_configs (
data__cronSchedule,
data__disabled,
data__invocationConfig,
data__name,
data__releaseConfig,
data__timeZone,
locations_id,
repositories_id,
projectsId,
workflow_config_id
)
SELECT 
'{{ cronSchedule }}',
{{ disabled }},
'{{ invocationConfig }}',
'{{ name }}',
'{{ releaseConfig }}',
'{{ timeZone }}',
'{{ locations_id }}',
'{{ repositories_id }}',
'{{ projectsId }}',
'{{ workflow_config_id }}'
RETURNING
name,
createTime,
cronSchedule,
disabled,
internalMetadata,
invocationConfig,
recentScheduledExecutionRecords,
releaseConfig,
timeZone,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: workflow_configs
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the workflow_configs resource.
    - name: repositories_id
      value: "{{ repositories_id }}"
      description: Required parameter for the workflow_configs resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the workflow_configs resource.
    - name: cronSchedule
      value: "{{ cronSchedule }}"
      description: |
        Optional. Optional schedule (in cron format) for automatic execution of this workflow config.
    - name: disabled
      value: {{ disabled }}
      description: |
        Optional. Disables automatic creation of workflow invocations.
    - name: invocationConfig
      description: |
        Optional. If left unset, a default InvocationConfig will be used.
      value:
        concurrentActionsLimit: {{ concurrentActionsLimit }}
        endUserAuthConfig:
          oauthConfig:
            additionalOauthScopes:
              - "{{ additionalOauthScopes }}"
          userEmail: "{{ userEmail }}"
        executionMode: "{{ executionMode }}"
        fullyRefreshIncrementalTablesEnabled: {{ fullyRefreshIncrementalTablesEnabled }}
        includedTags:
          - "{{ includedTags }}"
        includedTargets:
          - database: "{{ database }}"
            name: "{{ name }}"
            schema: "{{ schema }}"
        queryPriority: "{{ queryPriority }}"
        serviceAccount: "{{ serviceAccount }}"
        transitiveDependenciesIncluded: {{ transitiveDependenciesIncluded }}
        transitiveDependentsIncluded: {{ transitiveDependentsIncluded }}
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The workflow config's name.
    - name: releaseConfig
      value: "{{ releaseConfig }}"
      description: |
        Required. The name of the release config whose release_compilation_result should be executed. Must be in the format \`projects/*/locations/*/repositories/*/releaseConfigs/*\`.
    - name: timeZone
      value: "{{ timeZone }}"
      description: |
        Optional. Specifies the time zone to be used when interpreting cron_schedule. Must be a time zone name from the [time zone database](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). If left unspecified, the default is \`UTC\`.
    - name: workflow_config_id
      value: "{{ workflow_config_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="patch"
    values={[
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="patch">

Updates a single WorkflowConfig. **Note:** *This method does not fully implement [AIP/134](https://google.aip.dev/134). The wildcard entry (\*) is treated as a bad request, and when the `field_mask` is omitted, the request is treated as a full update on all modifiable fields.*

```sql
UPDATE google.dataform.workflow_configs
SET 
data__cronSchedule = '{{ cronSchedule }}',
data__disabled = {{ disabled }},
data__invocationConfig = '{{ invocationConfig }}',
data__name = '{{ name }}',
data__releaseConfig = '{{ releaseConfig }}',
data__timeZone = '{{ timeZone }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND repositories_id = '{{ repositories_id }}' --required
AND workflow_configs_id = '{{ workflow_configs_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
createTime,
cronSchedule,
disabled,
internalMetadata,
invocationConfig,
recentScheduledExecutionRecords,
releaseConfig,
timeZone,
updateTime;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Deletes a single WorkflowConfig.

```sql
DELETE FROM google.dataform.workflow_configs
WHERE locations_id = '{{ locations_id }}' --required
AND repositories_id = '{{ repositories_id }}' --required
AND workflow_configs_id = '{{ workflow_configs_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
