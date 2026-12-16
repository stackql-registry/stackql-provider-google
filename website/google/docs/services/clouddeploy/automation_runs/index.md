--- 
title: automation_runs
hide_title: false
hide_table_of_contents: false
keywords:
  - automation_runs
  - clouddeploy
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the automation_runs resource in the google clouddeploy service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>automation_runs</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="automation_runs" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.clouddeploy.automation_runs" /></td></tr>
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
    <td>Output only. Name of the `AutomationRun`. Format is `projects/&#123;project&#125;/locations/&#123;location&#125;/deliveryPipelines/&#123;delivery_pipeline&#125;/automationRuns/&#123;automation_run&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="advanceRolloutOperation" /></td>
    <td><code>object</code></td>
    <td>Output only. Advances a rollout to the next phase. (id: AdvanceRolloutOperation)</td>
</tr>
<tr>
    <td><CopyableCode code="automationId" /></td>
    <td><code>string</code></td>
    <td>Output only. The ID of the automation that initiated the operation.</td>
</tr>
<tr>
    <td><CopyableCode code="automationSnapshot" /></td>
    <td><code>object</code></td>
    <td>Output only. Snapshot of the Automation taken at AutomationRun creation time. (id: Automation)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time at which the `AutomationRun` was created.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. The weak etag of the `AutomationRun` resource. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time the `AutomationRun` expires. An `AutomationRun` expires after 14 days from its creation date.</td>
</tr>
<tr>
    <td><CopyableCode code="policyViolation" /></td>
    <td><code>object</code></td>
    <td>Output only. Contains information about what policies prevented the `AutomationRun` from proceeding. (id: PolicyViolation)</td>
</tr>
<tr>
    <td><CopyableCode code="promoteReleaseOperation" /></td>
    <td><code>object</code></td>
    <td>Output only. Promotes a release to a specified 'Target'. (id: PromoteReleaseOperation)</td>
</tr>
<tr>
    <td><CopyableCode code="repairRolloutOperation" /></td>
    <td><code>object</code></td>
    <td>Output only. Repairs a failed 'Rollout'. (id: RepairRolloutOperation)</td>
</tr>
<tr>
    <td><CopyableCode code="ruleId" /></td>
    <td><code>string</code></td>
    <td>Output only. The ID of the automation rule that initiated the operation.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceAccount" /></td>
    <td><code>string</code></td>
    <td>Output only. Email address of the user-managed IAM service account that performs the operations against Cloud Deploy resources.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Current state of the `AutomationRun`. (STATE_UNSPECIFIED, SUCCEEDED, CANCELLED, FAILED, IN_PROGRESS, PENDING, ABORTED)</td>
</tr>
<tr>
    <td><CopyableCode code="stateDescription" /></td>
    <td><code>string</code></td>
    <td>Output only. Explains the current state of the `AutomationRun`. Present only when an explanation is needed.</td>
</tr>
<tr>
    <td><CopyableCode code="targetId" /></td>
    <td><code>string</code></td>
    <td>Output only. The ID of the source target that initiates the `AutomationRun`. The value of this field is the last segment of a target name.</td>
</tr>
<tr>
    <td><CopyableCode code="timedPromoteReleaseOperation" /></td>
    <td><code>object</code></td>
    <td>Output only. Promotes a release to a specified 'Target' as defined in a Timed Promote Release rule. (id: TimedPromoteReleaseOperation)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. Unique identifier of the `AutomationRun`.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time at which the automationRun was updated.</td>
</tr>
<tr>
    <td><CopyableCode code="waitUntilTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Earliest time the `AutomationRun` will attempt to resume. Wait-time is configured by `wait` in automation rule.</td>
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
    <td>Output only. Name of the `AutomationRun`. Format is `projects/&#123;project&#125;/locations/&#123;location&#125;/deliveryPipelines/&#123;delivery_pipeline&#125;/automationRuns/&#123;automation_run&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="advanceRolloutOperation" /></td>
    <td><code>object</code></td>
    <td>Output only. Advances a rollout to the next phase. (id: AdvanceRolloutOperation)</td>
</tr>
<tr>
    <td><CopyableCode code="automationId" /></td>
    <td><code>string</code></td>
    <td>Output only. The ID of the automation that initiated the operation.</td>
</tr>
<tr>
    <td><CopyableCode code="automationSnapshot" /></td>
    <td><code>object</code></td>
    <td>Output only. Snapshot of the Automation taken at AutomationRun creation time. (id: Automation)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time at which the `AutomationRun` was created.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. The weak etag of the `AutomationRun` resource. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time the `AutomationRun` expires. An `AutomationRun` expires after 14 days from its creation date.</td>
</tr>
<tr>
    <td><CopyableCode code="policyViolation" /></td>
    <td><code>object</code></td>
    <td>Output only. Contains information about what policies prevented the `AutomationRun` from proceeding. (id: PolicyViolation)</td>
</tr>
<tr>
    <td><CopyableCode code="promoteReleaseOperation" /></td>
    <td><code>object</code></td>
    <td>Output only. Promotes a release to a specified 'Target'. (id: PromoteReleaseOperation)</td>
