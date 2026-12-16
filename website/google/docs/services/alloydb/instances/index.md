--- 
title: instances
hide_title: false
hide_table_of_contents: false
keywords:
  - instances
  - alloydb
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the instances resource in the google alloydb service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>instances</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="instances" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.alloydb.instances" /></td></tr>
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
    <td>Output only. The name of the instance resource with the format: * projects/&#123;project&#125;/locations/&#123;region&#125;/clusters/&#123;cluster_id&#125;/instances/&#123;instance_id&#125; where the cluster and instance ID segments should satisfy the regex expression `[a-z]([a-z0-9-]&#123;0,61&#125;[a-z0-9])?`, e.g. 1-63 characters of lowercase letters, numbers, and dashes, starting with a letter, and ending with a letter or number. For more details see https://google.aip.dev/122. The prefix of the instance resource name is the name of the parent resource: * projects/&#123;project&#125;/locations/&#123;region&#125;/clusters/&#123;cluster_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="activationPolicy" /></td>
    <td><code>string</code></td>
    <td>Optional. Specifies whether an instance needs to spin up. Once the instance is active, the activation policy can be updated to the `NEVER` to stop the instance. Likewise, the activation policy can be updated to `ALWAYS` to start the instance. There are restrictions around when an instance can/cannot be activated (for example, a read pool instance should be stopped before stopping primary etc.). Please refer to the API documentation for more details. (ACTIVATION_POLICY_UNSPECIFIED, ALWAYS, NEVER)</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Annotations to allow client tools to store small amount of arbitrary data. This is distinct from labels. https://google.aip.dev/128</td>
</tr>
<tr>
    <td><CopyableCode code="availabilityType" /></td>
    <td><code>string</code></td>
    <td>Availability type of an Instance. If empty, defaults to REGIONAL for primary instances. For read pools, availability_type is always UNSPECIFIED. Instances in the read pools are evenly distributed across available zones within the region (i.e. read pools with more than one node will have a node in at least two zones). (AVAILABILITY_TYPE_UNSPECIFIED, ZONAL, REGIONAL)</td>
