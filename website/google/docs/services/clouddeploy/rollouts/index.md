--- 
title: rollouts
hide_title: false
hide_table_of_contents: false
keywords:
  - rollouts
  - clouddeploy
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the rollouts resource in the google clouddeploy service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>rollouts</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="rollouts" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.clouddeploy.rollouts" /></td></tr>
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
    <td>Identifier. Name of the `Rollout`. Format is `projects/&#123;project&#125;/locations/&#123;location&#125;/deliveryPipelines/&#123;deliveryPipeline&#125;/releases/&#123;release&#125;/rollouts/&#123;rollout&#125;`. The `rollout` component must match `[a-z]([a-z0-9-]&#123;0,61&#125;[a-z0-9])?`</td>
</tr>
<tr>
    <td><CopyableCode code="activeRepairAutomationRun" /></td>
    <td><code>string</code></td>
    <td>Output only. The AutomationRun actively repairing the rollout.</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Optional. User annotations. These attributes can only be set and used by the user, and not by Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.</td>
</tr>
<tr>
    <td><CopyableCode code="approvalState" /></td>
    <td><code>string</code></td>
    <td>Output only. Approval state of the `Rollout`. (APPROVAL_STATE_UNSPECIFIED, NEEDS_APPROVAL, DOES_NOT_NEED_APPROVAL, APPROVED, REJECTED)</td>
</tr>
<tr>
    <td><CopyableCode code="approveTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time at which the `Rollout` was approved.</td>
</tr>
<tr>
    <td><CopyableCode code="controllerRollout" /></td>
    <td><code>string</code></td>
    <td>Output only. Name of the `ControllerRollout`. Format is `projects/&#123;project&#125;/locations/&#123;location&#125;/deliveryPipelines/&#123;deliveryPipeline&#125;/releases/&#123;release&#125;/rollouts/&#123;rollout&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time at which the `Rollout` was created.</td>
</tr>
<tr>
    <td><CopyableCode code="deployEndTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time at which the `Rollout` finished deploying.</td>
</tr>
<tr>
    <td><CopyableCode code="deployFailureCause" /></td>
    <td><code>string</code></td>
    <td>Output only. The reason this rollout failed. This will always be unspecified while the rollout is in progress. (FAILURE_CAUSE_UNSPECIFIED, CLOUD_BUILD_UNAVAILABLE, EXECUTION_FAILED, DEADLINE_EXCEEDED, RELEASE_FAILED, RELEASE_ABANDONED, VERIFICATION_CONFIG_NOT_FOUND, CLOUD_BUILD_REQUEST_FAILED, OPERATION_FEATURE_NOT_SUPPORTED)</td>
</tr>
<tr>
    <td><CopyableCode code="deployStartTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time at which the `Rollout` started deploying.</td>
</tr>
<tr>
    <td><CopyableCode code="deployingBuild" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the Cloud Build `Build` object that is used to deploy the Rollout. Format is `projects/&#123;project&#125;/locations/&#123;location&#125;/builds/&#123;build&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description of the `Rollout` for user purposes. Max length is 255 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="enqueueTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time at which the `Rollout` was enqueued.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="failureReason" /></td>
    <td><code>string</code></td>
    <td>Output only. Additional information about the rollout failure, if available.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Labels are attributes that can be set and used by both the user and by Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be &lt;= 128 bytes.</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>object</code></td>
    <td>Output only. Metadata contains information about the rollout. (id: Metadata)</td>
</tr>
<tr>
    <td><CopyableCode code="phases" /></td>
    <td><code>array</code></td>
    <td>Output only. The phases that represent the workflows of this `Rollout`.</td>
</tr>
<tr>
    <td><CopyableCode code="rollbackOfRollout" /></td>
    <td><code>string</code></td>
    <td>Output only. Name of the `Rollout` that is rolled back by this `Rollout`. Empty if this `Rollout` wasn't created as a rollback.</td>
</tr>
<tr>
    <td><CopyableCode code="rolledBackByRollouts" /></td>
    <td><code>array</code></td>
    <td>Output only. Names of `Rollouts` that rolled back this `Rollout`.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Current state of the `Rollout`. (STATE_UNSPECIFIED, SUCCEEDED, FAILED, IN_PROGRESS, PENDING_APPROVAL, APPROVAL_REJECTED, PENDING, PENDING_RELEASE, CANCELLING, CANCELLED, HALTED)</td>
</tr>
<tr>
    <td><CopyableCode code="targetId" /></td>
    <td><code>string</code></td>
    <td>Required. The ID of Target to which this `Rollout` is deploying.</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. Unique identifier of the `Rollout`.</td>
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
    <td>Identifier. Name of the `Rollout`. Format is `projects/&#123;project&#125;/locations/&#123;location&#125;/deliveryPipelines/&#123;deliveryPipeline&#125;/releases/&#123;release&#125;/rollouts/&#123;rollout&#125;`. The `rollout` component must match `[a-z]([a-z0-9-]&#123;0,61&#125;[a-z0-9])?`</td>
