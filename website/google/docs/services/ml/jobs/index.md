--- 
title: jobs
hide_title: false
hide_table_of_contents: false
keywords:
  - jobs
  - ml
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the jobs resource in the google ml service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>jobs</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="jobs" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.ml.jobs" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_jobs_get"
    values={[
        { label: 'projects_jobs_get', value: 'projects_jobs_get' },
        { label: 'projects_jobs_list', value: 'projects_jobs_list' }
    ]}
>
<TabItem value="projects_jobs_get">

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
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. When the job was created.</td>
</tr>
<tr>
    <td><CopyableCode code="endTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. When the job processing was completed.</td>
</tr>
<tr>
    <td><CopyableCode code="errorMessage" /></td>
    <td><code>string</code></td>
    <td>Output only. The details of a failure or a cancellation.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string (byte)</code></td>
    <td>`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a job from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform job updates in order to avoid race conditions: An `etag` is returned in the response to `GetJob`, and systems are expected to put that etag in the request to `UpdateJob` to ensure that their change will be applied to the same version of the job.</td>
</tr>
<tr>
    <td><CopyableCode code="jobId" /></td>
    <td><code>string</code></td>
    <td>Required. The user-specified id of the job.</td>
</tr>
<tr>
    <td><CopyableCode code="jobPosition" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. It's only effect when the job is in QUEUED state. If it's positive, it indicates the job's position in the job scheduler. It's 0 when the job is already scheduled.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. One or more labels that you can add, to organize your jobs. Each label is a key-value pair, where both the key and the value are arbitrary strings that you supply. For more information, see the documentation on using labels.</td>
</tr>
<tr>
    <td><CopyableCode code="predictionInput" /></td>
    <td><code>object</code></td>
    <td>Input parameters to create a prediction job. (id: GoogleCloudMlV1__PredictionInput)</td>
</tr>
<tr>
    <td><CopyableCode code="predictionOutput" /></td>
    <td><code>object</code></td>
    <td>The current prediction job result. (id: GoogleCloudMlV1__PredictionOutput)</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. When the job processing was started.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The detailed state of a job. (STATE_UNSPECIFIED, QUEUED, PREPARING, RUNNING, SUCCEEDED, FAILED, CANCELLING, CANCELLED)</td>
</tr>
<tr>
    <td><CopyableCode code="trainingInput" /></td>
    <td><code>object</code></td>
    <td>Input parameters to create a training job. (id: GoogleCloudMlV1__TrainingInput)</td>
</tr>
<tr>
    <td><CopyableCode code="trainingOutput" /></td>
    <td><code>object</code></td>
    <td>The current training job result. (id: GoogleCloudMlV1__TrainingOutput)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_jobs_list">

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
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. When the job was created.</td>
</tr>
<tr>
    <td><CopyableCode code="endTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. When the job processing was completed.</td>
</tr>
<tr>
    <td><CopyableCode code="errorMessage" /></td>
    <td><code>string</code></td>
    <td>Output only. The details of a failure or a cancellation.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string (byte)</code></td>
    <td>`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a job from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform job updates in order to avoid race conditions: An `etag` is returned in the response to `GetJob`, and systems are expected to put that etag in the request to `UpdateJob` to ensure that their change will be applied to the same version of the job.</td>
</tr>
<tr>
    <td><CopyableCode code="jobId" /></td>
    <td><code>string</code></td>
    <td>Required. The user-specified id of the job.</td>
</tr>
<tr>
    <td><CopyableCode code="jobPosition" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. It's only effect when the job is in QUEUED state. If it's positive, it indicates the job's position in the job scheduler. It's 0 when the job is already scheduled.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. One or more labels that you can add, to organize your jobs. Each label is a key-value pair, where both the key and the value are arbitrary strings that you supply. For more information, see the documentation on using labels.</td>
</tr>
<tr>
    <td><CopyableCode code="predictionInput" /></td>
    <td><code>object</code></td>
    <td>Input parameters to create a prediction job. (id: GoogleCloudMlV1__PredictionInput)</td>
</tr>
<tr>
    <td><CopyableCode code="predictionOutput" /></td>
    <td><code>object</code></td>
    <td>The current prediction job result. (id: GoogleCloudMlV1__PredictionOutput)</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. When the job processing was started.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The detailed state of a job. (STATE_UNSPECIFIED, QUEUED, PREPARING, RUNNING, SUCCEEDED, FAILED, CANCELLING, CANCELLED)</td>
