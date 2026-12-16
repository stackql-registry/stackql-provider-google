--- 
title: models
hide_title: false
hide_table_of_contents: false
keywords:
  - models
  - aiplatform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the models resource in the google aiplatform service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>models</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="models" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.aiplatform.models" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'publishers_models_get', value: 'publishers_models_get' },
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
    <td>Identifier. The resource name of the Model.</td>
</tr>
<tr>
    <td><CopyableCode code="artifactUri" /></td>
    <td><code>string</code></td>
    <td>Immutable. The path to the directory containing the Model artifact and any of its supporting files. Not required for AutoML Models.</td>
</tr>
<tr>
    <td><CopyableCode code="baseModelSource" /></td>
    <td><code>object</code></td>
    <td>Optional. User input field to specify the base model source. Currently it only supports specifing the Model Garden models and Genie models. (id: GoogleCloudAiplatformV1ModelBaseModelSource)</td>
</tr>
<tr>
    <td><CopyableCode code="checkpoints" /></td>
    <td><code>array</code></td>
    <td>Optional. Output only. The checkpoints of the model.</td>
</tr>
<tr>
    <td><CopyableCode code="containerSpec" /></td>
    <td><code>object</code></td>
    <td>The specification of the container that is to be used when deploying this Model. The specification is ingested upon ModelService.UploadModel, and all binaries it contains are copied and stored internally by Vertex AI. Not required for AutoML Models. (id: GoogleCloudAiplatformV1ModelContainerSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this Model was uploaded into Vertex AI.</td>
</tr>
<tr>
    <td><CopyableCode code="dataStats" /></td>
    <td><code>object</code></td>
    <td>Stats of data used for training or evaluating the Model. Only populated when the Model is trained by a TrainingPipeline with data_input_config. (id: GoogleCloudAiplatformV1ModelDataStats)</td>
</tr>
<tr>
    <td><CopyableCode code="defaultCheckpointId" /></td>
    <td><code>string</code></td>
    <td>The default checkpoint id of a model version.</td>
</tr>
<tr>
    <td><CopyableCode code="deployedModels" /></td>
    <td><code>array</code></td>
    <td>Output only. The pointers to DeployedModels created from this Model. Note that Model could have been deployed to Endpoints in different Locations.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>The description of the Model.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The display name of the Model. The name can be up to 128 characters long and can consist of any UTF-8 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionSpec" /></td>
    <td><code>object</code></td>
    <td>Customer-managed encryption key spec for a Model. If set, this Model and all sub-resources of this Model will be secured by this key. (id: GoogleCloudAiplatformV1EncryptionSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Used to perform consistent read-modify-write updates. If not set, a blind "overwrite" update happens.</td>
</tr>
<tr>
    <td><CopyableCode code="explanationSpec" /></td>
    <td><code>object</code></td>
    <td>The default explanation specification for this Model. The Model can be used for requesting explanation after being deployed if it is populated. The Model can be used for batch explanation if it is populated. All fields of the explanation_spec can be overridden by explanation_spec of DeployModelRequest.deployed_model, or explanation_spec of BatchPredictionJob. If the default explanation specification is not set for this Model, this Model can still be used for requesting explanation by setting explanation_spec of DeployModelRequest.deployed_model and for batch explanation by setting explanation_spec of BatchPredictionJob. (id: GoogleCloudAiplatformV1ExplanationSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>The labels with user-defined metadata to organize your Models. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. See https://goo.gl/xmQnxf for more information and examples of labels.</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>any</code></td>
    <td>Immutable. An additional information about the Model; the schema of the metadata can be found in metadata_schema. Unset if the Model does not have any additional information.</td>
</tr>
<tr>
    <td><CopyableCode code="metadataArtifact" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the Artifact that was created in MetadataStore when creating the Model. The Artifact resource name pattern is `projects/&#123;project&#125;/locations/&#123;location&#125;/metadataStores/&#123;metadata_store&#125;/artifacts/&#123;artifact&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="metadataSchemaUri" /></td>
    <td><code>string</code></td>
    <td>Immutable. Points to a YAML file stored on Google Cloud Storage describing additional information about the Model, that is specific to it. Unset if the Model does not have any additional information. The schema is defined as an OpenAPI 3.0.2 [Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.2.md#schemaObject). AutoML Models always have this field populated by Vertex AI, if no additional metadata is needed, this field is set to an empty string. Note: The URI given on output will be immutable and probably different, including the URI scheme, than the one given on input. The output URI will point to a location where the user only has a read access.</td>
</tr>
<tr>
    <td><CopyableCode code="modelSourceInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Source of a model. It can either be automl training pipeline, custom training pipeline, BigQuery ML, or saved and tuned from Genie or Model Garden. (id: GoogleCloudAiplatformV1ModelSourceInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="originalModelInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. If this Model is a copy of another Model, this contains info about the original. (id: GoogleCloudAiplatformV1ModelOriginalModelInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="pipelineJob" /></td>
    <td><code>string</code></td>
    <td>Optional. This field is populated if the model is produced by a pipeline job.</td>
</tr>
<tr>
    <td><CopyableCode code="predictSchemata" /></td>
    <td><code>object</code></td>
    <td>The schemata that describe formats of the Model's predictions and explanations as given and returned via PredictionService.Predict and PredictionService.Explain. (id: GoogleCloudAiplatformV1PredictSchemata)</td>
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
    <td><CopyableCode code="supportedDeploymentResourcesTypes" /></td>
    <td><code>array</code></td>
    <td>Output only. When this Model is deployed, its prediction resources are described by the `prediction_resources` field of the Endpoint.deployed_models object. Because not all Models support all resource configuration types, the configuration types this Model supports are listed here. If no configuration types are listed, the Model cannot be deployed to an Endpoint and does not support online predictions (PredictionService.Predict or PredictionService.Explain). Such a Model can serve predictions by using a BatchPredictionJob, if it has at least one entry each in supported_input_storage_formats and supported_output_storage_formats.</td>
</tr>
<tr>
    <td><CopyableCode code="supportedExportFormats" /></td>
    <td><code>array</code></td>
    <td>Output only. The formats in which this Model may be exported. If empty, this Model is not available for export.</td>
</tr>
<tr>
    <td><CopyableCode code="supportedInputStorageFormats" /></td>
    <td><code>array</code></td>
    <td>Output only. The formats this Model supports in BatchPredictionJob.input_config. If PredictSchemata.instance_schema_uri exists, the instances should be given as per that schema. The possible formats are: * `jsonl` The JSON Lines format, where each instance is a single line. Uses GcsSource. * `csv` The CSV format, where each instance is a single comma-separated line. The first line in the file is the header, containing comma-separated field names. Uses GcsSource. * `tf-record` The TFRecord format, where each instance is a single record in tfrecord syntax. Uses GcsSource. * `tf-record-gzip` Similar to `tf-record`, but the file is gzipped. Uses GcsSource. * `bigquery` Each instance is a single row in BigQuery. Uses BigQuerySource. * `file-list` Each line of the file is the location of an instance to process, uses `gcs_source` field of the InputConfig object. If this Model doesn't support any of these formats it means it cannot be used with a BatchPredictionJob. However, if it has supported_deployment_resources_types, it could serve online predictions by using PredictionService.Predict or PredictionService.Explain.</td>
</tr>
<tr>
    <td><CopyableCode code="supportedOutputStorageFormats" /></td>
    <td><code>array</code></td>
    <td>Output only. The formats this Model supports in BatchPredictionJob.output_config. If both PredictSchemata.instance_schema_uri and PredictSchemata.prediction_schema_uri exist, the predictions are returned together with their instances. In other words, the prediction has the original instance data first, followed by the actual prediction content (as per the schema). The possible formats are: * `jsonl` The JSON Lines format, where each prediction is a single line. Uses GcsDestination. * `csv` The CSV format, where each prediction is a single comma-separated line. The first line in the file is the header, containing comma-separated field names. Uses GcsDestination. * `bigquery` Each prediction is a single row in a BigQuery table, uses BigQueryDestination . If this Model doesn't support any of these formats it means it cannot be used with a BatchPredictionJob. However, if it has supported_deployment_resources_types, it could serve online predictions by using PredictionService.Predict or PredictionService.Explain.</td>
</tr>
<tr>
    <td><CopyableCode code="trainingPipeline" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the TrainingPipeline that uploaded this Model, if any.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this Model was most recently updated.</td>
</tr>
<tr>
    <td><CopyableCode code="versionAliases" /></td>
    <td><code>array</code></td>
    <td>User provided version aliases so that a model version can be referenced via alias (i.e. `projects/&#123;project&#125;/locations/&#123;location&#125;/models/&#123;model_id&#125;@&#123;version_alias&#125;` instead of auto-generated version id (i.e. `projects/&#123;project&#125;/locations/&#123;location&#125;/models/&#123;model_id&#125;@&#123;version_id&#125;)`. The format is a-z&#123;0,126&#125;[a-z0-9] to distinguish from version_id. A default version alias will be created for the first version of the model, and there must be exactly one default version alias for a model.</td>
</tr>
<tr>
    <td><CopyableCode code="versionCreateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this version was created.</td>
</tr>
<tr>
    <td><CopyableCode code="versionDescription" /></td>
    <td><code>string</code></td>
    <td>The description of this version.</td>
</tr>
<tr>
    <td><CopyableCode code="versionId" /></td>
    <td><code>string</code></td>
    <td>Output only. Immutable. The version ID of the model. A new version is committed when a new model version is uploaded or trained under an existing model id. It is an auto-incrementing decimal number in string representation.</td>
</tr>
<tr>
    <td><CopyableCode code="versionUpdateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this version was most recently updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="publishers_models_get">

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
    <td>Output only. Identifier. The resource name of the PublisherModel.</td>
</tr>
<tr>
    <td><CopyableCode code="frameworks" /></td>
    <td><code>array</code></td>
    <td>Optional. Additional information about the model's Frameworks.</td>
</tr>
<tr>
    <td><CopyableCode code="launchStage" /></td>
    <td><code>string</code></td>
    <td>Optional. Indicates the launch stage of the model. (LAUNCH_STAGE_UNSPECIFIED, EXPERIMENTAL, PRIVATE_PREVIEW, PUBLIC_PREVIEW, GA)</td>
</tr>
<tr>
    <td><CopyableCode code="openSourceCategory" /></td>
    <td><code>string</code></td>
    <td>Required. Indicates the open source category of the publisher model. (OPEN_SOURCE_CATEGORY_UNSPECIFIED, PROPRIETARY, GOOGLE_OWNED_OSS_WITH_GOOGLE_CHECKPOINT, THIRD_PARTY_OWNED_OSS_WITH_GOOGLE_CHECKPOINT, GOOGLE_OWNED_OSS, THIRD_PARTY_OWNED_OSS)</td>
</tr>
<tr>
    <td><CopyableCode code="predictSchemata" /></td>
    <td><code>object</code></td>
    <td>Optional. The schemata that describes formats of the PublisherModel's predictions and explanations as given and returned via PredictionService.Predict. (id: GoogleCloudAiplatformV1PredictSchemata)</td>
</tr>
<tr>
    <td><CopyableCode code="publisherModelTemplate" /></td>
    <td><code>string</code></td>
    <td>Optional. Output only. Immutable. Used to indicate this model has a publisher model and provide the template of the publisher model resource name.</td>
</tr>
<tr>
    <td><CopyableCode code="supportedActions" /></td>
    <td><code>object</code></td>
    <td>Optional. Supported call-to-action options. (id: GoogleCloudAiplatformV1PublisherModelCallToAction)</td>
</tr>
<tr>
    <td><CopyableCode code="versionId" /></td>
    <td><code>string</code></td>
    <td>Output only. Immutable. The version ID of the PublisherModel. A new version is committed when a new model version is uploaded under an existing model id. It is an auto-incrementing decimal number in string representation.</td>
</tr>
<tr>
    <td><CopyableCode code="versionState" /></td>
    <td><code>string</code></td>
    <td>Optional. Indicates the state of the model version. (VERSION_STATE_UNSPECIFIED, VERSION_STATE_STABLE, VERSION_STATE_UNSTABLE)</td>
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
    <td>Identifier. The resource name of the Model.</td>
</tr>
<tr>
    <td><CopyableCode code="artifactUri" /></td>
    <td><code>string</code></td>
    <td>Immutable. The path to the directory containing the Model artifact and any of its supporting files. Not required for AutoML Models.</td>
</tr>
<tr>
    <td><CopyableCode code="baseModelSource" /></td>
    <td><code>object</code></td>
    <td>Optional. User input field to specify the base model source. Currently it only supports specifing the Model Garden models and Genie models. (id: GoogleCloudAiplatformV1ModelBaseModelSource)</td>
</tr>
<tr>
    <td><CopyableCode code="checkpoints" /></td>
    <td><code>array</code></td>
    <td>Optional. Output only. The checkpoints of the model.</td>
</tr>
<tr>
    <td><CopyableCode code="containerSpec" /></td>
    <td><code>object</code></td>
    <td>The specification of the container that is to be used when deploying this Model. The specification is ingested upon ModelService.UploadModel, and all binaries it contains are copied and stored internally by Vertex AI. Not required for AutoML Models. (id: GoogleCloudAiplatformV1ModelContainerSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this Model was uploaded into Vertex AI.</td>
</tr>
<tr>
    <td><CopyableCode code="dataStats" /></td>
    <td><code>object</code></td>
    <td>Stats of data used for training or evaluating the Model. Only populated when the Model is trained by a TrainingPipeline with data_input_config. (id: GoogleCloudAiplatformV1ModelDataStats)</td>
</tr>
<tr>
    <td><CopyableCode code="defaultCheckpointId" /></td>
    <td><code>string</code></td>
    <td>The default checkpoint id of a model version.</td>
</tr>
<tr>
    <td><CopyableCode code="deployedModels" /></td>
    <td><code>array</code></td>
    <td>Output only. The pointers to DeployedModels created from this Model. Note that Model could have been deployed to Endpoints in different Locations.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>The description of the Model.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The display name of the Model. The name can be up to 128 characters long and can consist of any UTF-8 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionSpec" /></td>
    <td><code>object</code></td>
    <td>Customer-managed encryption key spec for a Model. If set, this Model and all sub-resources of this Model will be secured by this key. (id: GoogleCloudAiplatformV1EncryptionSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Used to perform consistent read-modify-write updates. If not set, a blind "overwrite" update happens.</td>
</tr>
<tr>
    <td><CopyableCode code="explanationSpec" /></td>
    <td><code>object</code></td>
    <td>The default explanation specification for this Model. The Model can be used for requesting explanation after being deployed if it is populated. The Model can be used for batch explanation if it is populated. All fields of the explanation_spec can be overridden by explanation_spec of DeployModelRequest.deployed_model, or explanation_spec of BatchPredictionJob. If the default explanation specification is not set for this Model, this Model can still be used for requesting explanation by setting explanation_spec of DeployModelRequest.deployed_model and for batch explanation by setting explanation_spec of BatchPredictionJob. (id: GoogleCloudAiplatformV1ExplanationSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>The labels with user-defined metadata to organize your Models. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. See https://goo.gl/xmQnxf for more information and examples of labels.</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>any</code></td>
    <td>Immutable. An additional information about the Model; the schema of the metadata can be found in metadata_schema. Unset if the Model does not have any additional information.</td>
</tr>
<tr>
    <td><CopyableCode code="metadataArtifact" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the Artifact that was created in MetadataStore when creating the Model. The Artifact resource name pattern is `projects/&#123;project&#125;/locations/&#123;location&#125;/metadataStores/&#123;metadata_store&#125;/artifacts/&#123;artifact&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="metadataSchemaUri" /></td>
    <td><code>string</code></td>
    <td>Immutable. Points to a YAML file stored on Google Cloud Storage describing additional information about the Model, that is specific to it. Unset if the Model does not have any additional information. The schema is defined as an OpenAPI 3.0.2 [Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.2.md#schemaObject). AutoML Models always have this field populated by Vertex AI, if no additional metadata is needed, this field is set to an empty string. Note: The URI given on output will be immutable and probably different, including the URI scheme, than the one given on input. The output URI will point to a location where the user only has a read access.</td>
</tr>
<tr>
    <td><CopyableCode code="modelSourceInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Source of a model. It can either be automl training pipeline, custom training pipeline, BigQuery ML, or saved and tuned from Genie or Model Garden. (id: GoogleCloudAiplatformV1ModelSourceInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="originalModelInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. If this Model is a copy of another Model, this contains info about the original. (id: GoogleCloudAiplatformV1ModelOriginalModelInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="pipelineJob" /></td>
    <td><code>string</code></td>
    <td>Optional. This field is populated if the model is produced by a pipeline job.</td>
</tr>
<tr>
    <td><CopyableCode code="predictSchemata" /></td>
    <td><code>object</code></td>
    <td>The schemata that describe formats of the Model's predictions and explanations as given and returned via PredictionService.Predict and PredictionService.Explain. (id: GoogleCloudAiplatformV1PredictSchemata)</td>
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
    <td><CopyableCode code="supportedDeploymentResourcesTypes" /></td>
    <td><code>array</code></td>
    <td>Output only. When this Model is deployed, its prediction resources are described by the `prediction_resources` field of the Endpoint.deployed_models object. Because not all Models support all resource configuration types, the configuration types this Model supports are listed here. If no configuration types are listed, the Model cannot be deployed to an Endpoint and does not support online predictions (PredictionService.Predict or PredictionService.Explain). Such a Model can serve predictions by using a BatchPredictionJob, if it has at least one entry each in supported_input_storage_formats and supported_output_storage_formats.</td>
</tr>
<tr>
    <td><CopyableCode code="supportedExportFormats" /></td>
    <td><code>array</code></td>
    <td>Output only. The formats in which this Model may be exported. If empty, this Model is not available for export.</td>
</tr>
<tr>
    <td><CopyableCode code="supportedInputStorageFormats" /></td>
    <td><code>array</code></td>
    <td>Output only. The formats this Model supports in BatchPredictionJob.input_config. If PredictSchemata.instance_schema_uri exists, the instances should be given as per that schema. The possible formats are: * `jsonl` The JSON Lines format, where each instance is a single line. Uses GcsSource. * `csv` The CSV format, where each instance is a single comma-separated line. The first line in the file is the header, containing comma-separated field names. Uses GcsSource. * `tf-record` The TFRecord format, where each instance is a single record in tfrecord syntax. Uses GcsSource. * `tf-record-gzip` Similar to `tf-record`, but the file is gzipped. Uses GcsSource. * `bigquery` Each instance is a single row in BigQuery. Uses BigQuerySource. * `file-list` Each line of the file is the location of an instance to process, uses `gcs_source` field of the InputConfig object. If this Model doesn't support any of these formats it means it cannot be used with a BatchPredictionJob. However, if it has supported_deployment_resources_types, it could serve online predictions by using PredictionService.Predict or PredictionService.Explain.</td>
</tr>
<tr>
    <td><CopyableCode code="supportedOutputStorageFormats" /></td>
    <td><code>array</code></td>
    <td>Output only. The formats this Model supports in BatchPredictionJob.output_config. If both PredictSchemata.instance_schema_uri and PredictSchemata.prediction_schema_uri exist, the predictions are returned together with their instances. In other words, the prediction has the original instance data first, followed by the actual prediction content (as per the schema). The possible formats are: * `jsonl` The JSON Lines format, where each prediction is a single line. Uses GcsDestination. * `csv` The CSV format, where each prediction is a single comma-separated line. The first line in the file is the header, containing comma-separated field names. Uses GcsDestination. * `bigquery` Each prediction is a single row in a BigQuery table, uses BigQueryDestination . If this Model doesn't support any of these formats it means it cannot be used with a BatchPredictionJob. However, if it has supported_deployment_resources_types, it could serve online predictions by using PredictionService.Predict or PredictionService.Explain.</td>
</tr>
<tr>
    <td><CopyableCode code="trainingPipeline" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the TrainingPipeline that uploaded this Model, if any.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this Model was most recently updated.</td>
</tr>
<tr>
    <td><CopyableCode code="versionAliases" /></td>
    <td><code>array</code></td>
    <td>User provided version aliases so that a model version can be referenced via alias (i.e. `projects/&#123;project&#125;/locations/&#123;location&#125;/models/&#123;model_id&#125;@&#123;version_alias&#125;` instead of auto-generated version id (i.e. `projects/&#123;project&#125;/locations/&#123;location&#125;/models/&#123;model_id&#125;@&#123;version_id&#125;)`. The format is a-z&#123;0,126&#125;[a-z0-9] to distinguish from version_id. A default version alias will be created for the first version of the model, and there must be exactly one default version alias for a model.</td>
</tr>
<tr>
    <td><CopyableCode code="versionCreateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this version was created.</td>
</tr>
<tr>
    <td><CopyableCode code="versionDescription" /></td>
    <td><code>string</code></td>
    <td>The description of this version.</td>
</tr>
<tr>
    <td><CopyableCode code="versionId" /></td>
    <td><code>string</code></td>
    <td>Output only. Immutable. The version ID of the model. A new version is committed when a new model version is uploaded or trained under an existing model id. It is an auto-incrementing decimal number in string representation.</td>
</tr>
<tr>
    <td><CopyableCode code="versionUpdateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this version was most recently updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-models_id"><code>models_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a Model.</td>
</tr>
<tr>
    <td><a href="#publishers_models_get"><CopyableCode code="publishers_models_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-publishers_id"><code>publishers_id</code></a>, <a href="#parameter-models_id"><code>models_id</code></a></td>
    <td><a href="#parameter-hugging_face_token"><code>hugging_face_token</code></a>, <a href="#parameter-is_hugging_face_model"><code>is_hugging_face_model</code></a>, <a href="#parameter-language_code"><code>language_code</code></a>, <a href="#parameter-view"><code>view</code></a></td>
    <td>Gets a Model Garden publisher model.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-read_mask"><code>read_mask</code></a></td>
    <td>Lists Models in a Location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-models_id"><code>models_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a Model.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-models_id"><code>models_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a Model. A model cannot be deleted if any Endpoint resource has a DeployedModel based on the model in its deployed_models field.</td>
</tr>
<tr>
    <td><a href="#batch_embed_contents"><CopyableCode code="batch_embed_contents" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-publishersId"><code>publishersId</code></a>, <a href="#parameter-modelsId"><code>modelsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Generates embeddings directly from multiple contents.</td>
</tr>
<tr>
    <td><a href="#compute_tokens"><CopyableCode code="compute_tokens" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-publishersId"><code>publishersId</code></a>, <a href="#parameter-modelsId"><code>modelsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Return a list of tokens based on the input text.</td>
</tr>
<tr>
    <td><a href="#copy"><CopyableCode code="copy" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Copies an already existing Vertex AI Model into the specified Location. The source Model must exist in the same Project. When copying custom Models, the users themselves are responsible for Model.metadata content to be region-agnostic, as well as making sure that any resources (e.g. files) it depends on remain accessible.</td>
</tr>
<tr>
    <td><a href="#count_tokens"><CopyableCode code="count_tokens" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-publishersId"><code>publishersId</code></a>, <a href="#parameter-modelsId"><code>modelsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Perform a token counting.</td>
</tr>
<tr>
    <td><a href="#embed_content"><CopyableCode code="embed_content" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-publishersId"><code>publishersId</code></a>, <a href="#parameter-modelsId"><code>modelsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Embed content with multimodal inputs.</td>
</tr>
<tr>
    <td><a href="#export"><CopyableCode code="export" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-modelsId"><code>modelsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Exports a trained, exportable Model to a location specified by the user. A Model is considered to be exportable if it has at least one supported export format.</td>
</tr>
<tr>
    <td><a href="#fetch_predict_operation"><CopyableCode code="fetch_predict_operation" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-publishersId"><code>publishersId</code></a>, <a href="#parameter-modelsId"><code>modelsId</code></a></td>
    <td></td>
    <td>Fetch an asynchronous online prediction operation.</td>
</tr>
<tr>
    <td><a href="#generate_content"><CopyableCode code="generate_content" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-publishersId"><code>publishersId</code></a>, <a href="#parameter-modelsId"><code>modelsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Generate content with multimodal inputs.</td>
</tr>
<tr>
    <td><a href="#merge_version_aliases"><CopyableCode code="merge_version_aliases" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-modelsId"><code>modelsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Merges a set of aliases for a Model version.</td>
</tr>
<tr>
    <td><a href="#predict"><CopyableCode code="predict" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-publishersId"><code>publishersId</code></a>, <a href="#parameter-modelsId"><code>modelsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#predict_long_running"><CopyableCode code="predict_long_running" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-publishersId"><code>publishersId</code></a>, <a href="#parameter-modelsId"><code>modelsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#publishers_models_compute_tokens"><CopyableCode code="publishers_models_compute_tokens" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-publishersId"><code>publishersId</code></a>, <a href="#parameter-modelsId"><code>modelsId</code></a></td>
    <td></td>
    <td>Return a list of tokens based on the input text.</td>
</tr>
<tr>
    <td><a href="#publishers_models_count_tokens"><CopyableCode code="publishers_models_count_tokens" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-publishersId"><code>publishersId</code></a>, <a href="#parameter-modelsId"><code>modelsId</code></a></td>
    <td></td>
    <td>Perform a token counting.</td>
</tr>
<tr>
    <td><a href="#publishers_models_generate_content"><CopyableCode code="publishers_models_generate_content" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-publishersId"><code>publishersId</code></a>, <a href="#parameter-modelsId"><code>modelsId</code></a></td>
    <td></td>
    <td>Generate content with multimodal inputs.</td>
</tr>
<tr>
    <td><a href="#publishers_models_predict"><CopyableCode code="publishers_models_predict" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-publishersId"><code>publishersId</code></a>, <a href="#parameter-modelsId"><code>modelsId</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#publishers_models_predict_long_running"><CopyableCode code="publishers_models_predict_long_running" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-publishersId"><code>publishersId</code></a>, <a href="#parameter-modelsId"><code>modelsId</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#publishers_models_stream_generate_content"><CopyableCode code="publishers_models_stream_generate_content" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-publishersId"><code>publishersId</code></a>, <a href="#parameter-modelsId"><code>modelsId</code></a></td>
    <td></td>
    <td>Generate content with multimodal inputs with streaming support.</td>
</tr>
<tr>
    <td><a href="#raw_predict"><CopyableCode code="raw_predict" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-publishersId"><code>publishersId</code></a>, <a href="#parameter-modelsId"><code>modelsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Perform an online prediction with an arbitrary HTTP payload. The response includes the following HTTP headers: * `X-Vertex-AI-Endpoint-Id`: ID of the Endpoint that served this prediction. * `X-Vertex-AI-Deployed-Model-Id`: ID of the Endpoint's DeployedModel that served this prediction.</td>
</tr>
<tr>
    <td><a href="#server_streaming_predict"><CopyableCode code="server_streaming_predict" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-publishersId"><code>publishersId</code></a>, <a href="#parameter-modelsId"><code>modelsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Perform a server-side streaming online prediction request for Vertex LLM streaming.</td>
</tr>
<tr>
    <td><a href="#stream_generate_content"><CopyableCode code="stream_generate_content" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-publishersId"><code>publishersId</code></a>, <a href="#parameter-modelsId"><code>modelsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Generate content with multimodal inputs with streaming support.</td>
</tr>
<tr>
    <td><a href="#stream_raw_predict"><CopyableCode code="stream_raw_predict" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-publishersId"><code>publishersId</code></a>, <a href="#parameter-modelsId"><code>modelsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Perform a streaming online prediction with an arbitrary HTTP payload.</td>
</tr>
<tr>
    <td><a href="#update_explanation_dataset"><CopyableCode code="update_explanation_dataset" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-modelsId"><code>modelsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Incrementally update the dataset used for an examples model.</td>
</tr>
<tr>
    <td><a href="#upload"><CopyableCode code="upload" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Uploads a Model artifact into Vertex AI.</td>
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
<tr id="parameter-modelsId">
    <td><CopyableCode code="modelsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-models_id">
    <td><CopyableCode code="models_id" /></td>
    <td><code>string</code></td>
    <td> (wire: modelsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-publishersId">
    <td><CopyableCode code="publishersId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-publishers_id">
    <td><CopyableCode code="publishers_id" /></td>
    <td><code>string</code></td>
    <td> (wire: publishersId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-hugging_face_token">
    <td><CopyableCode code="hugging_face_token" /></td>
    <td><code>string</code></td>
    <td> (wire: huggingFaceToken)</td>
</tr>
<tr id="parameter-is_hugging_face_model">
    <td><CopyableCode code="is_hugging_face_model" /></td>
    <td><code>boolean</code></td>
    <td> (wire: isHuggingFaceModel)</td>
</tr>
<tr id="parameter-language_code">
    <td><CopyableCode code="language_code" /></td>
    <td><code>string</code></td>
    <td> (wire: languageCode)</td>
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
<tr id="parameter-view">
    <td><CopyableCode code="view" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'publishers_models_get', value: 'publishers_models_get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Gets a Model.

```sql
SELECT
name,
artifactUri,
baseModelSource,
checkpoints,
containerSpec,
createTime,
dataStats,
defaultCheckpointId,
deployedModels,
description,
displayName,
encryptionSpec,
etag,
explanationSpec,
labels,
metadata,
metadataArtifact,
metadataSchemaUri,
modelSourceInfo,
originalModelInfo,
pipelineJob,
predictSchemata,
satisfiesPzi,
satisfiesPzs,
supportedDeploymentResourcesTypes,
supportedExportFormats,
supportedInputStorageFormats,
supportedOutputStorageFormats,
trainingPipeline,
updateTime,
versionAliases,
versionCreateTime,
versionDescription,
versionId,
versionUpdateTime
FROM google.aiplatform.models
WHERE locations_id = '{{ locations_id }}' -- required
AND models_id = '{{ models_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="publishers_models_get">

Gets a Model Garden publisher model.

```sql
SELECT
name,
frameworks,
launchStage,
openSourceCategory,
predictSchemata,
publisherModelTemplate,
supportedActions,
versionId,
versionState
FROM google.aiplatform.models
WHERE publishers_id = '{{ publishers_id }}' -- required
AND models_id = '{{ models_id }}' -- required
AND hugging_face_token = '{{ hugging_face_token }}'
AND is_hugging_face_model = '{{ is_hugging_face_model }}'
AND language_code = '{{ language_code }}'
AND view = '{{ view }}'
;
```
</TabItem>
<TabItem value="list">

Lists Models in a Location.

```sql
SELECT
name,
artifactUri,
baseModelSource,
checkpoints,
containerSpec,
createTime,
dataStats,
defaultCheckpointId,
deployedModels,
description,
displayName,
encryptionSpec,
etag,
explanationSpec,
labels,
metadata,
metadataArtifact,
metadataSchemaUri,
modelSourceInfo,
originalModelInfo,
pipelineJob,
predictSchemata,
satisfiesPzi,
satisfiesPzs,
supportedDeploymentResourcesTypes,
supportedExportFormats,
supportedInputStorageFormats,
supportedOutputStorageFormats,
trainingPipeline,
updateTime,
versionAliases,
versionCreateTime,
versionDescription,
versionId,
versionUpdateTime
FROM google.aiplatform.models
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND read_mask = '{{ read_mask }}'
;
```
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

Updates a Model.

```sql
UPDATE google.aiplatform.models
SET 
data__artifactUri = '{{ artifactUri }}',
data__baseModelSource = '{{ baseModelSource }}',
data__containerSpec = '{{ containerSpec }}',
data__dataStats = '{{ dataStats }}',
data__defaultCheckpointId = '{{ defaultCheckpointId }}',
data__description = '{{ description }}',
data__displayName = '{{ displayName }}',
data__encryptionSpec = '{{ encryptionSpec }}',
data__etag = '{{ etag }}',
data__explanationSpec = '{{ explanationSpec }}',
data__labels = '{{ labels }}',
data__metadata = '{{ metadata }}',
data__metadataSchemaUri = '{{ metadataSchemaUri }}',
data__name = '{{ name }}',
data__pipelineJob = '{{ pipelineJob }}',
data__predictSchemata = '{{ predictSchemata }}',
data__versionAliases = '{{ versionAliases }}',
data__versionDescription = '{{ versionDescription }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND models_id = '{{ models_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
artifactUri,
baseModelSource,
checkpoints,
containerSpec,
createTime,
dataStats,
defaultCheckpointId,
deployedModels,
description,
displayName,
encryptionSpec,
etag,
explanationSpec,
labels,
metadata,
metadataArtifact,
metadataSchemaUri,
modelSourceInfo,
originalModelInfo,
pipelineJob,
predictSchemata,
satisfiesPzi,
satisfiesPzs,
supportedDeploymentResourcesTypes,
supportedExportFormats,
supportedInputStorageFormats,
supportedOutputStorageFormats,
trainingPipeline,
updateTime,
versionAliases,
versionCreateTime,
versionDescription,
versionId,
versionUpdateTime;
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

Deletes a Model. A model cannot be deleted if any Endpoint resource has a DeployedModel based on the model in its deployed_models field.

```sql
DELETE FROM google.aiplatform.models
WHERE locations_id = '{{ locations_id }}' --required
AND models_id = '{{ models_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="batch_embed_contents"
    values={[
        { label: 'batch_embed_contents', value: 'batch_embed_contents' },
        { label: 'compute_tokens', value: 'compute_tokens' },
        { label: 'copy', value: 'copy' },
        { label: 'count_tokens', value: 'count_tokens' },
        { label: 'embed_content', value: 'embed_content' },
        { label: 'export', value: 'export' },
        { label: 'fetch_predict_operation', value: 'fetch_predict_operation' },
        { label: 'generate_content', value: 'generate_content' },
        { label: 'merge_version_aliases', value: 'merge_version_aliases' },
        { label: 'predict', value: 'predict' },
        { label: 'predict_long_running', value: 'predict_long_running' },
        { label: 'publishers_models_compute_tokens', value: 'publishers_models_compute_tokens' },
        { label: 'publishers_models_count_tokens', value: 'publishers_models_count_tokens' },
        { label: 'publishers_models_generate_content', value: 'publishers_models_generate_content' },
        { label: 'publishers_models_predict', value: 'publishers_models_predict' },
        { label: 'publishers_models_predict_long_running', value: 'publishers_models_predict_long_running' },
        { label: 'publishers_models_stream_generate_content', value: 'publishers_models_stream_generate_content' },
        { label: 'raw_predict', value: 'raw_predict' },
        { label: 'server_streaming_predict', value: 'server_streaming_predict' },
        { label: 'stream_generate_content', value: 'stream_generate_content' },
        { label: 'stream_raw_predict', value: 'stream_raw_predict' },
        { label: 'update_explanation_dataset', value: 'update_explanation_dataset' },
        { label: 'upload', value: 'upload' }
    ]}
>
<TabItem value="batch_embed_contents">

Generates embeddings directly from multiple contents.

```sql
EXEC google.aiplatform.models.batch_embed_contents 
@locationsId='{{ locationsId }}' --required, 
@publishersId='{{ publishersId }}' --required, 
@modelsId='{{ modelsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"requests": "{{ requests }}"
}'
;
```
</TabItem>
<TabItem value="compute_tokens">

Return a list of tokens based on the input text.

```sql
EXEC google.aiplatform.models.compute_tokens 
@locationsId='{{ locationsId }}' --required, 
@publishersId='{{ publishersId }}' --required, 
@modelsId='{{ modelsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"contents": "{{ contents }}", 
"instances": "{{ instances }}", 
"model": "{{ model }}"
}'
;
```
</TabItem>
<TabItem value="copy">

Copies an already existing Vertex AI Model into the specified Location. The source Model must exist in the same Project. When copying custom Models, the users themselves are responsible for Model.metadata content to be region-agnostic, as well as making sure that any resources (e.g. files) it depends on remain accessible.

```sql
EXEC google.aiplatform.models.copy 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"customServiceAccount": "{{ customServiceAccount }}", 
"encryptionSpec": "{{ encryptionSpec }}", 
"modelId": "{{ modelId }}", 
"parentModel": "{{ parentModel }}", 
"sourceModel": "{{ sourceModel }}"
}'
;
```
</TabItem>
<TabItem value="count_tokens">

Perform a token counting.

```sql
EXEC google.aiplatform.models.count_tokens 
@locationsId='{{ locationsId }}' --required, 
@publishersId='{{ publishersId }}' --required, 
@modelsId='{{ modelsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"contents": "{{ contents }}", 
"generationConfig": "{{ generationConfig }}", 
"instances": "{{ instances }}", 
"model": "{{ model }}", 
"systemInstruction": "{{ systemInstruction }}", 
"tools": "{{ tools }}"
}'
;
```
</TabItem>
<TabItem value="embed_content">

Embed content with multimodal inputs.

```sql
EXEC google.aiplatform.models.embed_content 
@locationsId='{{ locationsId }}' --required, 
@publishersId='{{ publishersId }}' --required, 
@modelsId='{{ modelsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"autoTruncate": {{ autoTruncate }}, 
"content": "{{ content }}", 
"embedContentConfig": "{{ embedContentConfig }}", 
"model": "{{ model }}", 
"outputDimensionality": {{ outputDimensionality }}, 
"taskType": "{{ taskType }}", 
"title": "{{ title }}"
}'
;
```
</TabItem>
<TabItem value="export">

Exports a trained, exportable Model to a location specified by the user. A Model is considered to be exportable if it has at least one supported export format.

```sql
EXEC google.aiplatform.models.export 
@locationsId='{{ locationsId }}' --required, 
@modelsId='{{ modelsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"outputConfig": "{{ outputConfig }}"
}'
;
```
</TabItem>
<TabItem value="fetch_predict_operation">

Fetch an asynchronous online prediction operation.

```sql
EXEC google.aiplatform.models.fetch_predict_operation 
@publishersId='{{ publishersId }}' --required, 
@modelsId='{{ modelsId }}' --required 
@@json=
'{
"operationName": "{{ operationName }}"
}'
;
```
</TabItem>
<TabItem value="generate_content">

Generate content with multimodal inputs.

```sql
EXEC google.aiplatform.models.generate_content 
@locationsId='{{ locationsId }}' --required, 
@publishersId='{{ publishersId }}' --required, 
@modelsId='{{ modelsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"cachedContent": "{{ cachedContent }}", 
"contents": "{{ contents }}", 
"continuationToken": "{{ continuationToken }}", 
"generationConfig": "{{ generationConfig }}", 
"labels": "{{ labels }}", 
"modelArmorConfig": "{{ modelArmorConfig }}", 
"outputConfig": "{{ outputConfig }}", 
"safetySettings": "{{ safetySettings }}", 
"systemInstruction": "{{ systemInstruction }}", 
"toolConfig": "{{ toolConfig }}", 
"tools": "{{ tools }}"
}'
;
```
</TabItem>
<TabItem value="merge_version_aliases">

Merges a set of aliases for a Model version.

```sql
EXEC google.aiplatform.models.merge_version_aliases 
@locationsId='{{ locationsId }}' --required, 
@modelsId='{{ modelsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"versionAliases": "{{ versionAliases }}"
}'
;
```
</TabItem>
<TabItem value="predict">

Successful response

```sql
EXEC google.aiplatform.models.predict 
@locationsId='{{ locationsId }}' --required, 
@publishersId='{{ publishersId }}' --required, 
@modelsId='{{ modelsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"instances": "{{ instances }}", 
"labels": "{{ labels }}", 
"parameters": "{{ parameters }}"
}'
;
```
</TabItem>
<TabItem value="predict_long_running">

Successful response

```sql
EXEC google.aiplatform.models.predict_long_running 
@locationsId='{{ locationsId }}' --required, 
@publishersId='{{ publishersId }}' --required, 
@modelsId='{{ modelsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"instances": "{{ instances }}", 
"labels": "{{ labels }}", 
"parameters": "{{ parameters }}"
}'
;
```
</TabItem>
<TabItem value="publishers_models_compute_tokens">

Return a list of tokens based on the input text.

```sql
EXEC google.aiplatform.models.publishers_models_compute_tokens 
@publishersId='{{ publishersId }}' --required, 
@modelsId='{{ modelsId }}' --required 
@@json=
'{
"contents": "{{ contents }}", 
"instances": "{{ instances }}", 
"model": "{{ model }}"
}'
;
```
</TabItem>
<TabItem value="publishers_models_count_tokens">

Perform a token counting.

```sql
EXEC google.aiplatform.models.publishers_models_count_tokens 
@publishersId='{{ publishersId }}' --required, 
@modelsId='{{ modelsId }}' --required 
@@json=
'{
"contents": "{{ contents }}", 
"generationConfig": "{{ generationConfig }}", 
"instances": "{{ instances }}", 
"model": "{{ model }}", 
"systemInstruction": "{{ systemInstruction }}", 
"tools": "{{ tools }}"
}'
;
```
</TabItem>
<TabItem value="publishers_models_generate_content">

Generate content with multimodal inputs.

```sql
EXEC google.aiplatform.models.publishers_models_generate_content 
@publishersId='{{ publishersId }}' --required, 
@modelsId='{{ modelsId }}' --required 
@@json=
'{
"cachedContent": "{{ cachedContent }}", 
"contents": "{{ contents }}", 
"continuationToken": "{{ continuationToken }}", 
"generationConfig": "{{ generationConfig }}", 
"labels": "{{ labels }}", 
"modelArmorConfig": "{{ modelArmorConfig }}", 
"outputConfig": "{{ outputConfig }}", 
"safetySettings": "{{ safetySettings }}", 
"systemInstruction": "{{ systemInstruction }}", 
"toolConfig": "{{ toolConfig }}", 
"tools": "{{ tools }}"
}'
;
```
</TabItem>
<TabItem value="publishers_models_predict">

Successful response

```sql
EXEC google.aiplatform.models.publishers_models_predict 
@publishersId='{{ publishersId }}' --required, 
@modelsId='{{ modelsId }}' --required 
@@json=
'{
"instances": "{{ instances }}", 
"labels": "{{ labels }}", 
"parameters": "{{ parameters }}"
}'
;
```
</TabItem>
<TabItem value="publishers_models_predict_long_running">

Successful response

```sql
EXEC google.aiplatform.models.publishers_models_predict_long_running 
@publishersId='{{ publishersId }}' --required, 
@modelsId='{{ modelsId }}' --required 
@@json=
'{
"instances": "{{ instances }}", 
"labels": "{{ labels }}", 
"parameters": "{{ parameters }}"
}'
;
```
</TabItem>
<TabItem value="publishers_models_stream_generate_content">

Generate content with multimodal inputs with streaming support.

```sql
EXEC google.aiplatform.models.publishers_models_stream_generate_content 
@publishersId='{{ publishersId }}' --required, 
@modelsId='{{ modelsId }}' --required 
@@json=
'{
"cachedContent": "{{ cachedContent }}", 
"contents": "{{ contents }}", 
"continuationToken": "{{ continuationToken }}", 
"generationConfig": "{{ generationConfig }}", 
"labels": "{{ labels }}", 
"modelArmorConfig": "{{ modelArmorConfig }}", 
"outputConfig": "{{ outputConfig }}", 
"safetySettings": "{{ safetySettings }}", 
"systemInstruction": "{{ systemInstruction }}", 
"toolConfig": "{{ toolConfig }}", 
"tools": "{{ tools }}"
}'
;
```
</TabItem>
<TabItem value="raw_predict">

Perform an online prediction with an arbitrary HTTP payload. The response includes the following HTTP headers: * `X-Vertex-AI-Endpoint-Id`: ID of the Endpoint that served this prediction. * `X-Vertex-AI-Deployed-Model-Id`: ID of the Endpoint's DeployedModel that served this prediction.

```sql
EXEC google.aiplatform.models.raw_predict 
@locationsId='{{ locationsId }}' --required, 
@publishersId='{{ publishersId }}' --required, 
@modelsId='{{ modelsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"httpBody": "{{ httpBody }}"
}'
;
```
</TabItem>
<TabItem value="server_streaming_predict">

Perform a server-side streaming online prediction request for Vertex LLM streaming.

```sql
EXEC google.aiplatform.models.server_streaming_predict 
@locationsId='{{ locationsId }}' --required, 
@publishersId='{{ publishersId }}' --required, 
@modelsId='{{ modelsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"inputs": "{{ inputs }}", 
"parameters": "{{ parameters }}"
}'
;
```
</TabItem>
<TabItem value="stream_generate_content">

Generate content with multimodal inputs with streaming support.

```sql
EXEC google.aiplatform.models.stream_generate_content 
@locationsId='{{ locationsId }}' --required, 
@publishersId='{{ publishersId }}' --required, 
@modelsId='{{ modelsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"cachedContent": "{{ cachedContent }}", 
"contents": "{{ contents }}", 
"continuationToken": "{{ continuationToken }}", 
"generationConfig": "{{ generationConfig }}", 
"labels": "{{ labels }}", 
"modelArmorConfig": "{{ modelArmorConfig }}", 
"outputConfig": "{{ outputConfig }}", 
"safetySettings": "{{ safetySettings }}", 
"systemInstruction": "{{ systemInstruction }}", 
"toolConfig": "{{ toolConfig }}", 
"tools": "{{ tools }}"
}'
;
```
</TabItem>
<TabItem value="stream_raw_predict">

Perform a streaming online prediction with an arbitrary HTTP payload.

```sql
EXEC google.aiplatform.models.stream_raw_predict 
@locationsId='{{ locationsId }}' --required, 
@publishersId='{{ publishersId }}' --required, 
@modelsId='{{ modelsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"httpBody": "{{ httpBody }}"
}'
;
```
</TabItem>
<TabItem value="update_explanation_dataset">

Incrementally update the dataset used for an examples model.

```sql
EXEC google.aiplatform.models.update_explanation_dataset 
@locationsId='{{ locationsId }}' --required, 
@modelsId='{{ modelsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"examples": "{{ examples }}"
}'
;
```
</TabItem>
<TabItem value="upload">

Uploads a Model artifact into Vertex AI.

```sql
EXEC google.aiplatform.models.upload 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"model": "{{ model }}", 
"modelId": "{{ modelId }}", 
"parentModel": "{{ parentModel }}", 
"serviceAccount": "{{ serviceAccount }}"
}'
;
```
</TabItem>
</Tabs>
