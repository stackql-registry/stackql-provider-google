--- 
title: instance_configs
hide_title: false
hide_table_of_contents: false
keywords:
  - instance_configs
  - spanner
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the instance_configs resource in the google spanner service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>instance_configs</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="instance_configs" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.spanner.instance_configs" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_instance_configs_get"
    values={[
        { label: 'projects_instance_configs_get', value: 'projects_instance_configs_get' },
        { label: 'projects_instance_configs_list', value: 'projects_instance_configs_list' }
    ]}
>
<TabItem value="projects_instance_configs_get">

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
    <td>A unique identifier for the instance configuration. Values are of the form `projects//instanceConfigs/a-z*`. User instance configuration must start with `custom-`.</td>
</tr>
<tr>
    <td><CopyableCode code="allowedProcessingUnits" /></td>
    <td><code>array</code></td>
    <td>Output only. Defines the ranges of allowed processing units supported by this instance configuration. If multiple ranges are specified, an instance using this configuration may use a valid increment in any of the given ranges. For example, an allowed_processing_units specification of `[&#123;min_processing_units:100, max_processing_units:900, processing_unit_increment:100&#125;, &#123;min_processing_units:1000, processing_unit_increment:1000&#125;]` specifies that the instance configuration supports instances with quantities of processing units in multiples of 100 processing units (100, 200, 300 and so on) up to and including 900 processing units and quantities that are at least 1000 processing units and multiples of 1000 processing units (1000, 2000, 3000 and so on).</td>
</tr>
<tr>
    <td><CopyableCode code="baseConfig" /></td>
    <td><code>string</code></td>
    <td>Base configuration name, e.g. projects//instanceConfigs/nam3, based on which this configuration is created. Only set for user-managed configurations. `base_config` must refer to a configuration of type `GOOGLE_MANAGED` in the same project as this configuration.</td>
</tr>
<tr>
    <td><CopyableCode code="configType" /></td>
    <td><code>string</code></td>
    <td>Output only. Whether this instance configuration is a Google-managed or user-managed configuration. (TYPE_UNSPECIFIED, GOOGLE_MANAGED, USER_MANAGED)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>The name of this instance configuration as it appears in UIs.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>etag is used for optimistic concurrency control as a way to help prevent simultaneous updates of a instance configuration from overwriting each other. It is strongly suggested that systems make use of the etag in the read-modify-write cycle to perform instance configuration updates in order to avoid race conditions: An etag is returned in the response which contains instance configurations, and systems are expected to put that etag in the request to update instance configuration to ensure that their change is applied to the same version of the instance configuration. If no etag is provided in the call to update the instance configuration, then the existing instance configuration is overwritten blindly.</td>
</tr>
<tr>
    <td><CopyableCode code="freeInstanceAvailability" /></td>
    <td><code>string</code></td>
    <td>Output only. Describes whether free instances are available to be created in this instance configuration. (FREE_INSTANCE_AVAILABILITY_UNSPECIFIED, AVAILABLE, UNSUPPORTED, DISABLED, QUOTA_EXCEEDED)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Cloud Labels are a flexible and lightweight mechanism for organizing cloud resources into groups that reflect a customer's organizational needs and deployment strategies. Cloud Labels can be used to filter collections of resources. They can be used to control how resource metrics are aggregated. And they can be used as arguments to policy management rules (e.g. route, firewall, load balancing, etc.). * Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `a-z&#123;0,62&#125;`. * Label values must be between 0 and 63 characters long and must conform to the regular expression `[a-z0-9_-]&#123;0,63&#125;`. * No more than 64 labels can be associated with a given resource. See https://goo.gl/xmQnxf for more information on and examples of labels. If you plan to use labels in your own code, please note that additional characters may be allowed in the future. Therefore, you are advised to use an internal label representation, such as JSON, which doesn't rely upon specific characters being disallowed. For example, representing labels as the string: name + "_" + value would prove problematic if we were to allow "_" in a future release.</td>
</tr>
<tr>
    <td><CopyableCode code="leaderOptions" /></td>
    <td><code>array</code></td>
    <td>Allowed values of the "default_leader" schema option for databases in instances that use this instance configuration.</td>
