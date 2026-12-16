--- 
title: bare_metal_admin_clusters
hide_title: false
hide_table_of_contents: false
keywords:
  - bare_metal_admin_clusters
  - gkeonprem
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the bare_metal_admin_clusters resource in the google gkeonprem service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>bare_metal_admin_clusters</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="bare_metal_admin_clusters" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.gkeonprem.bare_metal_admin_clusters" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_bare_metal_admin_clusters_get"
    values={[
        { label: 'projects_locations_bare_metal_admin_clusters_get', value: 'projects_locations_bare_metal_admin_clusters_get' },
        { label: 'projects_locations_bare_metal_admin_clusters_list', value: 'projects_locations_bare_metal_admin_clusters_list' }
    ]}
>
<TabItem value="projects_locations_bare_metal_admin_clusters_get">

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
    <td>Immutable. The bare metal admin cluster resource name.</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Annotations on the bare metal admin cluster. This field has the same restrictions as Kubernetes annotations. The total size of all keys and values combined is limited to 256k. Key can have 2 segments: prefix (optional) and name (required), separated by a slash (/). Prefix must be a DNS subdomain. Name must be 63 characters or less, begin and end with alphanumerics, with dashes (-), underscores (_), dots (.), and alphanumerics between.</td>
</tr>
<tr>
    <td><CopyableCode code="bareMetalVersion" /></td>
    <td><code>string</code></td>
    <td>The Anthos clusters on bare metal version for the bare metal admin cluster.</td>
</tr>
<tr>
    <td><CopyableCode code="binaryAuthorization" /></td>
    <td><code>object</code></td>
    <td>Binary Authorization related configurations. (id: BinaryAuthorization)</td>
