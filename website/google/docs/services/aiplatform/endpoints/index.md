--- 
title: endpoints
hide_title: false
hide_table_of_contents: false
keywords:
  - endpoints
  - aiplatform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the endpoints resource in the google aiplatform service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>endpoints</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="endpoints" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.aiplatform.endpoints" /></td></tr>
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
    <td>Identifier. The resource name of the Endpoint.</td>
</tr>
<tr>
    <td><CopyableCode code="clientConnectionConfig" /></td>
    <td><code>object</code></td>
    <td>Configurations that are applied to the endpoint for online prediction. (id: GoogleCloudAiplatformV1ClientConnectionConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this Endpoint was created.</td>
</tr>
<tr>
    <td><CopyableCode code="dedicatedEndpointDns" /></td>
    <td><code>string</code></td>
    <td>Output only. DNS of the dedicated endpoint. Will only be populated if dedicated_endpoint_enabled is true. Depending on the features enabled, uid might be a random number or a string. For example, if fast_tryout is enabled, uid will be fasttryout. Format: `https://&#123;endpoint_id&#125;.&#123;region&#125;-&#123;uid&#125;.prediction.vertexai.goog`.</td>
</tr>
<tr>
    <td><CopyableCode code="dedicatedEndpointEnabled" /></td>
    <td><code>boolean</code></td>
    <td>If true, the endpoint will be exposed through a dedicated DNS [Endpoint.dedicated_endpoint_dns]. Your request to the dedicated DNS will be isolated from other users' traffic and will have better performance and reliability. Note: Once you enabled dedicated endpoint, you won't be able to send request to the shared DNS &#123;region&#125;-aiplatform.googleapis.com. The limitation will be removed soon.</td>
</tr>
<tr>
    <td><CopyableCode code="deployedModels" /></td>
    <td><code>array</code></td>
    <td>Output only. The models deployed in this Endpoint. To add or remove DeployedModels use EndpointService.DeployModel and EndpointService.UndeployModel respectively.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>The description of the Endpoint.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The display name of the Endpoint. The name can be up to 128 characters long and can consist of any UTF-8 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="enablePrivateServiceConnect" /></td>
    <td><code>boolean</code></td>
    <td>Deprecated: If true, expose the Endpoint via private service connect. Only one of the fields, network or enable_private_service_connect, can be set.</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionSpec" /></td>
    <td><code>object</code></td>
    <td>Customer-managed encryption key spec for an Endpoint. If set, this Endpoint and all sub-resources of this Endpoint will be secured by this key. (id: GoogleCloudAiplatformV1EncryptionSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Used to perform consistent read-modify-write updates. If not set, a blind "overwrite" update happens.</td>
</tr>
<tr>
    <td><CopyableCode code="gdcConfig" /></td>
    <td><code>object</code></td>
    <td>Configures the Google Distributed Cloud (GDC) environment for online prediction. Only set this field when the Endpoint is to be deployed in a GDC environment. (id: GoogleCloudAiplatformV1GdcConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="genAiAdvancedFeaturesConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for GenAiAdvancedFeatures. If the endpoint is serving GenAI models, advanced features like native RAG integration can be configured. Currently, only Model Garden models are supported. (id: GoogleCloudAiplatformV1GenAiAdvancedFeaturesConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>The labels with user-defined metadata to organize your Endpoints. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. See https://goo.gl/xmQnxf for more information and examples of labels.</td>
</tr>
<tr>
    <td><CopyableCode code="modelDeploymentMonitoringJob" /></td>
    <td><code>string</code></td>
    <td>Output only. Resource name of the Model Monitoring job associated with this Endpoint if monitoring is enabled by JobService.CreateModelDeploymentMonitoringJob. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/modelDeploymentMonitoringJobs/&#123;model_deployment_monitoring_job&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>Optional. The full name of the Google Compute Engine [network](https://cloud.google.com//compute/docs/networks-and-firewalls#networks) to which the Endpoint should be peered. Private services access must already be configured for the network. If left unspecified, the Endpoint is not peered with any network. Only one of the fields, network or enable_private_service_connect, can be set. [Format](https://cloud.google.com/compute/docs/reference/rest/v1/networks/insert): `projects/&#123;project&#125;/global/networks/&#123;network&#125;`. Where `&#123;project&#125;` is a project number, as in `12345`, and `&#123;network&#125;` is network name.</td>
</tr>
<tr>
    <td><CopyableCode code="predictRequestResponseLoggingConfig" /></td>
    <td><code>object</code></td>
    <td>Configures the request-response logging for online prediction. (id: GoogleCloudAiplatformV1PredictRequestResponseLoggingConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="privateServiceConnectConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for private service connect. network and private_service_connect_config are mutually exclusive. (id: GoogleCloudAiplatformV1PrivateServiceConnectConfig)</td>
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
    <td><CopyableCode code="trafficSplit" /></td>
    <td><code>object</code></td>
    <td>A map from a DeployedModel's ID to the percentage of this Endpoint's traffic that should be forwarded to that DeployedModel. If a DeployedModel's ID is not listed in this map, then it receives no traffic. The traffic percentage values must add up to 100, or map must be empty if the Endpoint is to not accept any traffic at a moment.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this Endpoint was last updated.</td>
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
    <td>Identifier. The resource name of the Endpoint.</td>
</tr>
<tr>
    <td><CopyableCode code="clientConnectionConfig" /></td>
    <td><code>object</code></td>
    <td>Configurations that are applied to the endpoint for online prediction. (id: GoogleCloudAiplatformV1ClientConnectionConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this Endpoint was created.</td>
</tr>
<tr>
    <td><CopyableCode code="dedicatedEndpointDns" /></td>
    <td><code>string</code></td>
    <td>Output only. DNS of the dedicated endpoint. Will only be populated if dedicated_endpoint_enabled is true. Depending on the features enabled, uid might be a random number or a string. For example, if fast_tryout is enabled, uid will be fasttryout. Format: `https://&#123;endpoint_id&#125;.&#123;region&#125;-&#123;uid&#125;.prediction.vertexai.goog`.</td>
</tr>
<tr>
    <td><CopyableCode code="dedicatedEndpointEnabled" /></td>
    <td><code>boolean</code></td>
    <td>If true, the endpoint will be exposed through a dedicated DNS [Endpoint.dedicated_endpoint_dns]. Your request to the dedicated DNS will be isolated from other users' traffic and will have better performance and reliability. Note: Once you enabled dedicated endpoint, you won't be able to send request to the shared DNS &#123;region&#125;-aiplatform.googleapis.com. The limitation will be removed soon.</td>
</tr>
<tr>
    <td><CopyableCode code="deployedModels" /></td>
    <td><code>array</code></td>
    <td>Output only. The models deployed in this Endpoint. To add or remove DeployedModels use EndpointService.DeployModel and EndpointService.UndeployModel respectively.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>The description of the Endpoint.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The display name of the Endpoint. The name can be up to 128 characters long and can consist of any UTF-8 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="enablePrivateServiceConnect" /></td>
    <td><code>boolean</code></td>
    <td>Deprecated: If true, expose the Endpoint via private service connect. Only one of the fields, network or enable_private_service_connect, can be set.</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionSpec" /></td>
    <td><code>object</code></td>
    <td>Customer-managed encryption key spec for an Endpoint. If set, this Endpoint and all sub-resources of this Endpoint will be secured by this key. (id: GoogleCloudAiplatformV1EncryptionSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Used to perform consistent read-modify-write updates. If not set, a blind "overwrite" update happens.</td>
</tr>
<tr>
    <td><CopyableCode code="gdcConfig" /></td>
    <td><code>object</code></td>
    <td>Configures the Google Distributed Cloud (GDC) environment for online prediction. Only set this field when the Endpoint is to be deployed in a GDC environment. (id: GoogleCloudAiplatformV1GdcConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="genAiAdvancedFeaturesConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for GenAiAdvancedFeatures. If the endpoint is serving GenAI models, advanced features like native RAG integration can be configured. Currently, only Model Garden models are supported. (id: GoogleCloudAiplatformV1GenAiAdvancedFeaturesConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>The labels with user-defined metadata to organize your Endpoints. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. See https://goo.gl/xmQnxf for more information and examples of labels.</td>
</tr>
<tr>
    <td><CopyableCode code="modelDeploymentMonitoringJob" /></td>
    <td><code>string</code></td>
    <td>Output only. Resource name of the Model Monitoring job associated with this Endpoint if monitoring is enabled by JobService.CreateModelDeploymentMonitoringJob. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/modelDeploymentMonitoringJobs/&#123;model_deployment_monitoring_job&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>Optional. The full name of the Google Compute Engine [network](https://cloud.google.com//compute/docs/networks-and-firewalls#networks) to which the Endpoint should be peered. Private services access must already be configured for the network. If left unspecified, the Endpoint is not peered with any network. Only one of the fields, network or enable_private_service_connect, can be set. [Format](https://cloud.google.com/compute/docs/reference/rest/v1/networks/insert): `projects/&#123;project&#125;/global/networks/&#123;network&#125;`. Where `&#123;project&#125;` is a project number, as in `12345`, and `&#123;network&#125;` is network name.</td>
</tr>
<tr>
    <td><CopyableCode code="predictRequestResponseLoggingConfig" /></td>
    <td><code>object</code></td>
    <td>Configures the request-response logging for online prediction. (id: GoogleCloudAiplatformV1PredictRequestResponseLoggingConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="privateServiceConnectConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for private service connect. network and private_service_connect_config are mutually exclusive. (id: GoogleCloudAiplatformV1PrivateServiceConnectConfig)</td>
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
    <td><CopyableCode code="trafficSplit" /></td>
    <td><code>object</code></td>
    <td>A map from a DeployedModel's ID to the percentage of this Endpoint's traffic that should be forwarded to that DeployedModel. If a DeployedModel's ID is not listed in this map, then it receives no traffic. The traffic percentage values must add up to 100, or map must be empty if the Endpoint is to not accept any traffic at a moment.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this Endpoint was last updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-endpoints_id"><code>endpoints_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets an Endpoint.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-gdc_zone"><code>gdc_zone</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-read_mask"><code>read_mask</code></a></td>
    <td>Lists Endpoints in a Location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-endpoint_id"><code>endpoint_id</code></a></td>
    <td>Creates an Endpoint.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-endpoints_id"><code>endpoints_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates an Endpoint.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-endpoints_id"><code>endpoints_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes an Endpoint.</td>
</tr>
<tr>
    <td><a href="#compute_tokens"><CopyableCode code="compute_tokens" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-endpointsId"><code>endpointsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Return a list of tokens based on the input text.</td>
</tr>
<tr>
    <td><a href="#count_tokens"><CopyableCode code="count_tokens" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-endpointsId"><code>endpointsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Perform a token counting.</td>
</tr>
<tr>
    <td><a href="#deploy_model"><CopyableCode code="deploy_model" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-endpointsId"><code>endpointsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deploys a Model into this Endpoint, creating a DeployedModel within it.</td>
</tr>
<tr>
    <td><a href="#direct_predict"><CopyableCode code="direct_predict" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-endpointsId"><code>endpointsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Perform an unary online prediction request to a gRPC model server for Vertex first-party products and frameworks.</td>
</tr>
<tr>
    <td><a href="#direct_raw_predict"><CopyableCode code="direct_raw_predict" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-endpointsId"><code>endpointsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Perform an unary online prediction request to a gRPC model server for custom containers.</td>
</tr>
<tr>
    <td><a href="#endpoints_compute_tokens"><CopyableCode code="endpoints_compute_tokens" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-endpointsId"><code>endpointsId</code></a></td>
    <td></td>
    <td>Return a list of tokens based on the input text.</td>
</tr>
<tr>
    <td><a href="#endpoints_count_tokens"><CopyableCode code="endpoints_count_tokens" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-endpointsId"><code>endpointsId</code></a></td>
    <td></td>
    <td>Perform a token counting.</td>
</tr>
<tr>
    <td><a href="#endpoints_generate_content"><CopyableCode code="endpoints_generate_content" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-endpointsId"><code>endpointsId</code></a></td>
    <td></td>
    <td>Generate content with multimodal inputs.</td>
</tr>
<tr>
    <td><a href="#endpoints_predict"><CopyableCode code="endpoints_predict" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-endpointsId"><code>endpointsId</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#endpoints_predict_long_running"><CopyableCode code="endpoints_predict_long_running" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-endpointsId"><code>endpointsId</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#endpoints_stream_generate_content"><CopyableCode code="endpoints_stream_generate_content" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-endpointsId"><code>endpointsId</code></a></td>
    <td></td>
    <td>Generate content with multimodal inputs with streaming support.</td>
</tr>
<tr>
    <td><a href="#explain"><CopyableCode code="explain" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-endpointsId"><code>endpointsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Perform an online explanation. If deployed_model_id is specified, the corresponding DeployModel must have explanation_spec populated. If deployed_model_id is not specified, all DeployedModels must have explanation_spec populated.</td>
</tr>
<tr>
    <td><a href="#fetch_predict_operation"><CopyableCode code="fetch_predict_operation" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-endpointsId"><code>endpointsId</code></a></td>
    <td></td>
    <td>Fetch an asynchronous online prediction operation.</td>
</tr>
<tr>
    <td><a href="#generate_content"><CopyableCode code="generate_content" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-endpointsId"><code>endpointsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Generate content with multimodal inputs.</td>
</tr>
<tr>
    <td><a href="#mutate_deployed_model"><CopyableCode code="mutate_deployed_model" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-endpointsId"><code>endpointsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Updates an existing deployed model. Updatable fields include `min_replica_count`, `max_replica_count`, `required_replica_count`, `autoscaling_metric_specs`, `disable_container_logging` (v1 only), and `enable_container_logging` (v1beta1 only).</td>
</tr>
<tr>
    <td><a href="#predict"><CopyableCode code="predict" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-endpointsId"><code>endpointsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#predict_long_running"><CopyableCode code="predict_long_running" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-endpointsId"><code>endpointsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#raw_predict"><CopyableCode code="raw_predict" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-endpointsId"><code>endpointsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Perform an online prediction with an arbitrary HTTP payload. The response includes the following HTTP headers: * `X-Vertex-AI-Endpoint-Id`: ID of the Endpoint that served this prediction. * `X-Vertex-AI-Deployed-Model-Id`: ID of the Endpoint's DeployedModel that served this prediction.</td>
</tr>
<tr>
    <td><a href="#server_streaming_predict"><CopyableCode code="server_streaming_predict" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-endpointsId"><code>endpointsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Perform a server-side streaming online prediction request for Vertex LLM streaming.</td>
</tr>
<tr>
    <td><a href="#stream_generate_content"><CopyableCode code="stream_generate_content" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-endpointsId"><code>endpointsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Generate content with multimodal inputs with streaming support.</td>
</tr>
<tr>
    <td><a href="#stream_raw_predict"><CopyableCode code="stream_raw_predict" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-endpointsId"><code>endpointsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Perform a streaming online prediction with an arbitrary HTTP payload.</td>
</tr>
<tr>
    <td><a href="#undeploy_model"><CopyableCode code="undeploy_model" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-endpointsId"><code>endpointsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Undeploys a Model from an Endpoint, removing a DeployedModel from it, and freeing all resources it's using.</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-endpointsId"><code>endpointsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Updates an Endpoint with a long running operation.</td>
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
<tr id="parameter-endpointsId">
    <td><CopyableCode code="endpointsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-endpoints_id">
    <td><CopyableCode code="endpoints_id" /></td>
    <td><code>string</code></td>
    <td> (wire: endpointsId)</td>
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
<tr id="parameter-endpoint_id">
    <td><CopyableCode code="endpoint_id" /></td>
    <td><code>string</code></td>
    <td> (wire: endpointId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-gdc_zone">
    <td><CopyableCode code="gdc_zone" /></td>
    <td><code>string</code></td>
    <td> (wire: gdcZone)</td>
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

Gets an Endpoint.

```sql
SELECT
name,
clientConnectionConfig,
createTime,
dedicatedEndpointDns,
dedicatedEndpointEnabled,
deployedModels,
description,
displayName,
enablePrivateServiceConnect,
encryptionSpec,
etag,
gdcConfig,
genAiAdvancedFeaturesConfig,
labels,
modelDeploymentMonitoringJob,
network,
predictRequestResponseLoggingConfig,
privateServiceConnectConfig,
satisfiesPzi,
satisfiesPzs,
trafficSplit,
updateTime
FROM google.aiplatform.endpoints
WHERE locations_id = '{{ locations_id }}' -- required
AND endpoints_id = '{{ endpoints_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists Endpoints in a Location.

```sql
SELECT
name,
clientConnectionConfig,
createTime,
dedicatedEndpointDns,
dedicatedEndpointEnabled,
deployedModels,
description,
displayName,
enablePrivateServiceConnect,
encryptionSpec,
etag,
gdcConfig,
genAiAdvancedFeaturesConfig,
labels,
modelDeploymentMonitoringJob,
network,
predictRequestResponseLoggingConfig,
privateServiceConnectConfig,
satisfiesPzi,
satisfiesPzs,
trafficSplit,
updateTime
FROM google.aiplatform.endpoints
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND gdc_zone = '{{ gdc_zone }}'
AND order_by = '{{ order_by }}'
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

Creates an Endpoint.

```sql
INSERT INTO google.aiplatform.endpoints (
data__clientConnectionConfig,
data__dedicatedEndpointEnabled,
data__description,
data__displayName,
data__enablePrivateServiceConnect,
data__encryptionSpec,
data__etag,
data__gdcConfig,
data__genAiAdvancedFeaturesConfig,
data__labels,
data__name,
data__network,
data__predictRequestResponseLoggingConfig,
data__privateServiceConnectConfig,
data__trafficSplit,
locations_id,
projectsId,
endpoint_id
)
SELECT 
'{{ clientConnectionConfig }}',
{{ dedicatedEndpointEnabled }},
'{{ description }}',
'{{ displayName }}',
{{ enablePrivateServiceConnect }},
'{{ encryptionSpec }}',
'{{ etag }}',
'{{ gdcConfig }}',
'{{ genAiAdvancedFeaturesConfig }}',
'{{ labels }}',
'{{ name }}',
'{{ network }}',
'{{ predictRequestResponseLoggingConfig }}',
'{{ privateServiceConnectConfig }}',
'{{ trafficSplit }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ endpoint_id }}'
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
- name: endpoints
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the endpoints resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the endpoints resource.
    - name: clientConnectionConfig
      description: |
        Configurations that are applied to the endpoint for online prediction.
      value:
        inferenceTimeout: "{{ inferenceTimeout }}"
    - name: dedicatedEndpointEnabled
      value: {{ dedicatedEndpointEnabled }}
      description: |
        If true, the endpoint will be exposed through a dedicated DNS [Endpoint.dedicated_endpoint_dns]. Your request to the dedicated DNS will be isolated from other users' traffic and will have better performance and reliability. Note: Once you enabled dedicated endpoint, you won't be able to send request to the shared DNS {region}-aiplatform.googleapis.com. The limitation will be removed soon.
    - name: description
      value: "{{ description }}"
      description: |
        The description of the Endpoint.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Required. The display name of the Endpoint. The name can be up to 128 characters long and can consist of any UTF-8 characters.
    - name: enablePrivateServiceConnect
      value: {{ enablePrivateServiceConnect }}
      description: |
        Deprecated: If true, expose the Endpoint via private service connect. Only one of the fields, network or enable_private_service_connect, can be set.
    - name: encryptionSpec
      description: |
        Customer-managed encryption key spec for an Endpoint. If set, this Endpoint and all sub-resources of this Endpoint will be secured by this key.
      value:
        kmsKeyName: "{{ kmsKeyName }}"
    - name: etag
      value: "{{ etag }}"
      description: |
        Used to perform consistent read-modify-write updates. If not set, a blind "overwrite" update happens.
    - name: gdcConfig
      description: |
        Configures the Google Distributed Cloud (GDC) environment for online prediction. Only set this field when the Endpoint is to be deployed in a GDC environment.
      value:
        zone: "{{ zone }}"
    - name: genAiAdvancedFeaturesConfig
      description: |
        Optional. Configuration for GenAiAdvancedFeatures. If the endpoint is serving GenAI models, advanced features like native RAG integration can be configured. Currently, only Model Garden models are supported.
      value:
        ragConfig:
          enableRag: {{ enableRag }}
    - name: labels
      value: "{{ labels }}"
      description: |
        The labels with user-defined metadata to organize your Endpoints. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. See https://goo.gl/xmQnxf for more information and examples of labels.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name of the Endpoint.
    - name: network
      value: "{{ network }}"
      description: |
        Optional. The full name of the Google Compute Engine [network](https://cloud.google.com//compute/docs/networks-and-firewalls#networks) to which the Endpoint should be peered. Private services access must already be configured for the network. If left unspecified, the Endpoint is not peered with any network. Only one of the fields, network or enable_private_service_connect, can be set. [Format](https://cloud.google.com/compute/docs/reference/rest/v1/networks/insert): \`projects/{project}/global/networks/{network}\`. Where \`{project}\` is a project number, as in \`12345\`, and \`{network}\` is network name.
    - name: predictRequestResponseLoggingConfig
      description: |
        Configures the request-response logging for online prediction.
      value:
        bigqueryDestination:
          outputUri: "{{ outputUri }}"
        enabled: {{ enabled }}
        samplingRate: {{ samplingRate }}
    - name: privateServiceConnectConfig
      description: |
        Optional. Configuration for private service connect. network and private_service_connect_config are mutually exclusive.
      value:
        enablePrivateServiceConnect: {{ enablePrivateServiceConnect }}
        projectAllowlist:
          - "{{ projectAllowlist }}"
        pscAutomationConfigs:
          - errorMessage: "{{ errorMessage }}"
            forwardingRule: "{{ forwardingRule }}"
            ipAddress: "{{ ipAddress }}"
            network: "{{ network }}"
            projectId: "{{ projectId }}"
            state: "{{ state }}"
        serviceAttachment: "{{ serviceAttachment }}"
    - name: trafficSplit
      value: "{{ trafficSplit }}"
      description: |
        A map from a DeployedModel's ID to the percentage of this Endpoint's traffic that should be forwarded to that DeployedModel. If a DeployedModel's ID is not listed in this map, then it receives no traffic. The traffic percentage values must add up to 100, or map must be empty if the Endpoint is to not accept any traffic at a moment.
    - name: endpoint_id
      value: "{{ endpoint_id }}"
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

Updates an Endpoint.

```sql
UPDATE google.aiplatform.endpoints
SET 
data__clientConnectionConfig = '{{ clientConnectionConfig }}',
data__dedicatedEndpointEnabled = {{ dedicatedEndpointEnabled }},
data__description = '{{ description }}',
data__displayName = '{{ displayName }}',
data__enablePrivateServiceConnect = {{ enablePrivateServiceConnect }},
data__encryptionSpec = '{{ encryptionSpec }}',
data__etag = '{{ etag }}',
data__gdcConfig = '{{ gdcConfig }}',
data__genAiAdvancedFeaturesConfig = '{{ genAiAdvancedFeaturesConfig }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__network = '{{ network }}',
data__predictRequestResponseLoggingConfig = '{{ predictRequestResponseLoggingConfig }}',
data__privateServiceConnectConfig = '{{ privateServiceConnectConfig }}',
data__trafficSplit = '{{ trafficSplit }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND endpoints_id = '{{ endpoints_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
clientConnectionConfig,
createTime,
dedicatedEndpointDns,
dedicatedEndpointEnabled,
deployedModels,
description,
displayName,
enablePrivateServiceConnect,
encryptionSpec,
etag,
gdcConfig,
genAiAdvancedFeaturesConfig,
labels,
modelDeploymentMonitoringJob,
network,
predictRequestResponseLoggingConfig,
privateServiceConnectConfig,
satisfiesPzi,
satisfiesPzs,
trafficSplit,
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

Deletes an Endpoint.

```sql
DELETE FROM google.aiplatform.endpoints
WHERE locations_id = '{{ locations_id }}' --required
AND endpoints_id = '{{ endpoints_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="compute_tokens"
    values={[
        { label: 'compute_tokens', value: 'compute_tokens' },
        { label: 'count_tokens', value: 'count_tokens' },
        { label: 'deploy_model', value: 'deploy_model' },
        { label: 'direct_predict', value: 'direct_predict' },
        { label: 'direct_raw_predict', value: 'direct_raw_predict' },
        { label: 'endpoints_compute_tokens', value: 'endpoints_compute_tokens' },
        { label: 'endpoints_count_tokens', value: 'endpoints_count_tokens' },
        { label: 'endpoints_generate_content', value: 'endpoints_generate_content' },
        { label: 'endpoints_predict', value: 'endpoints_predict' },
        { label: 'endpoints_predict_long_running', value: 'endpoints_predict_long_running' },
        { label: 'endpoints_stream_generate_content', value: 'endpoints_stream_generate_content' },
        { label: 'explain', value: 'explain' },
        { label: 'fetch_predict_operation', value: 'fetch_predict_operation' },
        { label: 'generate_content', value: 'generate_content' },
        { label: 'mutate_deployed_model', value: 'mutate_deployed_model' },
        { label: 'predict', value: 'predict' },
        { label: 'predict_long_running', value: 'predict_long_running' },
        { label: 'raw_predict', value: 'raw_predict' },
        { label: 'server_streaming_predict', value: 'server_streaming_predict' },
        { label: 'stream_generate_content', value: 'stream_generate_content' },
        { label: 'stream_raw_predict', value: 'stream_raw_predict' },
        { label: 'undeploy_model', value: 'undeploy_model' },
        { label: 'update', value: 'update' }
    ]}
>
<TabItem value="compute_tokens">

Return a list of tokens based on the input text.

```sql
EXEC google.aiplatform.endpoints.compute_tokens 
@locationsId='{{ locationsId }}' --required, 
@endpointsId='{{ endpointsId }}' --required, 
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
<TabItem value="count_tokens">

Perform a token counting.

```sql
EXEC google.aiplatform.endpoints.count_tokens 
@locationsId='{{ locationsId }}' --required, 
@endpointsId='{{ endpointsId }}' --required, 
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
<TabItem value="deploy_model">

Deploys a Model into this Endpoint, creating a DeployedModel within it.

```sql
EXEC google.aiplatform.endpoints.deploy_model 
@locationsId='{{ locationsId }}' --required, 
@endpointsId='{{ endpointsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"deployedModel": "{{ deployedModel }}", 
"trafficSplit": "{{ trafficSplit }}"
}'
;
```
</TabItem>
<TabItem value="direct_predict">

Perform an unary online prediction request to a gRPC model server for Vertex first-party products and frameworks.

```sql
EXEC google.aiplatform.endpoints.direct_predict 
@locationsId='{{ locationsId }}' --required, 
@endpointsId='{{ endpointsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"inputs": "{{ inputs }}", 
"parameters": "{{ parameters }}"
}'
;
```
</TabItem>
<TabItem value="direct_raw_predict">

Perform an unary online prediction request to a gRPC model server for custom containers.

```sql
EXEC google.aiplatform.endpoints.direct_raw_predict 
@locationsId='{{ locationsId }}' --required, 
@endpointsId='{{ endpointsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"input": "{{ input }}", 
"methodName": "{{ methodName }}"
}'
;
```
</TabItem>
<TabItem value="endpoints_compute_tokens">

Return a list of tokens based on the input text.

```sql
EXEC google.aiplatform.endpoints.endpoints_compute_tokens 
@endpointsId='{{ endpointsId }}' --required 
@@json=
'{
"contents": "{{ contents }}", 
"instances": "{{ instances }}", 
"model": "{{ model }}"
}'
;
```
</TabItem>
<TabItem value="endpoints_count_tokens">

Perform a token counting.

```sql
EXEC google.aiplatform.endpoints.endpoints_count_tokens 
@endpointsId='{{ endpointsId }}' --required 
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
<TabItem value="endpoints_generate_content">

Generate content with multimodal inputs.

```sql
EXEC google.aiplatform.endpoints.endpoints_generate_content 
@endpointsId='{{ endpointsId }}' --required 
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
<TabItem value="endpoints_predict">

Successful response

```sql
EXEC google.aiplatform.endpoints.endpoints_predict 
@endpointsId='{{ endpointsId }}' --required 
@@json=
'{
"instances": "{{ instances }}", 
"labels": "{{ labels }}", 
"parameters": "{{ parameters }}"
}'
;
```
</TabItem>
<TabItem value="endpoints_predict_long_running">

Successful response

```sql
EXEC google.aiplatform.endpoints.endpoints_predict_long_running 
@endpointsId='{{ endpointsId }}' --required 
@@json=
'{
"instances": "{{ instances }}", 
"labels": "{{ labels }}", 
"parameters": "{{ parameters }}"
}'
;
```
</TabItem>
<TabItem value="endpoints_stream_generate_content">

Generate content with multimodal inputs with streaming support.

```sql
EXEC google.aiplatform.endpoints.endpoints_stream_generate_content 
@endpointsId='{{ endpointsId }}' --required 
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
<TabItem value="explain">

Perform an online explanation. If deployed_model_id is specified, the corresponding DeployModel must have explanation_spec populated. If deployed_model_id is not specified, all DeployedModels must have explanation_spec populated.

```sql
EXEC google.aiplatform.endpoints.explain 
@locationsId='{{ locationsId }}' --required, 
@endpointsId='{{ endpointsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"deployedModelId": "{{ deployedModelId }}", 
"explanationSpecOverride": "{{ explanationSpecOverride }}", 
"instances": "{{ instances }}", 
"parameters": "{{ parameters }}"
}'
;
```
</TabItem>
<TabItem value="fetch_predict_operation">

Fetch an asynchronous online prediction operation.

```sql
EXEC google.aiplatform.endpoints.fetch_predict_operation 
@endpointsId='{{ endpointsId }}' --required 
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
EXEC google.aiplatform.endpoints.generate_content 
@locationsId='{{ locationsId }}' --required, 
@endpointsId='{{ endpointsId }}' --required, 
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
<TabItem value="mutate_deployed_model">

Updates an existing deployed model. Updatable fields include `min_replica_count`, `max_replica_count`, `required_replica_count`, `autoscaling_metric_specs`, `disable_container_logging` (v1 only), and `enable_container_logging` (v1beta1 only).

```sql
EXEC google.aiplatform.endpoints.mutate_deployed_model 
@locationsId='{{ locationsId }}' --required, 
@endpointsId='{{ endpointsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"deployedModel": "{{ deployedModel }}", 
"updateMask": "{{ updateMask }}"
}'
;
```
</TabItem>
<TabItem value="predict">

Successful response

```sql
EXEC google.aiplatform.endpoints.predict 
@locationsId='{{ locationsId }}' --required, 
@endpointsId='{{ endpointsId }}' --required, 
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
EXEC google.aiplatform.endpoints.predict_long_running 
@locationsId='{{ locationsId }}' --required, 
@endpointsId='{{ endpointsId }}' --required, 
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
<TabItem value="raw_predict">

Perform an online prediction with an arbitrary HTTP payload. The response includes the following HTTP headers: * `X-Vertex-AI-Endpoint-Id`: ID of the Endpoint that served this prediction. * `X-Vertex-AI-Deployed-Model-Id`: ID of the Endpoint's DeployedModel that served this prediction.

```sql
EXEC google.aiplatform.endpoints.raw_predict 
@locationsId='{{ locationsId }}' --required, 
@endpointsId='{{ endpointsId }}' --required, 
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
EXEC google.aiplatform.endpoints.server_streaming_predict 
@locationsId='{{ locationsId }}' --required, 
@endpointsId='{{ endpointsId }}' --required, 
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
EXEC google.aiplatform.endpoints.stream_generate_content 
@locationsId='{{ locationsId }}' --required, 
@endpointsId='{{ endpointsId }}' --required, 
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
EXEC google.aiplatform.endpoints.stream_raw_predict 
@locationsId='{{ locationsId }}' --required, 
@endpointsId='{{ endpointsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"httpBody": "{{ httpBody }}"
}'
;
```
</TabItem>
<TabItem value="undeploy_model">

Undeploys a Model from an Endpoint, removing a DeployedModel from it, and freeing all resources it's using.

```sql
EXEC google.aiplatform.endpoints.undeploy_model 
@locationsId='{{ locationsId }}' --required, 
@endpointsId='{{ endpointsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"deployedModelId": "{{ deployedModelId }}", 
"trafficSplit": "{{ trafficSplit }}"
}'
;
```
</TabItem>
<TabItem value="update">

Updates an Endpoint with a long running operation.

```sql
EXEC google.aiplatform.endpoints.update 
@locationsId='{{ locationsId }}' --required, 
@endpointsId='{{ endpointsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"endpoint": "{{ endpoint }}"
}'
;
```
</TabItem>
</Tabs>
