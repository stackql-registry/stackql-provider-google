--- 
title: vpc_flow_logs_configs
hide_title: false
hide_table_of_contents: false
keywords:
  - vpc_flow_logs_configs
  - networkmanagement
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the vpc_flow_logs_configs resource in the google networkmanagement service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>vpc_flow_logs_configs</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="vpc_flow_logs_configs" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.networkmanagement.vpc_flow_logs_configs" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="organizations_locations_vpc_flow_logs_configs_get"
    values={[
        { label: 'organizations_locations_vpc_flow_logs_configs_get', value: 'organizations_locations_vpc_flow_logs_configs_get' },
        { label: 'get', value: 'get' },
        { label: 'organizations_locations_vpc_flow_logs_configs_list', value: 'organizations_locations_vpc_flow_logs_configs_list' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="organizations_locations_vpc_flow_logs_configs_get">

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
    <td>Identifier. Unique name of the configuration. The name can have one of the following forms: - For project-level configurations: `projects/&#123;project_id&#125;/locations/global/vpcFlowLogsConfigs/&#123;vpc_flow_logs_config_id&#125;` - For organization-level configurations: `organizations/&#123;organization_id&#125;/locations/global/vpcFlowLogsConfigs/&#123;vpc_flow_logs_config_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="aggregationInterval" /></td>
    <td><code>string</code></td>
    <td>Optional. The aggregation interval for the logs. Default value is INTERVAL_5_SEC. (AGGREGATION_INTERVAL_UNSPECIFIED, INTERVAL_5_SEC, INTERVAL_30_SEC, INTERVAL_1_MIN, INTERVAL_5_MIN, INTERVAL_10_MIN, INTERVAL_15_MIN)</td>
</tr>
<tr>
    <td><CopyableCode code="connectionLogging" /></td>
    <td><code>string</code></td>
    <td>Optional. Configures whether connection logging is enabled for VPC Flow Logs. (CONNECTION_LOGGING_UNSPECIFIED, CONNECTION_LOGGING_ENABLED, CONNECTION_LOGGING_DISABLED)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the config was created.</td>
</tr>
<tr>
    <td><CopyableCode code="crossProjectMetadata" /></td>
    <td><code>string</code></td>
    <td>Optional. Determines whether to include cross project annotations in the logs. This field is available only for organization configurations. If not specified in org configs will be set to CROSS_PROJECT_METADATA_ENABLED. (CROSS_PROJECT_METADATA_UNSPECIFIED, CROSS_PROJECT_METADATA_ENABLED, CROSS_PROJECT_METADATA_DISABLED)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. The user-supplied description of the VPC Flow Logs configuration. Maximum of 512 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="filterExpr" /></td>
    <td><code>string</code></td>
    <td>Optional. Export filter used to define which VPC Flow Logs should be logged.</td>
</tr>
<tr>
    <td><CopyableCode code="flowSampling" /></td>
    <td><code>number (float)</code></td>
    <td>Optional. The value of the field must be in (0, 1]. The sampling rate of VPC Flow Logs where 1.0 means all collected logs are reported. Setting the sampling rate to 0.0 is not allowed. If you want to disable VPC Flow Logs, use the state field instead. Default value is 1.0.</td>
</tr>
<tr>
    <td><CopyableCode code="interconnectAttachment" /></td>
    <td><code>string</code></td>
    <td>Traffic will be logged from the Interconnect Attachment. Format: projects/&#123;project_id&#125;/regions/&#123;region&#125;/interconnectAttachments/&#123;name&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Resource labels to represent user-provided metadata.</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>string</code></td>
    <td>Optional. Configures whether all, none or a subset of metadata fields should be added to the reported VPC flow logs. Default value is INCLUDE_ALL_METADATA. (METADATA_UNSPECIFIED, INCLUDE_ALL_METADATA, EXCLUDE_ALL_METADATA, CUSTOM_METADATA)</td>
</tr>
<tr>
    <td><CopyableCode code="metadataFields" /></td>
    <td><code>array</code></td>
    <td>Optional. Custom metadata fields to include in the reported VPC flow logs. Can only be specified if "metadata" was set to CUSTOM_METADATA. If empty when "metadata" is CUSTOM_METADATA, only base fields are exported (matching EXCLUDE_ALL_METADATA).</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>Traffic will be logged from VMs, VPN tunnels and Interconnect Attachments within the network. Format: projects/&#123;project_id&#125;/global/networks/&#123;name&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Optional. The state of the VPC Flow Log configuration. Default value is ENABLED. When creating a new configuration, it must be enabled. Setting state=DISABLED will pause the log generation for this config. (STATE_UNSPECIFIED, ENABLED, DISABLED)</td>
</tr>
<tr>
    <td><CopyableCode code="subnet" /></td>
    <td><code>string</code></td>
    <td>Traffic will be logged from VMs within the subnetwork. Format: projects/&#123;project_id&#125;/regions/&#123;region&#125;/subnetworks/&#123;name&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="targetResourceState" /></td>
    <td><code>string</code></td>
    <td>Output only. Describes the state of the configured target resource for diagnostic purposes. (TARGET_RESOURCE_STATE_UNSPECIFIED, TARGET_RESOURCE_EXISTS, TARGET_RESOURCE_DOES_NOT_EXIST)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the config was updated.</td>
</tr>
<tr>
    <td><CopyableCode code="vpnTunnel" /></td>
    <td><code>string</code></td>
    <td>Traffic will be logged from the VPN Tunnel. Format: projects/&#123;project_id&#125;/regions/&#123;region&#125;/vpnTunnels/&#123;name&#125;</td>
</tr>
</tbody>
</table>
</TabItem>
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
    <td>Identifier. Unique name of the configuration. The name can have one of the following forms: - For project-level configurations: `projects/&#123;project_id&#125;/locations/global/vpcFlowLogsConfigs/&#123;vpc_flow_logs_config_id&#125;` - For organization-level configurations: `organizations/&#123;organization_id&#125;/locations/global/vpcFlowLogsConfigs/&#123;vpc_flow_logs_config_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="aggregationInterval" /></td>
    <td><code>string</code></td>
    <td>Optional. The aggregation interval for the logs. Default value is INTERVAL_5_SEC. (AGGREGATION_INTERVAL_UNSPECIFIED, INTERVAL_5_SEC, INTERVAL_30_SEC, INTERVAL_1_MIN, INTERVAL_5_MIN, INTERVAL_10_MIN, INTERVAL_15_MIN)</td>
</tr>
<tr>
    <td><CopyableCode code="connectionLogging" /></td>
    <td><code>string</code></td>
    <td>Optional. Configures whether connection logging is enabled for VPC Flow Logs. (CONNECTION_LOGGING_UNSPECIFIED, CONNECTION_LOGGING_ENABLED, CONNECTION_LOGGING_DISABLED)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the config was created.</td>
</tr>
<tr>
    <td><CopyableCode code="crossProjectMetadata" /></td>
    <td><code>string</code></td>
    <td>Optional. Determines whether to include cross project annotations in the logs. This field is available only for organization configurations. If not specified in org configs will be set to CROSS_PROJECT_METADATA_ENABLED. (CROSS_PROJECT_METADATA_UNSPECIFIED, CROSS_PROJECT_METADATA_ENABLED, CROSS_PROJECT_METADATA_DISABLED)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. The user-supplied description of the VPC Flow Logs configuration. Maximum of 512 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="filterExpr" /></td>
    <td><code>string</code></td>
    <td>Optional. Export filter used to define which VPC Flow Logs should be logged.</td>
</tr>
<tr>
    <td><CopyableCode code="flowSampling" /></td>
    <td><code>number (float)</code></td>
    <td>Optional. The value of the field must be in (0, 1]. The sampling rate of VPC Flow Logs where 1.0 means all collected logs are reported. Setting the sampling rate to 0.0 is not allowed. If you want to disable VPC Flow Logs, use the state field instead. Default value is 1.0.</td>
</tr>
<tr>
    <td><CopyableCode code="interconnectAttachment" /></td>
    <td><code>string</code></td>
    <td>Traffic will be logged from the Interconnect Attachment. Format: projects/&#123;project_id&#125;/regions/&#123;region&#125;/interconnectAttachments/&#123;name&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Resource labels to represent user-provided metadata.</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>string</code></td>
    <td>Optional. Configures whether all, none or a subset of metadata fields should be added to the reported VPC flow logs. Default value is INCLUDE_ALL_METADATA. (METADATA_UNSPECIFIED, INCLUDE_ALL_METADATA, EXCLUDE_ALL_METADATA, CUSTOM_METADATA)</td>
</tr>
<tr>
    <td><CopyableCode code="metadataFields" /></td>
    <td><code>array</code></td>
    <td>Optional. Custom metadata fields to include in the reported VPC flow logs. Can only be specified if "metadata" was set to CUSTOM_METADATA. If empty when "metadata" is CUSTOM_METADATA, only base fields are exported (matching EXCLUDE_ALL_METADATA).</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>Traffic will be logged from VMs, VPN tunnels and Interconnect Attachments within the network. Format: projects/&#123;project_id&#125;/global/networks/&#123;name&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Optional. The state of the VPC Flow Log configuration. Default value is ENABLED. When creating a new configuration, it must be enabled. Setting state=DISABLED will pause the log generation for this config. (STATE_UNSPECIFIED, ENABLED, DISABLED)</td>
</tr>
<tr>
    <td><CopyableCode code="subnet" /></td>
    <td><code>string</code></td>
    <td>Traffic will be logged from VMs within the subnetwork. Format: projects/&#123;project_id&#125;/regions/&#123;region&#125;/subnetworks/&#123;name&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="targetResourceState" /></td>
    <td><code>string</code></td>
    <td>Output only. Describes the state of the configured target resource for diagnostic purposes. (TARGET_RESOURCE_STATE_UNSPECIFIED, TARGET_RESOURCE_EXISTS, TARGET_RESOURCE_DOES_NOT_EXIST)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the config was updated.</td>
</tr>
<tr>
    <td><CopyableCode code="vpnTunnel" /></td>
    <td><code>string</code></td>
    <td>Traffic will be logged from the VPN Tunnel. Format: projects/&#123;project_id&#125;/regions/&#123;region&#125;/vpnTunnels/&#123;name&#125;</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_vpc_flow_logs_configs_list">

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
    <td>Identifier. Unique name of the configuration. The name can have one of the following forms: - For project-level configurations: `projects/&#123;project_id&#125;/locations/global/vpcFlowLogsConfigs/&#123;vpc_flow_logs_config_id&#125;` - For organization-level configurations: `organizations/&#123;organization_id&#125;/locations/global/vpcFlowLogsConfigs/&#123;vpc_flow_logs_config_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="aggregationInterval" /></td>
    <td><code>string</code></td>
    <td>Optional. The aggregation interval for the logs. Default value is INTERVAL_5_SEC. (AGGREGATION_INTERVAL_UNSPECIFIED, INTERVAL_5_SEC, INTERVAL_30_SEC, INTERVAL_1_MIN, INTERVAL_5_MIN, INTERVAL_10_MIN, INTERVAL_15_MIN)</td>
</tr>
<tr>
    <td><CopyableCode code="connectionLogging" /></td>
    <td><code>string</code></td>
    <td>Optional. Configures whether connection logging is enabled for VPC Flow Logs. (CONNECTION_LOGGING_UNSPECIFIED, CONNECTION_LOGGING_ENABLED, CONNECTION_LOGGING_DISABLED)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the config was created.</td>
</tr>
<tr>
    <td><CopyableCode code="crossProjectMetadata" /></td>
    <td><code>string</code></td>
    <td>Optional. Determines whether to include cross project annotations in the logs. This field is available only for organization configurations. If not specified in org configs will be set to CROSS_PROJECT_METADATA_ENABLED. (CROSS_PROJECT_METADATA_UNSPECIFIED, CROSS_PROJECT_METADATA_ENABLED, CROSS_PROJECT_METADATA_DISABLED)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. The user-supplied description of the VPC Flow Logs configuration. Maximum of 512 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="filterExpr" /></td>
    <td><code>string</code></td>
    <td>Optional. Export filter used to define which VPC Flow Logs should be logged.</td>
</tr>
<tr>
    <td><CopyableCode code="flowSampling" /></td>
    <td><code>number (float)</code></td>
    <td>Optional. The value of the field must be in (0, 1]. The sampling rate of VPC Flow Logs where 1.0 means all collected logs are reported. Setting the sampling rate to 0.0 is not allowed. If you want to disable VPC Flow Logs, use the state field instead. Default value is 1.0.</td>
</tr>
<tr>
    <td><CopyableCode code="interconnectAttachment" /></td>
    <td><code>string</code></td>
    <td>Traffic will be logged from the Interconnect Attachment. Format: projects/&#123;project_id&#125;/regions/&#123;region&#125;/interconnectAttachments/&#123;name&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Resource labels to represent user-provided metadata.</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>string</code></td>
    <td>Optional. Configures whether all, none or a subset of metadata fields should be added to the reported VPC flow logs. Default value is INCLUDE_ALL_METADATA. (METADATA_UNSPECIFIED, INCLUDE_ALL_METADATA, EXCLUDE_ALL_METADATA, CUSTOM_METADATA)</td>
</tr>
<tr>
    <td><CopyableCode code="metadataFields" /></td>
    <td><code>array</code></td>
    <td>Optional. Custom metadata fields to include in the reported VPC flow logs. Can only be specified if "metadata" was set to CUSTOM_METADATA. If empty when "metadata" is CUSTOM_METADATA, only base fields are exported (matching EXCLUDE_ALL_METADATA).</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>Traffic will be logged from VMs, VPN tunnels and Interconnect Attachments within the network. Format: projects/&#123;project_id&#125;/global/networks/&#123;name&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Optional. The state of the VPC Flow Log configuration. Default value is ENABLED. When creating a new configuration, it must be enabled. Setting state=DISABLED will pause the log generation for this config. (STATE_UNSPECIFIED, ENABLED, DISABLED)</td>
</tr>
<tr>
    <td><CopyableCode code="subnet" /></td>
    <td><code>string</code></td>
    <td>Traffic will be logged from VMs within the subnetwork. Format: projects/&#123;project_id&#125;/regions/&#123;region&#125;/subnetworks/&#123;name&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="targetResourceState" /></td>
    <td><code>string</code></td>
    <td>Output only. Describes the state of the configured target resource for diagnostic purposes. (TARGET_RESOURCE_STATE_UNSPECIFIED, TARGET_RESOURCE_EXISTS, TARGET_RESOURCE_DOES_NOT_EXIST)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the config was updated.</td>
</tr>
<tr>
    <td><CopyableCode code="vpnTunnel" /></td>
    <td><code>string</code></td>
    <td>Traffic will be logged from the VPN Tunnel. Format: projects/&#123;project_id&#125;/regions/&#123;region&#125;/vpnTunnels/&#123;name&#125;</td>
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
    <td>Identifier. Unique name of the configuration. The name can have one of the following forms: - For project-level configurations: `projects/&#123;project_id&#125;/locations/global/vpcFlowLogsConfigs/&#123;vpc_flow_logs_config_id&#125;` - For organization-level configurations: `organizations/&#123;organization_id&#125;/locations/global/vpcFlowLogsConfigs/&#123;vpc_flow_logs_config_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="aggregationInterval" /></td>
    <td><code>string</code></td>
    <td>Optional. The aggregation interval for the logs. Default value is INTERVAL_5_SEC. (AGGREGATION_INTERVAL_UNSPECIFIED, INTERVAL_5_SEC, INTERVAL_30_SEC, INTERVAL_1_MIN, INTERVAL_5_MIN, INTERVAL_10_MIN, INTERVAL_15_MIN)</td>
</tr>
<tr>
    <td><CopyableCode code="connectionLogging" /></td>
    <td><code>string</code></td>
    <td>Optional. Configures whether connection logging is enabled for VPC Flow Logs. (CONNECTION_LOGGING_UNSPECIFIED, CONNECTION_LOGGING_ENABLED, CONNECTION_LOGGING_DISABLED)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the config was created.</td>
</tr>
<tr>
    <td><CopyableCode code="crossProjectMetadata" /></td>
    <td><code>string</code></td>
    <td>Optional. Determines whether to include cross project annotations in the logs. This field is available only for organization configurations. If not specified in org configs will be set to CROSS_PROJECT_METADATA_ENABLED. (CROSS_PROJECT_METADATA_UNSPECIFIED, CROSS_PROJECT_METADATA_ENABLED, CROSS_PROJECT_METADATA_DISABLED)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. The user-supplied description of the VPC Flow Logs configuration. Maximum of 512 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="filterExpr" /></td>
    <td><code>string</code></td>
    <td>Optional. Export filter used to define which VPC Flow Logs should be logged.</td>
</tr>
<tr>
    <td><CopyableCode code="flowSampling" /></td>
    <td><code>number (float)</code></td>
    <td>Optional. The value of the field must be in (0, 1]. The sampling rate of VPC Flow Logs where 1.0 means all collected logs are reported. Setting the sampling rate to 0.0 is not allowed. If you want to disable VPC Flow Logs, use the state field instead. Default value is 1.0.</td>
</tr>
<tr>
    <td><CopyableCode code="interconnectAttachment" /></td>
    <td><code>string</code></td>
    <td>Traffic will be logged from the Interconnect Attachment. Format: projects/&#123;project_id&#125;/regions/&#123;region&#125;/interconnectAttachments/&#123;name&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Resource labels to represent user-provided metadata.</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>string</code></td>
    <td>Optional. Configures whether all, none or a subset of metadata fields should be added to the reported VPC flow logs. Default value is INCLUDE_ALL_METADATA. (METADATA_UNSPECIFIED, INCLUDE_ALL_METADATA, EXCLUDE_ALL_METADATA, CUSTOM_METADATA)</td>
</tr>
<tr>
    <td><CopyableCode code="metadataFields" /></td>
    <td><code>array</code></td>
    <td>Optional. Custom metadata fields to include in the reported VPC flow logs. Can only be specified if "metadata" was set to CUSTOM_METADATA. If empty when "metadata" is CUSTOM_METADATA, only base fields are exported (matching EXCLUDE_ALL_METADATA).</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>Traffic will be logged from VMs, VPN tunnels and Interconnect Attachments within the network. Format: projects/&#123;project_id&#125;/global/networks/&#123;name&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Optional. The state of the VPC Flow Log configuration. Default value is ENABLED. When creating a new configuration, it must be enabled. Setting state=DISABLED will pause the log generation for this config. (STATE_UNSPECIFIED, ENABLED, DISABLED)</td>
</tr>
<tr>
    <td><CopyableCode code="subnet" /></td>
    <td><code>string</code></td>
    <td>Traffic will be logged from VMs within the subnetwork. Format: projects/&#123;project_id&#125;/regions/&#123;region&#125;/subnetworks/&#123;name&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="targetResourceState" /></td>
    <td><code>string</code></td>
    <td>Output only. Describes the state of the configured target resource for diagnostic purposes. (TARGET_RESOURCE_STATE_UNSPECIFIED, TARGET_RESOURCE_EXISTS, TARGET_RESOURCE_DOES_NOT_EXIST)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the config was updated.</td>
</tr>
<tr>
    <td><CopyableCode code="vpnTunnel" /></td>
    <td><code>string</code></td>
    <td>Traffic will be logged from the VPN Tunnel. Format: projects/&#123;project_id&#125;/regions/&#123;region&#125;/vpnTunnels/&#123;name&#125;</td>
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
    <td><a href="#organizations_locations_vpc_flow_logs_configs_get"><CopyableCode code="organizations_locations_vpc_flow_logs_configs_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-vpc_flow_logs_configs_id"><code>vpc_flow_logs_configs_id</code></a></td>
    <td></td>
    <td>Gets the details of a specific `VpcFlowLogsConfig`.</td>
</tr>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-vpc_flow_logs_configs_id"><code>vpc_flow_logs_configs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets the details of a specific `VpcFlowLogsConfig`.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_vpc_flow_logs_configs_list"><CopyableCode code="organizations_locations_vpc_flow_logs_configs_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all `VpcFlowLogsConfigs` in a given organization.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all `VpcFlowLogsConfigs` in a given project.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_vpc_flow_logs_configs_create"><CopyableCode code="organizations_locations_vpc_flow_logs_configs_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-vpc_flow_logs_config_id"><code>vpc_flow_logs_config_id</code></a></td>
    <td>Creates a new `VpcFlowLogsConfig`. If a configuration with the exact same settings already exists (even if the ID is different), the creation fails. Notes: 1. Creating a configuration with `state=DISABLED` will fail 2. The following fields are not considered as settings for the purpose of the check mentioned above, therefore - creating another configuration with the same fields but different values for the following fields will fail as well: * name * create_time * update_time * labels * description</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-vpc_flow_logs_config_id"><code>vpc_flow_logs_config_id</code></a></td>
    <td>Creates a new `VpcFlowLogsConfig`. If a configuration with the exact same settings already exists (even if the ID is different), the creation fails. Notes: 1. Creating a configuration with `state=DISABLED` will fail 2. The following fields are not considered as settings for the purpose of the check mentioned above, therefore - creating another configuration with the same fields but different values for the following fields will fail as well: * name * create_time * update_time * labels * description</td>
</tr>
<tr>
    <td><a href="#organizations_locations_vpc_flow_logs_configs_patch"><CopyableCode code="organizations_locations_vpc_flow_logs_configs_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-vpc_flow_logs_configs_id"><code>vpc_flow_logs_configs_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates an existing `VpcFlowLogsConfig`. If a configuration with the exact same settings already exists (even if the ID is different), the creation fails. Notes: 1. Updating a configuration with `state=DISABLED` will fail 2. The following fields are not considered as settings for the purpose of the check mentioned above, therefore - updating another configuration with the same fields but different values for the following fields will fail as well: * name * create_time * update_time * labels * description</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-vpc_flow_logs_configs_id"><code>vpc_flow_logs_configs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates an existing `VpcFlowLogsConfig`. If a configuration with the exact same settings already exists (even if the ID is different), the creation fails. Notes: 1. Updating a configuration with `state=DISABLED` will fail. 2. The following fields are not considered as settings for the purpose of the check mentioned above, therefore - updating another configuration with the same fields but different values for the following fields will fail as well: * name * create_time * update_time * labels * description</td>
</tr>
<tr>
    <td><a href="#organizations_locations_vpc_flow_logs_configs_delete"><CopyableCode code="organizations_locations_vpc_flow_logs_configs_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-vpc_flow_logs_configs_id"><code>vpc_flow_logs_configs_id</code></a></td>
    <td></td>
    <td>Deletes a specific `VpcFlowLogsConfig`.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-vpc_flow_logs_configs_id"><code>vpc_flow_logs_configs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a specific `VpcFlowLogsConfig`.</td>
</tr>
<tr>
    <td><a href="#query_org_vpc_flow_logs_configs"><CopyableCode code="query_org_vpc_flow_logs_configs" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-pageSize"><code>pageSize</code></a>, <a href="#parameter-pageToken"><code>pageToken</code></a></td>
    <td>QueryOrgVpcFlowLogsConfigs returns a list of all organization-level VPC Flow Logs configurations applicable to the specified project.</td>
</tr>
<tr>
    <td><a href="#show_effective_flow_logs_configs"><CopyableCode code="show_effective_flow_logs_configs" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-pageSize"><code>pageSize</code></a>, <a href="#parameter-pageToken"><code>pageToken</code></a>, <a href="#parameter-resource"><code>resource</code></a></td>
    <td>ShowEffectiveFlowLogsConfigs returns a list of all VPC Flow Logs configurations applicable to a specified resource.</td>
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
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-vpc_flow_logs_configs_id">
    <td><CopyableCode code="vpc_flow_logs_configs_id" /></td>
    <td><code>string</code></td>
    <td> (wire: vpcFlowLogsConfigsId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
</tr>
<tr id="parameter-pageSize">
    <td><CopyableCode code="pageSize" /></td>
    <td><code>integer (int32)</code></td>
    <td></td>
</tr>
<tr id="parameter-pageToken">
    <td><CopyableCode code="pageToken" /></td>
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
<tr id="parameter-resource">
    <td><CopyableCode code="resource" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
<tr id="parameter-vpc_flow_logs_config_id">
    <td><CopyableCode code="vpc_flow_logs_config_id" /></td>
    <td><code>string</code></td>
    <td> (wire: vpcFlowLogsConfigId)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="organizations_locations_vpc_flow_logs_configs_get"
    values={[
        { label: 'organizations_locations_vpc_flow_logs_configs_get', value: 'organizations_locations_vpc_flow_logs_configs_get' },
        { label: 'get', value: 'get' },
        { label: 'organizations_locations_vpc_flow_logs_configs_list', value: 'organizations_locations_vpc_flow_logs_configs_list' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="organizations_locations_vpc_flow_logs_configs_get">

Gets the details of a specific `VpcFlowLogsConfig`.

```sql
SELECT
name,
aggregationInterval,
connectionLogging,
createTime,
crossProjectMetadata,
description,
filterExpr,
flowSampling,
interconnectAttachment,
labels,
metadata,
metadataFields,
network,
state,
subnet,
targetResourceState,
updateTime,
vpnTunnel
FROM google.networkmanagement.vpc_flow_logs_configs
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND vpc_flow_logs_configs_id = '{{ vpc_flow_logs_configs_id }}' -- required
;
```
</TabItem>
<TabItem value="get">

Gets the details of a specific `VpcFlowLogsConfig`.

```sql
SELECT
name,
aggregationInterval,
connectionLogging,
createTime,
crossProjectMetadata,
description,
filterExpr,
flowSampling,
interconnectAttachment,
labels,
metadata,
metadataFields,
network,
state,
subnet,
targetResourceState,
updateTime,
vpnTunnel
FROM google.networkmanagement.vpc_flow_logs_configs
WHERE locations_id = '{{ locations_id }}' -- required
AND vpc_flow_logs_configs_id = '{{ vpc_flow_logs_configs_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="organizations_locations_vpc_flow_logs_configs_list">

Lists all `VpcFlowLogsConfigs` in a given organization.

```sql
SELECT
name,
aggregationInterval,
connectionLogging,
createTime,
crossProjectMetadata,
description,
filterExpr,
flowSampling,
interconnectAttachment,
labels,
metadata,
metadataFields,
network,
state,
subnet,
targetResourceState,
updateTime,
vpnTunnel
FROM google.networkmanagement.vpc_flow_logs_configs
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="list">

Lists all `VpcFlowLogsConfigs` in a given project.

```sql
SELECT
name,
aggregationInterval,
connectionLogging,
createTime,
crossProjectMetadata,
description,
filterExpr,
flowSampling,
interconnectAttachment,
labels,
metadata,
metadataFields,
network,
state,
subnet,
targetResourceState,
updateTime,
vpnTunnel
FROM google.networkmanagement.vpc_flow_logs_configs
WHERE locations_id = '{{ locations_id }}' -- required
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
    defaultValue="organizations_locations_vpc_flow_logs_configs_create"
    values={[
        { label: 'organizations_locations_vpc_flow_logs_configs_create', value: 'organizations_locations_vpc_flow_logs_configs_create' },
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="organizations_locations_vpc_flow_logs_configs_create">

Creates a new `VpcFlowLogsConfig`. If a configuration with the exact same settings already exists (even if the ID is different), the creation fails. Notes: 1. Creating a configuration with `state=DISABLED` will fail 2. The following fields are not considered as settings for the purpose of the check mentioned above, therefore - creating another configuration with the same fields but different values for the following fields will fail as well: * name * create_time * update_time * labels * description

```sql
INSERT INTO google.networkmanagement.vpc_flow_logs_configs (
data__aggregationInterval,
data__connectionLogging,
data__crossProjectMetadata,
data__description,
data__filterExpr,
data__flowSampling,
data__interconnectAttachment,
data__labels,
data__metadata,
data__metadataFields,
data__name,
data__network,
data__state,
data__subnet,
data__vpnTunnel,
organizations_id,
locations_id,
vpc_flow_logs_config_id
)
SELECT 
'{{ aggregationInterval }}',
'{{ connectionLogging }}',
'{{ crossProjectMetadata }}',
'{{ description }}',
'{{ filterExpr }}',
{{ flowSampling }},
'{{ interconnectAttachment }}',
'{{ labels }}',
'{{ metadata }}',
'{{ metadataFields }}',
'{{ name }}',
'{{ network }}',
'{{ state }}',
'{{ subnet }}',
'{{ vpnTunnel }}',
'{{ organizations_id }}',
'{{ locations_id }}',
'{{ vpc_flow_logs_config_id }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="create">

Creates a new `VpcFlowLogsConfig`. If a configuration with the exact same settings already exists (even if the ID is different), the creation fails. Notes: 1. Creating a configuration with `state=DISABLED` will fail 2. The following fields are not considered as settings for the purpose of the check mentioned above, therefore - creating another configuration with the same fields but different values for the following fields will fail as well: * name * create_time * update_time * labels * description

```sql
INSERT INTO google.networkmanagement.vpc_flow_logs_configs (
data__aggregationInterval,
data__connectionLogging,
data__crossProjectMetadata,
data__description,
data__filterExpr,
data__flowSampling,
data__interconnectAttachment,
data__labels,
data__metadata,
data__metadataFields,
data__name,
data__network,
data__state,
data__subnet,
data__vpnTunnel,
locations_id,
projectsId,
vpc_flow_logs_config_id
)
SELECT 
'{{ aggregationInterval }}',
'{{ connectionLogging }}',
'{{ crossProjectMetadata }}',
'{{ description }}',
'{{ filterExpr }}',
{{ flowSampling }},
'{{ interconnectAttachment }}',
'{{ labels }}',
'{{ metadata }}',
'{{ metadataFields }}',
'{{ name }}',
'{{ network }}',
'{{ state }}',
'{{ subnet }}',
'{{ vpnTunnel }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ vpc_flow_logs_config_id }}'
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
- name: vpc_flow_logs_configs
  props:
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the vpc_flow_logs_configs resource.
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the vpc_flow_logs_configs resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the vpc_flow_logs_configs resource.
    - name: aggregationInterval
      value: "{{ aggregationInterval }}"
      description: |
        Optional. The aggregation interval for the logs. Default value is INTERVAL_5_SEC.
      valid_values: ['AGGREGATION_INTERVAL_UNSPECIFIED', 'INTERVAL_5_SEC', 'INTERVAL_30_SEC', 'INTERVAL_1_MIN', 'INTERVAL_5_MIN', 'INTERVAL_10_MIN', 'INTERVAL_15_MIN']
    - name: connectionLogging
      value: "{{ connectionLogging }}"
      description: |
        Optional. Configures whether connection logging is enabled for VPC Flow Logs.
      valid_values: ['CONNECTION_LOGGING_UNSPECIFIED', 'CONNECTION_LOGGING_ENABLED', 'CONNECTION_LOGGING_DISABLED']
    - name: crossProjectMetadata
      value: "{{ crossProjectMetadata }}"
      description: |
        Optional. Determines whether to include cross project annotations in the logs. This field is available only for organization configurations. If not specified in org configs will be set to CROSS_PROJECT_METADATA_ENABLED.
      valid_values: ['CROSS_PROJECT_METADATA_UNSPECIFIED', 'CROSS_PROJECT_METADATA_ENABLED', 'CROSS_PROJECT_METADATA_DISABLED']
    - name: description
      value: "{{ description }}"
      description: |
        Optional. The user-supplied description of the VPC Flow Logs configuration. Maximum of 512 characters.
    - name: filterExpr
      value: "{{ filterExpr }}"
      description: |
        Optional. Export filter used to define which VPC Flow Logs should be logged.
    - name: flowSampling
      value: {{ flowSampling }}
      description: |
        Optional. The value of the field must be in (0, 1]. The sampling rate of VPC Flow Logs where 1.0 means all collected logs are reported. Setting the sampling rate to 0.0 is not allowed. If you want to disable VPC Flow Logs, use the state field instead. Default value is 1.0.
    - name: interconnectAttachment
      value: "{{ interconnectAttachment }}"
      description: |
        Traffic will be logged from the Interconnect Attachment. Format: projects/{project_id}/regions/{region}/interconnectAttachments/{name}
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Resource labels to represent user-provided metadata.
    - name: metadata
      value: "{{ metadata }}"
      description: |
        Optional. Configures whether all, none or a subset of metadata fields should be added to the reported VPC flow logs. Default value is INCLUDE_ALL_METADATA.
      valid_values: ['METADATA_UNSPECIFIED', 'INCLUDE_ALL_METADATA', 'EXCLUDE_ALL_METADATA', 'CUSTOM_METADATA']
    - name: metadataFields
      value:
        - "{{ metadataFields }}"
      description: |
        Optional. Custom metadata fields to include in the reported VPC flow logs. Can only be specified if "metadata" was set to CUSTOM_METADATA. If empty when "metadata" is CUSTOM_METADATA, only base fields are exported (matching EXCLUDE_ALL_METADATA).
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. Unique name of the configuration. The name can have one of the following forms: - For project-level configurations: \`projects/{project_id}/locations/global/vpcFlowLogsConfigs/{vpc_flow_logs_config_id}\` - For organization-level configurations: \`organizations/{organization_id}/locations/global/vpcFlowLogsConfigs/{vpc_flow_logs_config_id}\`
    - name: network
      value: "{{ network }}"
      description: |
        Traffic will be logged from VMs, VPN tunnels and Interconnect Attachments within the network. Format: projects/{project_id}/global/networks/{name}
    - name: state
      value: "{{ state }}"
      description: |
        Optional. The state of the VPC Flow Log configuration. Default value is ENABLED. When creating a new configuration, it must be enabled. Setting state=DISABLED will pause the log generation for this config.
      valid_values: ['STATE_UNSPECIFIED', 'ENABLED', 'DISABLED']
    - name: subnet
      value: "{{ subnet }}"
      description: |
        Traffic will be logged from VMs within the subnetwork. Format: projects/{project_id}/regions/{region}/subnetworks/{name}
    - name: vpnTunnel
      value: "{{ vpnTunnel }}"
      description: |
        Traffic will be logged from the VPN Tunnel. Format: projects/{project_id}/regions/{region}/vpnTunnels/{name}
    - name: vpc_flow_logs_config_id
      value: "{{ vpc_flow_logs_config_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="organizations_locations_vpc_flow_logs_configs_patch"
    values={[
        { label: 'organizations_locations_vpc_flow_logs_configs_patch', value: 'organizations_locations_vpc_flow_logs_configs_patch' },
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="organizations_locations_vpc_flow_logs_configs_patch">

Updates an existing `VpcFlowLogsConfig`. If a configuration with the exact same settings already exists (even if the ID is different), the creation fails. Notes: 1. Updating a configuration with `state=DISABLED` will fail 2. The following fields are not considered as settings for the purpose of the check mentioned above, therefore - updating another configuration with the same fields but different values for the following fields will fail as well: * name * create_time * update_time * labels * description

```sql
UPDATE google.networkmanagement.vpc_flow_logs_configs
SET 
data__aggregationInterval = '{{ aggregationInterval }}',
data__connectionLogging = '{{ connectionLogging }}',
data__crossProjectMetadata = '{{ crossProjectMetadata }}',
data__description = '{{ description }}',
data__filterExpr = '{{ filterExpr }}',
data__flowSampling = {{ flowSampling }},
data__interconnectAttachment = '{{ interconnectAttachment }}',
data__labels = '{{ labels }}',
data__metadata = '{{ metadata }}',
data__metadataFields = '{{ metadataFields }}',
data__name = '{{ name }}',
data__network = '{{ network }}',
data__state = '{{ state }}',
data__subnet = '{{ subnet }}',
data__vpnTunnel = '{{ vpnTunnel }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND vpc_flow_logs_configs_id = '{{ vpc_flow_logs_configs_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
done,
error,
metadata,
response;
```
</TabItem>
<TabItem value="patch">

Updates an existing `VpcFlowLogsConfig`. If a configuration with the exact same settings already exists (even if the ID is different), the creation fails. Notes: 1. Updating a configuration with `state=DISABLED` will fail. 2. The following fields are not considered as settings for the purpose of the check mentioned above, therefore - updating another configuration with the same fields but different values for the following fields will fail as well: * name * create_time * update_time * labels * description

```sql
UPDATE google.networkmanagement.vpc_flow_logs_configs
SET 
data__aggregationInterval = '{{ aggregationInterval }}',
data__connectionLogging = '{{ connectionLogging }}',
data__crossProjectMetadata = '{{ crossProjectMetadata }}',
data__description = '{{ description }}',
data__filterExpr = '{{ filterExpr }}',
data__flowSampling = {{ flowSampling }},
data__interconnectAttachment = '{{ interconnectAttachment }}',
data__labels = '{{ labels }}',
data__metadata = '{{ metadata }}',
data__metadataFields = '{{ metadataFields }}',
data__name = '{{ name }}',
data__network = '{{ network }}',
data__state = '{{ state }}',
data__subnet = '{{ subnet }}',
data__vpnTunnel = '{{ vpnTunnel }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND vpc_flow_logs_configs_id = '{{ vpc_flow_logs_configs_id }}' --required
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
    defaultValue="organizations_locations_vpc_flow_logs_configs_delete"
    values={[
        { label: 'organizations_locations_vpc_flow_logs_configs_delete', value: 'organizations_locations_vpc_flow_logs_configs_delete' },
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="organizations_locations_vpc_flow_logs_configs_delete">

Deletes a specific `VpcFlowLogsConfig`.

```sql
DELETE FROM google.networkmanagement.vpc_flow_logs_configs
WHERE organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND vpc_flow_logs_configs_id = '{{ vpc_flow_logs_configs_id }}' --required
;
```
</TabItem>
<TabItem value="delete">

Deletes a specific `VpcFlowLogsConfig`.

```sql
DELETE FROM google.networkmanagement.vpc_flow_logs_configs
WHERE locations_id = '{{ locations_id }}' --required
AND vpc_flow_logs_configs_id = '{{ vpc_flow_logs_configs_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="query_org_vpc_flow_logs_configs"
    values={[
        { label: 'query_org_vpc_flow_logs_configs', value: 'query_org_vpc_flow_logs_configs' },
        { label: 'show_effective_flow_logs_configs', value: 'show_effective_flow_logs_configs' }
    ]}
>
<TabItem value="query_org_vpc_flow_logs_configs">

QueryOrgVpcFlowLogsConfigs returns a list of all organization-level VPC Flow Logs configurations applicable to the specified project.

```sql
EXEC google.networkmanagement.vpc_flow_logs_configs.query_org_vpc_flow_logs_configs 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required, 
@filter='{{ filter }}', 
@pageSize='{{ pageSize }}', 
@pageToken='{{ pageToken }}'
;
```
</TabItem>
<TabItem value="show_effective_flow_logs_configs">

ShowEffectiveFlowLogsConfigs returns a list of all VPC Flow Logs configurations applicable to a specified resource.

```sql
EXEC google.networkmanagement.vpc_flow_logs_configs.show_effective_flow_logs_configs 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required, 
@filter='{{ filter }}', 
@pageSize='{{ pageSize }}', 
@pageToken='{{ pageToken }}', 
@resource='{{ resource }}'
;
```
</TabItem>
</Tabs>