</tr>
<tr>
    <td><CopyableCode code="activeRepairAutomationRun" /></td>
    <td><code>string</code></td>
    <td>Output only. The AutomationRun actively repairing the rollout.</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Optional. User annotations. These attributes can only be set and used by the user, and not by Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.</td>
</tr>
<tr>
    <td><CopyableCode code="approvalState" /></td>
    <td><code>string</code></td>
    <td>Output only. Approval state of the `Rollout`. (APPROVAL_STATE_UNSPECIFIED, NEEDS_APPROVAL, DOES_NOT_NEED_APPROVAL, APPROVED, REJECTED)</td>
</tr>
<tr>
    <td><CopyableCode code="approveTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time at which the `Rollout` was approved.</td>
</tr>
<tr>
    <td><CopyableCode code="controllerRollout" /></td>
    <td><code>string</code></td>
    <td>Output only. Name of the `ControllerRollout`. Format is `projects/&#123;project&#125;/locations/&#123;location&#125;/deliveryPipelines/&#123;deliveryPipeline&#125;/releases/&#123;release&#125;/rollouts/&#123;rollout&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time at which the `Rollout` was created.</td>
</tr>
<tr>
    <td><CopyableCode code="deployEndTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time at which the `Rollout` finished deploying.</td>
</tr>
<tr>
    <td><CopyableCode code="deployFailureCause" /></td>
    <td><code>string</code></td>
    <td>Output only. The reason this rollout failed. This will always be unspecified while the rollout is in progress. (FAILURE_CAUSE_UNSPECIFIED, CLOUD_BUILD_UNAVAILABLE, EXECUTION_FAILED, DEADLINE_EXCEEDED, RELEASE_FAILED, RELEASE_ABANDONED, VERIFICATION_CONFIG_NOT_FOUND, CLOUD_BUILD_REQUEST_FAILED, OPERATION_FEATURE_NOT_SUPPORTED)</td>
</tr>
<tr>
    <td><CopyableCode code="deployStartTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time at which the `Rollout` started deploying.</td>
</tr>
<tr>
    <td><CopyableCode code="deployingBuild" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the Cloud Build `Build` object that is used to deploy the Rollout. Format is `projects/&#123;project&#125;/locations/&#123;location&#125;/builds/&#123;build&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description of the `Rollout` for user purposes. Max length is 255 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="enqueueTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time at which the `Rollout` was enqueued.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="failureReason" /></td>
    <td><code>string</code></td>
    <td>Output only. Additional information about the rollout failure, if available.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Labels are attributes that can be set and used by both the user and by Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be &lt;= 128 bytes.</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>object</code></td>
    <td>Output only. Metadata contains information about the rollout. (id: Metadata)</td>
</tr>
<tr>
    <td><CopyableCode code="phases" /></td>
    <td><code>array</code></td>
    <td>Output only. The phases that represent the workflows of this `Rollout`.</td>
</tr>
<tr>
    <td><CopyableCode code="rollbackOfRollout" /></td>
    <td><code>string</code></td>
    <td>Output only. Name of the `Rollout` that is rolled back by this `Rollout`. Empty if this `Rollout` wasn't created as a rollback.</td>
</tr>
<tr>
    <td><CopyableCode code="rolledBackByRollouts" /></td>
    <td><code>array</code></td>
    <td>Output only. Names of `Rollouts` that rolled back this `Rollout`.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Current state of the `Rollout`. (STATE_UNSPECIFIED, SUCCEEDED, FAILED, IN_PROGRESS, PENDING_APPROVAL, APPROVAL_REJECTED, PENDING, PENDING_RELEASE, CANCELLING, CANCELLED, HALTED)</td>
</tr>
<tr>
    <td><CopyableCode code="targetId" /></td>
    <td><code>string</code></td>
    <td>Required. The ID of Target to which this `Rollout` is deploying.</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. Unique identifier of the `Rollout`.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-delivery_pipelines_id"><code>delivery_pipelines_id</code></a>, <a href="#parameter-releases_id"><code>releases_id</code></a>, <a href="#parameter-rollouts_id"><code>rollouts_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single Rollout.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-delivery_pipelines_id"><code>delivery_pipelines_id</code></a>, <a href="#parameter-releases_id"><code>releases_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists Rollouts in a given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-delivery_pipelines_id"><code>delivery_pipelines_id</code></a>, <a href="#parameter-releases_id"><code>releases_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-override_deploy_policy"><code>override_deploy_policy</code></a>, <a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-rollout_id"><code>rollout_id</code></a>, <a href="#parameter-starting_phase_id"><code>starting_phase_id</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Creates a new Rollout in a given project and location.</td>