</tr>
<tr>
    <td><CopyableCode code="trainingInput" /></td>
    <td><code>object</code></td>
    <td>Input parameters to create a training job. (id: GoogleCloudMlV1__TrainingInput)</td>
</tr>
<tr>
    <td><CopyableCode code="trainingOutput" /></td>
    <td><code>object</code></td>
    <td>The current training job result. (id: GoogleCloudMlV1__TrainingOutput)</td>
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
    <td><a href="#projects_jobs_get"><CopyableCode code="projects_jobs_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-jobs_id"><code>jobs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Describes a job.</td>
</tr>
<tr>
    <td><a href="#projects_jobs_list"><CopyableCode code="projects_jobs_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the jobs in the project. If there are no jobs that match the request parameters, the list request returns an empty response body: &#123;&#125;.</td>
</tr>
<tr>
    <td><a href="#projects_jobs_create"><CopyableCode code="projects_jobs_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a training or a batch prediction job.</td>
</tr>
<tr>
    <td><a href="#projects_jobs_patch"><CopyableCode code="projects_jobs_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-jobs_id"><code>jobs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a specific job resource. Currently the only supported fields to update are `labels`.</td>
</tr>
<tr>
    <td><a href="#projects_jobs_cancel"><CopyableCode code="projects_jobs_cancel" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-jobsId"><code>jobsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Cancels a running job.</td>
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
<tr id="parameter-jobsId">
    <td><CopyableCode code="jobsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-jobs_id">
    <td><CopyableCode code="jobs_id" /></td>
    <td><code>string</code></td>
    <td> (wire: jobsId)</td>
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
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_jobs_get"
    values={[
        { label: 'projects_jobs_get', value: 'projects_jobs_get' },
        { label: 'projects_jobs_list', value: 'projects_jobs_list' }
    ]}
>
<TabItem value="projects_jobs_get">

Describes a job.

