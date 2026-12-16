--- 
title: executions
hide_title: false
hide_table_of_contents: false
keywords:
  - executions
  - backupdr
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the executions resource in the google backupdr service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>executions</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="executions" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.backupdr.executions" /></td></tr>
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
    <td>Identifier. Resource name of the execution.</td>
</tr>
<tr>
    <td><CopyableCode code="cleanupPhaseInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Info for the cleanup phase. (id: CleanupPhaseInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create time of the execution.</td>
</tr>
<tr>
    <td><CopyableCode code="phase" /></td>
    <td><code>string</code></td>
    <td>Output only. The current active phase. (EXECUTION_PHASE_UNSPECIFIED, PREPARING, EXECUTING_PRE_RESTORE_ACTION, RESTORING, EXECUTING_POST_RESTORE_ACTION, VERIFYING, CLEANING_UP, COMPLETED)</td>
</tr>
<tr>
    <td><CopyableCode code="postRestorePhaseInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Info for the post-restore phase. (id: PostRestorePhaseInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="preRestorePhaseInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Info for the pre-restore phase. (id: PreRestorePhaseInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="preparePhaseInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Info for the prepare phase. (id: PreparePhaseInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="resourceType" /></td>
    <td><code>string</code></td>
    <td>Output only. The workload resource type being restored. The format is "&#123;service_name&#125;/&#123;resource_kind&#125;", for example, "compute.googleapis.com/Instance".</td>
</tr>
<tr>
    <td><CopyableCode code="restorePhaseInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Info for the restore phase. (id: RestorePhaseInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the execution. (EXECUTION_STATE_UNSPECIFIED, RUNNING, SUCCEEDED, FAILED, DELETING)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Output only. The type of the execution. (EXECUTION_TYPE_UNSPECIFIED, SCHEDULED, ON_DEMAND)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Update time of the execution.</td>
</tr>
<tr>
    <td><CopyableCode code="verificationPhaseInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Info for the verification phase. (id: VerificationPhaseInfo)</td>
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
    <td>Identifier. Resource name of the execution.</td>
</tr>
<tr>
    <td><CopyableCode code="cleanupPhaseInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Info for the cleanup phase. (id: CleanupPhaseInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create time of the execution.</td>
</tr>
<tr>
    <td><CopyableCode code="phase" /></td>
    <td><code>string</code></td>
    <td>Output only. The current active phase. (EXECUTION_PHASE_UNSPECIFIED, PREPARING, EXECUTING_PRE_RESTORE_ACTION, RESTORING, EXECUTING_POST_RESTORE_ACTION, VERIFYING, CLEANING_UP, COMPLETED)</td>
</tr>
<tr>
    <td><CopyableCode code="postRestorePhaseInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Info for the post-restore phase. (id: PostRestorePhaseInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="preRestorePhaseInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Info for the pre-restore phase. (id: PreRestorePhaseInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="preparePhaseInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Info for the prepare phase. (id: PreparePhaseInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="resourceType" /></td>
    <td><code>string</code></td>
    <td>Output only. The workload resource type being restored. The format is "&#123;service_name&#125;/&#123;resource_kind&#125;", for example, "compute.googleapis.com/Instance".</td>
</tr>
<tr>
    <td><CopyableCode code="restorePhaseInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Info for the restore phase. (id: RestorePhaseInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the execution. (EXECUTION_STATE_UNSPECIFIED, RUNNING, SUCCEEDED, FAILED, DELETING)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Output only. The type of the execution. (EXECUTION_TYPE_UNSPECIFIED, SCHEDULED, ON_DEMAND)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Update time of the execution.</td>
</tr>
<tr>
    <td><CopyableCode code="verificationPhaseInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Info for the verification phase. (id: VerificationPhaseInfo)</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-restore_templates_id"><code>restore_templates_id</code></a>, <a href="#parameter-executions_id"><code>executions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a RestoreTemplateExecution.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-restore_templates_id"><code>restore_templates_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists RestoreTemplateExecutions in a given project, location and restore template.</td>
</tr>
<tr>
    <td><a href="#trigger_restore_cleanup"><CopyableCode code="trigger_restore_cleanup" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-restoreTemplatesId"><code>restoreTemplatesId</code></a>, <a href="#parameter-executionsId"><code>executionsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Triggers cleanup of restored resources created during execution.</td>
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
<tr id="parameter-executionsId">
    <td><CopyableCode code="executionsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-executions_id">
    <td><CopyableCode code="executions_id" /></td>
    <td><code>string</code></td>
    <td> (wire: executionsId)</td>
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
<tr id="parameter-restoreTemplatesId">
    <td><CopyableCode code="restoreTemplatesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-restore_templates_id">
    <td><CopyableCode code="restore_templates_id" /></td>
    <td><code>string</code></td>
    <td> (wire: restoreTemplatesId)</td>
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

Gets details of a RestoreTemplateExecution.

```sql
SELECT
name,
cleanupPhaseInfo,
createTime,
phase,
postRestorePhaseInfo,
preRestorePhaseInfo,
preparePhaseInfo,
resourceType,
restorePhaseInfo,
state,
type,
updateTime,
verificationPhaseInfo
FROM google.backupdr.executions
WHERE locations_id = '{{ locations_id }}' -- required
AND restore_templates_id = '{{ restore_templates_id }}' -- required
AND executions_id = '{{ executions_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists RestoreTemplateExecutions in a given project, location and restore template.

```sql
SELECT
name,
cleanupPhaseInfo,
createTime,
phase,
postRestorePhaseInfo,
preRestorePhaseInfo,
preparePhaseInfo,
resourceType,
restorePhaseInfo,
state,
type,
updateTime,
verificationPhaseInfo
FROM google.backupdr.executions
WHERE locations_id = '{{ locations_id }}' -- required
AND restore_templates_id = '{{ restore_templates_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="trigger_restore_cleanup"
    values={[
        { label: 'trigger_restore_cleanup', value: 'trigger_restore_cleanup' }
    ]}
>
<TabItem value="trigger_restore_cleanup">

Triggers cleanup of restored resources created during execution.

```sql
EXEC google.backupdr.executions.trigger_restore_cleanup 
@locationsId='{{ locationsId }}' --required, 
@restoreTemplatesId='{{ restoreTemplatesId }}' --required, 
@executionsId='{{ executionsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"requestId": "{{ requestId }}"
}'
;
```
</TabItem>
</Tabs>
