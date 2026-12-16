--- 
title: tasks
hide_title: false
hide_table_of_contents: false
keywords:
  - tasks
  - dataplex
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the tasks resource in the google dataplex service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>tasks</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="tasks" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dataplex.tasks" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_lakes_tasks_get"
    values={[
        { label: 'projects_locations_lakes_tasks_get', value: 'projects_locations_lakes_tasks_get' },
        { label: 'projects_locations_lakes_tasks_list', value: 'projects_locations_lakes_tasks_list' }
    ]}
>
<TabItem value="projects_locations_lakes_tasks_get">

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
    <td>Output only. The relative resource name of the task, of the form: projects/&#123;project_number&#125;/locations/&#123;location_id&#125;/lakes/&#123;lake_id&#125;/ tasks/&#123;task_id&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the task was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description of the task.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. User friendly display name.</td>
</tr>
<tr>
    <td><CopyableCode code="executionSpec" /></td>
    <td><code>object</code></td>
    <td>Required. Spec related to how a task is executed. (id: GoogleCloudDataplexV1TaskExecutionSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="executionStatus" /></td>
    <td><code>object</code></td>
    <td>Output only. Status of the latest task executions. (id: GoogleCloudDataplexV1TaskExecutionStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User-defined labels for the task.</td>
</tr>
<tr>
    <td><CopyableCode code="notebook" /></td>
    <td><code>object</code></td>
    <td>Config related to running scheduled Notebooks. (id: GoogleCloudDataplexV1TaskNotebookTaskConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="spark" /></td>
    <td><code>object</code></td>
    <td>Config related to running custom Spark tasks. (id: GoogleCloudDataplexV1TaskSparkTaskConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Current state of the task. (STATE_UNSPECIFIED, ACTIVE, CREATING, DELETING, ACTION_REQUIRED)</td>
</tr>
<tr>
    <td><CopyableCode code="triggerSpec" /></td>
    <td><code>object</code></td>
    <td>Required. Spec related to how often and when a task should be triggered. (id: GoogleCloudDataplexV1TaskTriggerSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. System generated globally unique ID for the task. This ID will be different if the task is deleted and re-created with the same name.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the task was last updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_lakes_tasks_list">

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
    <td>Output only. The relative resource name of the task, of the form: projects/&#123;project_number&#125;/locations/&#123;location_id&#125;/lakes/&#123;lake_id&#125;/ tasks/&#123;task_id&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the task was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description of the task.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. User friendly display name.</td>
</tr>
<tr>
    <td><CopyableCode code="executionSpec" /></td>
    <td><code>object</code></td>
    <td>Required. Spec related to how a task is executed. (id: GoogleCloudDataplexV1TaskExecutionSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="executionStatus" /></td>
    <td><code>object</code></td>
    <td>Output only. Status of the latest task executions. (id: GoogleCloudDataplexV1TaskExecutionStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User-defined labels for the task.</td>
</tr>
<tr>
    <td><CopyableCode code="notebook" /></td>
    <td><code>object</code></td>
    <td>Config related to running scheduled Notebooks. (id: GoogleCloudDataplexV1TaskNotebookTaskConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="spark" /></td>
    <td><code>object</code></td>
    <td>Config related to running custom Spark tasks. (id: GoogleCloudDataplexV1TaskSparkTaskConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Current state of the task. (STATE_UNSPECIFIED, ACTIVE, CREATING, DELETING, ACTION_REQUIRED)</td>
</tr>
<tr>
    <td><CopyableCode code="triggerSpec" /></td>
    <td><code>object</code></td>
    <td>Required. Spec related to how often and when a task should be triggered. (id: GoogleCloudDataplexV1TaskTriggerSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. System generated globally unique ID for the task. This ID will be different if the task is deleted and re-created with the same name.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the task was last updated.</td>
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
    <td><a href="#projects_locations_lakes_tasks_get"><CopyableCode code="projects_locations_lakes_tasks_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-lakes_id"><code>lakes_id</code></a>, <a href="#parameter-tasks_id"><code>tasks_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Get task resource.</td>
</tr>
<tr>
    <td><a href="#projects_locations_lakes_tasks_list"><CopyableCode code="projects_locations_lakes_tasks_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-lakes_id"><code>lakes_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists tasks under the given lake.</td>
</tr>
<tr>
    <td><a href="#projects_locations_lakes_tasks_create"><CopyableCode code="projects_locations_lakes_tasks_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-lakes_id"><code>lakes_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-task_id"><code>task_id</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Creates a task resource within a lake.</td>
</tr>
<tr>
    <td><a href="#projects_locations_lakes_tasks_patch"><CopyableCode code="projects_locations_lakes_tasks_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-lakes_id"><code>lakes_id</code></a>, <a href="#parameter-tasks_id"><code>tasks_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Update the task resource.</td>
</tr>
<tr>
    <td><a href="#projects_locations_lakes_tasks_delete"><CopyableCode code="projects_locations_lakes_tasks_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-lakes_id"><code>lakes_id</code></a>, <a href="#parameter-tasks_id"><code>tasks_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Delete the task resource.</td>
</tr>
<tr>
    <td><a href="#projects_locations_lakes_tasks_run"><CopyableCode code="projects_locations_lakes_tasks_run" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-lakesId"><code>lakesId</code></a>, <a href="#parameter-tasksId"><code>tasksId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Run an on demand execution of a Task.</td>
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
<tr id="parameter-lakesId">
    <td><CopyableCode code="lakesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-lakes_id">
    <td><CopyableCode code="lakes_id" /></td>
    <td><code>string</code></td>
    <td> (wire: lakesId)</td>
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
<tr id="parameter-tasksId">
    <td><CopyableCode code="tasksId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-tasks_id">
    <td><CopyableCode code="tasks_id" /></td>
    <td><code>string</code></td>
    <td> (wire: tasksId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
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
<tr id="parameter-task_id">
    <td><CopyableCode code="task_id" /></td>
    <td><code>string</code></td>
    <td> (wire: taskId)</td>
</tr>
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
<tr id="parameter-validate_only">
    <td><CopyableCode code="validate_only" /></td>
    <td><code>boolean</code></td>
    <td> (wire: validateOnly)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_lakes_tasks_get"
    values={[
        { label: 'projects_locations_lakes_tasks_get', value: 'projects_locations_lakes_tasks_get' },
        { label: 'projects_locations_lakes_tasks_list', value: 'projects_locations_lakes_tasks_list' }
    ]}
>
<TabItem value="projects_locations_lakes_tasks_get">

Get task resource.

```sql
SELECT
name,
createTime,
description,
displayName,
executionSpec,
executionStatus,
labels,
notebook,
spark,
state,
triggerSpec,
uid,
updateTime
FROM google.dataplex.tasks
WHERE locations_id = '{{ locations_id }}' -- required
AND lakes_id = '{{ lakes_id }}' -- required
AND tasks_id = '{{ tasks_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_lakes_tasks_list">

Lists tasks under the given lake.

```sql
SELECT
name,
createTime,
description,
displayName,
executionSpec,
executionStatus,
labels,
notebook,
spark,
state,
triggerSpec,
uid,
updateTime
FROM google.dataplex.tasks
WHERE locations_id = '{{ locations_id }}' -- required
AND lakes_id = '{{ lakes_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_locations_lakes_tasks_create"
    values={[
        { label: 'projects_locations_lakes_tasks_create', value: 'projects_locations_lakes_tasks_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_lakes_tasks_create">

Creates a task resource within a lake.

```sql
INSERT INTO google.dataplex.tasks (
data__description,
data__displayName,
data__executionSpec,
data__labels,
data__notebook,
data__spark,
data__triggerSpec,
locations_id,
lakes_id,
projectsId,
task_id,
validate_only
)
SELECT 
'{{ description }}',
'{{ displayName }}',
'{{ executionSpec }}',
'{{ labels }}',
'{{ notebook }}',
'{{ spark }}',
'{{ triggerSpec }}',
'{{ locations_id }}',
'{{ lakes_id }}',
'{{ projectsId }}',
'{{ task_id }}',
'{{ validate_only }}'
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
- name: tasks
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the tasks resource.
    - name: lakes_id
      value: "{{ lakes_id }}"
      description: Required parameter for the tasks resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the tasks resource.
    - name: description
      value: "{{ description }}"
      description: |
        Optional. Description of the task.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Optional. User friendly display name.
    - name: executionSpec
      description: |
        Required. Spec related to how a task is executed.
      value:
        args: "{{ args }}"
        kmsKey: "{{ kmsKey }}"
        maxJobExecutionLifetime: "{{ maxJobExecutionLifetime }}"
        project: "{{ project }}"
        serviceAccount: "{{ serviceAccount }}"
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. User-defined labels for the task.
    - name: notebook
      description: |
        Config related to running scheduled Notebooks.
      value:
        archiveUris:
          - "{{ archiveUris }}"
        fileUris:
          - "{{ fileUris }}"
        infrastructureSpec:
          batch:
            executorsCount: {{ executorsCount }}
            maxExecutorsCount: {{ maxExecutorsCount }}
          containerImage:
            image: "{{ image }}"
            javaJars:
              - "{{ javaJars }}"
            properties: "{{ properties }}"
            pythonPackages:
              - "{{ pythonPackages }}"
          vpcNetwork:
            network: "{{ network }}"
            networkTags:
              - "{{ networkTags }}"
            subNetwork: "{{ subNetwork }}"
        notebook: "{{ notebook }}"
    - name: spark
      description: |
        Config related to running custom Spark tasks.
      value:
        archiveUris:
          - "{{ archiveUris }}"
        fileUris:
          - "{{ fileUris }}"
        infrastructureSpec:
          batch:
            executorsCount: {{ executorsCount }}
            maxExecutorsCount: {{ maxExecutorsCount }}
          containerImage:
            image: "{{ image }}"
            javaJars:
              - "{{ javaJars }}"
            properties: "{{ properties }}"
            pythonPackages:
              - "{{ pythonPackages }}"
          vpcNetwork:
            network: "{{ network }}"
            networkTags:
              - "{{ networkTags }}"
            subNetwork: "{{ subNetwork }}"
        mainClass: "{{ mainClass }}"
        mainJarFileUri: "{{ mainJarFileUri }}"
        pythonScriptFile: "{{ pythonScriptFile }}"
        sqlScript: "{{ sqlScript }}"
        sqlScriptFile: "{{ sqlScriptFile }}"
    - name: triggerSpec
      description: |
        Required. Spec related to how often and when a task should be triggered.
      value:
        disabled: {{ disabled }}
        maxRetries: {{ maxRetries }}
        schedule: "{{ schedule }}"
        startTime: "{{ startTime }}"
        type: "{{ type }}"
    - name: task_id
      value: "{{ task_id }}"
    - name: validate_only
      value: {{ validate_only }}
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_lakes_tasks_patch"
    values={[
        { label: 'projects_locations_lakes_tasks_patch', value: 'projects_locations_lakes_tasks_patch' }
    ]}
>
<TabItem value="projects_locations_lakes_tasks_patch">

Update the task resource.

```sql
UPDATE google.dataplex.tasks
SET 
data__description = '{{ description }}',
data__displayName = '{{ displayName }}',
data__executionSpec = '{{ executionSpec }}',
data__labels = '{{ labels }}',
data__notebook = '{{ notebook }}',
data__spark = '{{ spark }}',
data__triggerSpec = '{{ triggerSpec }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND lakes_id = '{{ lakes_id }}' --required
AND tasks_id = '{{ tasks_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
AND validate_only = {{ validate_only}}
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
    defaultValue="projects_locations_lakes_tasks_delete"
    values={[
        { label: 'projects_locations_lakes_tasks_delete', value: 'projects_locations_lakes_tasks_delete' }
    ]}
>
<TabItem value="projects_locations_lakes_tasks_delete">

Delete the task resource.

```sql
DELETE FROM google.dataplex.tasks
WHERE locations_id = '{{ locations_id }}' --required
AND lakes_id = '{{ lakes_id }}' --required
AND tasks_id = '{{ tasks_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="projects_locations_lakes_tasks_run"
    values={[
        { label: 'projects_locations_lakes_tasks_run', value: 'projects_locations_lakes_tasks_run' }
    ]}
>
<TabItem value="projects_locations_lakes_tasks_run">

Run an on demand execution of a Task.

```sql
EXEC google.dataplex.tasks.projects_locations_lakes_tasks_run 
@locationsId='{{ locationsId }}' --required, 
@lakesId='{{ lakesId }}' --required, 
@tasksId='{{ tasksId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"args": "{{ args }}", 
"labels": "{{ labels }}"
}'
;
```
</TabItem>
</Tabs>