</tr>
<tr>
    <td><CopyableCode code="optionalReplicas" /></td>
    <td><code>array</code></td>
    <td>Output only. The available optional replicas to choose from for user-managed configurations. Populated for Google-managed configurations.</td>
</tr>
<tr>
    <td><CopyableCode code="quorumType" /></td>
    <td><code>string</code></td>
    <td>Output only. The `QuorumType` of the instance configuration. (QUORUM_TYPE_UNSPECIFIED, REGION, DUAL_REGION, MULTI_REGION)</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. If true, the instance configuration is being created or updated. If false, there are no ongoing operations for the instance configuration.</td>
</tr>
<tr>
    <td><CopyableCode code="replicas" /></td>
    <td><code>array</code></td>
    <td>The geographic placement of nodes in this instance configuration and their replication properties. To create user-managed configurations, input `replicas` must include all replicas in `replicas` of the `base_config` and include one or more replicas in the `optional_replicas` of the `base_config`.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The current instance configuration state. Applicable only for `USER_MANAGED` configurations. (STATE_UNSPECIFIED, CREATING, READY)</td>
</tr>
<tr>
    <td><CopyableCode code="storageLimitPerProcessingUnit" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The storage limit in bytes per processing unit.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_instance_configs_list">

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
    <td>A unique identifier for the instance configuration. Values are of the form `projects//instanceConfigs/a-z*`. User instance configuration must start with `custom-`.</td>
</tr>
<tr>
    <td><CopyableCode code="allowedProcessingUnits" /></td>
    <td><code>array</code></td>
    <td>Output only. Defines the ranges of allowed processing units supported by this instance configuration. If multiple ranges are specified, an instance using this configuration may use a valid increment in any of the given ranges. For example, an allowed_processing_units specification of `[&#123;min_processing_units:100, max_processing_units:900, processing_unit_increment:100&#125;, &#123;min_processing_units:1000, processing_unit_increment:1000&#125;]` specifies that the instance configuration supports instances with quantities of processing units in multiples of 100 processing units (100, 200, 300 and so on) up to and including 900 processing units and quantities that are at least 1000 processing units and multiples of 1000 processing units (1000, 2000, 3000 and so on).</td>
</tr>
<tr>
    <td><CopyableCode code="baseConfig" /></td>
    <td><code>string</code></td>
    <td>Base configuration name, e.g. projects//instanceConfigs/nam3, based on which this configuration is created. Only set for user-managed configurations. `base_config` must refer to a configuration of type `GOOGLE_MANAGED` in the same project as this configuration.</td>
</tr>
<tr>
    <td><CopyableCode code="configType" /></td>
    <td><code>string</code></td>
    <td>Output only. Whether this instance configuration is a Google-managed or user-managed configuration. (TYPE_UNSPECIFIED, GOOGLE_MANAGED, USER_MANAGED)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>The name of this instance configuration as it appears in UIs.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>etag is used for optimistic concurrency control as a way to help prevent simultaneous updates of a instance configuration from overwriting each other. It is strongly suggested that systems make use of the etag in the read-modify-write cycle to perform instance configuration updates in order to avoid race conditions: An etag is returned in the response which contains instance configurations, and systems are expected to put that etag in the request to update instance configuration to ensure that their change is applied to the same version of the instance configuration. If no etag is provided in the call to update the instance configuration, then the existing instance configuration is overwritten blindly.</td>
</tr>
<tr>
    <td><CopyableCode code="freeInstanceAvailability" /></td>
    <td><code>string</code></td>
    <td>Output only. Describes whether free instances are available to be created in this instance configuration. (FREE_INSTANCE_AVAILABILITY_UNSPECIFIED, AVAILABLE, UNSUPPORTED, DISABLED, QUOTA_EXCEEDED)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Cloud Labels are a flexible and lightweight mechanism for organizing cloud resources into groups that reflect a customer's organizational needs and deployment strategies. Cloud Labels can be used to filter collections of resources. They can be used to control how resource metrics are aggregated. And they can be used as arguments to policy management rules (e.g. route, firewall, load balancing, etc.). * Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `a-z&#123;0,62&#125;`. * Label values must be between 0 and 63 characters long and must conform to the regular expression `[a-z0-9_-]&#123;0,63&#125;`. * No more than 64 labels can be associated with a given resource. See https://goo.gl/xmQnxf for more information on and examples of labels. If you plan to use labels in your own code, please note that additional characters may be allowed in the future. Therefore, you are advised to use an internal label representation, such as JSON, which doesn't rely upon specific characters being disallowed. For example, representing labels as the string: name + "_" + value would prove problematic if we were to allow "_" in a future release.</td>