</tr>
<tr>
    <td><CopyableCode code="repairRolloutOperation" /></td>
    <td><code>object</code></td>
    <td>Output only. Repairs a failed 'Rollout'. (id: RepairRolloutOperation)</td>
</tr>
<tr>
    <td><CopyableCode code="ruleId" /></td>
    <td><code>string</code></td>
    <td>Output only. The ID of the automation rule that initiated the operation.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceAccount" /></td>
    <td><code>string</code></td>
    <td>Output only. Email address of the user-managed IAM service account that performs the operations against Cloud Deploy resources.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Current state of the `AutomationRun`. (STATE_UNSPECIFIED, SUCCEEDED, CANCELLED, FAILED, IN_PROGRESS, PENDING, ABORTED)</td>
</tr>
<tr>
    <td><CopyableCode code="stateDescription" /></td>
    <td><code>string</code></td>
    <td>Output only. Explains the current state of the `AutomationRun`. Present only when an explanation is needed.</td>
</tr>
<tr>
    <td><CopyableCode code="targetId" /></td>
    <td><code>string</code></td>
    <td>Output only. The ID of the source target that initiates the `AutomationRun`. The value of this field is the last segment of a target name.</td>
</tr>
<tr>
    <td><CopyableCode code="timedPromoteReleaseOperation" /></td>
    <td><code>object</code></td>
    <td>Output only. Promotes a release to a specified 'Target' as defined in a Timed Promote Release rule. (id: TimedPromoteReleaseOperation)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. Unique identifier of the `AutomationRun`.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time at which the automationRun was updated.</td>
</tr>
<tr>
    <td><CopyableCode code="waitUntilTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Earliest time the `AutomationRun` will attempt to resume. Wait-time is configured by `wait` in automation rule.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-delivery_pipelines_id"><code>delivery_pipelines_id</code></a>, <a href="#parameter-automation_runs_id"><code>automation_runs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single AutomationRun.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-delivery_pipelines_id"><code>delivery_pipelines_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists AutomationRuns in a given project and location.</td>
</tr>
<tr>
    <td><a href="#cancel"><CopyableCode code="cancel" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-deliveryPipelinesId"><code>deliveryPipelinesId</code></a>, <a href="#parameter-automationRunsId"><code>automationRunsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Cancels an AutomationRun. The `state` of the `AutomationRun` after cancelling is `CANCELLED`. `CancelAutomationRun` can be called on AutomationRun in the state `IN_PROGRESS` and `PENDING`; AutomationRun in a different state returns an `FAILED_PRECONDITION` error.</td>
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
<tr id="parameter-automationRunsId">
    <td><CopyableCode code="automationRunsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-automation_runs_id">
    <td><CopyableCode code="automation_runs_id" /></td>
    <td><code>string</code></td>
    <td> (wire: automationRunsId)</td>
</tr>
<tr id="parameter-deliveryPipelinesId">
    <td><CopyableCode code="deliveryPipelinesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-delivery_pipelines_id">
    <td><CopyableCode code="delivery_pipelines_id" /></td>
    <td><code>string</code></td>
    <td> (wire: deliveryPipelinesId)</td>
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

Gets details of a single AutomationRun.

```sql
SELECT
name,
advanceRolloutOperation,
automationId,
automationSnapshot,
createTime,
etag,
expireTime,
policyViolation,
promoteReleaseOperation,
repairRolloutOperation,
ruleId,
serviceAccount,
state,
stateDescription,
targetId,
timedPromoteReleaseOperation,
uid,
updateTime,
waitUntilTime
FROM google.clouddeploy.automation_runs
WHERE locations_id = '{{ locations_id }}' -- required
AND delivery_pipelines_id = '{{ delivery_pipelines_id }}' -- required
AND automation_runs_id = '{{ automation_runs_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists AutomationRuns in a given project and location.

```sql
SELECT
name,
advanceRolloutOperation,
automationId,
automationSnapshot,
createTime,
etag,
expireTime,
policyViolation,
promoteReleaseOperation,
repairRolloutOperation,
ruleId,
serviceAccount,
state,
stateDescription,
targetId,
timedPromoteReleaseOperation,
uid,
updateTime,
waitUntilTime
FROM google.clouddeploy.automation_runs
WHERE locations_id = '{{ locations_id }}' -- required
AND delivery_pipelines_id = '{{ delivery_pipelines_id }}' -- required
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
    defaultValue="cancel"
    values={[
        { label: 'cancel', value: 'cancel' }
    ]}
>
<TabItem value="cancel">

Cancels an AutomationRun. The `state` of the `AutomationRun` after cancelling is `CANCELLED`. `CancelAutomationRun` can be called on AutomationRun in the state `IN_PROGRESS` and `PENDING`; AutomationRun in a different state returns an `FAILED_PRECONDITION` error.

```sql
EXEC google.clouddeploy.automation_runs.cancel 
@locationsId='{{ locationsId }}' --required, 
@deliveryPipelinesId='{{ deliveryPipelinesId }}' --required, 
@automationRunsId='{{ automationRunsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