```sql
SELECT
createTime,
endTime,
errorMessage,
etag,
jobId,
jobPosition,
labels,
predictionInput,
predictionOutput,
startTime,
state,
trainingInput,
trainingOutput
FROM google.ml.jobs
WHERE jobs_id = '{{ jobs_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_jobs_list">

Lists the jobs in the project. If there are no jobs that match the request parameters, the list request returns an empty response body: &#123;&#125;.

```sql
SELECT
createTime,
endTime,
errorMessage,
etag,
jobId,
jobPosition,
labels,
predictionInput,
predictionOutput,
startTime,
state,
trainingInput,
trainingOutput
FROM google.ml.jobs
WHERE projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_jobs_create"
    values={[
        { label: 'projects_jobs_create', value: 'projects_jobs_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_jobs_create">

Creates a training or a batch prediction job.

```sql
INSERT INTO google.ml.jobs (
data__createTime,
data__endTime,
data__errorMessage,
data__etag,
data__jobId,
data__labels,
data__predictionInput,
data__predictionOutput,
data__startTime,
data__state,
data__trainingInput,
data__trainingOutput,
projectsId
)
SELECT 
'{{ createTime }}',
'{{ endTime }}',
'{{ errorMessage }}',
'{{ etag }}',
'{{ jobId }}',
'{{ labels }}',
'{{ predictionInput }}',
'{{ predictionOutput }}',
'{{ startTime }}',
'{{ state }}',
'{{ trainingInput }}',
'{{ trainingOutput }}',
'{{ projectsId }}'
RETURNING
createTime,
endTime,
errorMessage,
etag,
jobId,
jobPosition,
labels,
predictionInput,
predictionOutput,
startTime,
state,
trainingInput,
trainingOutput
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: jobs
  props:
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the jobs resource.
    - name: createTime
      value: "{{ createTime }}"
      description: |
        Output only. When the job was created.
    - name: endTime
      value: "{{ endTime }}"
      description: |
        Output only. When the job processing was completed.
    - name: errorMessage
      value: "{{ errorMessage }}"
      description: |
        Output only. The details of a failure or a cancellation.
    - name: etag
      value: "{{ etag }}"
      description: |
        \`etag\` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a job from overwriting each other. It is strongly suggested that systems make use of the \`etag\` in the read-modify-write cycle to perform job updates in order to avoid race conditions: An \`etag\` is returned in the response to \`GetJob\`, and systems are expected to put that etag in the request to \`UpdateJob\` to ensure that their change will be applied to the same version of the job.
    - name: jobId
      value: "{{ jobId }}"
      description: |
        Required. The user-specified id of the job.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. One or more labels that you can add, to organize your jobs. Each label is a key-value pair, where both the key and the value are arbitrary strings that you supply. For more information, see the documentation on using labels.
    - name: predictionInput
      description: |
        Input parameters to create a prediction job.
      value:
        batchSize: "{{ batchSize }}"
        dataFormat: "{{ dataFormat }}"
        inputPaths:
          - "{{ inputPaths }}"
        maxWorkerCount: "{{ maxWorkerCount }}"
        modelName: "{{ modelName }}"
        outputDataFormat: "{{ outputDataFormat }}"
        outputPath: "{{ outputPath }}"
        region: "{{ region }}"
        runtimeVersion: "{{ runtimeVersion }}"
        signatureName: "{{ signatureName }}"
        uri: "{{ uri }}"
        versionName: "{{ versionName }}"
    - name: predictionOutput
      description: |
        The current prediction job result.
      value:
        errorCount: "{{ errorCount }}"
        nodeHours: {{ nodeHours }}
        outputPath: "{{ outputPath }}"
        predictionCount: "{{ predictionCount }}"
    - name: startTime
      value: "{{ startTime }}"
      description: |
        Output only. When the job processing was started.
    - name: state
      value: "{{ state }}"
      description: |
        Output only. The detailed state of a job.
      valid_values: ['STATE_UNSPECIFIED', 'QUEUED', 'PREPARING', 'RUNNING', 'SUCCEEDED', 'FAILED', 'CANCELLING', 'CANCELLED']
    - name: trainingInput
      description: |
        Input parameters to create a training job.
      value:
        args:
          - "{{ args }}"
        enableWebAccess: {{ enableWebAccess }}
        encryptionConfig:
          kmsKeyName: "{{ kmsKeyName }}"
        evaluatorConfig:
          acceleratorConfig:
            count: "{{ count }}"
            type: "{{ type }}"
          containerArgs:
            - "{{ containerArgs }}"
          containerCommand:
            - "{{ containerCommand }}"
          diskConfig:
            bootDiskSizeGb: {{ bootDiskSizeGb }}
            bootDiskType: "{{ bootDiskType }}"
          imageUri: "{{ imageUri }}"
          tpuTfVersion: "{{ tpuTfVersion }}"
        evaluatorCount: "{{ evaluatorCount }}"
        evaluatorType: "{{ evaluatorType }}"
        hyperparameters:
          algorithm: "{{ algorithm }}"
          enableTrialEarlyStopping: {{ enableTrialEarlyStopping }}
          goal: "{{ goal }}"
          hyperparameterMetricTag: "{{ hyperparameterMetricTag }}"
          maxFailedTrials: {{ maxFailedTrials }}
          maxParallelTrials: {{ maxParallelTrials }}
          maxTrials: {{ maxTrials }}
          params:
            - categoricalValues: "{{ categoricalValues }}"
              discreteValues: "{{ discreteValues }}"
              maxValue: {{ maxValue }}
              minValue: {{ minValue }}
              parameterName: "{{ parameterName }}"
              scaleType: "{{ scaleType }}"
              type: "{{ type }}"
          resumePreviousJobId: "{{ resumePreviousJobId }}"
        jobDir: "{{ jobDir }}"
        masterConfig:
          acceleratorConfig:
            count: "{{ count }}"
            type: "{{ type }}"
          containerArgs:
            - "{{ containerArgs }}"
          containerCommand:
            - "{{ containerCommand }}"
          diskConfig:
            bootDiskSizeGb: {{ bootDiskSizeGb }}
            bootDiskType: "{{ bootDiskType }}"
          imageUri: "{{ imageUri }}"
          tpuTfVersion: "{{ tpuTfVersion }}"
        masterType: "{{ masterType }}"
        network: "{{ network }}"
        packageUris:
          - "{{ packageUris }}"
        parameterServerConfig:
          acceleratorConfig:
            count: "{{ count }}"
            type: "{{ type }}"
          containerArgs:
            - "{{ containerArgs }}"
          containerCommand:
            - "{{ containerCommand }}"
          diskConfig:
            bootDiskSizeGb: {{ bootDiskSizeGb }}
            bootDiskType: "{{ bootDiskType }}"
          imageUri: "{{ imageUri }}"
          tpuTfVersion: "{{ tpuTfVersion }}"
        parameterServerCount: "{{ parameterServerCount }}"
        parameterServerType: "{{ parameterServerType }}"
        pythonModule: "{{ pythonModule }}"
        pythonVersion: "{{ pythonVersion }}"
        region: "{{ region }}"
        runtimeVersion: "{{ runtimeVersion }}"
        scaleTier: "{{ scaleTier }}"
        scheduling:
          maxRunningTime: "{{ maxRunningTime }}"
          maxWaitTime: "{{ maxWaitTime }}"
          priority: {{ priority }}
        serviceAccount: "{{ serviceAccount }}"
        useChiefInTfConfig: {{ useChiefInTfConfig }}
        workerConfig:
          acceleratorConfig:
            count: "{{ count }}"
            type: "{{ type }}"
          containerArgs:
            - "{{ containerArgs }}"
          containerCommand:
            - "{{ containerCommand }}"
          diskConfig:
            bootDiskSizeGb: {{ bootDiskSizeGb }}
            bootDiskType: "{{ bootDiskType }}"
          imageUri: "{{ imageUri }}"
          tpuTfVersion: "{{ tpuTfVersion }}"
        workerCount: "{{ workerCount }}"
        workerType: "{{ workerType }}"
    - name: trainingOutput
      description: |
        The current training job result.
      value:
        builtInAlgorithmOutput:
          framework: "{{ framework }}"
          modelPath: "{{ modelPath }}"
          pythonVersion: "{{ pythonVersion }}"
          runtimeVersion: "{{ runtimeVersion }}"
        completedTrialCount: "{{ completedTrialCount }}"
        consumedMLUnits: {{ consumedMLUnits }}
        hyperparameterMetricTag: "{{ hyperparameterMetricTag }}"
        isBuiltInAlgorithmJob: {{ isBuiltInAlgorithmJob }}
        isHyperparameterTuningJob: {{ isHyperparameterTuningJob }}
        trials:
          - allMetrics: "{{ allMetrics }}"
            builtInAlgorithmOutput:
              framework: "{{ framework }}"
              modelPath: "{{ modelPath }}"
              pythonVersion: "{{ pythonVersion }}"
              runtimeVersion: "{{ runtimeVersion }}"
            endTime: "{{ endTime }}"
            finalMetric:
              objectiveValue: {{ objectiveValue }}
              trainingStep: "{{ trainingStep }}"
            hyperparameters: "{{ hyperparameters }}"
            isTrialStoppedEarly: {{ isTrialStoppedEarly }}
            startTime: "{{ startTime }}"
            state: "{{ state }}"
            trialId: "{{ trialId }}"
            webAccessUris: "{{ webAccessUris }}"
        webAccessUris: "{{ webAccessUris }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_jobs_patch"
    values={[
        { label: 'projects_jobs_patch', value: 'projects_jobs_patch' }
    ]}
>
<TabItem value="projects_jobs_patch">

Updates a specific job resource. Currently the only supported fields to update are `labels`.

```sql
UPDATE google.ml.jobs
SET 
data__createTime = '{{ createTime }}',
data__endTime = '{{ endTime }}',
data__errorMessage = '{{ errorMessage }}',
data__etag = '{{ etag }}',
data__jobId = '{{ jobId }}',
data__labels = '{{ labels }}',
data__predictionInput = '{{ predictionInput }}',
data__predictionOutput = '{{ predictionOutput }}',
data__startTime = '{{ startTime }}',
data__state = '{{ state }}',
data__trainingInput = '{{ trainingInput }}',
data__trainingOutput = '{{ trainingOutput }}'
WHERE 
jobs_id = '{{ jobs_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
createTime,
endTime,
errorMessage,
etag,
jobId,
jobPosition,
labels,
predictionInput,
predictionOutput,
startTime,
state,
trainingInput,
trainingOutput;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="projects_jobs_cancel"
    values={[
        { label: 'projects_jobs_cancel', value: 'projects_jobs_cancel' }
    ]}
>
<TabItem value="projects_jobs_cancel">

Cancels a running job.

```sql
EXEC google.ml.jobs.projects_jobs_cancel 
@jobsId='{{ jobsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
