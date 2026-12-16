--- 
title: job_runs
hide_title: false
hide_table_of_contents: false
keywords:
  - job_runs
  - clouddeploy
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the job_runs resource in the google clouddeploy service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>job_runs</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="job_runs" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.clouddeploy.job_runs" /></td></tr>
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
    <td>Output only. Name of the `JobRun`. Format is `projects/&#123;project&#125;/locations/&#123;location&#125;/deliveryPipelines/&#123;deliveryPipeline&#125;/releases/&#123;releases&#125;/rollouts/&#123;rollouts&#125;/jobRuns/&#123;uuid&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="advanceChildRolloutJobRun" /></td>
    <td><code>object</code></td>
    <td>Output only. Information specific to an advanceChildRollout `JobRun` (id: AdvanceChildRolloutJobRun)</td>
</tr>
<tr>
    <td><CopyableCode code="analysisJobRun" /></td>
    <td><code>object</code></td>
    <td>Output only. Information specific to an analysis `JobRun`. (id: AnalysisJobRun)</td>
</tr>
<tr>
    <td><CopyableCode code="createChildRolloutJobRun" /></td>
    <td><code>object</code></td>
    <td>Output only. Information specific to a createChildRollout `JobRun`. (id: CreateChildRolloutJobRun)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time at which the `JobRun` was created.</td>
</tr>
<tr>
    <td><CopyableCode code="deployJobRun" /></td>
    <td><code>object</code></td>
    <td>Output only. Information specific to a deploy `JobRun`. (id: DeployJobRun)</td>
</tr>
<tr>
    <td><CopyableCode code="endTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time at which the `JobRun` ended.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="jobId" /></td>
    <td><code>string</code></td>
    <td>Output only. ID of the `Rollout` job this `JobRun` corresponds to.</td>
</tr>
<tr>
    <td><CopyableCode code="phaseId" /></td>
    <td><code>string</code></td>
    <td>Output only. ID of the `Rollout` phase this `JobRun` belongs in.</td>
</tr>
<tr>
    <td><CopyableCode code="postdeployJobRun" /></td>
    <td><code>object</code></td>
    <td>Output only. Information specific to a postdeploy `JobRun`. (id: PostdeployJobRun)</td>
</tr>
<tr>
    <td><CopyableCode code="predeployJobRun" /></td>
    <td><code>object</code></td>
    <td>Output only. Information specific to a predeploy `JobRun`. (id: PredeployJobRun)</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time at which the `JobRun` was started.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The current state of the `JobRun`. (STATE_UNSPECIFIED, IN_PROGRESS, SUCCEEDED, FAILED, TERMINATING, TERMINATED)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. Unique identifier of the `JobRun`.</td>
</tr>
<tr>
    <td><CopyableCode code="verifyJobRun" /></td>
    <td><code>object</code></td>
    <td>Output only. Information specific to a verify `JobRun`. (id: VerifyJobRun)</td>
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
    <td>Output only. Name of the `JobRun`. Format is `projects/&#123;project&#125;/locations/&#123;location&#125;/deliveryPipelines/&#123;deliveryPipeline&#125;/releases/&#123;releases&#125;/rollouts/&#123;rollouts&#125;/jobRuns/&#123;uuid&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="advanceChildRolloutJobRun" /></td>
    <td><code>object</code></td>
    <td>Output only. Information specific to an advanceChildRollout `JobRun` (id: AdvanceChildRolloutJobRun)</td>
</tr>
<tr>
    <td><CopyableCode code="analysisJobRun" /></td>
    <td><code>object</code></td>
    <td>Output only. Information specific to an analysis `JobRun`. (id: AnalysisJobRun)</td>
</tr>
<tr>
    <td><CopyableCode code="createChildRolloutJobRun" /></td>
    <td><code>object</code></td>
    <td>Output only. Information specific to a createChildRollout `JobRun`. (id: CreateChildRolloutJobRun)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time at which the `JobRun` was created.</td>
</tr>
<tr>
    <td><CopyableCode code="deployJobRun" /></td>
    <td><code>object</code></td>
    <td>Output only. Information specific to a deploy `JobRun`. (id: DeployJobRun)</td>
</tr>
<tr>
    <td><CopyableCode code="endTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time at which the `JobRun` ended.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="jobId" /></td>
    <td><code>string</code></td>
    <td>Output only. ID of the `Rollout` job this `JobRun` corresponds to.</td>
