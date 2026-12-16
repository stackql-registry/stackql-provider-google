--- 
title: nas_jobs
hide_title: false
hide_table_of_contents: false
keywords:
  - nas_jobs
  - aiplatform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the nas_jobs resource in the google aiplatform service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>nas_jobs</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="nas_jobs" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.aiplatform.nas_jobs" /></td></tr>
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
    <td>Output only. Resource name of the NasJob.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the NasJob was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The display name of the NasJob. The name can be up to 128 characters long and can consist of any UTF-8 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="enableRestrictedImageTraining" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Enable a separation of Custom model training and restricted image training for tenant project.</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionSpec" /></td>
    <td><code>object</code></td>
    <td>Customer-managed encryption key options for a NasJob. If this is set, then all resources created by the NasJob will be encrypted with the provided encryption key. (id: GoogleCloudAiplatformV1EncryptionSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="endTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the NasJob entered any of the following states: `JOB_STATE_SUCCEEDED`, `JOB_STATE_FAILED`, `JOB_STATE_CANCELLED`.</td>
</tr>
<tr>
    <td><CopyableCode code="error" /></td>
    <td><code>object</code></td>
    <td>The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors). (id: GoogleRpcStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>The labels with user-defined metadata to organize NasJobs. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. See https://goo.gl/xmQnxf for more information and examples of labels.</td>
</tr>
<tr>
    <td><CopyableCode code="nasJobOutput" /></td>
    <td><code>object</code></td>
    <td>Output only. Output of the NasJob. (id: GoogleCloudAiplatformV1NasJobOutput)</td>
</tr>
<tr>
    <td><CopyableCode code="nasJobSpec" /></td>
    <td><code>object</code></td>
    <td>Required. The specification of a NasJob. (id: GoogleCloudAiplatformV1NasJobSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the NasJob for the first time entered the `JOB_STATE_RUNNING` state.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The detailed state of the job. (JOB_STATE_UNSPECIFIED, JOB_STATE_QUEUED, JOB_STATE_PENDING, JOB_STATE_RUNNING, JOB_STATE_SUCCEEDED, JOB_STATE_FAILED, JOB_STATE_CANCELLING, JOB_STATE_CANCELLED, JOB_STATE_PAUSED, JOB_STATE_EXPIRED, JOB_STATE_UPDATING, JOB_STATE_PARTIALLY_SUCCEEDED)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the NasJob was most recently updated.</td>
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
    <td>Output only. Resource name of the NasJob.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the NasJob was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The display name of the NasJob. The name can be up to 128 characters long and can consist of any UTF-8 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="enableRestrictedImageTraining" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Enable a separation of Custom model training and restricted image training for tenant project.</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionSpec" /></td>
    <td><code>object</code></td>
    <td>Customer-managed encryption key options for a NasJob. If this is set, then all resources created by the NasJob will be encrypted with the provided encryption key. (id: GoogleCloudAiplatformV1EncryptionSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="endTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the NasJob entered any of the following states: `JOB_STATE_SUCCEEDED`, `JOB_STATE_FAILED`, `JOB_STATE_CANCELLED`.</td>
</tr>
<tr>
    <td><CopyableCode code="error" /></td>
    <td><code>object</code></td>
    <td>The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors). (id: GoogleRpcStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>The labels with user-defined metadata to organize NasJobs. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. See https://goo.gl/xmQnxf for more information and examples of labels.</td>
</tr>
<tr>
    <td><CopyableCode code="nasJobOutput" /></td>
    <td><code>object</code></td>
    <td>Output only. Output of the NasJob. (id: GoogleCloudAiplatformV1NasJobOutput)</td>
</tr>
<tr>
    <td><CopyableCode code="nasJobSpec" /></td>
    <td><code>object</code></td>
    <td>Required. The specification of a NasJob. (id: GoogleCloudAiplatformV1NasJobSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the NasJob for the first time entered the `JOB_STATE_RUNNING` state.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The detailed state of the job. (JOB_STATE_UNSPECIFIED, JOB_STATE_QUEUED, JOB_STATE_PENDING, JOB_STATE_RUNNING, JOB_STATE_SUCCEEDED, JOB_STATE_FAILED, JOB_STATE_CANCELLING, JOB_STATE_CANCELLED, JOB_STATE_PAUSED, JOB_STATE_EXPIRED, JOB_STATE_UPDATING, JOB_STATE_PARTIALLY_SUCCEEDED)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the NasJob was most recently updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-nas_jobs_id"><code>nas_jobs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a NasJob</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-read_mask"><code>read_mask</code></a></td>
    <td>Lists NasJobs in a Location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a NasJob</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-nas_jobs_id"><code>nas_jobs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a NasJob.</td>
</tr>
<tr>
    <td><a href="#cancel"><CopyableCode code="cancel" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-nasJobsId"><code>nasJobsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Cancels a NasJob. Starts asynchronous cancellation on the NasJob. The server makes a best effort to cancel the job, but success is not guaranteed. Clients can use JobService.GetNasJob or other methods to check whether the cancellation succeeded or whether the job completed despite cancellation. On successful cancellation, the NasJob is not deleted; instead it becomes a job with a NasJob.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`, and NasJob.state is set to `CANCELLED`.</td>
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
<tr id="parameter-nasJobsId">
    <td><CopyableCode code="nasJobsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-nas_jobs_id">
    <td><CopyableCode code="nas_jobs_id" /></td>
    <td><code>string</code></td>
    <td> (wire: nasJobsId)</td>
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
<tr id="parameter-read_mask">
    <td><CopyableCode code="read_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: readMask)</td>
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

Gets a NasJob

```sql
SELECT
name,
createTime,
displayName,
enableRestrictedImageTraining,
encryptionSpec,
endTime,
error,
labels,
nasJobOutput,
nasJobSpec,
satisfiesPzi,
satisfiesPzs,
startTime,
state,
updateTime
FROM google.aiplatform.nas_jobs
WHERE locations_id = '{{ locations_id }}' -- required
AND nas_jobs_id = '{{ nas_jobs_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists NasJobs in a Location.

```sql
SELECT
name,
createTime,
displayName,
enableRestrictedImageTraining,
encryptionSpec,
endTime,
error,
labels,
nasJobOutput,
nasJobSpec,
satisfiesPzi,
satisfiesPzs,
startTime,
state,
updateTime
FROM google.aiplatform.nas_jobs
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND read_mask = '{{ read_mask }}'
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

Creates a NasJob

```sql
INSERT INTO google.aiplatform.nas_jobs (
data__displayName,
data__enableRestrictedImageTraining,
data__encryptionSpec,
data__labels,
data__nasJobSpec,
locations_id,
projectsId
)
SELECT 
'{{ displayName }}',
{{ enableRestrictedImageTraining }},
'{{ encryptionSpec }}',
'{{ labels }}',
'{{ nasJobSpec }}',
'{{ locations_id }}',
'{{ projectsId }}'
RETURNING
name,
createTime,
displayName,
enableRestrictedImageTraining,
encryptionSpec,
endTime,
error,
labels,
nasJobOutput,
nasJobSpec,
satisfiesPzi,
satisfiesPzs,
startTime,
state,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: nas_jobs
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the nas_jobs resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the nas_jobs resource.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Required. The display name of the NasJob. The name can be up to 128 characters long and can consist of any UTF-8 characters.
    - name: enableRestrictedImageTraining
      value: {{ enableRestrictedImageTraining }}
      description: |
        Optional. Enable a separation of Custom model training and restricted image training for tenant project.
    - name: encryptionSpec
      description: |
        Customer-managed encryption key options for a NasJob. If this is set, then all resources created by the NasJob will be encrypted with the provided encryption key.
      value:
        kmsKeyName: "{{ kmsKeyName }}"
    - name: labels
      value: "{{ labels }}"
      description: |
        The labels with user-defined metadata to organize NasJobs. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. See https://goo.gl/xmQnxf for more information and examples of labels.
    - name: nasJobSpec
      description: |
        Required. The specification of a NasJob.
      value:
        multiTrialAlgorithmSpec:
          metric:
            goal: "{{ goal }}"
            metricId: "{{ metricId }}"
          multiTrialAlgorithm: "{{ multiTrialAlgorithm }}"
          searchTrialSpec:
            maxFailedTrialCount: {{ maxFailedTrialCount }}
            maxParallelTrialCount: {{ maxParallelTrialCount }}
            maxTrialCount: {{ maxTrialCount }}
            searchTrialJobSpec:
              baseOutputDirectory:
                outputUriPrefix: "{{ outputUriPrefix }}"
              enableDashboardAccess: {{ enableDashboardAccess }}
              enableWebAccess: {{ enableWebAccess }}
              experiment: "{{ experiment }}"
              experimentRun: "{{ experimentRun }}"
              models:
                - "{{ models }}"
              network: "{{ network }}"
              persistentResourceId: "{{ persistentResourceId }}"
              protectedArtifactLocationId: "{{ protectedArtifactLocationId }}"
              pscInterfaceConfig:
                dnsPeeringConfigs: "{{ dnsPeeringConfigs }}"
                networkAttachment: "{{ networkAttachment }}"
              reservedIpRanges:
                - "{{ reservedIpRanges }}"
              scheduling:
                disableRetries: {{ disableRetries }}
                maxWaitDuration: "{{ maxWaitDuration }}"
                restartJobOnWorkerRestart: {{ restartJobOnWorkerRestart }}
                strategy: "{{ strategy }}"
                timeout: "{{ timeout }}"
              serviceAccount: "{{ serviceAccount }}"
              tensorboard: "{{ tensorboard }}"
              workerPoolSpecs:
                - containerSpec:
                    args: "{{ args }}"
                    command: "{{ command }}"
                    env: "{{ env }}"
                    imageUri: "{{ imageUri }}"
                  diskSpec:
                    bootDiskSizeGb: {{ bootDiskSizeGb }}
                    bootDiskType: "{{ bootDiskType }}"
                  lustreMounts: "{{ lustreMounts }}"
                  machineSpec:
                    acceleratorCount: {{ acceleratorCount }}
                    acceleratorType: "{{ acceleratorType }}"
                    gpuPartitionSize: "{{ gpuPartitionSize }}"
                    machineType: "{{ machineType }}"
                    reservationAffinity: "{{ reservationAffinity }}"
                    tpuTopology: "{{ tpuTopology }}"
                  nfsMounts: "{{ nfsMounts }}"
                  pythonPackageSpec:
                    args: "{{ args }}"
                    env: "{{ env }}"
                    executorImageUri: "{{ executorImageUri }}"
                    packageUris: "{{ packageUris }}"
                    pythonModule: "{{ pythonModule }}"
                  replicaCount: "{{ replicaCount }}"
          trainTrialSpec:
            frequency: {{ frequency }}
            maxParallelTrialCount: {{ maxParallelTrialCount }}
            trainTrialJobSpec:
              baseOutputDirectory:
                outputUriPrefix: "{{ outputUriPrefix }}"
              enableDashboardAccess: {{ enableDashboardAccess }}
              enableWebAccess: {{ enableWebAccess }}
              experiment: "{{ experiment }}"
              experimentRun: "{{ experimentRun }}"
              models:
                - "{{ models }}"
              network: "{{ network }}"
              persistentResourceId: "{{ persistentResourceId }}"
              protectedArtifactLocationId: "{{ protectedArtifactLocationId }}"
              pscInterfaceConfig:
                dnsPeeringConfigs: "{{ dnsPeeringConfigs }}"
                networkAttachment: "{{ networkAttachment }}"
              reservedIpRanges:
                - "{{ reservedIpRanges }}"
              scheduling:
                disableRetries: {{ disableRetries }}
                maxWaitDuration: "{{ maxWaitDuration }}"
                restartJobOnWorkerRestart: {{ restartJobOnWorkerRestart }}
                strategy: "{{ strategy }}"
                timeout: "{{ timeout }}"
              serviceAccount: "{{ serviceAccount }}"
              tensorboard: "{{ tensorboard }}"
              workerPoolSpecs:
                - containerSpec:
                    args: "{{ args }}"
                    command: "{{ command }}"
                    env: "{{ env }}"
                    imageUri: "{{ imageUri }}"
                  diskSpec:
                    bootDiskSizeGb: {{ bootDiskSizeGb }}
                    bootDiskType: "{{ bootDiskType }}"
                  lustreMounts: "{{ lustreMounts }}"
                  machineSpec:
                    acceleratorCount: {{ acceleratorCount }}
                    acceleratorType: "{{ acceleratorType }}"
                    gpuPartitionSize: "{{ gpuPartitionSize }}"
                    machineType: "{{ machineType }}"
                    reservationAffinity: "{{ reservationAffinity }}"
                    tpuTopology: "{{ tpuTopology }}"
                  nfsMounts: "{{ nfsMounts }}"
                  pythonPackageSpec:
                    args: "{{ args }}"
                    env: "{{ env }}"
                    executorImageUri: "{{ executorImageUri }}"
                    packageUris: "{{ packageUris }}"
                    pythonModule: "{{ pythonModule }}"
                  replicaCount: "{{ replicaCount }}"
        resumeNasJobId: "{{ resumeNasJobId }}"
        searchSpaceSpec: "{{ searchSpaceSpec }}"
`}</CodeBlock>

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

Deletes a NasJob.

```sql
DELETE FROM google.aiplatform.nas_jobs
WHERE locations_id = '{{ locations_id }}' --required
AND nas_jobs_id = '{{ nas_jobs_id }}' --required
AND projectsId = '{{ projectsId }}' --required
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

Cancels a NasJob. Starts asynchronous cancellation on the NasJob. The server makes a best effort to cancel the job, but success is not guaranteed. Clients can use JobService.GetNasJob or other methods to check whether the cancellation succeeded or whether the job completed despite cancellation. On successful cancellation, the NasJob is not deleted; instead it becomes a job with a NasJob.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`, and NasJob.state is set to `CANCELLED`.

```sql
EXEC google.aiplatform.nas_jobs.cancel 
@locationsId='{{ locationsId }}' --required, 
@nasJobsId='{{ nasJobsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