</tr>
<tr>
    <td><CopyableCode code="clientConnectionConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Client connection specific configurations (id: ClientConnectionConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="connectionPoolConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. The configuration for Managed Connection Pool (MCP). (id: ConnectionPoolConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create time stamp</td>
</tr>
<tr>
    <td><CopyableCode code="dataApiAccess" /></td>
    <td><code>string</code></td>
    <td>Optional. Controls whether the Data API is enabled for this instance. When enabled, this allows authorized users to connect to the instance from the public internet using the `executeSql` API, even for private IP instances. If this is not specified, the data API is enabled by default for Google internal services like AlloyDB Studio. Disable it explicitly to disallow Google internal services as well. (DEFAULT_DATA_API_ENABLED_FOR_GOOGLE_CLOUD_SERVICES, DISABLED, ENABLED)</td>
</tr>
<tr>
    <td><CopyableCode code="databaseFlags" /></td>
    <td><code>object</code></td>
    <td>Database flags. Set at the instance level. They are copied from the primary instance on secondary instance creation. Flags that have restrictions default to the value at primary instance on read instances during creation. Read instances can set new flags or override existing flags that are relevant for reads, for example, for enabling columnar cache on a read instance. Flags set on read instance might or might not be present on the primary instance. This is a list of "key": "value" pairs. "key": The name of the flag. These flags are passed at instance setup time, so include both server options and system variables for Postgres. Flags are specified with underscores, not hyphens. "value": The value of the flag. Booleans are set to **on** for true and **off** for false. This field must be omitted if the flag doesn't take a value.</td>
</tr>
<tr>
    <td><CopyableCode code="deleteTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Delete time stamp</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>User-settable and human-readable display name for the Instance.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>For Resource freshness validation (https://google.aip.dev/154)</td>
</tr>
<tr>
    <td><CopyableCode code="gceZone" /></td>
    <td><code>string</code></td>
    <td>The Compute Engine zone that the instance should serve from, per https://cloud.google.com/compute/docs/regions-zones This can ONLY be specified for ZONAL instances. If present for a REGIONAL instance, an error will be thrown. If this is absent for a ZONAL instance, instance is created in a random zone with available capacity.</td>
</tr>
<tr>
    <td><CopyableCode code="instanceType" /></td>
    <td><code>string</code></td>
    <td>Required. The type of the instance. Specified at creation time. (INSTANCE_TYPE_UNSPECIFIED, PRIMARY, READ_POOL, SECONDARY)</td>
</tr>
<tr>
    <td><CopyableCode code="ipAddress" /></td>
    <td><code>string</code></td>
    <td>Output only. The IP address for the Instance. This is the connection endpoint for an end-user application.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Labels as key value pairs</td>
</tr>
<tr>
    <td><CopyableCode code="machineConfig" /></td>
    <td><code>object</code></td>
    <td>Configurations for the machines that host the underlying database engine. (id: MachineConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="maintenanceVersionName" /></td>
    <td><code>string</code></td>
    <td>Output only. Maintenance version of the instance, for example: POSTGRES_15.2025_07_15.04_00. Output only. Update this field via the parent cluster's maintenance_version field(s).</td>
</tr>
<tr>
    <td><CopyableCode code="networkConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Instance-level network configuration. (id: InstanceNetworkConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="nodes" /></td>
    <td><code>array</code></td>
    <td>Output only. List of available read-only VMs in this instance, including the standby for a PRIMARY instance.</td>
</tr>
<tr>
    <td><CopyableCode code="observabilityConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration for observability. (id: ObservabilityInstanceConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="observabilityInstanceInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Instance level observability information, contains the effective values of observability settings for this instance, by merging customer's provided `ObservabilityInstanceConfig` with the Observability defaults. (id: ObservabilityInstanceInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="outboundPublicIpAddresses" /></td>
    <td><code>array</code></td>
    <td>Output only. All outbound public IP addresses configured for the instance.</td>
</tr>
<tr>
    <td><CopyableCode code="pscInstanceConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. The configuration for Private Service Connect (PSC) for the instance. (id: PscInstanceConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="pscInstanceInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Information about the Private Service Connect (PSC) for the instance. (id: PscInstanceInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="publicIpAddress" /></td>
    <td><code>string</code></td>
    <td>Output only. The public IP address for the Instance. This is available ONLY when `enable_public_ip` is set or when you have upgraded from an Express Instance that has public DNS enabled. This field is not available for Express Instances. This is the connection endpoint for an end-user application.</td>
</tr>
<tr>
    <td><CopyableCode code="queryInsightsConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration for query insights. (id: QueryInsightsInstanceConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="queryInsightsInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Instance level Query Insights information, which is read-only and available in the output only. Contains the effective query insights settings for this instance, by merging customer's provided `QueryInsightsInstanceConfig` with the Query Insights defaults. (id: QueryInsightsInstanceInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="readPoolConfig" /></td>
    <td><code>object</code></td>
    <td>Read pool instance configuration. This is required if the value of instanceType is READ_POOL. (id: ReadPoolConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reconciling (https://google.aip.dev/128#reconciliation). Set to true if the current state of Instance does not match the user's intended state, and the service is actively updating the resource to reconcile them. This can happen due to user-triggered updates or system actions like failover or maintenance.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The current serving state of the instance. (STATE_UNSPECIFIED, READY, STOPPED, CREATING, DELETING, MAINTENANCE, FAILED, BOOTSTRAPPING, PROMOTING, SWITCHOVER, STOPPING, STARTING)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. The system-generated UID of the resource. The UID is assigned when the resource is created, and it is retained until it is deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Update time stamp</td>
</tr>
<tr>
    <td><CopyableCode code="writableNode" /></td>
    <td><code>object</code></td>
    <td>Details of a single node in the instance. Nodes in an AlloyDB instance are ephemeral, they can change during update, failover, autohealing and resize operations. (id: Node)</td>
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
    <td>Output only. The name of the instance resource with the format: * projects/&#123;project&#125;/locations/&#123;region&#125;/clusters/&#123;cluster_id&#125;/instances/&#123;instance_id&#125; where the cluster and instance ID segments should satisfy the regex expression `[a-z]([a-z0-9-]&#123;0,61&#125;[a-z0-9])?`, e.g. 1-63 characters of lowercase letters, numbers, and dashes, starting with a letter, and ending with a letter or number. For more details see https://google.aip.dev/122. The prefix of the instance resource name is the name of the parent resource: * projects/&#123;project&#125;/locations/&#123;region&#125;/clusters/&#123;cluster_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="activationPolicy" /></td>
    <td><code>string</code></td>
    <td>Optional. Specifies whether an instance needs to spin up. Once the instance is active, the activation policy can be updated to the `NEVER` to stop the instance. Likewise, the activation policy can be updated to `ALWAYS` to start the instance. There are restrictions around when an instance can/cannot be activated (for example, a read pool instance should be stopped before stopping primary etc.). Please refer to the API documentation for more details. (ACTIVATION_POLICY_UNSPECIFIED, ALWAYS, NEVER)</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Annotations to allow client tools to store small amount of arbitrary data. This is distinct from labels. https://google.aip.dev/128</td>
</tr>
<tr>
    <td><CopyableCode code="availabilityType" /></td>
    <td><code>string</code></td>
    <td>Availability type of an Instance. If empty, defaults to REGIONAL for primary instances. For read pools, availability_type is always UNSPECIFIED. Instances in the read pools are evenly distributed across available zones within the region (i.e. read pools with more than one node will have a node in at least two zones). (AVAILABILITY_TYPE_UNSPECIFIED, ZONAL, REGIONAL)</td>
</tr>
<tr>
    <td><CopyableCode code="clientConnectionConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Client connection specific configurations (id: ClientConnectionConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="connectionPoolConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. The configuration for Managed Connection Pool (MCP). (id: ConnectionPoolConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create time stamp</td>
</tr>
<tr>
    <td><CopyableCode code="dataApiAccess" /></td>
    <td><code>string</code></td>
    <td>Optional. Controls whether the Data API is enabled for this instance. When enabled, this allows authorized users to connect to the instance from the public internet using the `executeSql` API, even for private IP instances. If this is not specified, the data API is enabled by default for Google internal services like AlloyDB Studio. Disable it explicitly to disallow Google internal services as well. (DEFAULT_DATA_API_ENABLED_FOR_GOOGLE_CLOUD_SERVICES, DISABLED, ENABLED)</td>
</tr>
<tr>
    <td><CopyableCode code="databaseFlags" /></td>
    <td><code>object</code></td>
    <td>Database flags. Set at the instance level. They are copied from the primary instance on secondary instance creation. Flags that have restrictions default to the value at primary instance on read instances during creation. Read instances can set new flags or override existing flags that are relevant for reads, for example, for enabling columnar cache on a read instance. Flags set on read instance might or might not be present on the primary instance. This is a list of "key": "value" pairs. "key": The name of the flag. These flags are passed at instance setup time, so include both server options and system variables for Postgres. Flags are specified with underscores, not hyphens. "value": The value of the flag. Booleans are set to **on** for true and **off** for false. This field must be omitted if the flag doesn't take a value.</td>
</tr>
<tr>
    <td><CopyableCode code="deleteTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Delete time stamp</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>User-settable and human-readable display name for the Instance.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>For Resource freshness validation (https://google.aip.dev/154)</td>
</tr>
<tr>
    <td><CopyableCode code="gceZone" /></td>
    <td><code>string</code></td>
    <td>The Compute Engine zone that the instance should serve from, per https://cloud.google.com/compute/docs/regions-zones This can ONLY be specified for ZONAL instances. If present for a REGIONAL instance, an error will be thrown. If this is absent for a ZONAL instance, instance is created in a random zone with available capacity.</td>
</tr>
<tr>
    <td><CopyableCode code="instanceType" /></td>
    <td><code>string</code></td>
    <td>Required. The type of the instance. Specified at creation time. (INSTANCE_TYPE_UNSPECIFIED, PRIMARY, READ_POOL, SECONDARY)</td>
</tr>
<tr>
    <td><CopyableCode code="ipAddress" /></td>
    <td><code>string</code></td>
    <td>Output only. The IP address for the Instance. This is the connection endpoint for an end-user application.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Labels as key value pairs</td>
</tr>
<tr>
    <td><CopyableCode code="machineConfig" /></td>
    <td><code>object</code></td>
    <td>Configurations for the machines that host the underlying database engine. (id: MachineConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="maintenanceVersionName" /></td>
    <td><code>string</code></td>
    <td>Output only. Maintenance version of the instance, for example: POSTGRES_15.2025_07_15.04_00. Output only. Update this field via the parent cluster's maintenance_version field(s).</td>
</tr>
<tr>
    <td><CopyableCode code="networkConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Instance-level network configuration. (id: InstanceNetworkConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="nodes" /></td>
    <td><code>array</code></td>
    <td>Output only. List of available read-only VMs in this instance, including the standby for a PRIMARY instance.</td>
</tr>
<tr>
    <td><CopyableCode code="observabilityConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration for observability. (id: ObservabilityInstanceConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="observabilityInstanceInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Instance level observability information, contains the effective values of observability settings for this instance, by merging customer's provided `ObservabilityInstanceConfig` with the Observability defaults. (id: ObservabilityInstanceInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="outboundPublicIpAddresses" /></td>
    <td><code>array</code></td>
    <td>Output only. All outbound public IP addresses configured for the instance.</td>
</tr>
<tr>
    <td><CopyableCode code="pscInstanceConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. The configuration for Private Service Connect (PSC) for the instance. (id: PscInstanceConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="pscInstanceInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Information about the Private Service Connect (PSC) for the instance. (id: PscInstanceInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="publicIpAddress" /></td>
    <td><code>string</code></td>
    <td>Output only. The public IP address for the Instance. This is available ONLY when `enable_public_ip` is set or when you have upgraded from an Express Instance that has public DNS enabled. This field is not available for Express Instances. This is the connection endpoint for an end-user application.</td>
</tr>
<tr>
    <td><CopyableCode code="queryInsightsConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration for query insights. (id: QueryInsightsInstanceConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="queryInsightsInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Instance level Query Insights information, which is read-only and available in the output only. Contains the effective query insights settings for this instance, by merging customer's provided `QueryInsightsInstanceConfig` with the Query Insights defaults. (id: QueryInsightsInstanceInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="readPoolConfig" /></td>
    <td><code>object</code></td>
    <td>Read pool instance configuration. This is required if the value of instanceType is READ_POOL. (id: ReadPoolConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reconciling (https://google.aip.dev/128#reconciliation). Set to true if the current state of Instance does not match the user's intended state, and the service is actively updating the resource to reconcile them. This can happen due to user-triggered updates or system actions like failover or maintenance.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The current serving state of the instance. (STATE_UNSPECIFIED, READY, STOPPED, CREATING, DELETING, MAINTENANCE, FAILED, BOOTSTRAPPING, PROMOTING, SWITCHOVER, STOPPING, STARTING)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. The system-generated UID of the resource. The UID is assigned when the resource is created, and it is retained until it is deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Update time stamp</td>
</tr>
<tr>
    <td><CopyableCode code="writableNode" /></td>
    <td><code>object</code></td>
    <td>Details of a single node in the instance. Nodes in an AlloyDB instance are ephemeral, they can change during update, failover, autohealing and resize operations. (id: Node)</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-clusters_id"><code>clusters_id</code></a>, <a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-view"><code>view</code></a></td>
    <td>Gets details of a single Instance.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-clusters_id"><code>clusters_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists Instances in a given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-clusters_id"><code>clusters_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-instance_id"><code>instance_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Creates a new Instance in a given project and location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-clusters_id"><code>clusters_id</code></a>, <a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-allow_missing"><code>allow_missing</code></a>, <a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Updates the parameters of a single Instance.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-clusters_id"><code>clusters_id</code></a>, <a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-etag"><code>etag</code></a>, <a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Deletes a single Instance.</td>
</tr>
<tr>
    <td><a href="#failover"><CopyableCode code="failover" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-clustersId"><code>clustersId</code></a>, <a href="#parameter-instancesId"><code>instancesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Forces a Failover for a highly available instance. Failover promotes the HA standby instance as the new primary. Imperative only.</td>
</tr>
<tr>
    <td><a href="#inject_fault"><CopyableCode code="inject_fault" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-clustersId"><code>clustersId</code></a>, <a href="#parameter-instancesId"><code>instancesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Injects fault in an instance. Imperative only.</td>
</tr>
<tr>
    <td><a href="#restart"><CopyableCode code="restart" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-clustersId"><code>clustersId</code></a>, <a href="#parameter-instancesId"><code>instancesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Restart an Instance in a cluster. Imperative only.</td>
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
<tr id="parameter-clustersId">
    <td><CopyableCode code="clustersId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-clusters_id">
    <td><CopyableCode code="clusters_id" /></td>
    <td><code>string</code></td>
    <td> (wire: clustersId)</td>
</tr>
<tr id="parameter-instancesId">
    <td><CopyableCode code="instancesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-instances_id">
    <td><CopyableCode code="instances_id" /></td>
    <td><code>string</code></td>
    <td> (wire: instancesId)</td>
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
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-instance_id">
    <td><CopyableCode code="instance_id" /></td>
    <td><code>string</code></td>
    <td> (wire: instanceId)</td>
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
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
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
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Gets details of a single Instance.

```sql
SELECT
name,
activationPolicy,
annotations,
availabilityType,
clientConnectionConfig,
connectionPoolConfig,
createTime,
dataApiAccess,
databaseFlags,
deleteTime,
displayName,
etag,
gceZone,
instanceType,
ipAddress,
labels,
machineConfig,
maintenanceVersionName,
networkConfig,
nodes,
observabilityConfig,
observabilityInstanceInfo,
outboundPublicIpAddresses,
pscInstanceConfig,
pscInstanceInfo,
publicIpAddress,
queryInsightsConfig,
queryInsightsInfo,
readPoolConfig,
reconciling,
satisfiesPzs,
state,
uid,
updateTime,
writableNode
FROM google.alloydb.instances
WHERE locations_id = '{{ locations_id }}' -- required
AND clusters_id = '{{ clusters_id }}' -- required
AND instances_id = '{{ instances_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND view = '{{ view }}'
;
```
</TabItem>
<TabItem value="list">

Lists Instances in a given project and location.

```sql
SELECT
name,
activationPolicy,
annotations,
availabilityType,
clientConnectionConfig,
connectionPoolConfig,
createTime,
dataApiAccess,
databaseFlags,
deleteTime,
displayName,
etag,
gceZone,
instanceType,
ipAddress,
labels,
machineConfig,
maintenanceVersionName,
networkConfig,
nodes,
observabilityConfig,
observabilityInstanceInfo,
outboundPublicIpAddresses,
pscInstanceConfig,
pscInstanceInfo,
publicIpAddress,
queryInsightsConfig,
queryInsightsInfo,
readPoolConfig,
reconciling,
satisfiesPzs,
state,
uid,
updateTime,
writableNode
FROM google.alloydb.instances
WHERE locations_id = '{{ locations_id }}' -- required
AND clusters_id = '{{ clusters_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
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

Creates a new Instance in a given project and location.

```sql
INSERT INTO google.alloydb.instances (
data__activationPolicy,
data__annotations,
data__availabilityType,
data__clientConnectionConfig,
data__connectionPoolConfig,
data__dataApiAccess,
data__databaseFlags,
data__displayName,
data__etag,
data__gceZone,
data__instanceType,
data__labels,
data__machineConfig,
data__networkConfig,
data__observabilityConfig,
data__pscInstanceConfig,
data__queryInsightsConfig,
data__readPoolConfig,
locations_id,
clusters_id,
projectsId,
instance_id,
request_id,
validate_only
)
SELECT 
'{{ activationPolicy }}',
'{{ annotations }}',
'{{ availabilityType }}',
'{{ clientConnectionConfig }}',
'{{ connectionPoolConfig }}',
'{{ dataApiAccess }}',
'{{ databaseFlags }}',
'{{ displayName }}',
'{{ etag }}',
'{{ gceZone }}',
'{{ instanceType }}',
'{{ labels }}',
'{{ machineConfig }}',
'{{ networkConfig }}',
'{{ observabilityConfig }}',
'{{ pscInstanceConfig }}',
'{{ queryInsightsConfig }}',
'{{ readPoolConfig }}',
'{{ locations_id }}',
'{{ clusters_id }}',
'{{ projectsId }}',
'{{ instance_id }}',
'{{ request_id }}',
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
- name: instances
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the instances resource.
    - name: clusters_id
      value: "{{ clusters_id }}"
      description: Required parameter for the instances resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the instances resource.
    - name: activationPolicy
      value: "{{ activationPolicy }}"
      description: |
        Optional. Specifies whether an instance needs to spin up. Once the instance is active, the activation policy can be updated to the \`NEVER\` to stop the instance. Likewise, the activation policy can be updated to \`ALWAYS\` to start the instance. There are restrictions around when an instance can/cannot be activated (for example, a read pool instance should be stopped before stopping primary etc.). Please refer to the API documentation for more details.
      valid_values: ['ACTIVATION_POLICY_UNSPECIFIED', 'ALWAYS', 'NEVER']
    - name: annotations
      value: "{{ annotations }}"
      description: |
        Annotations to allow client tools to store small amount of arbitrary data. This is distinct from labels. https://google.aip.dev/128
    - name: availabilityType
      value: "{{ availabilityType }}"
      description: |
        Availability type of an Instance. If empty, defaults to REGIONAL for primary instances. For read pools, availability_type is always UNSPECIFIED. Instances in the read pools are evenly distributed across available zones within the region (i.e. read pools with more than one node will have a node in at least two zones).
      valid_values: ['AVAILABILITY_TYPE_UNSPECIFIED', 'ZONAL', 'REGIONAL']
    - name: clientConnectionConfig
      description: |
        Optional. Client connection specific configurations
      value:
        requireConnectors: {{ requireConnectors }}
        sslConfig:
          caSource: "{{ caSource }}"
          sslMode: "{{ sslMode }}"
    - name: connectionPoolConfig
      description: |
        Optional. The configuration for Managed Connection Pool (MCP).
      value:
        authproxyPoolerCount: {{ authproxyPoolerCount }}
        authproxyPoolerScalingType: "{{ authproxyPoolerScalingType }}"
        enabled: {{ enabled }}
        flags: "{{ flags }}"
        poolerCount: {{ poolerCount }}
        poolerScalingType: "{{ poolerScalingType }}"
    - name: dataApiAccess
      value: "{{ dataApiAccess }}"
      description: |
        Optional. Controls whether the Data API is enabled for this instance. When enabled, this allows authorized users to connect to the instance from the public internet using the \`executeSql\` API, even for private IP instances. If this is not specified, the data API is enabled by default for Google internal services like AlloyDB Studio. Disable it explicitly to disallow Google internal services as well.
      valid_values: ['DEFAULT_DATA_API_ENABLED_FOR_GOOGLE_CLOUD_SERVICES', 'DISABLED', 'ENABLED']
    - name: databaseFlags
      value: "{{ databaseFlags }}"
      description: |
        Database flags. Set at the instance level. They are copied from the primary instance on secondary instance creation. Flags that have restrictions default to the value at primary instance on read instances during creation. Read instances can set new flags or override existing flags that are relevant for reads, for example, for enabling columnar cache on a read instance. Flags set on read instance might or might not be present on the primary instance. This is a list of "key": "value" pairs. "key": The name of the flag. These flags are passed at instance setup time, so include both server options and system variables for Postgres. Flags are specified with underscores, not hyphens. "value": The value of the flag. Booleans are set to **on** for true and **off** for false. This field must be omitted if the flag doesn't take a value.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        User-settable and human-readable display name for the Instance.
    - name: etag
      value: "{{ etag }}"
      description: |
        For Resource freshness validation (https://google.aip.dev/154)
    - name: gceZone
      value: "{{ gceZone }}"
      description: |
        The Compute Engine zone that the instance should serve from, per https://cloud.google.com/compute/docs/regions-zones This can ONLY be specified for ZONAL instances. If present for a REGIONAL instance, an error will be thrown. If this is absent for a ZONAL instance, instance is created in a random zone with available capacity.
    - name: instanceType
      value: "{{ instanceType }}"
      description: |
        Required. The type of the instance. Specified at creation time.
      valid_values: ['INSTANCE_TYPE_UNSPECIFIED', 'PRIMARY', 'READ_POOL', 'SECONDARY']
    - name: labels
      value: "{{ labels }}"
      description: |
        Labels as key value pairs
    - name: machineConfig
      description: |
        Configurations for the machines that host the underlying database engine.
      value:
        cpuCount: {{ cpuCount }}
        machineType: "{{ machineType }}"
    - name: networkConfig
      description: |
        Optional. Instance-level network configuration.
      value:
        allocatedIpRangeOverride: "{{ allocatedIpRangeOverride }}"
        authorizedExternalNetworks:
          - cidrRange: "{{ cidrRange }}"
        enableOutboundPublicIp: {{ enableOutboundPublicIp }}
        enablePublicIp: {{ enablePublicIp }}
        network: "{{ network }}"
    - name: observabilityConfig
      description: |
        Configuration for observability.
      value:
        enabled: {{ enabled }}
        maxQueryStringLength: {{ maxQueryStringLength }}
        preserveComments: {{ preserveComments }}
        queryPlansPerMinute: {{ queryPlansPerMinute }}
        recordApplicationTags: {{ recordApplicationTags }}
        trackActiveQueries: {{ trackActiveQueries }}
        trackWaitEventTypes: {{ trackWaitEventTypes }}
        trackWaitEvents: {{ trackWaitEvents }}
    - name: pscInstanceConfig
      description: |
        Optional. The configuration for Private Service Connect (PSC) for the instance.
      value:
        allowedConsumerProjects:
          - "{{ allowedConsumerProjects }}"
        pscAutoConnectionPolicyState: "{{ pscAutoConnectionPolicyState }}"
        pscAutoConnections:
          - consumerNetwork: "{{ consumerNetwork }}"
            consumerNetworkStatus: "{{ consumerNetworkStatus }}"
            consumerProject: "{{ consumerProject }}"
            dnsAutomationInfos: "{{ dnsAutomationInfos }}"
            ipAddress: "{{ ipAddress }}"
            serviceConnectionPolicy: "{{ serviceConnectionPolicy }}"
            serviceConnectionPolicyCreationState: "{{ serviceConnectionPolicyCreationState }}"
            status: "{{ status }}"
        pscAutoDnsState: "{{ pscAutoDnsState }}"
        pscDnsName: "{{ pscDnsName }}"
        pscInterfaceConfigs:
          - networkAttachmentResource: "{{ networkAttachmentResource }}"
        serviceAttachmentLink: "{{ serviceAttachmentLink }}"
    - name: queryInsightsConfig
      description: |
        Configuration for query insights.
      value:
        queryPlansPerMinute: {{ queryPlansPerMinute }}
        queryStringLength: {{ queryStringLength }}
        recordApplicationTags: {{ recordApplicationTags }}
        recordClientAddress: {{ recordClientAddress }}
    - name: readPoolConfig
      description: |
        Read pool instance configuration. This is required if the value of instanceType is READ_POOL.
      value:
        autoScalingConfig:
          policy:
            connectionsCount:
              targetCount: "{{ targetCount }}"
            coolDownPeriodSec: "{{ coolDownPeriodSec }}"
            cpuUtilization:
              utilizationTarget: {{ utilizationTarget }}
            enabled: {{ enabled }}
            maxNodeCount: "{{ maxNodeCount }}"
          schedules:
            - cronExpression: "{{ cronExpression }}"
              description: "{{ description }}"
              disabled: {{ disabled }}
              durationSec: "{{ durationSec }}"
              minNodeCount: "{{ minNodeCount }}"
              name: "{{ name }}"
              timeZone: "{{ timeZone }}"
        nodeCount: {{ nodeCount }}
    - name: instance_id
      value: "{{ instance_id }}"
    - name: request_id
      value: "{{ request_id }}"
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

Updates the parameters of a single Instance.

```sql
UPDATE google.alloydb.instances
SET 
data__activationPolicy = '{{ activationPolicy }}',
data__annotations = '{{ annotations }}',
data__availabilityType = '{{ availabilityType }}',
data__clientConnectionConfig = '{{ clientConnectionConfig }}',
data__connectionPoolConfig = '{{ connectionPoolConfig }}',
data__dataApiAccess = '{{ dataApiAccess }}',
data__databaseFlags = '{{ databaseFlags }}',
data__displayName = '{{ displayName }}',
data__etag = '{{ etag }}',
data__gceZone = '{{ gceZone }}',
data__instanceType = '{{ instanceType }}',
data__labels = '{{ labels }}',
data__machineConfig = '{{ machineConfig }}',
data__networkConfig = '{{ networkConfig }}',
data__observabilityConfig = '{{ observabilityConfig }}',
data__pscInstanceConfig = '{{ pscInstanceConfig }}',
data__queryInsightsConfig = '{{ queryInsightsConfig }}',
data__readPoolConfig = '{{ readPoolConfig }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND clusters_id = '{{ clusters_id }}' --required
AND instances_id = '{{ instances_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND allow_missing = {{ allow_missing}}
AND request_id = '{{ request_id}}'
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

Deletes a single Instance.

```sql
DELETE FROM google.alloydb.instances
WHERE locations_id = '{{ locations_id }}' --required
AND clusters_id = '{{ clusters_id }}' --required
AND instances_id = '{{ instances_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND etag = '{{ etag }}'
AND request_id = '{{ request_id }}'
AND validate_only = '{{ validate_only }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="failover"
    values={[
        { label: 'failover', value: 'failover' },
        { label: 'inject_fault', value: 'inject_fault' },
        { label: 'restart', value: 'restart' }
    ]}
>
<TabItem value="failover">

Forces a Failover for a highly available instance. Failover promotes the HA standby instance as the new primary. Imperative only.

```sql
EXEC google.alloydb.instances.failover 
@locationsId='{{ locationsId }}' --required, 
@clustersId='{{ clustersId }}' --required, 
@instancesId='{{ instancesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"requestId": "{{ requestId }}", 
"validateOnly": {{ validateOnly }}
}'
;
```
</TabItem>
<TabItem value="inject_fault">

Injects fault in an instance. Imperative only.

```sql
EXEC google.alloydb.instances.inject_fault 
@locationsId='{{ locationsId }}' --required, 
@clustersId='{{ clustersId }}' --required, 
@instancesId='{{ instancesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"faultType": "{{ faultType }}", 
"requestId": "{{ requestId }}", 
"validateOnly": {{ validateOnly }}
}'
;
```
</TabItem>
<TabItem value="restart">

Restart an Instance in a cluster. Imperative only.

```sql
EXEC google.alloydb.instances.restart 
@locationsId='{{ locationsId }}' --required, 
@clustersId='{{ clustersId }}' --required, 
@instancesId='{{ instancesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"nodeIds": "{{ nodeIds }}", 
"requestId": "{{ requestId }}", 
"validateOnly": {{ validateOnly }}
}'
;
```
</TabItem>
</Tabs>
