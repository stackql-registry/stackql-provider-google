--- 
title: model_deployment_monitoring_jobs
hide_title: false
hide_table_of_contents: false
keywords:
  - model_deployment_monitoring_jobs
  - aiplatform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the model_deployment_monitoring_jobs resource in the google aiplatform service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>model_deployment_monitoring_jobs</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="model_deployment_monitoring_jobs" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.aiplatform.model_deployment_monitoring_jobs" /></td></tr>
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
    <td>Output only. Resource name of a ModelDeploymentMonitoringJob.</td>
</tr>
<tr>
    <td><CopyableCode code="analysisInstanceSchemaUri" /></td>
    <td><code>string</code></td>
    <td>YAML schema file uri describing the format of a single instance that you want Tensorflow Data Validation (TFDV) to analyze. If this field is empty, all the feature data types are inferred from predict_instance_schema_uri, meaning that TFDV will use the data in the exact format(data type) as prediction request/response. If there are any data type differences between predict instance and TFDV instance, this field can be used to override the schema. For models trained with Vertex AI, this field must be set as all the fields in predict instance formatted as string.</td>
</tr>
<tr>
    <td><CopyableCode code="bigqueryTables" /></td>
    <td><code>array</code></td>
    <td>Output only. The created bigquery tables for the job under customer project. Customer could do their own query & analysis. There could be 4 log tables in maximum: 1. Training data logging predict request/response 2. Serving data logging predict request/response</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this ModelDeploymentMonitoringJob was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The user-defined name of the ModelDeploymentMonitoringJob. The name can be up to 128 characters long and can consist of any UTF-8 characters. Display name of a ModelDeploymentMonitoringJob.</td>