</tr>
<tr>
    <td><CopyableCode code="clusterOperations" /></td>
    <td><code>object</code></td>
    <td>Cluster operations configuration. (id: BareMetalAdminClusterOperationsConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="controlPlane" /></td>
    <td><code>object</code></td>
    <td>Control plane configuration. (id: BareMetalAdminControlPlaneConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which this bare metal admin cluster was created.</td>
</tr>
<tr>
    <td><CopyableCode code="deleteTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which this bare metal admin cluster was deleted. If the resource is not deleted, this must be empty</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>A human readable description of this bare metal admin cluster.</td>
</tr>
<tr>
    <td><CopyableCode code="endpoint" /></td>
    <td><code>string</code></td>
    <td>Output only. The IP address name of bare metal admin cluster's API server.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding. Allows clients to perform consistent read-modify-writes through optimistic concurrency control.</td>
</tr>
<tr>
    <td><CopyableCode code="fleet" /></td>
    <td><code>object</code></td>
    <td>Output only. Fleet configuration for the cluster. (id: Fleet)</td>
</tr>
<tr>
    <td><CopyableCode code="loadBalancer" /></td>
    <td><code>object</code></td>
    <td>Load balancer configuration. (id: BareMetalAdminLoadBalancerConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="localName" /></td>
    <td><code>string</code></td>
    <td>Output only. The object name of the bare metal cluster custom resource. This field is used to support conflicting names when enrolling existing clusters to the API. When used as a part of cluster enrollment, this field will differ from the ID in the resource name. For new clusters, this field will match the user provided cluster name and be visible in the last component of the resource name. It is not modifiable. All users should use this name to access their cluster using gkectl or kubectl and should expect to see the local name when viewing admin cluster controller logs.</td>
</tr>
<tr>
    <td><CopyableCode code="maintenanceConfig" /></td>
    <td><code>object</code></td>
    <td>Maintenance configuration. (id: BareMetalAdminMaintenanceConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="maintenanceStatus" /></td>
    <td><code>object</code></td>
    <td>Output only. MaintenanceStatus representing state of maintenance. (id: BareMetalAdminMaintenanceStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="networkConfig" /></td>
    <td><code>object</code></td>
    <td>Network configuration. (id: BareMetalAdminNetworkConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="nodeAccessConfig" /></td>
    <td><code>object</code></td>
    <td>Node access related configurations. (id: BareMetalAdminNodeAccessConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="nodeConfig" /></td>
    <td><code>object</code></td>
    <td>Workload node configuration. (id: BareMetalAdminWorkloadNodeConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="osEnvironmentConfig" /></td>
    <td><code>object</code></td>
    <td>OS environment related configurations. (id: BareMetalAdminOsEnvironmentConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="proxy" /></td>
    <td><code>object</code></td>
    <td>Proxy configuration. (id: BareMetalAdminProxyConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. If set, there are currently changes in flight to the bare metal Admin Cluster.</td>
</tr>
<tr>
    <td><CopyableCode code="securityConfig" /></td>
    <td><code>object</code></td>
    <td>Security related configuration. (id: BareMetalAdminSecurityConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The current state of the bare metal admin cluster. (STATE_UNSPECIFIED, PROVISIONING, RUNNING, RECONCILING, STOPPING, ERROR, DEGRADED)</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>object</code></td>
    <td>Output only. ResourceStatus representing detailed cluster status. (id: ResourceStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="storage" /></td>
    <td><code>object</code></td>
    <td>Storage configuration. (id: BareMetalAdminStorageConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. The unique identifier of the bare metal admin cluster.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which this bare metal admin cluster was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="validationCheck" /></td>
    <td><code>object</code></td>
    <td>Output only. ValidationCheck representing the result of the preflight check. (id: ValidationCheck)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_bare_metal_admin_clusters_list">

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
    <td>Immutable. The bare metal admin cluster resource name.</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Annotations on the bare metal admin cluster. This field has the same restrictions as Kubernetes annotations. The total size of all keys and values combined is limited to 256k. Key can have 2 segments: prefix (optional) and name (required), separated by a slash (/). Prefix must be a DNS subdomain. Name must be 63 characters or less, begin and end with alphanumerics, with dashes (-), underscores (_), dots (.), and alphanumerics between.</td>
</tr>
<tr>
    <td><CopyableCode code="bareMetalVersion" /></td>
    <td><code>string</code></td>
    <td>The Anthos clusters on bare metal version for the bare metal admin cluster.</td>
</tr>
<tr>
    <td><CopyableCode code="binaryAuthorization" /></td>
    <td><code>object</code></td>
    <td>Binary Authorization related configurations. (id: BinaryAuthorization)</td>
</tr>
<tr>
    <td><CopyableCode code="clusterOperations" /></td>
    <td><code>object</code></td>
    <td>Cluster operations configuration. (id: BareMetalAdminClusterOperationsConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="controlPlane" /></td>
    <td><code>object</code></td>
    <td>Control plane configuration. (id: BareMetalAdminControlPlaneConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which this bare metal admin cluster was created.</td>
</tr>
<tr>
    <td><CopyableCode code="deleteTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which this bare metal admin cluster was deleted. If the resource is not deleted, this must be empty</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>A human readable description of this bare metal admin cluster.</td>
</tr>
<tr>
    <td><CopyableCode code="endpoint" /></td>
    <td><code>string</code></td>
    <td>Output only. The IP address name of bare metal admin cluster's API server.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding. Allows clients to perform consistent read-modify-writes through optimistic concurrency control.</td>
</tr>
<tr>
    <td><CopyableCode code="fleet" /></td>
    <td><code>object</code></td>
    <td>Output only. Fleet configuration for the cluster. (id: Fleet)</td>
</tr>
<tr>
    <td><CopyableCode code="loadBalancer" /></td>
    <td><code>object</code></td>
    <td>Load balancer configuration. (id: BareMetalAdminLoadBalancerConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="localName" /></td>
    <td><code>string</code></td>
    <td>Output only. The object name of the bare metal cluster custom resource. This field is used to support conflicting names when enrolling existing clusters to the API. When used as a part of cluster enrollment, this field will differ from the ID in the resource name. For new clusters, this field will match the user provided cluster name and be visible in the last component of the resource name. It is not modifiable. All users should use this name to access their cluster using gkectl or kubectl and should expect to see the local name when viewing admin cluster controller logs.</td>
</tr>
<tr>
    <td><CopyableCode code="maintenanceConfig" /></td>
    <td><code>object</code></td>
    <td>Maintenance configuration. (id: BareMetalAdminMaintenanceConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="maintenanceStatus" /></td>
    <td><code>object</code></td>
    <td>Output only. MaintenanceStatus representing state of maintenance. (id: BareMetalAdminMaintenanceStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="networkConfig" /></td>
    <td><code>object</code></td>
    <td>Network configuration. (id: BareMetalAdminNetworkConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="nodeAccessConfig" /></td>
    <td><code>object</code></td>
    <td>Node access related configurations. (id: BareMetalAdminNodeAccessConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="nodeConfig" /></td>
    <td><code>object</code></td>
    <td>Workload node configuration. (id: BareMetalAdminWorkloadNodeConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="osEnvironmentConfig" /></td>
    <td><code>object</code></td>
    <td>OS environment related configurations. (id: BareMetalAdminOsEnvironmentConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="proxy" /></td>
    <td><code>object</code></td>
    <td>Proxy configuration. (id: BareMetalAdminProxyConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. If set, there are currently changes in flight to the bare metal Admin Cluster.</td>
</tr>
<tr>
    <td><CopyableCode code="securityConfig" /></td>
    <td><code>object</code></td>
    <td>Security related configuration. (id: BareMetalAdminSecurityConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The current state of the bare metal admin cluster. (STATE_UNSPECIFIED, PROVISIONING, RUNNING, RECONCILING, STOPPING, ERROR, DEGRADED)</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>object</code></td>
    <td>Output only. ResourceStatus representing detailed cluster status. (id: ResourceStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="storage" /></td>
    <td><code>object</code></td>
    <td>Storage configuration. (id: BareMetalAdminStorageConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. The unique identifier of the bare metal admin cluster.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which this bare metal admin cluster was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="validationCheck" /></td>
    <td><code>object</code></td>
    <td>Output only. ValidationCheck representing the result of the preflight check. (id: ValidationCheck)</td>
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
    <td><a href="#projects_locations_bare_metal_admin_clusters_get"><CopyableCode code="projects_locations_bare_metal_admin_clusters_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-bare_metal_admin_clusters_id"><code>bare_metal_admin_clusters_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-allow_missing"><code>allow_missing</code></a>, <a href="#parameter-view"><code>view</code></a></td>
    <td>Gets details of a single bare metal admin cluster.</td>
</tr>
<tr>
    <td><a href="#projects_locations_bare_metal_admin_clusters_list"><CopyableCode code="projects_locations_bare_metal_admin_clusters_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-allow_missing"><code>allow_missing</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-view"><code>view</code></a></td>
    <td>Lists bare metal admin clusters in a given project and location.</td>
</tr>
<tr>
    <td><a href="#projects_locations_bare_metal_admin_clusters_create"><CopyableCode code="projects_locations_bare_metal_admin_clusters_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-allow_preflight_failure"><code>allow_preflight_failure</code></a>, <a href="#parameter-bare_metal_admin_cluster_id"><code>bare_metal_admin_cluster_id</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Creates a new bare metal admin cluster in a given project and location. The API needs to be combined with creating a bootstrap cluster to work. See: https://cloud.google.com/anthos/clusters/docs/bare-metal/latest/installing/creating-clusters/create-admin-cluster-api#prepare_bootstrap_environment</td>
</tr>
<tr>
    <td><a href="#projects_locations_bare_metal_admin_clusters_patch"><CopyableCode code="projects_locations_bare_metal_admin_clusters_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-bare_metal_admin_clusters_id"><code>bare_metal_admin_clusters_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Updates the parameters of a single bare metal admin cluster.</td>
</tr>
<tr>
    <td><a href="#projects_locations_bare_metal_admin_clusters_enroll"><CopyableCode code="projects_locations_bare_metal_admin_clusters_enroll" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Enrolls an existing bare metal admin cluster to the Anthos On-Prem API within a given project and location. Through enrollment, an existing admin cluster will become Anthos On-Prem API managed. The corresponding GCP resources will be created and all future modifications to the cluster will be expected to be performed through the API.</td>
</tr>
<tr>
    <td><a href="#projects_locations_bare_metal_admin_clusters_query_version_config"><CopyableCode code="projects_locations_bare_metal_admin_clusters_query_version_config" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-upgradeConfig.clusterName"><code>upgradeConfig.clusterName</code></a></td>
    <td>Queries the bare metal admin cluster version config.</td>
</tr>
<tr>
    <td><a href="#projects_locations_bare_metal_admin_clusters_unenroll"><CopyableCode code="projects_locations_bare_metal_admin_clusters_unenroll" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-bareMetalAdminClustersId"><code>bareMetalAdminClustersId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-allowMissing"><code>allowMissing</code></a>, <a href="#parameter-etag"><code>etag</code></a>, <a href="#parameter-ignoreErrors"><code>ignoreErrors</code></a>, <a href="#parameter-validateOnly"><code>validateOnly</code></a></td>
    <td>Unenrolls an existing bare metal admin cluster from the Anthos On-Prem API within a given project and location. Unenrollment removes the Cloud reference to the cluster without modifying the underlying OnPrem Resources. Clusters will continue to run; however, they will no longer be accessible through the Anthos On-Prem API or its clients.</td>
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
<tr id="parameter-bareMetalAdminClustersId">
    <td><CopyableCode code="bareMetalAdminClustersId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-bare_metal_admin_clusters_id">
    <td><CopyableCode code="bare_metal_admin_clusters_id" /></td>
    <td><code>string</code></td>
    <td> (wire: bareMetalAdminClustersId)</td>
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
<tr id="parameter-allowMissing">
    <td><CopyableCode code="allowMissing" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr id="parameter-allow_missing">
    <td><CopyableCode code="allow_missing" /></td>
    <td><code>boolean</code></td>
    <td> (wire: allowMissing)</td>
</tr>
<tr id="parameter-allow_preflight_failure">
    <td><CopyableCode code="allow_preflight_failure" /></td>
    <td><code>boolean</code></td>
    <td> (wire: allowPreflightFailure)</td>
</tr>
<tr id="parameter-bare_metal_admin_cluster_id">
    <td><CopyableCode code="bare_metal_admin_cluster_id" /></td>
    <td><code>string</code></td>
    <td> (wire: bareMetalAdminClusterId)</td>
</tr>
<tr id="parameter-etag">
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-ignoreErrors">
    <td><CopyableCode code="ignoreErrors" /></td>
    <td><code>boolean</code></td>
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
<tr id="parameter-upgradeConfig.clusterName">
    <td><CopyableCode code="upgradeConfig.clusterName" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-validateOnly">
    <td><CopyableCode code="validateOnly" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr id="parameter-validate_only">
    <td><CopyableCode code="validate_only" /></td>
    <td><code>boolean</code></td>
    <td> (wire: validateOnly)</td>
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
    defaultValue="projects_locations_bare_metal_admin_clusters_get"
    values={[
        { label: 'projects_locations_bare_metal_admin_clusters_get', value: 'projects_locations_bare_metal_admin_clusters_get' },
        { label: 'projects_locations_bare_metal_admin_clusters_list', value: 'projects_locations_bare_metal_admin_clusters_list' }
    ]}
>
<TabItem value="projects_locations_bare_metal_admin_clusters_get">

Gets details of a single bare metal admin cluster.

```sql
SELECT
name,
annotations,
bareMetalVersion,
binaryAuthorization,
clusterOperations,
controlPlane,
createTime,
deleteTime,
description,
endpoint,
etag,
fleet,
loadBalancer,
localName,
maintenanceConfig,
maintenanceStatus,
networkConfig,
nodeAccessConfig,
nodeConfig,
osEnvironmentConfig,
proxy,
reconciling,
securityConfig,
state,
status,
storage,
uid,
updateTime,
validationCheck
FROM google.gkeonprem.bare_metal_admin_clusters
WHERE locations_id = '{{ locations_id }}' -- required
AND bare_metal_admin_clusters_id = '{{ bare_metal_admin_clusters_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND allow_missing = '{{ allow_missing }}'
AND view = '{{ view }}'
;
```
</TabItem>
<TabItem value="projects_locations_bare_metal_admin_clusters_list">

Lists bare metal admin clusters in a given project and location.

```sql
SELECT
name,
annotations,
bareMetalVersion,
binaryAuthorization,
clusterOperations,
controlPlane,
createTime,
deleteTime,
description,
endpoint,
etag,
fleet,
loadBalancer,
localName,
maintenanceConfig,
maintenanceStatus,
networkConfig,
nodeAccessConfig,
nodeConfig,
osEnvironmentConfig,
proxy,
reconciling,
securityConfig,
state,
status,
storage,
uid,
updateTime,
validationCheck
FROM google.gkeonprem.bare_metal_admin_clusters
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND allow_missing = '{{ allow_missing }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND view = '{{ view }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_locations_bare_metal_admin_clusters_create"
    values={[
        { label: 'projects_locations_bare_metal_admin_clusters_create', value: 'projects_locations_bare_metal_admin_clusters_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_bare_metal_admin_clusters_create">

Creates a new bare metal admin cluster in a given project and location. The API needs to be combined with creating a bootstrap cluster to work. See: https://cloud.google.com/anthos/clusters/docs/bare-metal/latest/installing/creating-clusters/create-admin-cluster-api#prepare_bootstrap_environment

```sql
INSERT INTO google.gkeonprem.bare_metal_admin_clusters (
data__annotations,
data__bareMetalVersion,
data__binaryAuthorization,
data__clusterOperations,
data__controlPlane,
data__description,
data__etag,
data__loadBalancer,
data__maintenanceConfig,
data__name,
data__networkConfig,
data__nodeAccessConfig,
data__nodeConfig,
data__osEnvironmentConfig,
data__proxy,
data__securityConfig,
data__storage,
locations_id,
projectsId,
allow_preflight_failure,
bare_metal_admin_cluster_id,
validate_only
)
SELECT 
'{{ annotations }}',
'{{ bareMetalVersion }}',
'{{ binaryAuthorization }}',
'{{ clusterOperations }}',
'{{ controlPlane }}',
'{{ description }}',
'{{ etag }}',
'{{ loadBalancer }}',
'{{ maintenanceConfig }}',
'{{ name }}',
'{{ networkConfig }}',
'{{ nodeAccessConfig }}',
'{{ nodeConfig }}',
'{{ osEnvironmentConfig }}',
'{{ proxy }}',
'{{ securityConfig }}',
'{{ storage }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ allow_preflight_failure }}',
'{{ bare_metal_admin_cluster_id }}',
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
- name: bare_metal_admin_clusters
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the bare_metal_admin_clusters resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the bare_metal_admin_clusters resource.
    - name: annotations
      value: "{{ annotations }}"
      description: |
        Annotations on the bare metal admin cluster. This field has the same restrictions as Kubernetes annotations. The total size of all keys and values combined is limited to 256k. Key can have 2 segments: prefix (optional) and name (required), separated by a slash (/). Prefix must be a DNS subdomain. Name must be 63 characters or less, begin and end with alphanumerics, with dashes (-), underscores (_), dots (.), and alphanumerics between.
    - name: bareMetalVersion
      value: "{{ bareMetalVersion }}"
      description: |
        The Anthos clusters on bare metal version for the bare metal admin cluster.
    - name: binaryAuthorization
      description: |
        Binary Authorization related configurations.
      value:
        evaluationMode: "{{ evaluationMode }}"
    - name: clusterOperations
      description: |
        Cluster operations configuration.
      value:
        enableApplicationLogs: {{ enableApplicationLogs }}
    - name: controlPlane
      description: |
        Control plane configuration.
      value:
        apiServerArgs:
          - argument: "{{ argument }}"
            value: "{{ value }}"
        controlPlaneNodePoolConfig:
          nodePoolConfig:
            kubeletConfig:
              registryBurst: {{ registryBurst }}
              registryPullQps: {{ registryPullQps }}
              serializeImagePullsDisabled: {{ serializeImagePullsDisabled }}
            labels: "{{ labels }}"
            nodeConfigs:
              - labels: "{{ labels }}"
                nodeIp: "{{ nodeIp }}"
            operatingSystem: "{{ operatingSystem }}"
            taints:
              - effect: "{{ effect }}"
                key: "{{ key }}"
                value: "{{ value }}"
    - name: description
      value: "{{ description }}"
      description: |
        A human readable description of this bare metal admin cluster.
    - name: etag
      value: "{{ etag }}"
      description: |
        This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding. Allows clients to perform consistent read-modify-writes through optimistic concurrency control.
    - name: loadBalancer
      description: |
        Load balancer configuration.
      value:
        bgpLbConfig:
          addressPools:
            - addresses: "{{ addresses }}"
              avoidBuggyIps: {{ avoidBuggyIps }}
              manualAssign: {{ manualAssign }}
              pool: "{{ pool }}"
          asn: "{{ asn }}"
          bgpPeerConfigs:
            - asn: "{{ asn }}"
              controlPlaneNodes: "{{ controlPlaneNodes }}"
              ipAddress: "{{ ipAddress }}"
          loadBalancerNodePoolConfig:
            nodePoolConfig:
              kubeletConfig:
                registryBurst: {{ registryBurst }}
                registryPullQps: {{ registryPullQps }}
                serializeImagePullsDisabled: {{ serializeImagePullsDisabled }}
              labels: "{{ labels }}"
              nodeConfigs:
                - labels: "{{ labels }}"
                  nodeIp: "{{ nodeIp }}"
              operatingSystem: "{{ operatingSystem }}"
              taints:
                - effect: "{{ effect }}"
                  key: "{{ key }}"
                  value: "{{ value }}"
        manualLbConfig:
          enabled: {{ enabled }}
        portConfig:
          controlPlaneLoadBalancerPort: {{ controlPlaneLoadBalancerPort }}
        vipConfig:
          controlPlaneVip: "{{ controlPlaneVip }}"
    - name: maintenanceConfig
      description: |
        Maintenance configuration.
      value:
        maintenanceAddressCidrBlocks:
          - "{{ maintenanceAddressCidrBlocks }}"
    - name: name
      value: "{{ name }}"
      description: |
        Immutable. The bare metal admin cluster resource name.
    - name: networkConfig
      description: |
        Network configuration.
      value:
        advancedNetworking: {{ advancedNetworking }}
        islandModeCidr:
          podAddressCidrBlocks:
            - "{{ podAddressCidrBlocks }}"
          serviceAddressCidrBlocks:
            - "{{ serviceAddressCidrBlocks }}"
        multipleNetworkInterfacesConfig:
          enabled: {{ enabled }}
    - name: nodeAccessConfig
      description: |
        Node access related configurations.
      value:
        loginUser: "{{ loginUser }}"
    - name: nodeConfig
      description: |
        Workload node configuration.
      value:
        maxPodsPerNode: "{{ maxPodsPerNode }}"
    - name: osEnvironmentConfig
      description: |
        OS environment related configurations.
      value:
        packageRepoExcluded: {{ packageRepoExcluded }}
    - name: proxy
      description: |
        Proxy configuration.
      value:
        noProxy:
          - "{{ noProxy }}"
        uri: "{{ uri }}"
    - name: securityConfig
      description: |
        Security related configuration.
      value:
        authorization:
          adminUsers:
            - username: "{{ username }}"
    - name: storage
      description: |
        Storage configuration.
      value:
        lvpNodeMountsConfig:
          path: "{{ path }}"
          storageClass: "{{ storageClass }}"
        lvpShareConfig:
          lvpConfig:
            path: "{{ path }}"
            storageClass: "{{ storageClass }}"
          sharedPathPvCount: {{ sharedPathPvCount }}
    - name: allow_preflight_failure
      value: {{ allow_preflight_failure }}
    - name: bare_metal_admin_cluster_id
      value: "{{ bare_metal_admin_cluster_id }}"
    - name: validate_only
      value: {{ validate_only }}
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_bare_metal_admin_clusters_patch"
    values={[
        { label: 'projects_locations_bare_metal_admin_clusters_patch', value: 'projects_locations_bare_metal_admin_clusters_patch' }
    ]}
>
<TabItem value="projects_locations_bare_metal_admin_clusters_patch">

Updates the parameters of a single bare metal admin cluster.

```sql
UPDATE google.gkeonprem.bare_metal_admin_clusters
SET 
data__annotations = '{{ annotations }}',
data__bareMetalVersion = '{{ bareMetalVersion }}',
data__binaryAuthorization = '{{ binaryAuthorization }}',
data__clusterOperations = '{{ clusterOperations }}',
data__controlPlane = '{{ controlPlane }}',
data__description = '{{ description }}',
data__etag = '{{ etag }}',
data__loadBalancer = '{{ loadBalancer }}',
data__maintenanceConfig = '{{ maintenanceConfig }}',
data__name = '{{ name }}',
data__networkConfig = '{{ networkConfig }}',
data__nodeAccessConfig = '{{ nodeAccessConfig }}',
data__nodeConfig = '{{ nodeConfig }}',
data__osEnvironmentConfig = '{{ osEnvironmentConfig }}',
data__proxy = '{{ proxy }}',
data__securityConfig = '{{ securityConfig }}',
data__storage = '{{ storage }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND bare_metal_admin_clusters_id = '{{ bare_metal_admin_clusters_id }}' --required
AND projectsId = '{{ projectsId }}' --required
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


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="projects_locations_bare_metal_admin_clusters_enroll"
    values={[
        { label: 'projects_locations_bare_metal_admin_clusters_enroll', value: 'projects_locations_bare_metal_admin_clusters_enroll' },
        { label: 'projects_locations_bare_metal_admin_clusters_query_version_config', value: 'projects_locations_bare_metal_admin_clusters_query_version_config' },
        { label: 'projects_locations_bare_metal_admin_clusters_unenroll', value: 'projects_locations_bare_metal_admin_clusters_unenroll' }
    ]}
>
<TabItem value="projects_locations_bare_metal_admin_clusters_enroll">

Enrolls an existing bare metal admin cluster to the Anthos On-Prem API within a given project and location. Through enrollment, an existing admin cluster will become Anthos On-Prem API managed. The corresponding GCP resources will be created and all future modifications to the cluster will be expected to be performed through the API.

```sql
EXEC google.gkeonprem.bare_metal_admin_clusters.projects_locations_bare_metal_admin_clusters_enroll 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"bareMetalAdminClusterId": "{{ bareMetalAdminClusterId }}", 
"membership": "{{ membership }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_bare_metal_admin_clusters_query_version_config">

Queries the bare metal admin cluster version config.

```sql
EXEC google.gkeonprem.bare_metal_admin_clusters.projects_locations_bare_metal_admin_clusters_query_version_config 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required, 
@upgradeConfig.clusterName='{{ upgradeConfig.clusterName }}'
;
```
</TabItem>
<TabItem value="projects_locations_bare_metal_admin_clusters_unenroll">

Unenrolls an existing bare metal admin cluster from the Anthos On-Prem API within a given project and location. Unenrollment removes the Cloud reference to the cluster without modifying the underlying OnPrem Resources. Clusters will continue to run; however, they will no longer be accessible through the Anthos On-Prem API or its clients.

```sql
EXEC google.gkeonprem.bare_metal_admin_clusters.projects_locations_bare_metal_admin_clusters_unenroll 
@locationsId='{{ locationsId }}' --required, 
@bareMetalAdminClustersId='{{ bareMetalAdminClustersId }}' --required, 
@projectsId='{{ projectsId }}' --required, 
@allowMissing={{ allowMissing }}, 
@etag='{{ etag }}', 
@ignoreErrors={{ ignoreErrors }}, 
@validateOnly={{ validateOnly }}
;
```
</TabItem>
</Tabs>
