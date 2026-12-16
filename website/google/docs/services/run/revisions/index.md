--- 
title: revisions
hide_title: false
hide_table_of_contents: false
keywords:
  - revisions
  - run
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the revisions resource in the google run service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>revisions</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="revisions" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.run.revisions" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'projects_locations_worker_pools_revisions_get', value: 'projects_locations_worker_pools_revisions_get' },
        { label: 'list', value: 'list' },
        { label: 'projects_locations_worker_pools_revisions_list', value: 'projects_locations_worker_pools_revisions_list' }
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
    <td>Output only. The unique name of this Revision.</td>
</tr>
<tr>
    <td><CopyableCode code="ambientNetworking" /></td>
    <td><code>object</code></td>
    <td>Output only. The ambient networking configuration for this revision. (id: GoogleCloudRunV2AmbientNetworking)</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Output only. Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects.</td>
</tr>
<tr>
    <td><CopyableCode code="client" /></td>
    <td><code>string</code></td>
    <td>Output only. Arbitrary identifier for the API client.</td>
</tr>
<tr>
    <td><CopyableCode code="clientVersion" /></td>
    <td><code>string</code></td>
    <td>Output only. Arbitrary version identifier for the API client.</td>
</tr>
<tr>
    <td><CopyableCode code="conditions" /></td>
    <td><code>array</code></td>
    <td>Output only. The Condition of this Revision, containing its readiness status, and detailed error information in case it did not reach a serving state.</td>
</tr>
<tr>
    <td><CopyableCode code="containerStatuses" /></td>
    <td><code>array</code></td>
    <td>Output only. Status information for each of the specified containers. The status includes the resolved digest for specified images.</td>
</tr>
<tr>
    <td><CopyableCode code="containers" /></td>
    <td><code>array</code></td>
    <td>Holds the list which define the units of execution for this Revision.</td>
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
    <td><CopyableCode code="deleteTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. For a deleted resource, the deletion time. It is only populated as a response to a Delete request.</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionKey" /></td>
    <td><code>string</code></td>
    <td>A reference to a customer managed encryption key (CMEK) to use to encrypt this container image. For more information, go to https://cloud.google.com/run/docs/securing/using-cmek</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionKeyRevocationAction" /></td>
    <td><code>string</code></td>
    <td>The action to take if the encryption key is revoked. (ENCRYPTION_KEY_REVOCATION_ACTION_UNSPECIFIED, PREVENT_NEW, SHUTDOWN)</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionKeyShutdownDuration" /></td>
    <td><code>string (google-duration)</code></td>
    <td>If encryption_key_revocation_action is SHUTDOWN, the duration before shutting down all instances. The minimum increment is 1 hour.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.</td>
</tr>
<tr>
    <td><CopyableCode code="executionEnvironment" /></td>
    <td><code>string</code></td>
    <td>The execution environment being used to host this Revision. (EXECUTION_ENVIRONMENT_UNSPECIFIED, EXECUTION_ENVIRONMENT_GEN1, EXECUTION_ENVIRONMENT_GEN2)</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. For a deleted resource, the time after which it will be permamently deleted. It is only populated as a response to a Delete request.</td>
</tr>
<tr>
    <td><CopyableCode code="generation" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. A number that monotonically increases every time the user modifies the desired state.</td>
</tr>
<tr>
    <td><CopyableCode code="gpuZonalRedundancyDisabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Output only. True if GPU zonal redundancy is disabled on this revision.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Output only. Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels.</td>