</tr>
<tr>
    <td><a href="#advance"><CopyableCode code="advance" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-deliveryPipelinesId"><code>deliveryPipelinesId</code></a>, <a href="#parameter-releasesId"><code>releasesId</code></a>, <a href="#parameter-rolloutsId"><code>rolloutsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Advances a Rollout in a given project and location.</td>
</tr>
<tr>
    <td><a href="#approve"><CopyableCode code="approve" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-deliveryPipelinesId"><code>deliveryPipelinesId</code></a>, <a href="#parameter-releasesId"><code>releasesId</code></a>, <a href="#parameter-rolloutsId"><code>rolloutsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Approves a Rollout.</td>
</tr>
<tr>
    <td><a href="#cancel"><CopyableCode code="cancel" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-deliveryPipelinesId"><code>deliveryPipelinesId</code></a>, <a href="#parameter-releasesId"><code>releasesId</code></a>, <a href="#parameter-rolloutsId"><code>rolloutsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Cancels a Rollout in a given project and location.</td>
</tr>
<tr>
    <td><a href="#ignore_job"><CopyableCode code="ignore_job" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-deliveryPipelinesId"><code>deliveryPipelinesId</code></a>, <a href="#parameter-releasesId"><code>releasesId</code></a>, <a href="#parameter-rolloutsId"><code>rolloutsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Ignores the specified Job in a Rollout.</td>
</tr>
<tr>
    <td><a href="#retry_job"><CopyableCode code="retry_job" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-deliveryPipelinesId"><code>deliveryPipelinesId</code></a>, <a href="#parameter-releasesId"><code>releasesId</code></a>, <a href="#parameter-rolloutsId"><code>rolloutsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Retries the specified Job in a Rollout.</td>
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
<tr id="parameter-releasesId">
    <td><CopyableCode code="releasesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-releases_id">
    <td><CopyableCode code="releases_id" /></td>
    <td><code>string</code></td>
    <td> (wire: releasesId)</td>
</tr>
<tr id="parameter-rolloutsId">
    <td><CopyableCode code="rolloutsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-rollouts_id">
    <td><CopyableCode code="rollouts_id" /></td>
    <td><code>string</code></td>
    <td> (wire: rolloutsId)</td>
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
<tr id="parameter-override_deploy_policy">
    <td><CopyableCode code="override_deploy_policy" /></td>
    <td><code>string</code></td>
    <td> (wire: overrideDeployPolicy)</td>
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
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
</tr>
<tr id="parameter-rollout_id">
    <td><CopyableCode code="rollout_id" /></td>
    <td><code>string</code></td>
    <td> (wire: rolloutId)</td>
</tr>
<tr id="parameter-starting_phase_id">
    <td><CopyableCode code="starting_phase_id" /></td>
    <td><code>string</code></td>
    <td> (wire: startingPhaseId)</td>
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
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Gets details of a single Rollout.

```sql
SELECT
name,
activeRepairAutomationRun,
annotations,
approvalState,
approveTime,
controllerRollout,
createTime,
deployEndTime,
deployFailureCause,
deployStartTime,
deployingBuild,
description,
enqueueTime,
etag,
failureReason,
labels,
metadata,
phases,
rollbackOfRollout,
rolledBackByRollouts,
state,
targetId,
uid
FROM google.clouddeploy.rollouts
WHERE locations_id = '{{ locations_id }}' -- required
AND delivery_pipelines_id = '{{ delivery_pipelines_id }}' -- required
AND releases_id = '{{ releases_id }}' -- required
AND rollouts_id = '{{ rollouts_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists Rollouts in a given project and location.

```sql
SELECT
name,
activeRepairAutomationRun,
annotations,
approvalState,
approveTime,
controllerRollout,
createTime,
deployEndTime,
deployFailureCause,
deployStartTime,
deployingBuild,
description,
enqueueTime,
etag,
failureReason,
labels,
metadata,
phases,
rollbackOfRollout,
rolledBackByRollouts,
state,
targetId,
uid
FROM google.clouddeploy.rollouts
WHERE locations_id = '{{ locations_id }}' -- required
AND delivery_pipelines_id = '{{ delivery_pipelines_id }}' -- required
AND releases_id = '{{ releases_id }}' -- required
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
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a new Rollout in a given project and location.

