--- 
title: services
hide_title: false
hide_table_of_contents: false
keywords:
  - services
  - run
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the services resource in the google run service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>services</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="services" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.run.services" /></td></tr>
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
    <td>Identifier. The fully qualified name of this Service. In CreateServiceRequest, this field is ignored, and instead composed from CreateServiceRequest.parent and CreateServiceRequest.service_id. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/services/&#123;service_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Optional. Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects. Cloud Run API v2 does not support annotations with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected in new resources. All system annotations in v1 now have a corresponding field in v2 Service. This field follows Kubernetes annotations' namespacing, limits, and rules.</td>
</tr>
<tr>
    <td><CopyableCode code="binaryAuthorization" /></td>
    <td><code>object</code></td>
    <td>Optional. Settings for the Binary Authorization feature. (id: GoogleCloudRunV2BinaryAuthorization)</td>
</tr>
<tr>
    <td><CopyableCode code="buildConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for building a Cloud Run function. (id: GoogleCloudRunV2BuildConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="client" /></td>
    <td><code>string</code></td>
    <td>Arbitrary identifier for the API client.</td>
</tr>
<tr>
    <td><CopyableCode code="clientVersion" /></td>
    <td><code>string</code></td>
    <td>Arbitrary version identifier for the API client.</td>
</tr>
<tr>
    <td><CopyableCode code="conditions" /></td>
    <td><code>array</code></td>
    <td>Output only. The Conditions of all other associated sub-resources. They contain additional diagnostics information in case the Service does not reach its Serving state. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation time.</td>
</tr>
<tr>
    <td><CopyableCode code="creator" /></td>
    <td><code>string</code></td>
    <td>Output only. Email address of the authenticated creator.</td>
</tr>
<tr>
    <td><CopyableCode code="customAudiences" /></td>
    <td><code>array</code></td>
    <td>One or more custom audiences that you want this service to support. Specify each custom audience as the full URL in a string. The custom audiences are encoded in the token and used to authenticate requests. For more information, see https://cloud.google.com/run/docs/configuring/custom-audiences.</td>
</tr>
<tr>
    <td><CopyableCode code="defaultUriDisabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Disables public resolution of the default URI of this service.</td>
</tr>
<tr>
    <td><CopyableCode code="deleteTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The deletion time. It is only populated as a response to a Delete request.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>User-provided description of the Service. This field currently has a 512-character limit.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. For a deleted resource, the time after which it will be permanently deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="functionalType" /></td>
    <td><code>string</code></td>
    <td>Optional. The functional type of the Service. (FUNCTIONAL_TYPE_UNSPECIFIED, FUNCTIONAL_TYPE_AGENT, FUNCTIONAL_TYPE_MCP_SERVER)</td>
</tr>
<tr>
    <td><CopyableCode code="generation" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. A number that monotonically increases every time the user modifies the desired state. Please note that unlike v1, this is an int64 value. As with most Google APIs, its JSON representation will be a `string` instead of an `integer`.</td>
</tr>
<tr>
    <td><CopyableCode code="iapEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. IAP settings on the Service.</td>
</tr>
<tr>
    <td><CopyableCode code="ingress" /></td>
    <td><code>string</code></td>
    <td>Optional. Provides the ingress settings for this Service. On output, returns the currently observed ingress settings, or INGRESS_TRAFFIC_UNSPECIFIED if no revision is active. (INGRESS_TRAFFIC_UNSPECIFIED, INGRESS_TRAFFIC_ALL, INGRESS_TRAFFIC_INTERNAL_ONLY, INGRESS_TRAFFIC_INTERNAL_LOAD_BALANCER, INGRESS_TRAFFIC_NONE)</td>
</tr>
<tr>
    <td><CopyableCode code="invokerIamDisabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Disables IAM permission check for run.routes.invoke for callers of this service. For more information, visit https://cloud.google.com/run/docs/securing/managing-access#invoker_check.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels. Cloud Run API v2 does not support labels with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system labels in v1 now have a corresponding field in v2 Service.</td>
</tr>
<tr>
    <td><CopyableCode code="lastModifier" /></td>
    <td><code>string</code></td>
    <td>Output only. Email address of the last authenticated modifier.</td>
</tr>
<tr>
    <td><CopyableCode code="latestCreatedRevision" /></td>
    <td><code>string</code></td>
    <td>Output only. Name of the last created revision. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.</td>