</tr>
<tr>
    <td><CopyableCode code="launchStage" /></td>
    <td><code>string</code></td>
    <td>The least stable launch stage needed to create this resource, as defined by [Google Cloud Platform Launch Stages](https://cloud.google.com/terms/launch-stages). Cloud Run supports `ALPHA`, `BETA`, and `GA`. Note that this value might not be what was used as input. For example, if ALPHA was provided as input in the parent resource, but only BETA and GA-level features are used, this field will be BETA. (LAUNCH_STAGE_UNSPECIFIED, UNIMPLEMENTED, PRELAUNCH, EARLY_ACCESS, ALPHA, BETA, GA, DEPRECATED)</td>
</tr>
<tr>
    <td><CopyableCode code="logUri" /></td>
    <td><code>string</code></td>
    <td>Output only. The Google Console URI to obtain logs for the Revision.</td>
</tr>
<tr>
    <td><CopyableCode code="maxInstanceRequestConcurrency" /></td>
    <td><code>integer (int32)</code></td>
    <td>Sets the maximum number of requests that each serving instance can receive.</td>
</tr>
<tr>
    <td><CopyableCode code="nodeSelector" /></td>
    <td><code>object</code></td>
    <td>The node selector for the revision. (id: GoogleCloudRunV2NodeSelector)</td>
</tr>
<tr>
    <td><CopyableCode code="observedGeneration" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The generation of this Revision currently serving traffic. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Indicates whether the resource's reconciliation is still in progress. See comments in `Service.reconciling` for additional information on reconciliation process in Cloud Run.</td>
</tr>
<tr>
    <td><CopyableCode code="sandboxes" /></td>
    <td><code>object</code></td>
    <td>Output only. Configuration for sandboxes. (id: GoogleCloudRunV2SandboxConfiguration)</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="scaling" /></td>
    <td><code>object</code></td>
    <td>Scaling settings for this revision. (id: GoogleCloudRunV2RevisionScaling)</td>
</tr>
<tr>
    <td><CopyableCode code="scalingStatus" /></td>
    <td><code>object</code></td>
    <td>Output only. The current effective scaling settings for the revision. (id: GoogleCloudRunV2RevisionScalingStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="service" /></td>
    <td><code>string</code></td>
    <td>Output only. The name of the parent service.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceAccount" /></td>
    <td><code>string</code></td>
    <td>Email address of the IAM service account associated with the revision of the service. The service account represents the identity of the running revision, and determines what permissions the revision has.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceMesh" /></td>
    <td><code>object</code></td>
    <td>Enables service mesh connectivity. (id: GoogleCloudRunV2ServiceMesh)</td>
</tr>
<tr>
    <td><CopyableCode code="sessionAffinity" /></td>
    <td><code>boolean</code></td>
    <td>Enable session affinity.</td>
</tr>
<tr>
    <td><CopyableCode code="timeout" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Max allowed time for an instance to respond to a request.</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. Server assigned unique identifier for the Revision. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last-modified time.</td>
</tr>
<tr>
    <td><CopyableCode code="volumes" /></td>
    <td><code>array</code></td>
    <td>A list of Volumes to make available to containers.</td>
</tr>
<tr>
    <td><CopyableCode code="vpcAccess" /></td>
    <td><code>object</code></td>
    <td>VPC Access configuration for this Revision. For more information, visit https://cloud.google.com/run/docs/configuring/connecting-vpc. (id: GoogleCloudRunV2VpcAccess)</td>
</tr>
<tr>
    <td><CopyableCode code="workloadIdentityConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. The Revision's workload identity settings. (id: GoogleCloudRunV2WorkloadIdentityConfig)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_worker_pools_revisions_get">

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
    <td>Output only. The unique name of this Revision.</td>
</tr>
<tr>
    <td><CopyableCode code="ambientNetworking" /></td>
    <td><code>object</code></td>
    <td>Output only. The ambient networking configuration for this revision. (id: GoogleCloudRunV2AmbientNetworking)</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Output only. Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects.</td>
</tr>
<tr>
    <td><CopyableCode code="client" /></td>
    <td><code>string</code></td>
    <td>Output only. Arbitrary identifier for the API client.</td>
</tr>
<tr>
    <td><CopyableCode code="clientVersion" /></td>
    <td><code>string</code></td>
    <td>Output only. Arbitrary version identifier for the API client.</td>
</tr>
<tr>
    <td><CopyableCode code="conditions" /></td>
    <td><code>array</code></td>
    <td>Output only. The Condition of this Revision, containing its readiness status, and detailed error information in case it did not reach a serving state.</td>
</tr>
<tr>
    <td><CopyableCode code="containerStatuses" /></td>
    <td><code>array</code></td>
    <td>Output only. Status information for each of the specified containers. The status includes the resolved digest for specified images.</td>
</tr>
<tr>
    <td><CopyableCode code="containers" /></td>
    <td><code>array</code></td>
    <td>Holds the list which define the units of execution for this Revision.</td>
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
    <td><CopyableCode code="deleteTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. For a deleted resource, the deletion time. It is only populated as a response to a Delete request.</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionKey" /></td>
    <td><code>string</code></td>
    <td>A reference to a customer managed encryption key (CMEK) to use to encrypt this container image. For more information, go to https://cloud.google.com/run/docs/securing/using-cmek</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionKeyRevocationAction" /></td>
    <td><code>string</code></td>
    <td>The action to take if the encryption key is revoked. (ENCRYPTION_KEY_REVOCATION_ACTION_UNSPECIFIED, PREVENT_NEW, SHUTDOWN)</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionKeyShutdownDuration" /></td>
    <td><code>string (google-duration)</code></td>
    <td>If encryption_key_revocation_action is SHUTDOWN, the duration before shutting down all instances. The minimum increment is 1 hour.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.</td>
</tr>
<tr>
    <td><CopyableCode code="executionEnvironment" /></td>
    <td><code>string</code></td>
    <td>The execution environment being used to host this Revision. (EXECUTION_ENVIRONMENT_UNSPECIFIED, EXECUTION_ENVIRONMENT_GEN1, EXECUTION_ENVIRONMENT_GEN2)</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. For a deleted resource, the time after which it will be permamently deleted. It is only populated as a response to a Delete request.</td>
</tr>
<tr>
    <td><CopyableCode code="generation" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. A number that monotonically increases every time the user modifies the desired state.</td>
</tr>
<tr>
    <td><CopyableCode code="gpuZonalRedundancyDisabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Output only. True if GPU zonal redundancy is disabled on this revision.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Output only. Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels.</td>
</tr>
<tr>
    <td><CopyableCode code="launchStage" /></td>
    <td><code>string</code></td>
    <td>The least stable launch stage needed to create this resource, as defined by [Google Cloud Platform Launch Stages](https://cloud.google.com/terms/launch-stages). Cloud Run supports `ALPHA`, `BETA`, and `GA`. Note that this value might not be what was used as input. For example, if ALPHA was provided as input in the parent resource, but only BETA and GA-level features are used, this field will be BETA. (LAUNCH_STAGE_UNSPECIFIED, UNIMPLEMENTED, PRELAUNCH, EARLY_ACCESS, ALPHA, BETA, GA, DEPRECATED)</td>
</tr>
<tr>
    <td><CopyableCode code="logUri" /></td>
    <td><code>string</code></td>
    <td>Output only. The Google Console URI to obtain logs for the Revision.</td>
</tr>
<tr>
    <td><CopyableCode code="maxInstanceRequestConcurrency" /></td>
    <td><code>integer (int32)</code></td>
    <td>Sets the maximum number of requests that each serving instance can receive.</td>
</tr>
<tr>
    <td><CopyableCode code="nodeSelector" /></td>
    <td><code>object</code></td>
    <td>The node selector for the revision. (id: GoogleCloudRunV2NodeSelector)</td>
</tr>
<tr>
    <td><CopyableCode code="observedGeneration" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The generation of this Revision currently serving traffic. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Indicates whether the resource's reconciliation is still in progress. See comments in `Service.reconciling` for additional information on reconciliation process in Cloud Run.</td>
</tr>
<tr>
    <td><CopyableCode code="sandboxes" /></td>
    <td><code>object</code></td>
    <td>Output only. Configuration for sandboxes. (id: GoogleCloudRunV2SandboxConfiguration)</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="scaling" /></td>
    <td><code>object</code></td>
    <td>Scaling settings for this revision. (id: GoogleCloudRunV2RevisionScaling)</td>
</tr>
<tr>
    <td><CopyableCode code="scalingStatus" /></td>
    <td><code>object</code></td>
    <td>Output only. The current effective scaling settings for the revision. (id: GoogleCloudRunV2RevisionScalingStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="service" /></td>
    <td><code>string</code></td>
    <td>Output only. The name of the parent service.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceAccount" /></td>
    <td><code>string</code></td>
    <td>Email address of the IAM service account associated with the revision of the service. The service account represents the identity of the running revision, and determines what permissions the revision has.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceMesh" /></td>
    <td><code>object</code></td>
    <td>Enables service mesh connectivity. (id: GoogleCloudRunV2ServiceMesh)</td>
</tr>
<tr>
    <td><CopyableCode code="sessionAffinity" /></td>
    <td><code>boolean</code></td>
    <td>Enable session affinity.</td>
</tr>
<tr>
    <td><CopyableCode code="timeout" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Max allowed time for an instance to respond to a request.</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. Server assigned unique identifier for the Revision. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last-modified time.</td>
</tr>
<tr>
    <td><CopyableCode code="volumes" /></td>
    <td><code>array</code></td>
    <td>A list of Volumes to make available to containers.</td>
</tr>
<tr>
    <td><CopyableCode code="vpcAccess" /></td>
    <td><code>object</code></td>
    <td>VPC Access configuration for this Revision. For more information, visit https://cloud.google.com/run/docs/configuring/connecting-vpc. (id: GoogleCloudRunV2VpcAccess)</td>
</tr>
<tr>
    <td><CopyableCode code="workloadIdentityConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. The Revision's workload identity settings. (id: GoogleCloudRunV2WorkloadIdentityConfig)</td>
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
    <td>Output only. The unique name of this Revision.</td>
</tr>
<tr>
    <td><CopyableCode code="ambientNetworking" /></td>
    <td><code>object</code></td>
    <td>Output only. The ambient networking configuration for this revision. (id: GoogleCloudRunV2AmbientNetworking)</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Output only. Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects.</td>
</tr>
<tr>
    <td><CopyableCode code="client" /></td>
    <td><code>string</code></td>
    <td>Output only. Arbitrary identifier for the API client.</td>
</tr>
<tr>
    <td><CopyableCode code="clientVersion" /></td>
    <td><code>string</code></td>
    <td>Output only. Arbitrary version identifier for the API client.</td>
</tr>
<tr>
    <td><CopyableCode code="conditions" /></td>
    <td><code>array</code></td>
    <td>Output only. The Condition of this Revision, containing its readiness status, and detailed error information in case it did not reach a serving state.</td>
</tr>
<tr>
    <td><CopyableCode code="containerStatuses" /></td>
    <td><code>array</code></td>
    <td>Output only. Status information for each of the specified containers. The status includes the resolved digest for specified images.</td>
</tr>
<tr>
    <td><CopyableCode code="containers" /></td>
    <td><code>array</code></td>
    <td>Holds the list which define the units of execution for this Revision.</td>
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
    <td><CopyableCode code="deleteTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. For a deleted resource, the deletion time. It is only populated as a response to a Delete request.</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionKey" /></td>
    <td><code>string</code></td>
    <td>A reference to a customer managed encryption key (CMEK) to use to encrypt this container image. For more information, go to https://cloud.google.com/run/docs/securing/using-cmek</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionKeyRevocationAction" /></td>
    <td><code>string</code></td>
    <td>The action to take if the encryption key is revoked. (ENCRYPTION_KEY_REVOCATION_ACTION_UNSPECIFIED, PREVENT_NEW, SHUTDOWN)</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionKeyShutdownDuration" /></td>
    <td><code>string (google-duration)</code></td>
    <td>If encryption_key_revocation_action is SHUTDOWN, the duration before shutting down all instances. The minimum increment is 1 hour.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.</td>
</tr>
<tr>
    <td><CopyableCode code="executionEnvironment" /></td>
    <td><code>string</code></td>
    <td>The execution environment being used to host this Revision. (EXECUTION_ENVIRONMENT_UNSPECIFIED, EXECUTION_ENVIRONMENT_GEN1, EXECUTION_ENVIRONMENT_GEN2)</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. For a deleted resource, the time after which it will be permamently deleted. It is only populated as a response to a Delete request.</td>
</tr>
<tr>
    <td><CopyableCode code="generation" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. A number that monotonically increases every time the user modifies the desired state.</td>
</tr>
<tr>
    <td><CopyableCode code="gpuZonalRedundancyDisabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Output only. True if GPU zonal redundancy is disabled on this revision.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Output only. Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels.</td>
</tr>
<tr>
    <td><CopyableCode code="launchStage" /></td>
    <td><code>string</code></td>
    <td>The least stable launch stage needed to create this resource, as defined by [Google Cloud Platform Launch Stages](https://cloud.google.com/terms/launch-stages). Cloud Run supports `ALPHA`, `BETA`, and `GA`. Note that this value might not be what was used as input. For example, if ALPHA was provided as input in the parent resource, but only BETA and GA-level features are used, this field will be BETA. (LAUNCH_STAGE_UNSPECIFIED, UNIMPLEMENTED, PRELAUNCH, EARLY_ACCESS, ALPHA, BETA, GA, DEPRECATED)</td>
</tr>
<tr>
    <td><CopyableCode code="logUri" /></td>
    <td><code>string</code></td>
    <td>Output only. The Google Console URI to obtain logs for the Revision.</td>
</tr>
<tr>
    <td><CopyableCode code="maxInstanceRequestConcurrency" /></td>
    <td><code>integer (int32)</code></td>
    <td>Sets the maximum number of requests that each serving instance can receive.</td>
</tr>
<tr>
    <td><CopyableCode code="nodeSelector" /></td>
    <td><code>object</code></td>
    <td>The node selector for the revision. (id: GoogleCloudRunV2NodeSelector)</td>
</tr>
<tr>
    <td><CopyableCode code="observedGeneration" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The generation of this Revision currently serving traffic. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Indicates whether the resource's reconciliation is still in progress. See comments in `Service.reconciling` for additional information on reconciliation process in Cloud Run.</td>
</tr>
<tr>
    <td><CopyableCode code="sandboxes" /></td>
    <td><code>object</code></td>
    <td>Output only. Configuration for sandboxes. (id: GoogleCloudRunV2SandboxConfiguration)</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="scaling" /></td>
    <td><code>object</code></td>
    <td>Scaling settings for this revision. (id: GoogleCloudRunV2RevisionScaling)</td>
</tr>
<tr>
    <td><CopyableCode code="scalingStatus" /></td>
    <td><code>object</code></td>
    <td>Output only. The current effective scaling settings for the revision. (id: GoogleCloudRunV2RevisionScalingStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="service" /></td>
    <td><code>string</code></td>
    <td>Output only. The name of the parent service.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceAccount" /></td>
    <td><code>string</code></td>
    <td>Email address of the IAM service account associated with the revision of the service. The service account represents the identity of the running revision, and determines what permissions the revision has.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceMesh" /></td>
    <td><code>object</code></td>
    <td>Enables service mesh connectivity. (id: GoogleCloudRunV2ServiceMesh)</td>
</tr>
<tr>
    <td><CopyableCode code="sessionAffinity" /></td>
    <td><code>boolean</code></td>
    <td>Enable session affinity.</td>
</tr>
<tr>
    <td><CopyableCode code="timeout" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Max allowed time for an instance to respond to a request.</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. Server assigned unique identifier for the Revision. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last-modified time.</td>
</tr>
<tr>
    <td><CopyableCode code="volumes" /></td>
    <td><code>array</code></td>
    <td>A list of Volumes to make available to containers.</td>
</tr>
<tr>
    <td><CopyableCode code="vpcAccess" /></td>
    <td><code>object</code></td>
    <td>VPC Access configuration for this Revision. For more information, visit https://cloud.google.com/run/docs/configuring/connecting-vpc. (id: GoogleCloudRunV2VpcAccess)</td>
</tr>
<tr>
    <td><CopyableCode code="workloadIdentityConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. The Revision's workload identity settings. (id: GoogleCloudRunV2WorkloadIdentityConfig)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_worker_pools_revisions_list">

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
    <td>Output only. The unique name of this Revision.</td>
</tr>
<tr>
    <td><CopyableCode code="ambientNetworking" /></td>
    <td><code>object</code></td>
    <td>Output only. The ambient networking configuration for this revision. (id: GoogleCloudRunV2AmbientNetworking)</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Output only. Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects.</td>
</tr>
<tr>
    <td><CopyableCode code="client" /></td>
    <td><code>string</code></td>
    <td>Output only. Arbitrary identifier for the API client.</td>
</tr>
<tr>
    <td><CopyableCode code="clientVersion" /></td>
    <td><code>string</code></td>
    <td>Output only. Arbitrary version identifier for the API client.</td>
</tr>
<tr>
    <td><CopyableCode code="conditions" /></td>
    <td><code>array</code></td>
    <td>Output only. The Condition of this Revision, containing its readiness status, and detailed error information in case it did not reach a serving state.</td>
</tr>
<tr>
    <td><CopyableCode code="containerStatuses" /></td>
    <td><code>array</code></td>
    <td>Output only. Status information for each of the specified containers. The status includes the resolved digest for specified images.</td>
</tr>
<tr>
    <td><CopyableCode code="containers" /></td>
    <td><code>array</code></td>
    <td>Holds the list which define the units of execution for this Revision.</td>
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
    <td><CopyableCode code="deleteTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. For a deleted resource, the deletion time. It is only populated as a response to a Delete request.</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionKey" /></td>
    <td><code>string</code></td>
    <td>A reference to a customer managed encryption key (CMEK) to use to encrypt this container image. For more information, go to https://cloud.google.com/run/docs/securing/using-cmek</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionKeyRevocationAction" /></td>
    <td><code>string</code></td>
    <td>The action to take if the encryption key is revoked. (ENCRYPTION_KEY_REVOCATION_ACTION_UNSPECIFIED, PREVENT_NEW, SHUTDOWN)</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionKeyShutdownDuration" /></td>
    <td><code>string (google-duration)</code></td>
    <td>If encryption_key_revocation_action is SHUTDOWN, the duration before shutting down all instances. The minimum increment is 1 hour.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.</td>
</tr>
<tr>
    <td><CopyableCode code="executionEnvironment" /></td>
    <td><code>string</code></td>
    <td>The execution environment being used to host this Revision. (EXECUTION_ENVIRONMENT_UNSPECIFIED, EXECUTION_ENVIRONMENT_GEN1, EXECUTION_ENVIRONMENT_GEN2)</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. For a deleted resource, the time after which it will be permamently deleted. It is only populated as a response to a Delete request.</td>
</tr>
<tr>
    <td><CopyableCode code="generation" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. A number that monotonically increases every time the user modifies the desired state.</td>
</tr>
<tr>
    <td><CopyableCode code="gpuZonalRedundancyDisabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Output only. True if GPU zonal redundancy is disabled on this revision.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Output only. Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels.</td>
</tr>
<tr>
    <td><CopyableCode code="launchStage" /></td>
    <td><code>string</code></td>
    <td>The least stable launch stage needed to create this resource, as defined by [Google Cloud Platform Launch Stages](https://cloud.google.com/terms/launch-stages). Cloud Run supports `ALPHA`, `BETA`, and `GA`. Note that this value might not be what was used as input. For example, if ALPHA was provided as input in the parent resource, but only BETA and GA-level features are used, this field will be BETA. (LAUNCH_STAGE_UNSPECIFIED, UNIMPLEMENTED, PRELAUNCH, EARLY_ACCESS, ALPHA, BETA, GA, DEPRECATED)</td>
</tr>
<tr>
    <td><CopyableCode code="logUri" /></td>
    <td><code>string</code></td>
    <td>Output only. The Google Console URI to obtain logs for the Revision.</td>
</tr>
<tr>
    <td><CopyableCode code="maxInstanceRequestConcurrency" /></td>
    <td><code>integer (int32)</code></td>
    <td>Sets the maximum number of requests that each serving instance can receive.</td>
</tr>
<tr>
    <td><CopyableCode code="nodeSelector" /></td>
    <td><code>object</code></td>
    <td>The node selector for the revision. (id: GoogleCloudRunV2NodeSelector)</td>
</tr>
<tr>
    <td><CopyableCode code="observedGeneration" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The generation of this Revision currently serving traffic. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Indicates whether the resource's reconciliation is still in progress. See comments in `Service.reconciling` for additional information on reconciliation process in Cloud Run.</td>
</tr>
<tr>
    <td><CopyableCode code="sandboxes" /></td>
    <td><code>object</code></td>
    <td>Output only. Configuration for sandboxes. (id: GoogleCloudRunV2SandboxConfiguration)</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="scaling" /></td>
    <td><code>object</code></td>
    <td>Scaling settings for this revision. (id: GoogleCloudRunV2RevisionScaling)</td>
</tr>
<tr>
    <td><CopyableCode code="scalingStatus" /></td>
    <td><code>object</code></td>
    <td>Output only. The current effective scaling settings for the revision. (id: GoogleCloudRunV2RevisionScalingStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="service" /></td>
    <td><code>string</code></td>
    <td>Output only. The name of the parent service.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceAccount" /></td>
    <td><code>string</code></td>
    <td>Email address of the IAM service account associated with the revision of the service. The service account represents the identity of the running revision, and determines what permissions the revision has.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceMesh" /></td>
    <td><code>object</code></td>
    <td>Enables service mesh connectivity. (id: GoogleCloudRunV2ServiceMesh)</td>
</tr>
<tr>
    <td><CopyableCode code="sessionAffinity" /></td>
    <td><code>boolean</code></td>
    <td>Enable session affinity.</td>
</tr>
<tr>
    <td><CopyableCode code="timeout" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Max allowed time for an instance to respond to a request.</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. Server assigned unique identifier for the Revision. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last-modified time.</td>
</tr>
<tr>
    <td><CopyableCode code="volumes" /></td>
    <td><code>array</code></td>
    <td>A list of Volumes to make available to containers.</td>
</tr>
<tr>
    <td><CopyableCode code="vpcAccess" /></td>
    <td><code>object</code></td>
    <td>VPC Access configuration for this Revision. For more information, visit https://cloud.google.com/run/docs/configuring/connecting-vpc. (id: GoogleCloudRunV2VpcAccess)</td>
</tr>
<tr>
    <td><CopyableCode code="workloadIdentityConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. The Revision's workload identity settings. (id: GoogleCloudRunV2WorkloadIdentityConfig)</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-services_id"><code>services_id</code></a>, <a href="#parameter-revisions_id"><code>revisions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets information about a Revision.</td>
</tr>
<tr>
    <td><a href="#projects_locations_worker_pools_revisions_get"><CopyableCode code="projects_locations_worker_pools_revisions_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-worker_pools_id"><code>worker_pools_id</code></a>, <a href="#parameter-revisions_id"><code>revisions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets information about a Revision.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-services_id"><code>services_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-show_deleted"><code>show_deleted</code></a></td>
    <td>Lists Revisions from a given Service, or from a given location. Results are sorted by creation time, descending.</td>
</tr>
<tr>
    <td><a href="#projects_locations_worker_pools_revisions_list"><CopyableCode code="projects_locations_worker_pools_revisions_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-worker_pools_id"><code>worker_pools_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-show_deleted"><code>show_deleted</code></a></td>
    <td>Lists Revisions from a given Service, or from a given location. Results are sorted by creation time, descending.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-services_id"><code>services_id</code></a>, <a href="#parameter-revisions_id"><code>revisions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-etag"><code>etag</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Deletes a Revision.</td>
</tr>
<tr>
    <td><a href="#projects_locations_worker_pools_revisions_delete"><CopyableCode code="projects_locations_worker_pools_revisions_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-worker_pools_id"><code>worker_pools_id</code></a>, <a href="#parameter-revisions_id"><code>revisions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-etag"><code>etag</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Deletes a Revision.</td>
</tr>
<tr>
    <td><a href="#export_status"><CopyableCode code="export_status" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-servicesId"><code>servicesId</code></a>, <a href="#parameter-revisionsId"><code>revisionsId</code></a>, <a href="#parameter-revisionsId1"><code>revisionsId1</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Read the status of an image export operation.</td>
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
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-revisionsId">
    <td><CopyableCode code="revisionsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-revisionsId1">
    <td><CopyableCode code="revisionsId1" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-revisions_id">
    <td><CopyableCode code="revisions_id" /></td>
    <td><code>string</code></td>
    <td> (wire: revisionsId)</td>
</tr>
<tr id="parameter-servicesId">
    <td><CopyableCode code="servicesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-services_id">
    <td><CopyableCode code="services_id" /></td>
    <td><code>string</code></td>
    <td> (wire: servicesId)</td>
</tr>
<tr id="parameter-worker_pools_id">
    <td><CopyableCode code="worker_pools_id" /></td>
    <td><code>string</code></td>
    <td> (wire: workerPoolsId)</td>
</tr>
<tr id="parameter-etag">
    <td><CopyableCode code="etag" /></td>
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
<tr id="parameter-show_deleted">
    <td><CopyableCode code="show_deleted" /></td>
    <td><code>boolean</code></td>
    <td> (wire: showDeleted)</td>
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
        { label: 'projects_locations_worker_pools_revisions_get', value: 'projects_locations_worker_pools_revisions_get' },
        { label: 'list', value: 'list' },
        { label: 'projects_locations_worker_pools_revisions_list', value: 'projects_locations_worker_pools_revisions_list' }
    ]}
>
<TabItem value="get">

Gets information about a Revision.

```sql
SELECT
name,
ambientNetworking,
annotations,
client,
clientVersion,
conditions,
containerStatuses,
containers,
createTime,
creator,
deleteTime,
encryptionKey,
encryptionKeyRevocationAction,
encryptionKeyShutdownDuration,
etag,
executionEnvironment,
expireTime,
generation,
gpuZonalRedundancyDisabled,
labels,
launchStage,
logUri,
maxInstanceRequestConcurrency,
nodeSelector,
observedGeneration,
reconciling,
sandboxes,
satisfiesPzs,
scaling,
scalingStatus,
service,
serviceAccount,
serviceMesh,
sessionAffinity,
timeout,
uid,
updateTime,
volumes,
vpcAccess,
workloadIdentityConfig
FROM google.run.revisions
WHERE locations_id = '{{ locations_id }}' -- required
AND services_id = '{{ services_id }}' -- required
AND revisions_id = '{{ revisions_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_worker_pools_revisions_get">

Gets information about a Revision.

```sql
SELECT
name,
ambientNetworking,
annotations,
client,
clientVersion,
conditions,
containerStatuses,
containers,
createTime,
creator,
deleteTime,
encryptionKey,
encryptionKeyRevocationAction,
encryptionKeyShutdownDuration,
etag,
executionEnvironment,
expireTime,
generation,
gpuZonalRedundancyDisabled,
labels,
launchStage,
logUri,
maxInstanceRequestConcurrency,
nodeSelector,
observedGeneration,
reconciling,
sandboxes,
satisfiesPzs,
scaling,
scalingStatus,
service,
serviceAccount,
serviceMesh,
sessionAffinity,
timeout,
uid,
updateTime,
volumes,
vpcAccess,
workloadIdentityConfig
FROM google.run.revisions
WHERE locations_id = '{{ locations_id }}' -- required
AND worker_pools_id = '{{ worker_pools_id }}' -- required
AND revisions_id = '{{ revisions_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists Revisions from a given Service, or from a given location. Results are sorted by creation time, descending.

```sql
SELECT
name,
ambientNetworking,
annotations,
client,
clientVersion,
conditions,
containerStatuses,
containers,
createTime,
creator,
deleteTime,
encryptionKey,
encryptionKeyRevocationAction,
encryptionKeyShutdownDuration,
etag,
executionEnvironment,
expireTime,
generation,
gpuZonalRedundancyDisabled,
labels,
launchStage,
logUri,
maxInstanceRequestConcurrency,
nodeSelector,
observedGeneration,
reconciling,
sandboxes,
satisfiesPzs,
scaling,
scalingStatus,
service,
serviceAccount,
serviceMesh,
sessionAffinity,
timeout,
uid,
updateTime,
volumes,
vpcAccess,
workloadIdentityConfig
FROM google.run.revisions
WHERE locations_id = '{{ locations_id }}' -- required
AND services_id = '{{ services_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND show_deleted = '{{ show_deleted }}'
;
```
</TabItem>
<TabItem value="projects_locations_worker_pools_revisions_list">

Lists Revisions from a given Service, or from a given location. Results are sorted by creation time, descending.

```sql
SELECT
name,
ambientNetworking,
annotations,
client,
clientVersion,
conditions,
containerStatuses,
containers,
createTime,
creator,
deleteTime,
encryptionKey,
encryptionKeyRevocationAction,
encryptionKeyShutdownDuration,
etag,
executionEnvironment,
expireTime,
generation,
gpuZonalRedundancyDisabled,
labels,
launchStage,
logUri,
maxInstanceRequestConcurrency,
nodeSelector,
observedGeneration,
reconciling,
sandboxes,
satisfiesPzs,
scaling,
scalingStatus,
service,
serviceAccount,
serviceMesh,
sessionAffinity,
timeout,
uid,
updateTime,
volumes,
vpcAccess,
workloadIdentityConfig
FROM google.run.revisions
WHERE locations_id = '{{ locations_id }}' -- required
AND worker_pools_id = '{{ worker_pools_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND show_deleted = '{{ show_deleted }}'
;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' },
        { label: 'projects_locations_worker_pools_revisions_delete', value: 'projects_locations_worker_pools_revisions_delete' }
    ]}
>
<TabItem value="delete">

Deletes a Revision.

```sql
DELETE FROM google.run.revisions
WHERE locations_id = '{{ locations_id }}' --required
AND services_id = '{{ services_id }}' --required
AND revisions_id = '{{ revisions_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND etag = '{{ etag }}'
AND validate_only = '{{ validate_only }}'
;
```
</TabItem>
<TabItem value="projects_locations_worker_pools_revisions_delete">

Deletes a Revision.

```sql
DELETE FROM google.run.revisions
WHERE locations_id = '{{ locations_id }}' --required
AND worker_pools_id = '{{ worker_pools_id }}' --required
AND revisions_id = '{{ revisions_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND etag = '{{ etag }}'
AND validate_only = '{{ validate_only }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="export_status"
    values={[
        { label: 'export_status', value: 'export_status' }
    ]}
>
<TabItem value="export_status">

Read the status of an image export operation.

```sql
EXEC google.run.revisions.export_status 
@locationsId='{{ locationsId }}' --required, 
@servicesId='{{ servicesId }}' --required, 
@revisionsId='{{ revisionsId }}' --required, 
@revisionsId1='{{ revisionsId1 }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