</tr>
<tr>
    <td><CopyableCode code="leaderOptions" /></td>
    <td><code>array</code></td>
    <td>Allowed values of the "default_leader" schema option for databases in instances that use this instance configuration.</td>
</tr>
<tr>
    <td><CopyableCode code="optionalReplicas" /></td>
    <td><code>array</code></td>
    <td>Output only. The available optional replicas to choose from for user-managed configurations. Populated for Google-managed configurations.</td>
</tr>
<tr>
    <td><CopyableCode code="quorumType" /></td>
    <td><code>string</code></td>
    <td>Output only. The `QuorumType` of the instance configuration. (QUORUM_TYPE_UNSPECIFIED, REGION, DUAL_REGION, MULTI_REGION)</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. If true, the instance configuration is being created or updated. If false, there are no ongoing operations for the instance configuration.</td>
</tr>
<tr>
    <td><CopyableCode code="replicas" /></td>
    <td><code>array</code></td>
    <td>The geographic placement of nodes in this instance configuration and their replication properties. To create user-managed configurations, input `replicas` must include all replicas in `replicas` of the `base_config` and include one or more replicas in the `optional_replicas` of the `base_config`.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The current instance configuration state. Applicable only for `USER_MANAGED` configurations. (STATE_UNSPECIFIED, CREATING, READY)</td>
</tr>
<tr>
    <td><CopyableCode code="storageLimitPerProcessingUnit" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The storage limit in bytes per processing unit.</td>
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
    <td><a href="#projects_instance_configs_get"><CopyableCode code="projects_instance_configs_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-instance_configs_id"><code>instance_configs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets information about a particular instance configuration.</td>
</tr>
<tr>
    <td><a href="#projects_instance_configs_list"><CopyableCode code="projects_instance_configs_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the supported instance configurations for a given project. Returns both Google-managed configurations and user-managed configurations.</td>
</tr>
<tr>
    <td><a href="#projects_instance_configs_create"><CopyableCode code="projects_instance_configs_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates an instance configuration and begins preparing it to be used. The returned long-running operation can be used to track the progress of preparing the new instance configuration. The instance configuration name is assigned by the caller. If the named instance configuration already exists, `CreateInstanceConfig` returns `ALREADY_EXISTS`. Immediately after the request returns: * The instance configuration is readable via the API, with all requested attributes. The instance configuration's reconciling field is set to true. Its state is `CREATING`. While the operation is pending: * Cancelling the operation renders the instance configuration immediately unreadable via the API. * Except for deleting the creating resource, all other attempts to modify the instance configuration are rejected. Upon completion of the returned operation: * Instances can be created using the instance configuration. * The instance configuration's reconciling field becomes false. Its state becomes `READY`. The returned long-running operation will have a name of the format `/operations/` and can be used to track creation of the instance configuration. The metadata field type is CreateInstanceConfigMetadata. The response field type is InstanceConfig, if successful. Authorization requires `spanner.instanceConfigs.create` permission on the resource parent.</td>