</tr>
<tr>
    <td><CopyableCode code="phaseId" /></td>
    <td><code>string</code></td>
    <td>Output only. ID of the `Rollout` phase this `JobRun` belongs in.</td>
</tr>
<tr>
    <td><CopyableCode code="postdeployJobRun" /></td>
    <td><code>object</code></td>
    <td>Output only. Information specific to a postdeploy `JobRun`. (id: PostdeployJobRun)</td>
</tr>
<tr>
    <td><CopyableCode code="predeployJobRun" /></td>
    <td><code>object</code></td>
    <td>Output only. Information specific to a predeploy `JobRun`. (id: PredeployJobRun)</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time at which the `JobRun` was started.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The current state of the `JobRun`. (STATE_UNSPECIFIED, IN_PROGRESS, SUCCEEDED, FAILED, TERMINATING, TERMINATED)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. Unique identifier of the `JobRun`.</td>
</tr>
<tr>
    <td><CopyableCode code="verifyJobRun" /></td>
    <td><code>object</code></td>
    <td>Output only. Information specific to a verify `JobRun`. (id: VerifyJobRun)</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-delivery_pipelines_id"><code>delivery_pipelines_id</code></a>, <a href="#parameter-releases_id"><code>releases_id</code></a>, <a href="#parameter-rollouts_id"><code>rollouts_id</code></a>, <a href="#parameter-job_runs_id"><code>job_runs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single JobRun.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-delivery_pipelines_id"><code>delivery_pipelines_id</code></a>, <a href="#parameter-releases_id"><code>releases_id</code></a>, <a href="#parameter-rollouts_id"><code>rollouts_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists JobRuns in a given project and location.</td>
</tr>
<tr>
    <td><a href="#terminate"><CopyableCode code="terminate" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-deliveryPipelinesId"><code>deliveryPipelinesId</code></a>, <a href="#parameter-releasesId"><code>releasesId</code></a>, <a href="#parameter-rolloutsId"><code>rolloutsId</code></a>, <a href="#parameter-jobRunsId"><code>jobRunsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Terminates a Job Run in a given project and location.</td>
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
<tr id="parameter-jobRunsId">
    <td><CopyableCode code="jobRunsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-job_runs_id">
    <td><CopyableCode code="job_runs_id" /></td>
    <td><code>string</code></td>
    <td> (wire: jobRunsId)</td>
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

Gets details of a single JobRun.

```sql
SELECT
name,
advanceChildRolloutJobRun,
analysisJobRun,
createChildRolloutJobRun,
createTime,
deployJobRun,
endTime,
etag,
jobId,
phaseId,
postdeployJobRun,
predeployJobRun,
startTime,
state,
uid,
verifyJobRun
FROM google.clouddeploy.job_runs
WHERE locations_id = '{{ locations_id }}' -- required
AND delivery_pipelines_id = '{{ delivery_pipelines_id }}' -- required
AND releases_id = '{{ releases_id }}' -- required
AND rollouts_id = '{{ rollouts_id }}' -- required
AND job_runs_id = '{{ job_runs_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists JobRuns in a given project and location.

```sql
SELECT
name,
advanceChildRolloutJobRun,
analysisJobRun,
createChildRolloutJobRun,
createTime,
deployJobRun,
endTime,
etag,
jobId,
phaseId,
postdeployJobRun,
predeployJobRun,
startTime,
state,
uid,
verifyJobRun
FROM google.clouddeploy.job_runs
WHERE locations_id = '{{ locations_id }}' -- required
AND delivery_pipelines_id = '{{ delivery_pipelines_id }}' -- required
AND releases_id = '{{ releases_id }}' -- required
AND rollouts_id = '{{ rollouts_id }}' -- required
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
    defaultValue="terminate"
    values={[
        { label: 'terminate', value: 'terminate' }
    ]}
>
<TabItem value="terminate">

Terminates a Job Run in a given project and location.

```sql
EXEC google.clouddeploy.job_runs.terminate 
@locationsId='{{ locationsId }}' --required, 
@deliveryPipelinesId='{{ deliveryPipelinesId }}' --required, 
@releasesId='{{ releasesId }}' --required, 
@rolloutsId='{{ rolloutsId }}' --required, 
@jobRunsId='{{ jobRunsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"overrideDeployPolicy": "{{ overrideDeployPolicy }}"
}'
;
```
</TabItem>
</Tabs>
