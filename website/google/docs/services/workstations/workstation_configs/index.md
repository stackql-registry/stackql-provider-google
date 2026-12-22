--- 
title: workstation_configs
hide_title: false
hide_table_of_contents: false
keywords:
  - workstation_configs
  - workstations
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the workstation_configs resource in the google workstations service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>workstation_configs</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="workstation_configs" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.workstations.workstation_configs" /></td></tr>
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
    <td>Identifier. Full name of this workstation configuration.</td>
</tr>
<tr>
    <td><CopyableCode code="allowedPorts" /></td>
    <td><code>array</code></td>
    <td>Optional. A list of PortRanges specifying single ports or ranges of ports that are externally accessible in the workstation. Allowed ports must be one of 22, 80, or within range 1024-65535. If not specified defaults to ports 22, 80, and ports 1024-65535.</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Optional. Client-specified annotations.</td>
</tr>
<tr>
    <td><CopyableCode code="conditions" /></td>
    <td><code>array</code></td>
    <td>Output only. Status conditions describing the workstation configuration's current state.</td>
</tr>
<tr>
    <td><CopyableCode code="container" /></td>
    <td><code>object</code></td>
    <td>Optional. Container that runs upon startup for each workstation using this workstation configuration. (id: Container)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when this workstation configuration was created.</td>
</tr>
<tr>
    <td><CopyableCode code="degraded" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this workstation configuration is in degraded mode, in which case it may require user action to restore full functionality. The conditions field contains detailed information about the status of the configuration.</td>
</tr>
<tr>
    <td><CopyableCode code="deleteTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when this workstation configuration was soft-deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="disableTcpConnections" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Disables support for plain TCP connections in the workstation. By default the service supports TCP connections through a websocket relay. Setting this option to true disables that relay, which prevents the usage of services that require plain TCP connections, such as SSH. When enabled, all communication must occur over HTTPS or WSS.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Human-readable name for this workstation configuration.</td>