</tr>
<tr>
    <td><CopyableCode code="enableMonitoringPipelineLogs" /></td>
    <td><code>boolean</code></td>
    <td>If true, the scheduled monitoring pipeline logs are sent to Google Cloud Logging, including pipeline status and anomalies detected. Please note the logs incur cost, which are subject to [Cloud Logging pricing](https://cloud.google.com/logging#pricing).</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionSpec" /></td>
    <td><code>object</code></td>
    <td>Customer-managed encryption key spec for a ModelDeploymentMonitoringJob. If set, this ModelDeploymentMonitoringJob and all sub-resources of this ModelDeploymentMonitoringJob will be secured by this key. (id: GoogleCloudAiplatformV1EncryptionSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="endpoint" /></td>
    <td><code>string</code></td>
    <td>Required. Endpoint resource name. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/endpoints/&#123;endpoint&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="error" /></td>
    <td><code>object</code></td>
    <td>The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors). (id: GoogleRpcStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>The labels with user-defined metadata to organize your ModelDeploymentMonitoringJob. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. See https://goo.gl/xmQnxf for more information and examples of labels.</td>
</tr>
<tr>
    <td><CopyableCode code="latestMonitoringPipelineMetadata" /></td>
    <td><code>object</code></td>
    <td>Output only. Latest triggered monitoring pipeline metadata. (id: GoogleCloudAiplatformV1ModelDeploymentMonitoringJobLatestMonitoringPipelineMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="logTtl" /></td>
    <td><code>string (google-duration)</code></td>
    <td>The TTL of BigQuery tables in user projects which stores logs. A day is the basic unit of the TTL and we take the ceil of TTL/86400(a day). e.g. &#123; second: 3600&#125; indicates ttl = 1 day.</td>
</tr>
<tr>
    <td><CopyableCode code="loggingSamplingStrategy" /></td>
    <td><code>object</code></td>
    <td>Required. Sample Strategy for logging. (id: GoogleCloudAiplatformV1SamplingStrategy)</td>
</tr>
<tr>
    <td><CopyableCode code="modelDeploymentMonitoringObjectiveConfigs" /></td>
    <td><code>array</code></td>
    <td>Required. The config for monitoring objectives. This is a per DeployedModel config. Each DeployedModel needs to be configured separately.</td>
</tr>
<tr>
    <td><CopyableCode code="modelDeploymentMonitoringScheduleConfig" /></td>
    <td><code>object</code></td>
    <td>Required. Schedule config for running the monitoring job. (id: GoogleCloudAiplatformV1ModelDeploymentMonitoringScheduleConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="modelMonitoringAlertConfig" /></td>
    <td><code>object</code></td>
    <td>Alert config for model monitoring. (id: GoogleCloudAiplatformV1ModelMonitoringAlertConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="nextScheduleTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this monitoring pipeline will be scheduled to run for the next round.</td>
</tr>
<tr>
    <td><CopyableCode code="predictInstanceSchemaUri" /></td>
    <td><code>string</code></td>
    <td>YAML schema file uri describing the format of a single instance, which are given to format this Endpoint's prediction (and explanation). If not set, we will generate predict schema from collected predict requests.</td>
</tr>
<tr>
    <td><CopyableCode code="samplePredictInstance" /></td>
    <td><code>any</code></td>
    <td>Sample Predict instance, same format as PredictRequest.instances, this can be set as a replacement of ModelDeploymentMonitoringJob.predict_instance_schema_uri. If not set, we will generate predict schema from collected predict requests.</td>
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
    <td><CopyableCode code="scheduleState" /></td>
    <td><code>string</code></td>
    <td>Output only. Schedule state when the monitoring job is in Running state. (MONITORING_SCHEDULE_STATE_UNSPECIFIED, PENDING, OFFLINE, RUNNING)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The detailed state of the monitoring job. When the job is still creating, the state will be 'PENDING'. Once the job is successfully created, the state will be 'RUNNING'. Pause the job, the state will be 'PAUSED'. Resume the job, the state will return to 'RUNNING'. (JOB_STATE_UNSPECIFIED, JOB_STATE_QUEUED, JOB_STATE_PENDING, JOB_STATE_RUNNING, JOB_STATE_SUCCEEDED, JOB_STATE_FAILED, JOB_STATE_CANCELLING, JOB_STATE_CANCELLED, JOB_STATE_PAUSED, JOB_STATE_EXPIRED, JOB_STATE_UPDATING, JOB_STATE_PARTIALLY_SUCCEEDED)</td>
</tr>
<tr>
    <td><CopyableCode code="statsAnomaliesBaseDirectory" /></td>
    <td><code>object</code></td>
    <td>Stats anomalies base folder path. (id: GoogleCloudAiplatformV1GcsDestination)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this ModelDeploymentMonitoringJob was updated most recently.</td>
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
    <td>Output only. Resource name of a ModelDeploymentMonitoringJob.</td>
</tr>
<tr>
    <td><CopyableCode code="analysisInstanceSchemaUri" /></td>
    <td><code>string</code></td>
    <td>YAML schema file uri describing the format of a single instance that you want Tensorflow Data Validation (TFDV) to analyze. If this field is empty, all the feature data types are inferred from predict_instance_schema_uri, meaning that TFDV will use the data in the exact format(data type) as prediction request/response. If there are any data type differences between predict instance and TFDV instance, this field can be used to override the schema. For models trained with Vertex AI, this field must be set as all the fields in predict instance formatted as string.</td>
</tr>
<tr>
    <td><CopyableCode code="bigqueryTables" /></td>
    <td><code>array</code></td>
    <td>Output only. The created bigquery tables for the job under customer project. Customer could do their own query & analysis. There could be 4 log tables in maximum: 1. Training data logging predict request/response 2. Serving data logging predict request/response</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this ModelDeploymentMonitoringJob was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The user-defined name of the ModelDeploymentMonitoringJob. The name can be up to 128 characters long and can consist of any UTF-8 characters. Display name of a ModelDeploymentMonitoringJob.</td>
</tr>
<tr>
    <td><CopyableCode code="enableMonitoringPipelineLogs" /></td>
    <td><code>boolean</code></td>
    <td>If true, the scheduled monitoring pipeline logs are sent to Google Cloud Logging, including pipeline status and anomalies detected. Please note the logs incur cost, which are subject to [Cloud Logging pricing](https://cloud.google.com/logging#pricing).</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionSpec" /></td>
    <td><code>object</code></td>
    <td>Customer-managed encryption key spec for a ModelDeploymentMonitoringJob. If set, this ModelDeploymentMonitoringJob and all sub-resources of this ModelDeploymentMonitoringJob will be secured by this key. (id: GoogleCloudAiplatformV1EncryptionSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="endpoint" /></td>
    <td><code>string</code></td>
    <td>Required. Endpoint resource name. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/endpoints/&#123;endpoint&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="error" /></td>
    <td><code>object</code></td>
    <td>The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors). (id: GoogleRpcStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>The labels with user-defined metadata to organize your ModelDeploymentMonitoringJob. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. See https://goo.gl/xmQnxf for more information and examples of labels.</td>
</tr>
<tr>
    <td><CopyableCode code="latestMonitoringPipelineMetadata" /></td>
    <td><code>object</code></td>
    <td>Output only. Latest triggered monitoring pipeline metadata. (id: GoogleCloudAiplatformV1ModelDeploymentMonitoringJobLatestMonitoringPipelineMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="logTtl" /></td>
    <td><code>string (google-duration)</code></td>
    <td>The TTL of BigQuery tables in user projects which stores logs. A day is the basic unit of the TTL and we take the ceil of TTL/86400(a day). e.g. &#123; second: 3600&#125; indicates ttl = 1 day.</td>
</tr>
<tr>
    <td><CopyableCode code="loggingSamplingStrategy" /></td>
    <td><code>object</code></td>
    <td>Required. Sample Strategy for logging. (id: GoogleCloudAiplatformV1SamplingStrategy)</td>
</tr>
<tr>
    <td><CopyableCode code="modelDeploymentMonitoringObjectiveConfigs" /></td>
    <td><code>array</code></td>
    <td>Required. The config for monitoring objectives. This is a per DeployedModel config. Each DeployedModel needs to be configured separately.</td>
</tr>
<tr>
    <td><CopyableCode code="modelDeploymentMonitoringScheduleConfig" /></td>
    <td><code>object</code></td>
    <td>Required. Schedule config for running the monitoring job. (id: GoogleCloudAiplatformV1ModelDeploymentMonitoringScheduleConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="modelMonitoringAlertConfig" /></td>
    <td><code>object</code></td>
    <td>Alert config for model monitoring. (id: GoogleCloudAiplatformV1ModelMonitoringAlertConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="nextScheduleTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this monitoring pipeline will be scheduled to run for the next round.</td>
</tr>
<tr>
    <td><CopyableCode code="predictInstanceSchemaUri" /></td>
    <td><code>string</code></td>
    <td>YAML schema file uri describing the format of a single instance, which are given to format this Endpoint's prediction (and explanation). If not set, we will generate predict schema from collected predict requests.</td>
</tr>
<tr>
    <td><CopyableCode code="samplePredictInstance" /></td>
    <td><code>any</code></td>
    <td>Sample Predict instance, same format as PredictRequest.instances, this can be set as a replacement of ModelDeploymentMonitoringJob.predict_instance_schema_uri. If not set, we will generate predict schema from collected predict requests.</td>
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
    <td><CopyableCode code="scheduleState" /></td>
    <td><code>string</code></td>
    <td>Output only. Schedule state when the monitoring job is in Running state. (MONITORING_SCHEDULE_STATE_UNSPECIFIED, PENDING, OFFLINE, RUNNING)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The detailed state of the monitoring job. When the job is still creating, the state will be 'PENDING'. Once the job is successfully created, the state will be 'RUNNING'. Pause the job, the state will be 'PAUSED'. Resume the job, the state will return to 'RUNNING'. (JOB_STATE_UNSPECIFIED, JOB_STATE_QUEUED, JOB_STATE_PENDING, JOB_STATE_RUNNING, JOB_STATE_SUCCEEDED, JOB_STATE_FAILED, JOB_STATE_CANCELLING, JOB_STATE_CANCELLED, JOB_STATE_PAUSED, JOB_STATE_EXPIRED, JOB_STATE_UPDATING, JOB_STATE_PARTIALLY_SUCCEEDED)</td>
</tr>
<tr>
    <td><CopyableCode code="statsAnomaliesBaseDirectory" /></td>
    <td><code>object</code></td>
    <td>Stats anomalies base folder path. (id: GoogleCloudAiplatformV1GcsDestination)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this ModelDeploymentMonitoringJob was updated most recently.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-model_deployment_monitoring_jobs_id"><code>model_deployment_monitoring_jobs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a ModelDeploymentMonitoringJob.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-read_mask"><code>read_mask</code></a></td>
    <td>Lists ModelDeploymentMonitoringJobs in a Location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a ModelDeploymentMonitoringJob. It will run periodically on a configured interval.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-model_deployment_monitoring_jobs_id"><code>model_deployment_monitoring_jobs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a ModelDeploymentMonitoringJob.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-model_deployment_monitoring_jobs_id"><code>model_deployment_monitoring_jobs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a ModelDeploymentMonitoringJob.</td>
</tr>
<tr>
    <td><a href="#pause"><CopyableCode code="pause" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-modelDeploymentMonitoringJobsId"><code>modelDeploymentMonitoringJobsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Pauses a ModelDeploymentMonitoringJob. If the job is running, the server makes a best effort to cancel the job. Will mark ModelDeploymentMonitoringJob.state to 'PAUSED'.</td>
</tr>
<tr>
    <td><a href="#resume"><CopyableCode code="resume" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-modelDeploymentMonitoringJobsId"><code>modelDeploymentMonitoringJobsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Resumes a paused ModelDeploymentMonitoringJob. It will start to run from next scheduled time. A deleted ModelDeploymentMonitoringJob can't be resumed.</td>
</tr>
<tr>
    <td><a href="#search_model_deployment_monitoring_stats_anomalies"><CopyableCode code="search_model_deployment_monitoring_stats_anomalies" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-modelDeploymentMonitoringJobsId"><code>modelDeploymentMonitoringJobsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Searches Model Monitoring Statistics generated within a given time window.</td>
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
<tr id="parameter-modelDeploymentMonitoringJobsId">
    <td><CopyableCode code="modelDeploymentMonitoringJobsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-model_deployment_monitoring_jobs_id">
    <td><CopyableCode code="model_deployment_monitoring_jobs_id" /></td>
    <td><code>string</code></td>
    <td> (wire: modelDeploymentMonitoringJobsId)</td>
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
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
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

Gets a ModelDeploymentMonitoringJob.

```sql
SELECT
name,
analysisInstanceSchemaUri,
bigqueryTables,
createTime,
displayName,
enableMonitoringPipelineLogs,
encryptionSpec,
endpoint,
error,
labels,
latestMonitoringPipelineMetadata,
logTtl,
loggingSamplingStrategy,
modelDeploymentMonitoringObjectiveConfigs,
modelDeploymentMonitoringScheduleConfig,
modelMonitoringAlertConfig,
nextScheduleTime,
predictInstanceSchemaUri,
samplePredictInstance,
satisfiesPzi,
satisfiesPzs,
scheduleState,
state,
statsAnomaliesBaseDirectory,
updateTime
FROM google.aiplatform.model_deployment_monitoring_jobs
WHERE locations_id = '{{ locations_id }}' -- required
AND model_deployment_monitoring_jobs_id = '{{ model_deployment_monitoring_jobs_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists ModelDeploymentMonitoringJobs in a Location.

```sql
SELECT
name,
analysisInstanceSchemaUri,
bigqueryTables,
createTime,
displayName,
enableMonitoringPipelineLogs,
encryptionSpec,
endpoint,
error,
labels,
latestMonitoringPipelineMetadata,
logTtl,
loggingSamplingStrategy,
modelDeploymentMonitoringObjectiveConfigs,
modelDeploymentMonitoringScheduleConfig,
modelMonitoringAlertConfig,
nextScheduleTime,
predictInstanceSchemaUri,
samplePredictInstance,
satisfiesPzi,
satisfiesPzs,
scheduleState,
state,
statsAnomaliesBaseDirectory,
updateTime
FROM google.aiplatform.model_deployment_monitoring_jobs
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

Creates a ModelDeploymentMonitoringJob. It will run periodically on a configured interval.

```sql
INSERT INTO google.aiplatform.model_deployment_monitoring_jobs (
data__analysisInstanceSchemaUri,
data__displayName,
data__enableMonitoringPipelineLogs,
data__encryptionSpec,
data__endpoint,
data__labels,
data__logTtl,
data__loggingSamplingStrategy,
data__modelDeploymentMonitoringObjectiveConfigs,
data__modelDeploymentMonitoringScheduleConfig,
data__modelMonitoringAlertConfig,
data__predictInstanceSchemaUri,
data__samplePredictInstance,
data__statsAnomaliesBaseDirectory,
locations_id,
projectsId
)
SELECT 
'{{ analysisInstanceSchemaUri }}',
'{{ displayName }}',
{{ enableMonitoringPipelineLogs }},
'{{ encryptionSpec }}',
'{{ endpoint }}',
'{{ labels }}',
'{{ logTtl }}',
'{{ loggingSamplingStrategy }}',
'{{ modelDeploymentMonitoringObjectiveConfigs }}',
'{{ modelDeploymentMonitoringScheduleConfig }}',
'{{ modelMonitoringAlertConfig }}',
'{{ predictInstanceSchemaUri }}',
'{{ samplePredictInstance }}',
'{{ statsAnomaliesBaseDirectory }}',
'{{ locations_id }}',
'{{ projectsId }}'
RETURNING
name,
analysisInstanceSchemaUri,
bigqueryTables,
createTime,
displayName,
enableMonitoringPipelineLogs,
encryptionSpec,
endpoint,
error,
labels,
latestMonitoringPipelineMetadata,
logTtl,
loggingSamplingStrategy,
modelDeploymentMonitoringObjectiveConfigs,
modelDeploymentMonitoringScheduleConfig,
modelMonitoringAlertConfig,
nextScheduleTime,
predictInstanceSchemaUri,
samplePredictInstance,
satisfiesPzi,
satisfiesPzs,
scheduleState,
state,
statsAnomaliesBaseDirectory,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: model_deployment_monitoring_jobs
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the model_deployment_monitoring_jobs resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the model_deployment_monitoring_jobs resource.
    - name: analysisInstanceSchemaUri
      value: "{{ analysisInstanceSchemaUri }}"
      description: |
        YAML schema file uri describing the format of a single instance that you want Tensorflow Data Validation (TFDV) to analyze. If this field is empty, all the feature data types are inferred from predict_instance_schema_uri, meaning that TFDV will use the data in the exact format(data type) as prediction request/response. If there are any data type differences between predict instance and TFDV instance, this field can be used to override the schema. For models trained with Vertex AI, this field must be set as all the fields in predict instance formatted as string.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Required. The user-defined name of the ModelDeploymentMonitoringJob. The name can be up to 128 characters long and can consist of any UTF-8 characters. Display name of a ModelDeploymentMonitoringJob.
    - name: enableMonitoringPipelineLogs
      value: {{ enableMonitoringPipelineLogs }}
      description: |
        If true, the scheduled monitoring pipeline logs are sent to Google Cloud Logging, including pipeline status and anomalies detected. Please note the logs incur cost, which are subject to [Cloud Logging pricing](https://cloud.google.com/logging#pricing).
    - name: encryptionSpec
      description: |
        Customer-managed encryption key spec for a ModelDeploymentMonitoringJob. If set, this ModelDeploymentMonitoringJob and all sub-resources of this ModelDeploymentMonitoringJob will be secured by this key.
      value:
        kmsKeyName: "{{ kmsKeyName }}"
    - name: endpoint
      value: "{{ endpoint }}"
      description: |
        Required. Endpoint resource name. Format: \`projects/{project}/locations/{location}/endpoints/{endpoint}\`
    - name: labels
      value: "{{ labels }}"
      description: |
        The labels with user-defined metadata to organize your ModelDeploymentMonitoringJob. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. See https://goo.gl/xmQnxf for more information and examples of labels.
    - name: logTtl
      value: "{{ logTtl }}"
      description: |
        The TTL of BigQuery tables in user projects which stores logs. A day is the basic unit of the TTL and we take the ceil of TTL/86400(a day). e.g. { second: 3600} indicates ttl = 1 day.
    - name: loggingSamplingStrategy
      description: |
        Required. Sample Strategy for logging.
      value:
        randomSampleConfig:
          sampleRate: {{ sampleRate }}
    - name: modelDeploymentMonitoringObjectiveConfigs
      description: |
        Required. The config for monitoring objectives. This is a per DeployedModel config. Each DeployedModel needs to be configured separately.
      value:
        - deployedModelId: "{{ deployedModelId }}"
          objectiveConfig:
            explanationConfig:
              enableFeatureAttributes: {{ enableFeatureAttributes }}
              explanationBaseline:
                bigquery:
                  outputUri: "{{ outputUri }}"
                gcs:
                  outputUriPrefix: "{{ outputUriPrefix }}"
                predictionFormat: "{{ predictionFormat }}"
            predictionDriftDetectionConfig:
              attributionScoreDriftThresholds: "{{ attributionScoreDriftThresholds }}"
              defaultDriftThreshold:
                value: {{ value }}
              driftThresholds: "{{ driftThresholds }}"
            trainingDataset:
              bigquerySource:
                inputUri: "{{ inputUri }}"
              dataFormat: "{{ dataFormat }}"
              dataset: "{{ dataset }}"
              gcsSource:
                uris:
                  - "{{ uris }}"
              loggingSamplingStrategy:
                randomSampleConfig:
                  sampleRate: {{ sampleRate }}
              targetField: "{{ targetField }}"
            trainingPredictionSkewDetectionConfig:
              attributionScoreSkewThresholds: "{{ attributionScoreSkewThresholds }}"
              defaultSkewThreshold:
                value: {{ value }}
              skewThresholds: "{{ skewThresholds }}"
    - name: modelDeploymentMonitoringScheduleConfig
      description: |
        Required. Schedule config for running the monitoring job.
      value:
        monitorInterval: "{{ monitorInterval }}"
        monitorWindow: "{{ monitorWindow }}"
    - name: modelMonitoringAlertConfig
      description: |
        Alert config for model monitoring.
      value:
        emailAlertConfig:
          userEmails:
            - "{{ userEmails }}"
        enableLogging: {{ enableLogging }}
        notificationChannels:
          - "{{ notificationChannels }}"
    - name: predictInstanceSchemaUri
      value: "{{ predictInstanceSchemaUri }}"
      description: |
        YAML schema file uri describing the format of a single instance, which are given to format this Endpoint's prediction (and explanation). If not set, we will generate predict schema from collected predict requests.
    - name: samplePredictInstance
      value: "{{ samplePredictInstance }}"
      description: |
        Sample Predict instance, same format as PredictRequest.instances, this can be set as a replacement of ModelDeploymentMonitoringJob.predict_instance_schema_uri. If not set, we will generate predict schema from collected predict requests.
    - name: statsAnomaliesBaseDirectory
      description: |
        Stats anomalies base folder path.
      value:
        outputUriPrefix: "{{ outputUriPrefix }}"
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

Updates a ModelDeploymentMonitoringJob.

```sql
UPDATE google.aiplatform.model_deployment_monitoring_jobs
SET 
data__analysisInstanceSchemaUri = '{{ analysisInstanceSchemaUri }}',
data__displayName = '{{ displayName }}',
data__enableMonitoringPipelineLogs = {{ enableMonitoringPipelineLogs }},
data__encryptionSpec = '{{ encryptionSpec }}',
data__endpoint = '{{ endpoint }}',
data__labels = '{{ labels }}',
data__logTtl = '{{ logTtl }}',
data__loggingSamplingStrategy = '{{ loggingSamplingStrategy }}',
data__modelDeploymentMonitoringObjectiveConfigs = '{{ modelDeploymentMonitoringObjectiveConfigs }}',
data__modelDeploymentMonitoringScheduleConfig = '{{ modelDeploymentMonitoringScheduleConfig }}',
data__modelMonitoringAlertConfig = '{{ modelMonitoringAlertConfig }}',
data__predictInstanceSchemaUri = '{{ predictInstanceSchemaUri }}',
data__samplePredictInstance = '{{ samplePredictInstance }}',
data__statsAnomaliesBaseDirectory = '{{ statsAnomaliesBaseDirectory }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND model_deployment_monitoring_jobs_id = '{{ model_deployment_monitoring_jobs_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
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
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Deletes a ModelDeploymentMonitoringJob.

```sql
DELETE FROM google.aiplatform.model_deployment_monitoring_jobs
WHERE locations_id = '{{ locations_id }}' --required
AND model_deployment_monitoring_jobs_id = '{{ model_deployment_monitoring_jobs_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="pause"
    values={[
        { label: 'pause', value: 'pause' },
        { label: 'resume', value: 'resume' },
        { label: 'search_model_deployment_monitoring_stats_anomalies', value: 'search_model_deployment_monitoring_stats_anomalies' }
    ]}
>
<TabItem value="pause">

Pauses a ModelDeploymentMonitoringJob. If the job is running, the server makes a best effort to cancel the job. Will mark ModelDeploymentMonitoringJob.state to 'PAUSED'.

```sql
EXEC google.aiplatform.model_deployment_monitoring_jobs.pause 
@locationsId='{{ locationsId }}' --required, 
@modelDeploymentMonitoringJobsId='{{ modelDeploymentMonitoringJobsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="resume">

Resumes a paused ModelDeploymentMonitoringJob. It will start to run from next scheduled time. A deleted ModelDeploymentMonitoringJob can't be resumed.

```sql
EXEC google.aiplatform.model_deployment_monitoring_jobs.resume 
@locationsId='{{ locationsId }}' --required, 
@modelDeploymentMonitoringJobsId='{{ modelDeploymentMonitoringJobsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="search_model_deployment_monitoring_stats_anomalies">

Searches Model Monitoring Statistics generated within a given time window.

```sql
EXEC google.aiplatform.model_deployment_monitoring_jobs.search_model_deployment_monitoring_stats_anomalies 
@locationsId='{{ locationsId }}' --required, 
@modelDeploymentMonitoringJobsId='{{ modelDeploymentMonitoringJobsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"deployedModelId": "{{ deployedModelId }}", 
"endTime": "{{ endTime }}", 
"featureDisplayName": "{{ featureDisplayName }}", 
"objectives": "{{ objectives }}", 
"pageSize": {{ pageSize }}, 
"pageToken": "{{ pageToken }}", 
"startTime": "{{ startTime }}"
}'
;
```
</TabItem>
</Tabs>
