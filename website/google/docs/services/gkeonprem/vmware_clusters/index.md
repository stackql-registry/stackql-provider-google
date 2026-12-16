--- 
title: vmware_clusters
hide_title: false
hide_table_of_contents: false
keywords:
  - vmware_clusters
  - gkeonprem
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the vmware_clusters resource in the google gkeonprem service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>vmware_clusters</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="vmware_clusters" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.gkeonprem.vmware_clusters" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_vmware_clusters_get"
    values={[
        { label: 'projects_locations_vmware_clusters_get', value: 'projects_locations_vmware_clusters_get' },
        { label: 'projects_locations_vmware_clusters_list', value: 'projects_locations_vmware_clusters_list' }
    ]}
>
<TabItem value="projects_locations_vmware_clusters_get">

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
    <td>Immutable. The VMware user cluster resource name.</td>
</tr>
<tr>
    <td><CopyableCode code="adminClusterMembership" /></td>
    <td><code>string</code></td>
    <td>Required. The admin cluster this VMware user cluster belongs to. This is the full resource name of the admin cluster's fleet membership. In the future, references to other resource types might be allowed if admin clusters are modeled as their own resources.</td>
</tr>
<tr>
    <td><CopyableCode code="adminClusterName" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the VMware admin cluster hosting this user cluster.</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Annotations on the VMware user cluster. This field has the same restrictions as Kubernetes annotations. The total size of all keys and values combined is limited to 256k. Key can have 2 segments: prefix (optional) and name (required), separated by a slash (/). Prefix must be a DNS subdomain. Name must be 63 characters or less, begin and end with alphanumerics, with dashes (-), underscores (_), dots (.), and alphanumerics between.</td>