</tr>
<tr>
    <td><a href="#projects_instance_configs_patch"><CopyableCode code="projects_instance_configs_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-instance_configs_id"><code>instance_configs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Updates an instance configuration. The returned long-running operation can be used to track the progress of updating the instance. If the named instance configuration does not exist, returns `NOT_FOUND`. Only user-managed configurations can be updated. Immediately after the request returns: * The instance configuration's reconciling field is set to true. While the operation is pending: * Cancelling the operation sets its metadata's cancel_time. The operation is guaranteed to succeed at undoing all changes, after which point it terminates with a `CANCELLED` status. * All other attempts to modify the instance configuration are rejected. * Reading the instance configuration via the API continues to give the pre-request values. Upon completion of the returned operation: * Creating instances using the instance configuration uses the new values. * The new values of the instance configuration are readable via the API. * The instance configuration's reconciling field becomes false. The returned long-running operation will have a name of the format `/operations/` and can be used to track the instance configuration modification. The metadata field type is UpdateInstanceConfigMetadata. The response field type is InstanceConfig, if successful. Authorization requires `spanner.instanceConfigs.update` permission on the resource name.</td>
</tr>
<tr>
    <td><a href="#projects_instance_configs_delete"><CopyableCode code="projects_instance_configs_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-instance_configs_id"><code>instance_configs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-etag"><code>etag</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Deletes the instance configuration. Deletion is only allowed when no instances are using the configuration. If any instances are using the configuration, returns `FAILED_PRECONDITION`. Only user-managed configurations can be deleted. Authorization requires `spanner.instanceConfigs.delete` permission on the resource name.</td>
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
<tr id="parameter-instance_configs_id">
    <td><CopyableCode code="instance_configs_id" /></td>
    <td><code>string</code></td>
    <td> (wire: instanceConfigsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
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
<tr id="parameter-validate_only">
    <td><CopyableCode code="validate_only" /></td>
    <td><code>boolean</code></td>
    <td> (wire: validateOnly)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_instance_configs_get"
    values={[
        { label: 'projects_instance_configs_get', value: 'projects_instance_configs_get' },
        { label: 'projects_instance_configs_list', value: 'projects_instance_configs_list' }
    ]}
>
<TabItem value="projects_instance_configs_get">

Gets information about a particular instance configuration.

```sql
SELECT
name,
allowedProcessingUnits,
baseConfig,
configType,
displayName,
etag,
freeInstanceAvailability,
labels,
leaderOptions,
optionalReplicas,
quorumType,
reconciling,
replicas,
state,
storageLimitPerProcessingUnit
FROM google.spanner.instance_configs
WHERE instance_configs_id = '{{ instance_configs_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_instance_configs_list">

Lists the supported instance configurations for a given project. Returns both Google-managed configurations and user-managed configurations.

```sql
SELECT
name,
allowedProcessingUnits,
baseConfig,
configType,
displayName,
etag,
freeInstanceAvailability,
labels,
leaderOptions,
optionalReplicas,
quorumType,
reconciling,
replicas,
state,
storageLimitPerProcessingUnit
FROM google.spanner.instance_configs
WHERE projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_instance_configs_create"
    values={[
        { label: 'projects_instance_configs_create', value: 'projects_instance_configs_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_instance_configs_create">

Creates an instance configuration and begins preparing it to be used. The returned long-running operation can be used to track the progress of preparing the new instance configuration. The instance configuration name is assigned by the caller. If the named instance configuration already exists, `CreateInstanceConfig` returns `ALREADY_EXISTS`. Immediately after the request returns: * The instance configuration is readable via the API, with all requested attributes. The instance configuration's reconciling field is set to true. Its state is `CREATING`. While the operation is pending: * Cancelling the operation renders the instance configuration immediately unreadable via the API. * Except for deleting the creating resource, all other attempts to modify the instance configuration are rejected. Upon completion of the returned operation: * Instances can be created using the instance configuration. * The instance configuration's reconciling field becomes false. Its state becomes `READY`. The returned long-running operation will have a name of the format `/operations/` and can be used to track creation of the instance configuration. The metadata field type is CreateInstanceConfigMetadata. The response field type is InstanceConfig, if successful. Authorization requires `spanner.instanceConfigs.create` permission on the resource parent.

```sql
INSERT INTO google.spanner.instance_configs (
data__instanceConfig,
data__instanceConfigId,
data__validateOnly,
projectsId
)
SELECT 
'{{ instanceConfig }}',
'{{ instanceConfigId }}',
{{ validateOnly }},
'{{ projectsId }}'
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
- name: instance_configs
  props:
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the instance_configs resource.
    - name: instanceConfig
      description: |
        Required. The \`InstanceConfig\` proto of the configuration to create. \`instance_config.name\` must be \`/instanceConfigs/\`. \`instance_config.base_config\` must be a Google-managed configuration name, e.g. /instanceConfigs/us-east1, /instanceConfigs/nam3.
      value:
        allowedProcessingUnits:
          - maxProcessingUnits: {{ maxProcessingUnits }}
            minProcessingUnits: {{ minProcessingUnits }}
            processingUnitIncrement: {{ processingUnitIncrement }}
        baseConfig: "{{ baseConfig }}"
        configType: "{{ configType }}"
        displayName: "{{ displayName }}"
        etag: "{{ etag }}"
        freeInstanceAvailability: "{{ freeInstanceAvailability }}"
        labels: "{{ labels }}"
        leaderOptions:
          - "{{ leaderOptions }}"
        name: "{{ name }}"
        optionalReplicas:
          - defaultLeaderLocation: {{ defaultLeaderLocation }}
            location: "{{ location }}"
            type: "{{ type }}"
        quorumType: "{{ quorumType }}"
        reconciling: {{ reconciling }}
        replicas:
          - defaultLeaderLocation: {{ defaultLeaderLocation }}
            location: "{{ location }}"
            type: "{{ type }}"
        state: "{{ state }}"
        storageLimitPerProcessingUnit: "{{ storageLimitPerProcessingUnit }}"
    - name: instanceConfigId
      value: "{{ instanceConfigId }}"
      description: |
        Required. The ID of the instance configuration to create. Valid identifiers are of the form \`custom-[-a-z0-9]*[a-z0-9]\` and must be between 2 and 64 characters in length. The \`custom-\` prefix is required to avoid name conflicts with Google-managed configurations.
    - name: validateOnly
      value: {{ validateOnly }}
      description: |
        An option to validate, but not actually execute, a request, and provide the same response.
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_instance_configs_patch"
    values={[
        { label: 'projects_instance_configs_patch', value: 'projects_instance_configs_patch' }
    ]}
>
<TabItem value="projects_instance_configs_patch">

Updates an instance configuration. The returned long-running operation can be used to track the progress of updating the instance. If the named instance configuration does not exist, returns `NOT_FOUND`. Only user-managed configurations can be updated. Immediately after the request returns: * The instance configuration's reconciling field is set to true. While the operation is pending: * Cancelling the operation sets its metadata's cancel_time. The operation is guaranteed to succeed at undoing all changes, after which point it terminates with a `CANCELLED` status. * All other attempts to modify the instance configuration are rejected. * Reading the instance configuration via the API continues to give the pre-request values. Upon completion of the returned operation: * Creating instances using the instance configuration uses the new values. * The new values of the instance configuration are readable via the API. * The instance configuration's reconciling field becomes false. The returned long-running operation will have a name of the format `/operations/` and can be used to track the instance configuration modification. The metadata field type is UpdateInstanceConfigMetadata. The response field type is InstanceConfig, if successful. Authorization requires `spanner.instanceConfigs.update` permission on the resource name.

```sql
UPDATE google.spanner.instance_configs
SET 
data__instanceConfig = '{{ instanceConfig }}',
data__updateMask = '{{ updateMask }}',
data__validateOnly = {{ validateOnly }}
WHERE 
instance_configs_id = '{{ instance_configs_id }}' --required
AND projectsId = '{{ projectsId }}' --required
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
    defaultValue="projects_instance_configs_delete"
    values={[
        { label: 'projects_instance_configs_delete', value: 'projects_instance_configs_delete' }
    ]}
>
<TabItem value="projects_instance_configs_delete">

Deletes the instance configuration. Deletion is only allowed when no instances are using the configuration. If any instances are using the configuration, returns `FAILED_PRECONDITION`. Only user-managed configurations can be deleted. Authorization requires `spanner.instanceConfigs.delete` permission on the resource name.

```sql
DELETE FROM google.spanner.instance_configs
WHERE instance_configs_id = '{{ instance_configs_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND etag = '{{ etag }}'
AND validate_only = '{{ validate_only }}'
;
```
</TabItem>
</Tabs>