</tr>
<tr>
    <td><CopyableCode code="latestReadyRevision" /></td>
    <td><code>string</code></td>
    <td>Output only. Name of the latest revision that is serving traffic. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.</td>
</tr>
<tr>
    <td><CopyableCode code="launchStage" /></td>
    <td><code>string</code></td>
    <td>Optional. The launch stage as defined by [Google Cloud Platform Launch Stages](https://cloud.google.com/terms/launch-stages). Cloud Run supports `ALPHA`, `BETA`, and `GA`. If no value is specified, GA is assumed. Set the launch stage to a preview stage on input to allow use of preview features in that stage. On read (or output), describes whether the resource uses preview features. For example, if ALPHA is provided as input, but only BETA and GA-level features are used, this field will be BETA on output. (LAUNCH_STAGE_UNSPECIFIED, UNIMPLEMENTED, PRELAUNCH, EARLY_ACCESS, ALPHA, BETA, GA, DEPRECATED)</td>
</tr>
<tr>
    <td><CopyableCode code="multiRegionSettings" /></td>
    <td><code>object</code></td>
    <td>Optional. Settings for multi-region deployment. (id: GoogleCloudRunV2MultiRegionSettings)</td>
</tr>
<tr>
    <td><CopyableCode code="observedGeneration" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The generation of this Service currently serving traffic. See comments in `reconciling` for additional information on reconciliation process in Cloud Run. Please note that unlike v1, this is an int64 value. As with most Google APIs, its JSON representation will be a `string` instead of an `integer`.</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Returns true if the Service is currently being acted upon by the system to bring it into the desired state. When a new Service is created, or an existing one is updated, Cloud Run will asynchronously perform all necessary steps to bring the Service to the desired serving state. This process is called reconciliation. While reconciliation is in process, `observed_generation`, `latest_ready_revision`, `traffic_statuses`, and `uri` will have transient values that might mismatch the intended state: Once reconciliation is over (and this field is false), there are two possible outcomes: reconciliation succeeded and the serving state matches the Service, or there was an error, and reconciliation failed. This state can be found in `terminal_condition.state`. If reconciliation succeeded, the following fields will match: `traffic` and `traffic_statuses`, `observed_generation` and `generation`, `latest_ready_revision` and `latest_created_revision`. If reconciliation failed, `traffic_statuses`, `observed_generation`, and `latest_ready_revision` will have the state of the last serving revision, or empty for newly created Services. Additional information on the failure can be found in `terminal_condition` and `conditions`.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="scaling" /></td>
    <td><code>object</code></td>
    <td>Optional. Specifies service-level scaling settings (id: GoogleCloudRunV2ServiceScaling)</td>
</tr>
<tr>
    <td><CopyableCode code="sshEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Enables SSH access to the Service.</td>
</tr>
<tr>
    <td><CopyableCode code="template" /></td>
    <td><code>object</code></td>
    <td>Required. The template used to create revisions for this Service. (id: GoogleCloudRunV2RevisionTemplate)</td>
</tr>
<tr>
    <td><CopyableCode code="terminalCondition" /></td>
    <td><code>object</code></td>
    <td>Defines a status condition for a resource. (id: GoogleCloudRunV2Condition)</td>
</tr>
<tr>
    <td><CopyableCode code="threatDetectionEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Output only. True if Cloud Run Threat Detection monitoring is enabled for the parent project of this Service.</td>
</tr>
<tr>
    <td><CopyableCode code="traffic" /></td>
    <td><code>array</code></td>
    <td>Optional. Specifies how to distribute traffic over a collection of Revisions belonging to the Service. If traffic is empty or not provided, defaults to 100% traffic to the latest `Ready` Revision.</td>
</tr>
<tr>
    <td><CopyableCode code="trafficStatuses" /></td>
    <td><code>array</code></td>
    <td>Output only. Detailed status information for corresponding traffic targets. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. Server assigned unique identifier for the trigger. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last-modified time.</td>
</tr>
<tr>
    <td><CopyableCode code="uri" /></td>
    <td><code>string</code></td>
    <td>Output only. The main URI in which this Service is serving traffic.</td>
</tr>
<tr>
    <td><CopyableCode code="urls" /></td>
    <td><code>array</code></td>
    <td>Output only. All URLs serving traffic for this Service.</td>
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
    <td>Identifier. The fully qualified name of this Service. In CreateServiceRequest, this field is ignored, and instead composed from CreateServiceRequest.parent and CreateServiceRequest.service_id. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/services/&#123;service_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Optional. Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects. Cloud Run API v2 does not support annotations with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected in new resources. All system annotations in v1 now have a corresponding field in v2 Service. This field follows Kubernetes annotations' namespacing, limits, and rules.</td>
</tr>
<tr>
    <td><CopyableCode code="binaryAuthorization" /></td>
    <td><code>object</code></td>
    <td>Optional. Settings for the Binary Authorization feature. (id: GoogleCloudRunV2BinaryAuthorization)</td>
</tr>
<tr>
    <td><CopyableCode code="buildConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for building a Cloud Run function. (id: GoogleCloudRunV2BuildConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="client" /></td>
    <td><code>string</code></td>
    <td>Arbitrary identifier for the API client.</td>
</tr>
<tr>
    <td><CopyableCode code="clientVersion" /></td>
    <td><code>string</code></td>
    <td>Arbitrary version identifier for the API client.</td>
</tr>
<tr>
    <td><CopyableCode code="conditions" /></td>
    <td><code>array</code></td>
    <td>Output only. The Conditions of all other associated sub-resources. They contain additional diagnostics information in case the Service does not reach its Serving state. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation time.</td>
</tr>
<tr>
    <td><CopyableCode code="creator" /></td>
    <td><code>string</code></td>
    <td>Output only. Email address of the authenticated creator.</td>
</tr>
<tr>
    <td><CopyableCode code="customAudiences" /></td>
    <td><code>array</code></td>
    <td>One or more custom audiences that you want this service to support. Specify each custom audience as the full URL in a string. The custom audiences are encoded in the token and used to authenticate requests. For more information, see https://cloud.google.com/run/docs/configuring/custom-audiences.</td>
</tr>
<tr>
    <td><CopyableCode code="defaultUriDisabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Disables public resolution of the default URI of this service.</td>
</tr>
<tr>
    <td><CopyableCode code="deleteTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The deletion time. It is only populated as a response to a Delete request.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>User-provided description of the Service. This field currently has a 512-character limit.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. For a deleted resource, the time after which it will be permanently deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="functionalType" /></td>
    <td><code>string</code></td>
    <td>Optional. The functional type of the Service. (FUNCTIONAL_TYPE_UNSPECIFIED, FUNCTIONAL_TYPE_AGENT, FUNCTIONAL_TYPE_MCP_SERVER)</td>
</tr>
<tr>
    <td><CopyableCode code="generation" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. A number that monotonically increases every time the user modifies the desired state. Please note that unlike v1, this is an int64 value. As with most Google APIs, its JSON representation will be a `string` instead of an `integer`.</td>
</tr>
<tr>
    <td><CopyableCode code="iapEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. IAP settings on the Service.</td>
</tr>
<tr>
    <td><CopyableCode code="ingress" /></td>
    <td><code>string</code></td>
    <td>Optional. Provides the ingress settings for this Service. On output, returns the currently observed ingress settings, or INGRESS_TRAFFIC_UNSPECIFIED if no revision is active. (INGRESS_TRAFFIC_UNSPECIFIED, INGRESS_TRAFFIC_ALL, INGRESS_TRAFFIC_INTERNAL_ONLY, INGRESS_TRAFFIC_INTERNAL_LOAD_BALANCER, INGRESS_TRAFFIC_NONE)</td>
</tr>
<tr>
    <td><CopyableCode code="invokerIamDisabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Disables IAM permission check for run.routes.invoke for callers of this service. For more information, visit https://cloud.google.com/run/docs/securing/managing-access#invoker_check.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels. Cloud Run API v2 does not support labels with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system labels in v1 now have a corresponding field in v2 Service.</td>
</tr>
<tr>
    <td><CopyableCode code="lastModifier" /></td>
    <td><code>string</code></td>
    <td>Output only. Email address of the last authenticated modifier.</td>
</tr>
<tr>
    <td><CopyableCode code="latestCreatedRevision" /></td>
    <td><code>string</code></td>
    <td>Output only. Name of the last created revision. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.</td>
</tr>
<tr>
    <td><CopyableCode code="latestReadyRevision" /></td>
    <td><code>string</code></td>
    <td>Output only. Name of the latest revision that is serving traffic. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.</td>
</tr>
<tr>
    <td><CopyableCode code="launchStage" /></td>
    <td><code>string</code></td>
    <td>Optional. The launch stage as defined by [Google Cloud Platform Launch Stages](https://cloud.google.com/terms/launch-stages). Cloud Run supports `ALPHA`, `BETA`, and `GA`. If no value is specified, GA is assumed. Set the launch stage to a preview stage on input to allow use of preview features in that stage. On read (or output), describes whether the resource uses preview features. For example, if ALPHA is provided as input, but only BETA and GA-level features are used, this field will be BETA on output. (LAUNCH_STAGE_UNSPECIFIED, UNIMPLEMENTED, PRELAUNCH, EARLY_ACCESS, ALPHA, BETA, GA, DEPRECATED)</td>
</tr>
<tr>
    <td><CopyableCode code="multiRegionSettings" /></td>
    <td><code>object</code></td>
    <td>Optional. Settings for multi-region deployment. (id: GoogleCloudRunV2MultiRegionSettings)</td>
</tr>
<tr>
    <td><CopyableCode code="observedGeneration" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The generation of this Service currently serving traffic. See comments in `reconciling` for additional information on reconciliation process in Cloud Run. Please note that unlike v1, this is an int64 value. As with most Google APIs, its JSON representation will be a `string` instead of an `integer`.</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Returns true if the Service is currently being acted upon by the system to bring it into the desired state. When a new Service is created, or an existing one is updated, Cloud Run will asynchronously perform all necessary steps to bring the Service to the desired serving state. This process is called reconciliation. While reconciliation is in process, `observed_generation`, `latest_ready_revision`, `traffic_statuses`, and `uri` will have transient values that might mismatch the intended state: Once reconciliation is over (and this field is false), there are two possible outcomes: reconciliation succeeded and the serving state matches the Service, or there was an error, and reconciliation failed. This state can be found in `terminal_condition.state`. If reconciliation succeeded, the following fields will match: `traffic` and `traffic_statuses`, `observed_generation` and `generation`, `latest_ready_revision` and `latest_created_revision`. If reconciliation failed, `traffic_statuses`, `observed_generation`, and `latest_ready_revision` will have the state of the last serving revision, or empty for newly created Services. Additional information on the failure can be found in `terminal_condition` and `conditions`.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="scaling" /></td>
    <td><code>object</code></td>
    <td>Optional. Specifies service-level scaling settings (id: GoogleCloudRunV2ServiceScaling)</td>
</tr>
<tr>
    <td><CopyableCode code="sshEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Enables SSH access to the Service.</td>
</tr>
<tr>
    <td><CopyableCode code="template" /></td>
    <td><code>object</code></td>
    <td>Required. The template used to create revisions for this Service. (id: GoogleCloudRunV2RevisionTemplate)</td>
</tr>
<tr>
    <td><CopyableCode code="terminalCondition" /></td>
    <td><code>object</code></td>
    <td>Defines a status condition for a resource. (id: GoogleCloudRunV2Condition)</td>
</tr>
<tr>
    <td><CopyableCode code="threatDetectionEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Output only. True if Cloud Run Threat Detection monitoring is enabled for the parent project of this Service.</td>
</tr>
<tr>
    <td><CopyableCode code="traffic" /></td>
    <td><code>array</code></td>
    <td>Optional. Specifies how to distribute traffic over a collection of Revisions belonging to the Service. If traffic is empty or not provided, defaults to 100% traffic to the latest `Ready` Revision.</td>
</tr>
<tr>
    <td><CopyableCode code="trafficStatuses" /></td>
    <td><code>array</code></td>
    <td>Output only. Detailed status information for corresponding traffic targets. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. Server assigned unique identifier for the trigger. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last-modified time.</td>
</tr>
<tr>
    <td><CopyableCode code="uri" /></td>
    <td><code>string</code></td>
    <td>Output only. The main URI in which this Service is serving traffic.</td>
</tr>
<tr>
    <td><CopyableCode code="urls" /></td>
    <td><code>array</code></td>
    <td>Output only. All URLs serving traffic for this Service.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-services_id"><code>services_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets information about a Service.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-show_deleted"><code>show_deleted</code></a></td>
    <td>Lists Services. Results are sorted by creation time, descending.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-service_id"><code>service_id</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Creates a new Service in a given project and location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-services_id"><code>services_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-allow_missing"><code>allow_missing</code></a>, <a href="#parameter-force_new_revision"><code>force_new_revision</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Updates a Service.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-services_id"><code>services_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-etag"><code>etag</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Deletes a Service. This will cause the Service to stop serving traffic and will delete all revisions.</td>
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
<tr id="parameter-services_id">
    <td><CopyableCode code="services_id" /></td>
    <td><code>string</code></td>
    <td> (wire: servicesId)</td>
</tr>
<tr id="parameter-allow_missing">
    <td><CopyableCode code="allow_missing" /></td>
    <td><code>boolean</code></td>
    <td> (wire: allowMissing)</td>
</tr>
<tr id="parameter-etag">
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-force_new_revision">
    <td><CopyableCode code="force_new_revision" /></td>
    <td><code>boolean</code></td>
    <td> (wire: forceNewRevision)</td>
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
<tr id="parameter-service_id">
    <td><CopyableCode code="service_id" /></td>
    <td><code>string</code></td>
    <td> (wire: serviceId)</td>
</tr>
<tr id="parameter-show_deleted">
    <td><CopyableCode code="show_deleted" /></td>
    <td><code>boolean</code></td>
    <td> (wire: showDeleted)</td>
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
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Gets information about a Service.

```sql
SELECT
name,
annotations,
binaryAuthorization,
buildConfig,
client,
clientVersion,
conditions,
createTime,
creator,
customAudiences,
defaultUriDisabled,
deleteTime,
description,
etag,
expireTime,
functionalType,
generation,
iapEnabled,
ingress,
invokerIamDisabled,
labels,
lastModifier,
latestCreatedRevision,
latestReadyRevision,
launchStage,
multiRegionSettings,
observedGeneration,
reconciling,
satisfiesPzs,
scaling,
sshEnabled,
template,
terminalCondition,
threatDetectionEnabled,
traffic,
trafficStatuses,
uid,
updateTime,
uri,
urls
FROM google.run.services
WHERE locations_id = '{{ locations_id }}' -- required
AND services_id = '{{ services_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists Services. Results are sorted by creation time, descending.

```sql
SELECT
name,
annotations,
binaryAuthorization,
buildConfig,
client,
clientVersion,
conditions,
createTime,
creator,
customAudiences,
defaultUriDisabled,
deleteTime,
description,
etag,
expireTime,
functionalType,
generation,
iapEnabled,
ingress,
invokerIamDisabled,
labels,
lastModifier,
latestCreatedRevision,
latestReadyRevision,
launchStage,
multiRegionSettings,
observedGeneration,
reconciling,
satisfiesPzs,
scaling,
sshEnabled,
template,
terminalCondition,
threatDetectionEnabled,
traffic,
trafficStatuses,
uid,
updateTime,
uri,
urls
FROM google.run.services
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND show_deleted = '{{ show_deleted }}'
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

Creates a new Service in a given project and location.

```sql
INSERT INTO google.run.services (
data__annotations,
data__binaryAuthorization,
data__buildConfig,
data__client,
data__clientVersion,
data__customAudiences,
data__defaultUriDisabled,
data__description,
data__etag,
data__functionalType,
data__iapEnabled,
data__ingress,
data__invokerIamDisabled,
data__labels,
data__launchStage,
data__multiRegionSettings,
data__name,
data__scaling,
data__sshEnabled,
data__template,
data__traffic,
locations_id,
projectsId,
service_id,
validate_only
)
SELECT 
'{{ annotations }}',
'{{ binaryAuthorization }}',
'{{ buildConfig }}',
'{{ client }}',
'{{ clientVersion }}',
'{{ customAudiences }}',
{{ defaultUriDisabled }},
'{{ description }}',
'{{ etag }}',
'{{ functionalType }}',
{{ iapEnabled }},
'{{ ingress }}',
{{ invokerIamDisabled }},
'{{ labels }}',
'{{ launchStage }}',
'{{ multiRegionSettings }}',
'{{ name }}',
'{{ scaling }}',
{{ sshEnabled }},
'{{ template }}',
'{{ traffic }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ service_id }}',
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
- name: services
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the services resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the services resource.
    - name: annotations
      value: "{{ annotations }}"
      description: |
        Optional. Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects. Cloud Run API v2 does not support annotations with \`run.googleapis.com\`, \`cloud.googleapis.com\`, \`serving.knative.dev\`, or \`autoscaling.knative.dev\` namespaces, and they will be rejected in new resources. All system annotations in v1 now have a corresponding field in v2 Service. This field follows Kubernetes annotations' namespacing, limits, and rules.
    - name: binaryAuthorization
      description: |
        Optional. Settings for the Binary Authorization feature.
      value:
        breakglassJustification: "{{ breakglassJustification }}"
        policy: "{{ policy }}"
        useDefault: {{ useDefault }}
    - name: buildConfig
      description: |
        Optional. Configuration for building a Cloud Run function.
      value:
        baseImage: "{{ baseImage }}"
        enableAutomaticUpdates: {{ enableAutomaticUpdates }}
        environmentVariables: "{{ environmentVariables }}"
        functionTarget: "{{ functionTarget }}"
        imageUri: "{{ imageUri }}"
        name: "{{ name }}"
        serviceAccount: "{{ serviceAccount }}"
        sourceLocation: "{{ sourceLocation }}"
        workerPool: "{{ workerPool }}"
    - name: client
      value: "{{ client }}"
      description: |
        Arbitrary identifier for the API client.
    - name: clientVersion
      value: "{{ clientVersion }}"
      description: |
        Arbitrary version identifier for the API client.
    - name: customAudiences
      value:
        - "{{ customAudiences }}"
      description: |
        One or more custom audiences that you want this service to support. Specify each custom audience as the full URL in a string. The custom audiences are encoded in the token and used to authenticate requests. For more information, see https://cloud.google.com/run/docs/configuring/custom-audiences.
    - name: defaultUriDisabled
      value: {{ defaultUriDisabled }}
      description: |
        Optional. Disables public resolution of the default URI of this service.
    - name: description
      value: "{{ description }}"
      description: |
        User-provided description of the Service. This field currently has a 512-character limit.
    - name: etag
      value: "{{ etag }}"
      description: |
        Optional. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.
    - name: functionalType
      value: "{{ functionalType }}"
      description: |
        Optional. The functional type of the Service.
      valid_values: ['FUNCTIONAL_TYPE_UNSPECIFIED', 'FUNCTIONAL_TYPE_AGENT', 'FUNCTIONAL_TYPE_MCP_SERVER']
    - name: iapEnabled
      value: {{ iapEnabled }}
      description: |
        Optional. IAP settings on the Service.
    - name: ingress
      value: "{{ ingress }}"
      description: |
        Optional. Provides the ingress settings for this Service. On output, returns the currently observed ingress settings, or INGRESS_TRAFFIC_UNSPECIFIED if no revision is active.
      valid_values: ['INGRESS_TRAFFIC_UNSPECIFIED', 'INGRESS_TRAFFIC_ALL', 'INGRESS_TRAFFIC_INTERNAL_ONLY', 'INGRESS_TRAFFIC_INTERNAL_LOAD_BALANCER', 'INGRESS_TRAFFIC_NONE']
    - name: invokerIamDisabled
      value: {{ invokerIamDisabled }}
      description: |
        Optional. Disables IAM permission check for run.routes.invoke for callers of this service. For more information, visit https://cloud.google.com/run/docs/securing/managing-access#invoker_check.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels. Cloud Run API v2 does not support labels with \`run.googleapis.com\`, \`cloud.googleapis.com\`, \`serving.knative.dev\`, or \`autoscaling.knative.dev\` namespaces, and they will be rejected. All system labels in v1 now have a corresponding field in v2 Service.
    - name: launchStage
      value: "{{ launchStage }}"
      description: |
        Optional. The launch stage as defined by [Google Cloud Platform Launch Stages](https://cloud.google.com/terms/launch-stages). Cloud Run supports \`ALPHA\`, \`BETA\`, and \`GA\`. If no value is specified, GA is assumed. Set the launch stage to a preview stage on input to allow use of preview features in that stage. On read (or output), describes whether the resource uses preview features. For example, if ALPHA is provided as input, but only BETA and GA-level features are used, this field will be BETA on output.
      valid_values: ['LAUNCH_STAGE_UNSPECIFIED', 'UNIMPLEMENTED', 'PRELAUNCH', 'EARLY_ACCESS', 'ALPHA', 'BETA', 'GA', 'DEPRECATED']
    - name: multiRegionSettings
      description: |
        Optional. Settings for multi-region deployment.
      value:
        multiRegionId: "{{ multiRegionId }}"
        regions:
          - "{{ regions }}"
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The fully qualified name of this Service. In CreateServiceRequest, this field is ignored, and instead composed from CreateServiceRequest.parent and CreateServiceRequest.service_id. Format: projects/{project}/locations/{location}/services/{service_id}
    - name: scaling
      description: |
        Optional. Specifies service-level scaling settings
      value:
        manualInstanceCount: {{ manualInstanceCount }}
        maxInstanceCount: {{ maxInstanceCount }}
        minInstanceCount: {{ minInstanceCount }}
        scalingMode: "{{ scalingMode }}"
    - name: sshEnabled
      value: {{ sshEnabled }}
      description: |
        Optional. Enables SSH access to the Service.
    - name: template
      description: |
        Required. The template used to create revisions for this Service.
      value:
        ambientNetworking:
          ambientScope: "{{ ambientScope }}"
          enabled: {{ enabled }}
        annotations: "{{ annotations }}"
        client: "{{ client }}"
        clientVersion: "{{ clientVersion }}"
        containers:
          - args: "{{ args }}"
            baseImageUri: "{{ baseImageUri }}"
            buildConfig:
              buildpacksBuild:
                buildBaseImageUri: "{{ buildBaseImageUri }}"
                cacheImageUri: "{{ cacheImageUri }}"
                environmentVariables: "{{ environmentVariables }}"
              dockerBuild: "{{ dockerBuild }}"
              environmentVariables:
                - name: "{{ name }}"
                  value: "{{ value }}"
                  valueSource:
                    secretKeyRef: "{{ secretKeyRef }}"
              imageRepositoryUri: "{{ imageRepositoryUri }}"
              serviceAccount: "{{ serviceAccount }}"
              tags:
                - "{{ tags }}"
              workerConfiguration:
                cloudBuildWorkerConfiguration:
                  machineType: "{{ machineType }}"
                  workerPool: "{{ workerPool }}"
            buildInfo:
              functionTarget: "{{ functionTarget }}"
              sourceLocation: "{{ sourceLocation }}"
            command: "{{ command }}"
            dependsOn: "{{ dependsOn }}"
            env: "{{ env }}"
            image: "{{ image }}"
            livenessProbe:
              failureThreshold: {{ failureThreshold }}
              grpc:
                port: {{ port }}
                service: "{{ service }}"
              httpGet:
                httpHeaders:
                  - name: "{{ name }}"
                    value: "{{ value }}"
                path: "{{ path }}"
                port: {{ port }}
              initialDelaySeconds: {{ initialDelaySeconds }}
              periodSeconds: {{ periodSeconds }}
              tcpSocket:
                port: {{ port }}
              timeoutSeconds: {{ timeoutSeconds }}
            name: "{{ name }}"
            ports: "{{ ports }}"
            readinessProbe:
              failureThreshold: {{ failureThreshold }}
              grpc:
                port: {{ port }}
                service: "{{ service }}"
              httpGet:
                httpHeaders:
                  - name: "{{ name }}"
                    value: "{{ value }}"
                path: "{{ path }}"
                port: {{ port }}
              initialDelaySeconds: {{ initialDelaySeconds }}
              periodSeconds: {{ periodSeconds }}
              tcpSocket:
                port: {{ port }}
              timeoutSeconds: {{ timeoutSeconds }}
            resources:
              cpuIdle: {{ cpuIdle }}
              limits: "{{ limits }}"
              startupCpuBoost: {{ startupCpuBoost }}
            sandboxLauncher: {{ sandboxLauncher }}
            sourceCode:
              cloudStorageSource:
                bucket: "{{ bucket }}"
                generation: "{{ generation }}"
                object: "{{ object }}"
              inlinedSource:
                sources:
                  - content: "{{ content }}"
                    filename: "{{ filename }}"
            startupProbe:
              failureThreshold: {{ failureThreshold }}
              grpc:
                port: {{ port }}
                service: "{{ service }}"
              httpGet:
                httpHeaders:
                  - name: "{{ name }}"
                    value: "{{ value }}"
                path: "{{ path }}"
                port: {{ port }}
              initialDelaySeconds: {{ initialDelaySeconds }}
              periodSeconds: {{ periodSeconds }}
              tcpSocket:
                port: {{ port }}
              timeoutSeconds: {{ timeoutSeconds }}
            volumeMounts: "{{ volumeMounts }}"
            workingDir: "{{ workingDir }}"
        encryptionKey: "{{ encryptionKey }}"
        encryptionKeyRevocationAction: "{{ encryptionKeyRevocationAction }}"
        encryptionKeyShutdownDuration: "{{ encryptionKeyShutdownDuration }}"
        executionEnvironment: "{{ executionEnvironment }}"
        gpuZonalRedundancyDisabled: {{ gpuZonalRedundancyDisabled }}
        healthCheckDisabled: {{ healthCheckDisabled }}
        labels: "{{ labels }}"
        maxInstanceRequestConcurrency: {{ maxInstanceRequestConcurrency }}
        nodeSelector:
          accelerator: "{{ accelerator }}"
        revision: "{{ revision }}"
        sandboxes:
          templates:
            - args: "{{ args }}"
              command: "{{ command }}"
              env: "{{ env }}"
              image: "{{ image }}"
              name: "{{ name }}"
              volumeMounts: "{{ volumeMounts }}"
              workingDir: "{{ workingDir }}"
        scaling:
          concurrencyUtilization: {{ concurrencyUtilization }}
          cpuUtilization: {{ cpuUtilization }}
          maxInstanceCount: {{ maxInstanceCount }}
          minInstanceCount: {{ minInstanceCount }}
        serviceAccount: "{{ serviceAccount }}"
        serviceMesh:
          mesh: "{{ mesh }}"
        sessionAffinity: {{ sessionAffinity }}
        timeout: "{{ timeout }}"
        volumes:
          - cloudSqlInstance:
              instances:
                - "{{ instances }}"
            emptyDir:
              medium: "{{ medium }}"
              sizeLimit: "{{ sizeLimit }}"
            gcs:
              bucket: "{{ bucket }}"
              mountOptions:
                - "{{ mountOptions }}"
              readOnly: {{ readOnly }}
            name: "{{ name }}"
            nfs:
              path: "{{ path }}"
              readOnly: {{ readOnly }}
              server: "{{ server }}"
            secret:
              defaultMode: {{ defaultMode }}
              items:
                - mode: {{ mode }}
                  path: "{{ path }}"
                  version: "{{ version }}"
              secret: "{{ secret }}"
        vpcAccess:
          connector: "{{ connector }}"
          egress: "{{ egress }}"
          networkInterfaces:
            - network: "{{ network }}"
              subnetwork: "{{ subnetwork }}"
              tags: "{{ tags }}"
        workloadIdentityConfig:
          identity: "{{ identity }}"
          identityCertificateEnabled: {{ identityCertificateEnabled }}
          identityType: "{{ identityType }}"
    - name: traffic
      description: |
        Optional. Specifies how to distribute traffic over a collection of Revisions belonging to the Service. If traffic is empty or not provided, defaults to 100% traffic to the latest \`Ready\` Revision.
      value:
        - percent: {{ percent }}
          revision: "{{ revision }}"
          tag: "{{ tag }}"
          type: "{{ type }}"
    - name: service_id
      value: "{{ service_id }}"
    - name: validate_only
      value: {{ validate_only }}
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

Updates a Service.

```sql
UPDATE google.run.services
SET 
data__annotations = '{{ annotations }}',
data__binaryAuthorization = '{{ binaryAuthorization }}',
data__buildConfig = '{{ buildConfig }}',
data__client = '{{ client }}',
data__clientVersion = '{{ clientVersion }}',
data__customAudiences = '{{ customAudiences }}',
data__defaultUriDisabled = {{ defaultUriDisabled }},
data__description = '{{ description }}',
data__etag = '{{ etag }}',
data__functionalType = '{{ functionalType }}',
data__iapEnabled = {{ iapEnabled }},
data__ingress = '{{ ingress }}',
data__invokerIamDisabled = {{ invokerIamDisabled }},
data__labels = '{{ labels }}',
data__launchStage = '{{ launchStage }}',
data__multiRegionSettings = '{{ multiRegionSettings }}',
data__name = '{{ name }}',
data__scaling = '{{ scaling }}',
data__sshEnabled = {{ sshEnabled }},
data__template = '{{ template }}',
data__traffic = '{{ traffic }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND services_id = '{{ services_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND allow_missing = {{ allow_missing}}
AND force_new_revision = {{ force_new_revision}}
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
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Deletes a Service. This will cause the Service to stop serving traffic and will delete all revisions.

```sql
DELETE FROM google.run.services
WHERE locations_id = '{{ locations_id }}' --required
AND services_id = '{{ services_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND etag = '{{ etag }}'
AND validate_only = '{{ validate_only }}'
;
```
</TabItem>
</Tabs>