```sql
INSERT INTO google.clouddeploy.rollouts (
data__annotations,
data__description,
data__etag,
data__labels,
data__name,
data__targetId,
locations_id,
delivery_pipelines_id,
releases_id,
projectsId,
override_deploy_policy,
request_id,
rollout_id,
starting_phase_id,
validate_only
)
SELECT 
'{{ annotations }}',
'{{ description }}',
'{{ etag }}',
'{{ labels }}',
'{{ name }}',
'{{ targetId }}',
'{{ locations_id }}',
'{{ delivery_pipelines_id }}',
'{{ releases_id }}',
'{{ projectsId }}',
'{{ override_deploy_policy }}',
'{{ request_id }}',
'{{ rollout_id }}',
'{{ starting_phase_id }}',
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
- name: rollouts
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the rollouts resource.
    - name: delivery_pipelines_id
      value: "{{ delivery_pipelines_id }}"
      description: Required parameter for the rollouts resource.
    - name: releases_id
      value: "{{ releases_id }}"
      description: Required parameter for the rollouts resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the rollouts resource.
    - name: annotations
      value: "{{ annotations }}"
      description: |
        Optional. User annotations. These attributes can only be set and used by the user, and not by Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.
    - name: description
      value: "{{ description }}"
      description: |
        Optional. Description of the \`Rollout\` for user purposes. Max length is 255 characters.
    - name: etag
      value: "{{ etag }}"
      description: |
        This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.
    - name: labels
      value: "{{ labels }}"
      description: |
        Labels are attributes that can be set and used by both the user and by Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. Name of the \`Rollout\`. Format is \`projects/{project}/locations/{location}/deliveryPipelines/{deliveryPipeline}/releases/{release}/rollouts/{rollout}\`. The \`rollout\` component must match \`[a-z]([a-z0-9-]{0,61}[a-z0-9])?\`
    - name: targetId
      value: "{{ targetId }}"
      description: |
        Required. The ID of Target to which this \`Rollout\` is deploying.
    - name: override_deploy_policy
      value: "{{ override_deploy_policy }}"
    - name: request_id
      value: "{{ request_id }}"
    - name: rollout_id
      value: "{{ rollout_id }}"
    - name: starting_phase_id
      value: "{{ starting_phase_id }}"
    - name: validate_only
      value: {{ validate_only }}
`}</CodeBlock>

</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="advance"
    values={[
        { label: 'advance', value: 'advance' },
        { label: 'approve', value: 'approve' },
        { label: 'cancel', value: 'cancel' },
        { label: 'ignore_job', value: 'ignore_job' },
        { label: 'retry_job', value: 'retry_job' }
    ]}
>
<TabItem value="advance">

Advances a Rollout in a given project and location.

```sql
EXEC google.clouddeploy.rollouts.advance 
@locationsId='{{ locationsId }}' --required, 
@deliveryPipelinesId='{{ deliveryPipelinesId }}' --required, 
@releasesId='{{ releasesId }}' --required, 
@rolloutsId='{{ rolloutsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"overrideDeployPolicy": "{{ overrideDeployPolicy }}", 
"phaseId": "{{ phaseId }}"
}'
;
```
</TabItem>
<TabItem value="approve">

Approves a Rollout.

```sql
EXEC google.clouddeploy.rollouts.approve 
@locationsId='{{ locationsId }}' --required, 
@deliveryPipelinesId='{{ deliveryPipelinesId }}' --required, 
@releasesId='{{ releasesId }}' --required, 
@rolloutsId='{{ rolloutsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"approved": {{ approved }}, 
"overrideDeployPolicy": "{{ overrideDeployPolicy }}"
}'
;
```
</TabItem>
<TabItem value="cancel">

Cancels a Rollout in a given project and location.

```sql
EXEC google.clouddeploy.rollouts.cancel 
@locationsId='{{ locationsId }}' --required, 
@deliveryPipelinesId='{{ deliveryPipelinesId }}' --required, 
@releasesId='{{ releasesId }}' --required, 
@rolloutsId='{{ rolloutsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"overrideDeployPolicy": "{{ overrideDeployPolicy }}"
}'
;
```
</TabItem>
<TabItem value="ignore_job">

Ignores the specified Job in a Rollout.

```sql
EXEC google.clouddeploy.rollouts.ignore_job 
@locationsId='{{ locationsId }}' --required, 
@deliveryPipelinesId='{{ deliveryPipelinesId }}' --required, 
@releasesId='{{ releasesId }}' --required, 
@rolloutsId='{{ rolloutsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"jobId": "{{ jobId }}", 
"overrideDeployPolicy": "{{ overrideDeployPolicy }}", 
"phaseId": "{{ phaseId }}"
}'
;
```
</TabItem>
<TabItem value="retry_job">

Retries the specified Job in a Rollout.

```sql
EXEC google.clouddeploy.rollouts.retry_job 
@locationsId='{{ locationsId }}' --required, 
@deliveryPipelinesId='{{ deliveryPipelinesId }}' --required, 
@releasesId='{{ releasesId }}' --required, 
@rolloutsId='{{ rolloutsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"jobId": "{{ jobId }}", 
"overrideDeployPolicy": "{{ overrideDeployPolicy }}", 
"phaseId": "{{ phaseId }}"
}'
;
```
</TabItem>
</Tabs>