</tr>
<tr>
    <td><CopyableCode code="enableAuditAgent" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether to enable Linux `auditd` logging on the workstation. When enabled, a service_account must also be specified that has `roles/logging.logWriter` and `roles/monitoring.metricWriter` on the project. Operating system audit logging is distinct from [Cloud Audit Logs](https://cloud.google.com/workstations/docs/audit-logging) and [Container output logging](https://cloud.google.com/workstations/docs/container-output-logging#overview). Operating system audit logs are available in the [Cloud Logging](https://cloud.google.com/logging/docs) console by querying: resource.type="gce_instance" log_name:"/logs/linux-auditd"</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionKey" /></td>
    <td><code>object</code></td>
    <td>Immutable. Encrypts resources of this workstation configuration using a customer-managed encryption key (CMEK). If specified, the boot disk of the Compute Engine instance and the persistent disk are encrypted using this encryption key. If this field is not set, the disks are encrypted using a generated key. Customer-managed encryption keys do not protect disk metadata. If the customer-managed encryption key is rotated, when the workstation instance is stopped, the system attempts to recreate the persistent disk with the new version of the key. Be sure to keep older versions of the key until the persistent disk is recreated. Otherwise, data on the persistent disk might be lost. If the encryption key is revoked, the workstation session automatically stops within 7 hours. Immutable after the workstation configuration is created. (id: CustomerEncryptionKey)</td>
</tr>
<tr>
    <td><CopyableCode code="ephemeralDirectories" /></td>
    <td><code>array</code></td>
    <td>Optional. Ephemeral directories which won't persist across workstation sessions.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. Checksum computed by the server. May be sent on update and delete requests to make sure that the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="grantWorkstationAdminRoleOnCreate" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Grant creator of a workstation `roles/workstations.policyAdmin` role along with `roles/workstations.user` role on the workstation created by them. This allows workstation users to share access to either their entire workstation, or individual ports. Defaults to false.</td>
</tr>
<tr>
    <td><CopyableCode code="host" /></td>
    <td><code>object</code></td>
    <td>Optional. Runtime host for the workstation. (id: Host)</td>
</tr>
<tr>
    <td><CopyableCode code="idleAction" /></td>
    <td><code>string</code></td>
    <td>Optional. The action to take when the workstation has been idle for the duration specified in idle_timeout. Defaults to STOP. (IDLE_ACTION_UNSPECIFIED, STOP, SUSPEND)</td>
</tr>
<tr>
    <td><CopyableCode code="idleTimeout" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Optional. Number of seconds to wait before automatically stopping or suspending a workstation after it last received user traffic. See idle_action to configure whether to stop or suspend idle workstations. A value of `"0s"` indicates that Cloud Workstations VMs created with this configuration should never time out due to idleness. Provide [duration](https://developers.google.com/protocol-buffers/docs/reference/google.protobuf#duration) terminated by `s` for seconds—for example, `"7200s"` (2 hours). The default is `"1200s"` (20 minutes).</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. [Labels](https://cloud.google.com/workstations/docs/label-resources) that are applied to the workstation configuration and that are also propagated to the underlying Compute Engine resources.</td>
</tr>
<tr>
    <td><CopyableCode code="maxUsableWorkstations" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. Maximum number of workstations under this configuration a user can have `workstations.workstation.use` permission on. Only enforced on CreateWorkstation API calls on the user issuing the API request. Can be overridden by: - granting a user workstations.workstationConfigs.exemptMaxUsableWorkstationLimit permission, or - having a user with that permission create a workstation and granting another user `workstations.workstation.use` permission on that workstation. If not specified, defaults to `0`, which indicates unlimited.</td>
</tr>
<tr>
    <td><CopyableCode code="persistentDirectories" /></td>
    <td><code>array</code></td>
    <td>Optional. Directories to persist across workstation sessions.</td>
</tr>
<tr>
    <td><CopyableCode code="readinessChecks" /></td>
    <td><code>array</code></td>
    <td>Optional. Readiness checks to perform when starting a workstation using this workstation configuration. Mark a workstation as running only after all specified readiness checks return 200 status codes.</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Indicates whether this workstation configuration is currently being updated to match its intended state.</td>
</tr>
<tr>
    <td><CopyableCode code="replicaZones" /></td>
    <td><code>array</code></td>
    <td>Optional. Immutable. Specifies the zones used to replicate the VM and disk resources within the region. If set, exactly two zones within the workstation cluster's region must be specified—for example, `['us-central1-a', 'us-central1-f']`. If this field is empty, two default zones within the region are used. Immutable after the workstation configuration is created.</td>
</tr>
<tr>
    <td><CopyableCode code="runningTimeout" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Optional. Number of seconds to wait before automatically stopping a workstation. We recommend that workstations be stopped daily so that security updates can be applied upon restart. The idle_timeout and running_timeout fields are independent of each other. Note that the running_timeout field stops workstations after the specified time, regardless of whether or not the workstations are idle. Note: This timeout applies to workstations in the following states: - STATE_RUNNING - STATE_SUSPENDED Suspending a workstation does not reset this timeout. Provide duration terminated by `s` for seconds—for example, `"54000s"` (15 hours). Defaults to `"43200s"` (12 hours). A value of `"0s"` indicates that workstations using this configuration should never time out. If encryption_key is set, it must be greater than `"0s"` and less than `"86400s"` (24 hours). Warning: A value of `"0s"` indicates that Cloud Workstations VMs created with this configuration have no maximum running time. This is strongly discouraged because you incur costs and will not pick up security updates.</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. A system-assigned unique identifier for this workstation configuration.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when this workstation configuration was most recently updated.</td>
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
    <td>Identifier. Full name of this workstation configuration.</td>
</tr>
<tr>
    <td><CopyableCode code="allowedPorts" /></td>
    <td><code>array</code></td>
    <td>Optional. A list of PortRanges specifying single ports or ranges of ports that are externally accessible in the workstation. Allowed ports must be one of 22, 80, or within range 1024-65535. If not specified defaults to ports 22, 80, and ports 1024-65535.</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Optional. Client-specified annotations.</td>
</tr>
<tr>
    <td><CopyableCode code="conditions" /></td>
    <td><code>array</code></td>
    <td>Output only. Status conditions describing the workstation configuration's current state.</td>
</tr>
<tr>
    <td><CopyableCode code="container" /></td>
    <td><code>object</code></td>
    <td>Optional. Container that runs upon startup for each workstation using this workstation configuration. (id: Container)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when this workstation configuration was created.</td>
</tr>
<tr>
    <td><CopyableCode code="degraded" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this workstation configuration is in degraded mode, in which case it may require user action to restore full functionality. The conditions field contains detailed information about the status of the configuration.</td>
</tr>
<tr>
    <td><CopyableCode code="deleteTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when this workstation configuration was soft-deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="disableTcpConnections" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Disables support for plain TCP connections in the workstation. By default the service supports TCP connections through a websocket relay. Setting this option to true disables that relay, which prevents the usage of services that require plain TCP connections, such as SSH. When enabled, all communication must occur over HTTPS or WSS.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Human-readable name for this workstation configuration.</td>
</tr>
<tr>
    <td><CopyableCode code="enableAuditAgent" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether to enable Linux `auditd` logging on the workstation. When enabled, a service_account must also be specified that has `roles/logging.logWriter` and `roles/monitoring.metricWriter` on the project. Operating system audit logging is distinct from [Cloud Audit Logs](https://cloud.google.com/workstations/docs/audit-logging) and [Container output logging](https://cloud.google.com/workstations/docs/container-output-logging#overview). Operating system audit logs are available in the [Cloud Logging](https://cloud.google.com/logging/docs) console by querying: resource.type="gce_instance" log_name:"/logs/linux-auditd"</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionKey" /></td>
    <td><code>object</code></td>
    <td>Immutable. Encrypts resources of this workstation configuration using a customer-managed encryption key (CMEK). If specified, the boot disk of the Compute Engine instance and the persistent disk are encrypted using this encryption key. If this field is not set, the disks are encrypted using a generated key. Customer-managed encryption keys do not protect disk metadata. If the customer-managed encryption key is rotated, when the workstation instance is stopped, the system attempts to recreate the persistent disk with the new version of the key. Be sure to keep older versions of the key until the persistent disk is recreated. Otherwise, data on the persistent disk might be lost. If the encryption key is revoked, the workstation session automatically stops within 7 hours. Immutable after the workstation configuration is created. (id: CustomerEncryptionKey)</td>
</tr>
<tr>
    <td><CopyableCode code="ephemeralDirectories" /></td>
    <td><code>array</code></td>
    <td>Optional. Ephemeral directories which won't persist across workstation sessions.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. Checksum computed by the server. May be sent on update and delete requests to make sure that the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="grantWorkstationAdminRoleOnCreate" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Grant creator of a workstation `roles/workstations.policyAdmin` role along with `roles/workstations.user` role on the workstation created by them. This allows workstation users to share access to either their entire workstation, or individual ports. Defaults to false.</td>
</tr>
<tr>
    <td><CopyableCode code="host" /></td>
    <td><code>object</code></td>
    <td>Optional. Runtime host for the workstation. (id: Host)</td>
</tr>
<tr>
    <td><CopyableCode code="idleAction" /></td>
    <td><code>string</code></td>
    <td>Optional. The action to take when the workstation has been idle for the duration specified in idle_timeout. Defaults to STOP. (IDLE_ACTION_UNSPECIFIED, STOP, SUSPEND)</td>
</tr>
<tr>
    <td><CopyableCode code="idleTimeout" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Optional. Number of seconds to wait before automatically stopping or suspending a workstation after it last received user traffic. See idle_action to configure whether to stop or suspend idle workstations. A value of `"0s"` indicates that Cloud Workstations VMs created with this configuration should never time out due to idleness. Provide [duration](https://developers.google.com/protocol-buffers/docs/reference/google.protobuf#duration) terminated by `s` for seconds—for example, `"7200s"` (2 hours). The default is `"1200s"` (20 minutes).</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. [Labels](https://cloud.google.com/workstations/docs/label-resources) that are applied to the workstation configuration and that are also propagated to the underlying Compute Engine resources.</td>
</tr>
<tr>
    <td><CopyableCode code="maxUsableWorkstations" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. Maximum number of workstations under this configuration a user can have `workstations.workstation.use` permission on. Only enforced on CreateWorkstation API calls on the user issuing the API request. Can be overridden by: - granting a user workstations.workstationConfigs.exemptMaxUsableWorkstationLimit permission, or - having a user with that permission create a workstation and granting another user `workstations.workstation.use` permission on that workstation. If not specified, defaults to `0`, which indicates unlimited.</td>
</tr>
<tr>
    <td><CopyableCode code="persistentDirectories" /></td>
    <td><code>array</code></td>
    <td>Optional. Directories to persist across workstation sessions.</td>
</tr>
<tr>
    <td><CopyableCode code="readinessChecks" /></td>
    <td><code>array</code></td>
    <td>Optional. Readiness checks to perform when starting a workstation using this workstation configuration. Mark a workstation as running only after all specified readiness checks return 200 status codes.</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Indicates whether this workstation configuration is currently being updated to match its intended state.</td>
</tr>
<tr>
    <td><CopyableCode code="replicaZones" /></td>
    <td><code>array</code></td>
    <td>Optional. Immutable. Specifies the zones used to replicate the VM and disk resources within the region. If set, exactly two zones within the workstation cluster's region must be specified—for example, `['us-central1-a', 'us-central1-f']`. If this field is empty, two default zones within the region are used. Immutable after the workstation configuration is created.</td>
</tr>
<tr>
    <td><CopyableCode code="runningTimeout" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Optional. Number of seconds to wait before automatically stopping a workstation. We recommend that workstations be stopped daily so that security updates can be applied upon restart. The idle_timeout and running_timeout fields are independent of each other. Note that the running_timeout field stops workstations after the specified time, regardless of whether or not the workstations are idle. Note: This timeout applies to workstations in the following states: - STATE_RUNNING - STATE_SUSPENDED Suspending a workstation does not reset this timeout. Provide duration terminated by `s` for seconds—for example, `"54000s"` (15 hours). Defaults to `"43200s"` (12 hours). A value of `"0s"` indicates that workstations using this configuration should never time out. If encryption_key is set, it must be greater than `"0s"` and less than `"86400s"` (24 hours). Warning: A value of `"0s"` indicates that Cloud Workstations VMs created with this configuration have no maximum running time. This is strongly discouraged because you incur costs and will not pick up security updates.</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. A system-assigned unique identifier for this workstation configuration.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when this workstation configuration was most recently updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workstation_clusters_id"><code>workstation_clusters_id</code></a>, <a href="#parameter-workstation_configs_id"><code>workstation_configs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Returns the requested workstation configuration.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workstation_clusters_id"><code>workstation_clusters_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Returns all workstation configurations in the specified cluster.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workstation_clusters_id"><code>workstation_clusters_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-validate_only"><code>validate_only</code></a>, <a href="#parameter-workstation_config_id"><code>workstation_config_id</code></a></td>
    <td>Creates a new workstation configuration.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workstation_clusters_id"><code>workstation_clusters_id</code></a>, <a href="#parameter-workstation_configs_id"><code>workstation_configs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-allow_missing"><code>allow_missing</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Updates an existing workstation configuration.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workstation_clusters_id"><code>workstation_clusters_id</code></a>, <a href="#parameter-workstation_configs_id"><code>workstation_configs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-etag"><code>etag</code></a>, <a href="#parameter-force"><code>force</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Deletes the specified workstation configuration.</td>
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
<tr id="parameter-workstation_clusters_id">
    <td><CopyableCode code="workstation_clusters_id" /></td>
    <td><code>string</code></td>
    <td> (wire: workstationClustersId)</td>
</tr>
<tr id="parameter-workstation_configs_id">
    <td><CopyableCode code="workstation_configs_id" /></td>
    <td><code>string</code></td>
    <td> (wire: workstationConfigsId)</td>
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
<tr id="parameter-force">
    <td><CopyableCode code="force" /></td>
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
<tr id="parameter-validate_only">
    <td><CopyableCode code="validate_only" /></td>
    <td><code>boolean</code></td>
    <td> (wire: validateOnly)</td>
</tr>
<tr id="parameter-workstation_config_id">
    <td><CopyableCode code="workstation_config_id" /></td>
    <td><code>string</code></td>
    <td> (wire: workstationConfigId)</td>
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

Returns the requested workstation configuration.

```sql
SELECT
name,
allowedPorts,
annotations,
conditions,
container,
createTime,
degraded,
deleteTime,
disableTcpConnections,
displayName,
enableAuditAgent,
encryptionKey,
ephemeralDirectories,
etag,
grantWorkstationAdminRoleOnCreate,
host,
idleAction,
idleTimeout,
labels,
maxUsableWorkstations,
persistentDirectories,
readinessChecks,
reconciling,
replicaZones,
runningTimeout,
uid,
updateTime
FROM google.workstations.workstation_configs
WHERE locations_id = '{{ locations_id }}' -- required
AND workstation_clusters_id = '{{ workstation_clusters_id }}' -- required
AND workstation_configs_id = '{{ workstation_configs_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Returns all workstation configurations in the specified cluster.

```sql
SELECT
name,
allowedPorts,
annotations,
conditions,
container,
createTime,
degraded,
deleteTime,
disableTcpConnections,
displayName,
enableAuditAgent,
encryptionKey,
ephemeralDirectories,
etag,
grantWorkstationAdminRoleOnCreate,
host,
idleAction,
idleTimeout,
labels,
maxUsableWorkstations,
persistentDirectories,
readinessChecks,
reconciling,
replicaZones,
runningTimeout,
uid,
updateTime
FROM google.workstations.workstation_configs
WHERE locations_id = '{{ locations_id }}' -- required
AND workstation_clusters_id = '{{ workstation_clusters_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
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

Creates a new workstation configuration.

```sql
INSERT INTO google.workstations.workstation_configs (
data__allowedPorts,
data__annotations,
data__container,
data__disableTcpConnections,
data__displayName,
data__enableAuditAgent,
data__encryptionKey,
data__ephemeralDirectories,
data__etag,
data__grantWorkstationAdminRoleOnCreate,
data__host,
data__idleAction,
data__idleTimeout,
data__labels,
data__maxUsableWorkstations,
data__name,
data__persistentDirectories,
data__readinessChecks,
data__replicaZones,
data__runningTimeout,
locations_id,
workstation_clusters_id,
projectsId,
validate_only,
workstation_config_id
)
SELECT 
'{{ allowedPorts }}',
'{{ annotations }}',
'{{ container }}',
{{ disableTcpConnections }},
'{{ displayName }}',
{{ enableAuditAgent }},
'{{ encryptionKey }}',
'{{ ephemeralDirectories }}',
'{{ etag }}',
{{ grantWorkstationAdminRoleOnCreate }},
'{{ host }}',
'{{ idleAction }}',
'{{ idleTimeout }}',
'{{ labels }}',
{{ maxUsableWorkstations }},
'{{ name }}',
'{{ persistentDirectories }}',
'{{ readinessChecks }}',
'{{ replicaZones }}',
'{{ runningTimeout }}',
'{{ locations_id }}',
'{{ workstation_clusters_id }}',
'{{ projectsId }}',
'{{ validate_only }}',
'{{ workstation_config_id }}'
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
- name: workstation_configs
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the workstation_configs resource.
    - name: workstation_clusters_id
      value: "{{ workstation_clusters_id }}"
      description: Required parameter for the workstation_configs resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the workstation_configs resource.
    - name: allowedPorts
      description: |
        Optional. A list of PortRanges specifying single ports or ranges of ports that are externally accessible in the workstation. Allowed ports must be one of 22, 80, or within range 1024-65535. If not specified defaults to ports 22, 80, and ports 1024-65535.
      value:
        - first: {{ first }}
          last: {{ last }}
    - name: annotations
      value: "{{ annotations }}"
      description: |
        Optional. Client-specified annotations.
    - name: container
      description: |
        Optional. Container that runs upon startup for each workstation using this workstation configuration.
      value:
        args:
          - "{{ args }}"
        command:
          - "{{ command }}"
        env: "{{ env }}"
        image: "{{ image }}"
        runAsUser: {{ runAsUser }}
        workingDir: "{{ workingDir }}"
    - name: disableTcpConnections
      value: {{ disableTcpConnections }}
      description: |
        Optional. Disables support for plain TCP connections in the workstation. By default the service supports TCP connections through a websocket relay. Setting this option to true disables that relay, which prevents the usage of services that require plain TCP connections, such as SSH. When enabled, all communication must occur over HTTPS or WSS.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Optional. Human-readable name for this workstation configuration.
    - name: enableAuditAgent
      value: {{ enableAuditAgent }}
      description: |
        Optional. Whether to enable Linux \`auditd\` logging on the workstation. When enabled, a service_account must also be specified that has \`roles/logging.logWriter\` and \`roles/monitoring.metricWriter\` on the project. Operating system audit logging is distinct from [Cloud Audit Logs](https://cloud.google.com/workstations/docs/audit-logging) and [Container output logging](https://cloud.google.com/workstations/docs/container-output-logging#overview). Operating system audit logs are available in the [Cloud Logging](https://cloud.google.com/logging/docs) console by querying: resource.type="gce_instance" log_name:"/logs/linux-auditd"
    - name: encryptionKey
      description: |
        Immutable. Encrypts resources of this workstation configuration using a customer-managed encryption key (CMEK). If specified, the boot disk of the Compute Engine instance and the persistent disk are encrypted using this encryption key. If this field is not set, the disks are encrypted using a generated key. Customer-managed encryption keys do not protect disk metadata. If the customer-managed encryption key is rotated, when the workstation instance is stopped, the system attempts to recreate the persistent disk with the new version of the key. Be sure to keep older versions of the key until the persistent disk is recreated. Otherwise, data on the persistent disk might be lost. If the encryption key is revoked, the workstation session automatically stops within 7 hours. Immutable after the workstation configuration is created.
      value:
        kmsKey: "{{ kmsKey }}"
        kmsKeyServiceAccount: "{{ kmsKeyServiceAccount }}"
    - name: ephemeralDirectories
      description: |
        Optional. Ephemeral directories which won't persist across workstation sessions.
      value:
        - gcePd:
            diskType: "{{ diskType }}"
            readOnly: {{ readOnly }}
            sourceImage: "{{ sourceImage }}"
            sourceSnapshot: "{{ sourceSnapshot }}"
          mountPath: "{{ mountPath }}"
    - name: etag
      value: "{{ etag }}"
      description: |
        Optional. Checksum computed by the server. May be sent on update and delete requests to make sure that the client has an up-to-date value before proceeding.
    - name: grantWorkstationAdminRoleOnCreate
      value: {{ grantWorkstationAdminRoleOnCreate }}
      description: |
        Optional. Grant creator of a workstation \`roles/workstations.policyAdmin\` role along with \`roles/workstations.user\` role on the workstation created by them. This allows workstation users to share access to either their entire workstation, or individual ports. Defaults to false.
    - name: host
      description: |
        Optional. Runtime host for the workstation.
      value:
        gceInstance:
          accelerators:
            - count: {{ count }}
              type: "{{ type }}"
          boostConfigs:
            - accelerators: "{{ accelerators }}"
              bootDiskSizeGb: {{ bootDiskSizeGb }}
              enableAutomaticFailover: {{ enableAutomaticFailover }}
              enableNestedVirtualization: {{ enableNestedVirtualization }}
              id: "{{ id }}"
              machineType: "{{ machineType }}"
              poolSize: {{ poolSize }}
          bootDiskSizeGb: {{ bootDiskSizeGb }}
          confidentialInstanceConfig:
            enableConfidentialCompute: {{ enableConfidentialCompute }}
          disablePublicIpAddresses: {{ disablePublicIpAddresses }}
          disableSsh: {{ disableSsh }}
          enableNestedVirtualization: {{ enableNestedVirtualization }}
          instanceMetadata: "{{ instanceMetadata }}"
          machineType: "{{ machineType }}"
          poolSize: {{ poolSize }}
          pooledInstances: {{ pooledInstances }}
          serviceAccount: "{{ serviceAccount }}"
          serviceAccountScopes:
            - "{{ serviceAccountScopes }}"
          shieldedInstanceConfig:
            enableIntegrityMonitoring: {{ enableIntegrityMonitoring }}
            enableSecureBoot: {{ enableSecureBoot }}
            enableVtpm: {{ enableVtpm }}
          startupScriptUri: "{{ startupScriptUri }}"
          tags:
            - "{{ tags }}"
          vmTags: "{{ vmTags }}"
    - name: idleAction
      value: "{{ idleAction }}"
      description: |
        Optional. The action to take when the workstation has been idle for the duration specified in idle_timeout. Defaults to STOP.
      valid_values: ['IDLE_ACTION_UNSPECIFIED', 'STOP', 'SUSPEND']
    - name: idleTimeout
      value: "{{ idleTimeout }}"
      description: |
        Optional. Number of seconds to wait before automatically stopping or suspending a workstation after it last received user traffic. See idle_action to configure whether to stop or suspend idle workstations. A value of \`"0s"\` indicates that Cloud Workstations VMs created with this configuration should never time out due to idleness. Provide [duration](https://developers.google.com/protocol-buffers/docs/reference/google.protobuf#duration) terminated by \`s\` for seconds—for example, \`"7200s"\` (2 hours). The default is \`"1200s"\` (20 minutes).
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. [Labels](https://cloud.google.com/workstations/docs/label-resources) that are applied to the workstation configuration and that are also propagated to the underlying Compute Engine resources.
    - name: maxUsableWorkstations
      value: {{ maxUsableWorkstations }}
      description: |
        Optional. Maximum number of workstations under this configuration a user can have \`workstations.workstation.use\` permission on. Only enforced on CreateWorkstation API calls on the user issuing the API request. Can be overridden by: - granting a user workstations.workstationConfigs.exemptMaxUsableWorkstationLimit permission, or - having a user with that permission create a workstation and granting another user \`workstations.workstation.use\` permission on that workstation. If not specified, defaults to \`0\`, which indicates unlimited.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. Full name of this workstation configuration.
    - name: persistentDirectories
      description: |
        Optional. Directories to persist across workstation sessions.
      value:
        - gceHd:
            archiveTimeout: "{{ archiveTimeout }}"
            maxSizeGb: {{ maxSizeGb }}
            provisionedIops: "{{ provisionedIops }}"
            provisionedThroughput: "{{ provisionedThroughput }}"
            reclaimPolicy: "{{ reclaimPolicy }}"
            sizeGb: {{ sizeGb }}
            sourceSnapshot: "{{ sourceSnapshot }}"
          gcePd:
            archiveTimeout: "{{ archiveTimeout }}"
            diskType: "{{ diskType }}"
            fsType: "{{ fsType }}"
            maxSizeGb: {{ maxSizeGb }}
            reclaimPolicy: "{{ reclaimPolicy }}"
            sizeGb: {{ sizeGb }}
            sourceSnapshot: "{{ sourceSnapshot }}"
          mountPath: "{{ mountPath }}"
    - name: readinessChecks
      description: |
        Optional. Readiness checks to perform when starting a workstation using this workstation configuration. Mark a workstation as running only after all specified readiness checks return 200 status codes.
      value:
        - path: "{{ path }}"
          port: {{ port }}
    - name: replicaZones
      value:
        - "{{ replicaZones }}"
      description: |
        Optional. Immutable. Specifies the zones used to replicate the VM and disk resources within the region. If set, exactly two zones within the workstation cluster's region must be specified—for example, \`['us-central1-a', 'us-central1-f']\`. If this field is empty, two default zones within the region are used. Immutable after the workstation configuration is created.
    - name: runningTimeout
      value: "{{ runningTimeout }}"
      description: |
        Optional. Number of seconds to wait before automatically stopping a workstation. We recommend that workstations be stopped daily so that security updates can be applied upon restart. The idle_timeout and running_timeout fields are independent of each other. Note that the running_timeout field stops workstations after the specified time, regardless of whether or not the workstations are idle. Note: This timeout applies to workstations in the following states: - STATE_RUNNING - STATE_SUSPENDED Suspending a workstation does not reset this timeout. Provide duration terminated by \`s\` for seconds—for example, \`"54000s"\` (15 hours). Defaults to \`"43200s"\` (12 hours). A value of \`"0s"\` indicates that workstations using this configuration should never time out. If encryption_key is set, it must be greater than \`"0s"\` and less than \`"86400s"\` (24 hours). Warning: A value of \`"0s"\` indicates that Cloud Workstations VMs created with this configuration have no maximum running time. This is strongly discouraged because you incur costs and will not pick up security updates.
    - name: validate_only
      value: {{ validate_only }}
    - name: workstation_config_id
      value: "{{ workstation_config_id }}"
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

Updates an existing workstation configuration.

```sql
UPDATE google.workstations.workstation_configs
SET 
data__allowedPorts = '{{ allowedPorts }}',
data__annotations = '{{ annotations }}',
data__container = '{{ container }}',
data__disableTcpConnections = {{ disableTcpConnections }},
data__displayName = '{{ displayName }}',
data__enableAuditAgent = {{ enableAuditAgent }},
data__encryptionKey = '{{ encryptionKey }}',
data__ephemeralDirectories = '{{ ephemeralDirectories }}',
data__etag = '{{ etag }}',
data__grantWorkstationAdminRoleOnCreate = {{ grantWorkstationAdminRoleOnCreate }},
data__host = '{{ host }}',
data__idleAction = '{{ idleAction }}',
data__idleTimeout = '{{ idleTimeout }}',
data__labels = '{{ labels }}',
data__maxUsableWorkstations = {{ maxUsableWorkstations }},
data__name = '{{ name }}',
data__persistentDirectories = '{{ persistentDirectories }}',
data__readinessChecks = '{{ readinessChecks }}',
data__replicaZones = '{{ replicaZones }}',
data__runningTimeout = '{{ runningTimeout }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND workstation_clusters_id = '{{ workstation_clusters_id }}' --required
AND workstation_configs_id = '{{ workstation_configs_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND allow_missing = {{ allow_missing}}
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

Deletes the specified workstation configuration.

```sql
DELETE FROM google.workstations.workstation_configs
WHERE locations_id = '{{ locations_id }}' --required
AND workstation_clusters_id = '{{ workstation_clusters_id }}' --required
AND workstation_configs_id = '{{ workstation_configs_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND etag = '{{ etag }}'
AND force = '{{ force }}'
AND validate_only = '{{ validate_only }}'
;
```
</TabItem>
</Tabs>