</tr>
<tr>
    <td><CopyableCode code="antiAffinityGroups" /></td>
    <td><code>object</code></td>
    <td>AAGConfig specifies whether to spread VMware user cluster nodes across at least three physical hosts in the datacenter. (id: VmwareAAGConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="authorization" /></td>
    <td><code>object</code></td>
    <td>RBAC policy that will be applied and managed by the Anthos On-Prem API. (id: Authorization)</td>
</tr>
<tr>
    <td><CopyableCode code="autoRepairConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration for auto repairing. (id: VmwareAutoRepairConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="binaryAuthorization" /></td>
    <td><code>object</code></td>
    <td>Binary Authorization related configurations. (id: BinaryAuthorization)</td>
</tr>
<tr>
    <td><CopyableCode code="controlPlaneNode" /></td>
    <td><code>object</code></td>
    <td>VMware user cluster control plane nodes must have either 1 or 3 replicas. (id: VmwareControlPlaneNodeConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which VMware user cluster was created.</td>
</tr>
<tr>
    <td><CopyableCode code="dataplaneV2" /></td>
    <td><code>object</code></td>
    <td>VmwareDataplaneV2Config specifies configuration for Dataplane V2. (id: VmwareDataplaneV2Config)</td>
</tr>
<tr>
    <td><CopyableCode code="deleteTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which VMware user cluster was deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>A human readable description of this VMware user cluster.</td>
</tr>
<tr>
    <td><CopyableCode code="disableBundledIngress" /></td>
    <td><code>boolean</code></td>
    <td>Disable bundled ingress.</td>
</tr>
<tr>
    <td><CopyableCode code="enableAdvancedCluster" /></td>
    <td><code>boolean</code></td>
    <td>Enable advanced cluster.</td>
</tr>
<tr>
    <td><CopyableCode code="enableControlPlaneV2" /></td>
    <td><code>boolean</code></td>
    <td>Enable control plane V2. Default to false.</td>
</tr>
<tr>
    <td><CopyableCode code="endpoint" /></td>
    <td><code>string</code></td>
    <td>Output only. The DNS name of VMware user cluster's API server.</td>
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
    <td>Load balancer configuration. (id: VmwareLoadBalancerConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="localName" /></td>
    <td><code>string</code></td>
    <td>Output only. The object name of the VMware OnPremUserCluster custom resource on the associated admin cluster. This field is used to support conflicting names when enrolling existing clusters to the API. When used as a part of cluster enrollment, this field will differ from the ID in the resource name. For new clusters, this field will match the user provided cluster name and be visible in the last component of the resource name. It is not modifiable. All users should use this name to access their cluster using gkectl or kubectl and should expect to see the local name when viewing admin cluster controller logs.</td>
</tr>
<tr>
    <td><CopyableCode code="networkConfig" /></td>
    <td><code>object</code></td>
    <td>The VMware user cluster network configuration. (id: VmwareNetworkConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="onPremVersion" /></td>
    <td><code>string</code></td>
    <td>Required. The Anthos clusters on the VMware version for your user cluster.</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. If set, there are currently changes in flight to the VMware user cluster.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The current state of VMware user cluster. (STATE_UNSPECIFIED, PROVISIONING, RUNNING, RECONCILING, STOPPING, ERROR, DEGRADED)</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>object</code></td>
    <td>Output only. ResourceStatus representing detailed cluster state. (id: ResourceStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="storage" /></td>
    <td><code>object</code></td>
    <td>Storage configuration. (id: VmwareStorageConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. The unique identifier of the VMware user cluster.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which VMware user cluster was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="upgradePolicy" /></td>
    <td><code>object</code></td>
    <td>Specifies upgrade policy for the cluster. (id: VmwareClusterUpgradePolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="validationCheck" /></td>
    <td><code>object</code></td>
    <td>Output only. ValidationCheck represents the result of the preflight check job. (id: ValidationCheck)</td>
</tr>
<tr>
    <td><CopyableCode code="vcenter" /></td>
    <td><code>object</code></td>
    <td>VmwareVCenterConfig specifies vCenter config for the user cluster. If unspecified, it is inherited from the admin cluster. (id: VmwareVCenterConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="vmTrackingEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Enable VM tracking.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_vmware_clusters_list">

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
    <td>Immutable. The VMware user cluster resource name.</td>
</tr>
<tr>
    <td><CopyableCode code="adminClusterMembership" /></td>
    <td><code>string</code></td>
    <td>Required. The admin cluster this VMware user cluster belongs to. This is the full resource name of the admin cluster's fleet membership. In the future, references to other resource types might be allowed if admin clusters are modeled as their own resources.</td>
</tr>
<tr>
    <td><CopyableCode code="adminClusterName" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the VMware admin cluster hosting this user cluster.</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Annotations on the VMware user cluster. This field has the same restrictions as Kubernetes annotations. The total size of all keys and values combined is limited to 256k. Key can have 2 segments: prefix (optional) and name (required), separated by a slash (/). Prefix must be a DNS subdomain. Name must be 63 characters or less, begin and end with alphanumerics, with dashes (-), underscores (_), dots (.), and alphanumerics between.</td>
</tr>
<tr>
    <td><CopyableCode code="antiAffinityGroups" /></td>
    <td><code>object</code></td>
    <td>AAGConfig specifies whether to spread VMware user cluster nodes across at least three physical hosts in the datacenter. (id: VmwareAAGConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="authorization" /></td>
    <td><code>object</code></td>
    <td>RBAC policy that will be applied and managed by the Anthos On-Prem API. (id: Authorization)</td>
</tr>
<tr>
    <td><CopyableCode code="autoRepairConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration for auto repairing. (id: VmwareAutoRepairConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="binaryAuthorization" /></td>
    <td><code>object</code></td>
    <td>Binary Authorization related configurations. (id: BinaryAuthorization)</td>
</tr>
<tr>
    <td><CopyableCode code="controlPlaneNode" /></td>
    <td><code>object</code></td>
    <td>VMware user cluster control plane nodes must have either 1 or 3 replicas. (id: VmwareControlPlaneNodeConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which VMware user cluster was created.</td>
</tr>
<tr>
    <td><CopyableCode code="dataplaneV2" /></td>
    <td><code>object</code></td>
    <td>VmwareDataplaneV2Config specifies configuration for Dataplane V2. (id: VmwareDataplaneV2Config)</td>
</tr>
<tr>
    <td><CopyableCode code="deleteTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which VMware user cluster was deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>A human readable description of this VMware user cluster.</td>
</tr>
<tr>
    <td><CopyableCode code="disableBundledIngress" /></td>
    <td><code>boolean</code></td>
    <td>Disable bundled ingress.</td>
</tr>
<tr>
    <td><CopyableCode code="enableAdvancedCluster" /></td>
    <td><code>boolean</code></td>
    <td>Enable advanced cluster.</td>
</tr>
<tr>
    <td><CopyableCode code="enableControlPlaneV2" /></td>
    <td><code>boolean</code></td>
    <td>Enable control plane V2. Default to false.</td>
</tr>
<tr>
    <td><CopyableCode code="endpoint" /></td>
    <td><code>string</code></td>
    <td>Output only. The DNS name of VMware user cluster's API server.</td>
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
    <td>Load balancer configuration. (id: VmwareLoadBalancerConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="localName" /></td>
    <td><code>string</code></td>
    <td>Output only. The object name of the VMware OnPremUserCluster custom resource on the associated admin cluster. This field is used to support conflicting names when enrolling existing clusters to the API. When used as a part of cluster enrollment, this field will differ from the ID in the resource name. For new clusters, this field will match the user provided cluster name and be visible in the last component of the resource name. It is not modifiable. All users should use this name to access their cluster using gkectl or kubectl and should expect to see the local name when viewing admin cluster controller logs.</td>
</tr>
<tr>
    <td><CopyableCode code="networkConfig" /></td>
    <td><code>object</code></td>
    <td>The VMware user cluster network configuration. (id: VmwareNetworkConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="onPremVersion" /></td>
    <td><code>string</code></td>
    <td>Required. The Anthos clusters on the VMware version for your user cluster.</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. If set, there are currently changes in flight to the VMware user cluster.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The current state of VMware user cluster. (STATE_UNSPECIFIED, PROVISIONING, RUNNING, RECONCILING, STOPPING, ERROR, DEGRADED)</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>object</code></td>
    <td>Output only. ResourceStatus representing detailed cluster state. (id: ResourceStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="storage" /></td>
    <td><code>object</code></td>
    <td>Storage configuration. (id: VmwareStorageConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. The unique identifier of the VMware user cluster.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which VMware user cluster was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="upgradePolicy" /></td>
    <td><code>object</code></td>
    <td>Specifies upgrade policy for the cluster. (id: VmwareClusterUpgradePolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="validationCheck" /></td>
    <td><code>object</code></td>
    <td>Output only. ValidationCheck represents the result of the preflight check job. (id: ValidationCheck)</td>
</tr>
<tr>
    <td><CopyableCode code="vcenter" /></td>
    <td><code>object</code></td>
    <td>VmwareVCenterConfig specifies vCenter config for the user cluster. If unspecified, it is inherited from the admin cluster. (id: VmwareVCenterConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="vmTrackingEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Enable VM tracking.</td>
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
    <td><a href="#projects_locations_vmware_clusters_get"><CopyableCode code="projects_locations_vmware_clusters_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-vmware_clusters_id"><code>vmware_clusters_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-allow_missing"><code>allow_missing</code></a>, <a href="#parameter-view"><code>view</code></a></td>
    <td>Gets details of a single VMware Cluster.</td>
</tr>
<tr>
    <td><a href="#projects_locations_vmware_clusters_list"><CopyableCode code="projects_locations_vmware_clusters_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-allow_missing"><code>allow_missing</code></a>, <a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-view"><code>view</code></a></td>
    <td>Lists VMware Clusters in a given project and location.</td>
</tr>
<tr>
    <td><a href="#projects_locations_vmware_clusters_create"><CopyableCode code="projects_locations_vmware_clusters_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-allow_preflight_failure"><code>allow_preflight_failure</code></a>, <a href="#parameter-skip_validations"><code>skip_validations</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a>, <a href="#parameter-vmware_cluster_id"><code>vmware_cluster_id</code></a></td>
    <td>Creates a new VMware user cluster in a given project and location.</td>
</tr>
<tr>
    <td><a href="#projects_locations_vmware_clusters_patch"><CopyableCode code="projects_locations_vmware_clusters_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-vmware_clusters_id"><code>vmware_clusters_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-skip_validations"><code>skip_validations</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Updates the parameters of a single VMware cluster.</td>
</tr>
<tr>
    <td><a href="#projects_locations_vmware_clusters_delete"><CopyableCode code="projects_locations_vmware_clusters_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-vmware_clusters_id"><code>vmware_clusters_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-allow_missing"><code>allow_missing</code></a>, <a href="#parameter-etag"><code>etag</code></a>, <a href="#parameter-force"><code>force</code></a>, <a href="#parameter-ignore_errors"><code>ignore_errors</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Deletes a single VMware Cluster.</td>
</tr>
<tr>
    <td><a href="#projects_locations_vmware_clusters_enroll"><CopyableCode code="projects_locations_vmware_clusters_enroll" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Enrolls an existing VMware user cluster and its node pools to the Anthos On-Prem API within a given project and location. Through enrollment, an existing cluster will become Anthos On-Prem API managed. The corresponding GCP resources will be created and all future modifications to the cluster and/or its node pools will be expected to be performed through the API.</td>
</tr>
<tr>
    <td><a href="#projects_locations_vmware_clusters_query_version_config"><CopyableCode code="projects_locations_vmware_clusters_query_version_config" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-createConfig.adminClusterMembership"><code>createConfig.adminClusterMembership</code></a>, <a href="#parameter-createConfig.adminClusterName"><code>createConfig.adminClusterName</code></a>, <a href="#parameter-upgradeConfig.clusterName"><code>upgradeConfig.clusterName</code></a></td>
    <td>Queries the VMware user cluster version config.</td>
</tr>
<tr>
    <td><a href="#projects_locations_vmware_clusters_unenroll"><CopyableCode code="projects_locations_vmware_clusters_unenroll" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-vmwareClustersId"><code>vmwareClustersId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-allowMissing"><code>allowMissing</code></a>, <a href="#parameter-etag"><code>etag</code></a>, <a href="#parameter-force"><code>force</code></a>, <a href="#parameter-validateOnly"><code>validateOnly</code></a></td>
    <td>Unenrolls an existing VMware user cluster and its node pools from the Anthos On-Prem API within a given project and location. Unenrollment removes the Cloud reference to the cluster without modifying the underlying OnPrem Resources. Clusters and node pools will continue to run; however, they will no longer be accessible through the Anthos On-Prem API or UI.</td>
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
<tr id="parameter-vmwareClustersId">
    <td><CopyableCode code="vmwareClustersId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-vmware_clusters_id">
    <td><CopyableCode code="vmware_clusters_id" /></td>
    <td><code>string</code></td>
    <td> (wire: vmwareClustersId)</td>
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
<tr id="parameter-createConfig.adminClusterMembership">
    <td><CopyableCode code="createConfig.adminClusterMembership" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-createConfig.adminClusterName">
    <td><CopyableCode code="createConfig.adminClusterName" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-etag">
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-force">
    <td><CopyableCode code="force" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr id="parameter-ignore_errors">
    <td><CopyableCode code="ignore_errors" /></td>
    <td><code>boolean</code></td>
    <td> (wire: ignoreErrors)</td>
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
<tr id="parameter-skip_validations">
    <td><CopyableCode code="skip_validations" /></td>
    <td><code>string</code></td>
    <td> (wire: skipValidations)</td>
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
<tr id="parameter-vmware_cluster_id">
    <td><CopyableCode code="vmware_cluster_id" /></td>
    <td><code>string</code></td>
    <td> (wire: vmwareClusterId)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_vmware_clusters_get"
    values={[
        { label: 'projects_locations_vmware_clusters_get', value: 'projects_locations_vmware_clusters_get' },
        { label: 'projects_locations_vmware_clusters_list', value: 'projects_locations_vmware_clusters_list' }
    ]}
>
<TabItem value="projects_locations_vmware_clusters_get">

Gets details of a single VMware Cluster.

```sql
SELECT
name,
adminClusterMembership,
adminClusterName,
annotations,
antiAffinityGroups,
authorization,
autoRepairConfig,
binaryAuthorization,
controlPlaneNode,
createTime,
dataplaneV2,
deleteTime,
description,
disableBundledIngress,
enableAdvancedCluster,
enableControlPlaneV2,
endpoint,
etag,
fleet,
loadBalancer,
localName,
networkConfig,
onPremVersion,
reconciling,
state,
status,
storage,
uid,
updateTime,
upgradePolicy,
validationCheck,
vcenter,
vmTrackingEnabled
FROM google.gkeonprem.vmware_clusters
WHERE locations_id = '{{ locations_id }}' -- required
AND vmware_clusters_id = '{{ vmware_clusters_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND allow_missing = '{{ allow_missing }}'
AND view = '{{ view }}'
;
```
</TabItem>
<TabItem value="projects_locations_vmware_clusters_list">

Lists VMware Clusters in a given project and location.

```sql
SELECT
name,
adminClusterMembership,
adminClusterName,
annotations,
antiAffinityGroups,
authorization,
autoRepairConfig,
binaryAuthorization,
controlPlaneNode,
createTime,
dataplaneV2,
deleteTime,
description,
disableBundledIngress,
enableAdvancedCluster,
enableControlPlaneV2,
endpoint,
etag,
fleet,
loadBalancer,
localName,
networkConfig,
onPremVersion,
reconciling,
state,
status,
storage,
uid,
updateTime,
upgradePolicy,
validationCheck,
vcenter,
vmTrackingEnabled
FROM google.gkeonprem.vmware_clusters
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND allow_missing = '{{ allow_missing }}'
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND view = '{{ view }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_locations_vmware_clusters_create"
    values={[
        { label: 'projects_locations_vmware_clusters_create', value: 'projects_locations_vmware_clusters_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_vmware_clusters_create">

Creates a new VMware user cluster in a given project and location.

```sql
INSERT INTO google.gkeonprem.vmware_clusters (
data__adminClusterMembership,
data__annotations,
data__antiAffinityGroups,
data__authorization,
data__autoRepairConfig,
data__binaryAuthorization,
data__controlPlaneNode,
data__dataplaneV2,
data__description,
data__disableBundledIngress,
data__enableAdvancedCluster,
data__enableControlPlaneV2,
data__etag,
data__loadBalancer,
data__name,
data__networkConfig,
data__onPremVersion,
data__storage,
data__upgradePolicy,
data__vcenter,
data__vmTrackingEnabled,
locations_id,
projectsId,
allow_preflight_failure,
skip_validations,
validate_only,
vmware_cluster_id
)
SELECT 
'{{ adminClusterMembership }}',
'{{ annotations }}',
'{{ antiAffinityGroups }}',
'{{ authorization }}',
'{{ autoRepairConfig }}',
'{{ binaryAuthorization }}',
'{{ controlPlaneNode }}',
'{{ dataplaneV2 }}',
'{{ description }}',
{{ disableBundledIngress }},
{{ enableAdvancedCluster }},
{{ enableControlPlaneV2 }},
'{{ etag }}',
'{{ loadBalancer }}',
'{{ name }}',
'{{ networkConfig }}',
'{{ onPremVersion }}',
'{{ storage }}',
'{{ upgradePolicy }}',
'{{ vcenter }}',
{{ vmTrackingEnabled }},
'{{ locations_id }}',
'{{ projectsId }}',
'{{ allow_preflight_failure }}',
'{{ skip_validations }}',
'{{ validate_only }}',
'{{ vmware_cluster_id }}'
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
- name: vmware_clusters
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the vmware_clusters resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the vmware_clusters resource.
    - name: adminClusterMembership
      value: "{{ adminClusterMembership }}"
      description: |
        Required. The admin cluster this VMware user cluster belongs to. This is the full resource name of the admin cluster's fleet membership. In the future, references to other resource types might be allowed if admin clusters are modeled as their own resources.
    - name: annotations
      value: "{{ annotations }}"
      description: |
        Annotations on the VMware user cluster. This field has the same restrictions as Kubernetes annotations. The total size of all keys and values combined is limited to 256k. Key can have 2 segments: prefix (optional) and name (required), separated by a slash (/). Prefix must be a DNS subdomain. Name must be 63 characters or less, begin and end with alphanumerics, with dashes (-), underscores (_), dots (.), and alphanumerics between.
    - name: antiAffinityGroups
      description: |
        AAGConfig specifies whether to spread VMware user cluster nodes across at least three physical hosts in the datacenter.
      value:
        aagConfigDisabled: {{ aagConfigDisabled }}
    - name: authorization
      description: |
        RBAC policy that will be applied and managed by the Anthos On-Prem API.
      value:
        adminUsers:
          - username: "{{ username }}"
    - name: autoRepairConfig
      description: |
        Configuration for auto repairing.
      value:
        enabled: {{ enabled }}
    - name: binaryAuthorization
      description: |
        Binary Authorization related configurations.
      value:
        evaluationMode: "{{ evaluationMode }}"
    - name: controlPlaneNode
      description: |
        VMware user cluster control plane nodes must have either 1 or 3 replicas.
      value:
        autoResizeConfig:
          enabled: {{ enabled }}
        cpus: "{{ cpus }}"
        memory: "{{ memory }}"
        replicas: "{{ replicas }}"
        vsphereConfig:
          datastore: "{{ datastore }}"
          storagePolicyName: "{{ storagePolicyName }}"
    - name: dataplaneV2
      description: |
        VmwareDataplaneV2Config specifies configuration for Dataplane V2.
      value:
        advancedNetworking: {{ advancedNetworking }}
        dataplaneV2Enabled: {{ dataplaneV2Enabled }}
        forwardMode: "{{ forwardMode }}"
        windowsDataplaneV2Enabled: {{ windowsDataplaneV2Enabled }}
    - name: description
      value: "{{ description }}"
      description: |
        A human readable description of this VMware user cluster.
    - name: disableBundledIngress
      value: {{ disableBundledIngress }}
      description: |
        Disable bundled ingress.
    - name: enableAdvancedCluster
      value: {{ enableAdvancedCluster }}
      description: |
        Enable advanced cluster.
    - name: enableControlPlaneV2
      value: {{ enableControlPlaneV2 }}
      description: |
        Enable control plane V2. Default to false.
    - name: etag
      value: "{{ etag }}"
      description: |
        This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding. Allows clients to perform consistent read-modify-writes through optimistic concurrency control.
    - name: loadBalancer
      description: |
        Load balancer configuration.
      value:
        f5Config:
          address: "{{ address }}"
          partition: "{{ partition }}"
          snatPool: "{{ snatPool }}"
        manualLbConfig:
          controlPlaneNodePort: {{ controlPlaneNodePort }}
          ingressHttpNodePort: {{ ingressHttpNodePort }}
          ingressHttpsNodePort: {{ ingressHttpsNodePort }}
          konnectivityServerNodePort: {{ konnectivityServerNodePort }}
        metalLbConfig:
          addressPools:
            - addresses: "{{ addresses }}"
              avoidBuggyIps: {{ avoidBuggyIps }}
              manualAssign: {{ manualAssign }}
              pool: "{{ pool }}"
        seesawConfig:
          enableHa: {{ enableHa }}
          group: "{{ group }}"
          ipBlocks:
            - gateway: "{{ gateway }}"
              ips: "{{ ips }}"
              netmask: "{{ netmask }}"
          masterIp: "{{ masterIp }}"
          stackdriverName: "{{ stackdriverName }}"
          vms:
            - "{{ vms }}"
        vipConfig:
          controlPlaneVip: "{{ controlPlaneVip }}"
          ingressVip: "{{ ingressVip }}"
    - name: name
      value: "{{ name }}"
      description: |
        Immutable. The VMware user cluster resource name.
    - name: networkConfig
      description: |
        The VMware user cluster network configuration.
      value:
        controlPlaneV2Config:
          controlPlaneIpBlock:
            gateway: "{{ gateway }}"
            ips:
              - hostname: "{{ hostname }}"
                ip: "{{ ip }}"
            netmask: "{{ netmask }}"
        dhcpIpConfig:
          enabled: {{ enabled }}
        hostConfig:
          dnsSearchDomains:
            - "{{ dnsSearchDomains }}"
          dnsServers:
            - "{{ dnsServers }}"
          ntpServers:
            - "{{ ntpServers }}"
        podAddressCidrBlocks:
          - "{{ podAddressCidrBlocks }}"
        serviceAddressCidrBlocks:
          - "{{ serviceAddressCidrBlocks }}"
        staticIpConfig:
          ipBlocks:
            - gateway: "{{ gateway }}"
              ips: "{{ ips }}"
              netmask: "{{ netmask }}"
        vcenterNetwork: "{{ vcenterNetwork }}"
    - name: onPremVersion
      value: "{{ onPremVersion }}"
      description: |
        Required. The Anthos clusters on the VMware version for your user cluster.
    - name: storage
      description: |
        Storage configuration.
      value:
        vsphereCsiDisabled: {{ vsphereCsiDisabled }}
    - name: upgradePolicy
      description: |
        Specifies upgrade policy for the cluster.
      value:
        controlPlaneOnly: {{ controlPlaneOnly }}
    - name: vcenter
      description: |
        VmwareVCenterConfig specifies vCenter config for the user cluster. If unspecified, it is inherited from the admin cluster.
      value:
        address: "{{ address }}"
        caCertData: "{{ caCertData }}"
        cluster: "{{ cluster }}"
        datacenter: "{{ datacenter }}"
        datastore: "{{ datastore }}"
        folder: "{{ folder }}"
        resourcePool: "{{ resourcePool }}"
        storagePolicyName: "{{ storagePolicyName }}"
    - name: vmTrackingEnabled
      value: {{ vmTrackingEnabled }}
      description: |
        Enable VM tracking.
    - name: allow_preflight_failure
      value: {{ allow_preflight_failure }}
    - name: skip_validations
      value: "{{ skip_validations }}"
    - name: validate_only
      value: {{ validate_only }}
    - name: vmware_cluster_id
      value: "{{ vmware_cluster_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_vmware_clusters_patch"
    values={[
        { label: 'projects_locations_vmware_clusters_patch', value: 'projects_locations_vmware_clusters_patch' }
    ]}
>
<TabItem value="projects_locations_vmware_clusters_patch">

Updates the parameters of a single VMware cluster.

```sql
UPDATE google.gkeonprem.vmware_clusters
SET 
data__adminClusterMembership = '{{ adminClusterMembership }}',
data__annotations = '{{ annotations }}',
data__antiAffinityGroups = '{{ antiAffinityGroups }}',
data__authorization = '{{ authorization }}',
data__autoRepairConfig = '{{ autoRepairConfig }}',
data__binaryAuthorization = '{{ binaryAuthorization }}',
data__controlPlaneNode = '{{ controlPlaneNode }}',
data__dataplaneV2 = '{{ dataplaneV2 }}',
data__description = '{{ description }}',
data__disableBundledIngress = {{ disableBundledIngress }},
data__enableAdvancedCluster = {{ enableAdvancedCluster }},
data__enableControlPlaneV2 = {{ enableControlPlaneV2 }},
data__etag = '{{ etag }}',
data__loadBalancer = '{{ loadBalancer }}',
data__name = '{{ name }}',
data__networkConfig = '{{ networkConfig }}',
data__onPremVersion = '{{ onPremVersion }}',
data__storage = '{{ storage }}',
data__upgradePolicy = '{{ upgradePolicy }}',
data__vcenter = '{{ vcenter }}',
data__vmTrackingEnabled = {{ vmTrackingEnabled }}
WHERE 
locations_id = '{{ locations_id }}' --required
AND vmware_clusters_id = '{{ vmware_clusters_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND skip_validations = '{{ skip_validations}}'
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
    defaultValue="projects_locations_vmware_clusters_delete"
    values={[
        { label: 'projects_locations_vmware_clusters_delete', value: 'projects_locations_vmware_clusters_delete' }
    ]}
>
<TabItem value="projects_locations_vmware_clusters_delete">

Deletes a single VMware Cluster.

```sql
DELETE FROM google.gkeonprem.vmware_clusters
WHERE locations_id = '{{ locations_id }}' --required
AND vmware_clusters_id = '{{ vmware_clusters_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND allow_missing = '{{ allow_missing }}'
AND etag = '{{ etag }}'
AND force = '{{ force }}'
AND ignore_errors = '{{ ignore_errors }}'
AND validate_only = '{{ validate_only }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="projects_locations_vmware_clusters_enroll"
    values={[
        { label: 'projects_locations_vmware_clusters_enroll', value: 'projects_locations_vmware_clusters_enroll' },
        { label: 'projects_locations_vmware_clusters_query_version_config', value: 'projects_locations_vmware_clusters_query_version_config' },
        { label: 'projects_locations_vmware_clusters_unenroll', value: 'projects_locations_vmware_clusters_unenroll' }
    ]}
>
<TabItem value="projects_locations_vmware_clusters_enroll">

Enrolls an existing VMware user cluster and its node pools to the Anthos On-Prem API within a given project and location. Through enrollment, an existing cluster will become Anthos On-Prem API managed. The corresponding GCP resources will be created and all future modifications to the cluster and/or its node pools will be expected to be performed through the API.

```sql
EXEC google.gkeonprem.vmware_clusters.projects_locations_vmware_clusters_enroll 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"adminClusterMembership": "{{ adminClusterMembership }}", 
"localName": "{{ localName }}", 
"validateOnly": {{ validateOnly }}, 
"vmwareClusterId": "{{ vmwareClusterId }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_vmware_clusters_query_version_config">

Queries the VMware user cluster version config.

```sql
EXEC google.gkeonprem.vmware_clusters.projects_locations_vmware_clusters_query_version_config 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required, 
@createConfig.adminClusterMembership='{{ createConfig.adminClusterMembership }}', 
@createConfig.adminClusterName='{{ createConfig.adminClusterName }}', 
@upgradeConfig.clusterName='{{ upgradeConfig.clusterName }}'
;
```
</TabItem>
<TabItem value="projects_locations_vmware_clusters_unenroll">

Unenrolls an existing VMware user cluster and its node pools from the Anthos On-Prem API within a given project and location. Unenrollment removes the Cloud reference to the cluster without modifying the underlying OnPrem Resources. Clusters and node pools will continue to run; however, they will no longer be accessible through the Anthos On-Prem API or UI.

```sql
EXEC google.gkeonprem.vmware_clusters.projects_locations_vmware_clusters_unenroll 
@locationsId='{{ locationsId }}' --required, 
@vmwareClustersId='{{ vmwareClustersId }}' --required, 
@projectsId='{{ projectsId }}' --required, 
@allowMissing={{ allowMissing }}, 
@etag='{{ etag }}', 
@force={{ force }}, 
@validateOnly={{ validateOnly }}
;
```
</TabItem>
</Tabs>
