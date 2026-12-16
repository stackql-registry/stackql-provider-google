--- 
title: node_groups
hide_title: false
hide_table_of_contents: false
keywords:
  - node_groups
  - compute
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the node_groups resource in the google compute service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>node_groups</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="node_groups" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.compute.node_groups" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' },
        { label: 'aggregated_list', value: 'aggregated_list' }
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
    <td><CopyableCode code="id" /></td>
    <td><code>string (uint64)</code></td>
    <td>Output only. [Output Only] The unique identifier for the resource. This identifier is defined by the server.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The name of the resource, provided by the client when initially creating the resource. The resource name must be 1-63 characters long, and comply withRFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.</td>
</tr>
<tr>
    <td><CopyableCode code="autoscalingPolicy" /></td>
    <td><code>object</code></td>
    <td>Specifies how autoscaling should behave. (id: NodeGroupAutoscalingPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="creationTimestamp" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Creation timestamp inRFC3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>An optional description of this resource. Provide this property when you create the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="fingerprint" /></td>
    <td><code>string (byte)</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The type of the resource. Alwayscompute#nodeGroup for node group. (default: compute#nodeGroup)</td>
</tr>
<tr>
    <td><CopyableCode code="locationHint" /></td>
    <td><code>string</code></td>
    <td>An opaque location hint used to place the Node close to other resources. This field is for use by internal tools that use the public API. The location hint here on the NodeGroup overrides any location_hint present in the NodeTemplate.</td>
</tr>
<tr>
    <td><CopyableCode code="maintenanceInterval" /></td>
    <td><code>string</code></td>
    <td>Specifies the frequency of planned maintenance events. The accepted values are: `AS_NEEDED` and `RECURRENT`. (AS_NEEDED, RECURRENT)</td>
</tr>
<tr>
    <td><CopyableCode code="maintenancePolicy" /></td>
    <td><code>string</code></td>
    <td>Specifies how to handle instances when a node in the group undergoes maintenance. Set to one of: DEFAULT,RESTART_IN_PLACE, or MIGRATE_WITHIN_NODE_GROUP. The default value is DEFAULT. For more information, see Maintenance policies. (DEFAULT, MAINTENANCE_POLICY_UNSPECIFIED, MIGRATE_WITHIN_NODE_GROUP, RESTART_IN_PLACE)</td>
</tr>
<tr>
    <td><CopyableCode code="maintenanceWindow" /></td>
    <td><code>object</code></td>
    <td>Time window specified for daily maintenance operations. GCE's internal maintenance will be performed within this window. (id: NodeGroupMaintenanceWindow)</td>
</tr>
<tr>
    <td><CopyableCode code="nodeTemplate" /></td>
    <td><code>string</code></td>
    <td>URL of the node template to create the node group from.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="shareSettings" /></td>
    <td><code>object</code></td>
    <td>Share-settings for the node group (id: ShareSettings)</td>
</tr>
<tr>
    <td><CopyableCode code="size" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. [Output Only] The total number of nodes in the node group.</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td> (CREATING, DELETING, INVALID, READY)</td>
</tr>
<tr>
    <td><CopyableCode code="zone" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The name of the zone where the node group resides, such as us-central1-a.</td>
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
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Unique identifier for the resource; defined by the server.</td>
</tr>
<tr>
    <td><CopyableCode code="items" /></td>
    <td><code>array</code></td>
    <td>A list of NodeGroup resources.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of resource.Always compute#nodeGroupList for lists of node groups. (default: compute#nodeGroupList)</td>
</tr>
<tr>
    <td><CopyableCode code="nextPageToken" /></td>
    <td><code>string</code></td>
    <td>[Output Only] This token allows you to get the next page of results for list requests. If the number of results is larger thanmaxResults, use the nextPageToken as a value for the query parameter pageToken in the next list request. Subsequent list requests will have their own nextPageToken to continue paging through the results.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Server-defined URL for this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="warning" /></td>
    <td><code>object</code></td>
    <td>[Output Only] Informational warning message.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="aggregated_list">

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
    <td><CopyableCode code="id" /></td>
    <td><code>string (uint64)</code></td>
    <td>Output only. [Output Only] The unique identifier for the resource. This identifier is defined by the server.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The name of the resource, provided by the client when initially creating the resource. The resource name must be 1-63 characters long, and comply withRFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.</td>
</tr>
<tr>
    <td><CopyableCode code="autoscalingPolicy" /></td>
    <td><code>object</code></td>
    <td>Specifies how autoscaling should behave. (id: NodeGroupAutoscalingPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="creationTimestamp" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Creation timestamp inRFC3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>An optional description of this resource. Provide this property when you create the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="fingerprint" /></td>
    <td><code>string (byte)</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The type of the resource. Alwayscompute#nodeGroup for node group. (default: compute#nodeGroup)</td>
</tr>
<tr>
    <td><CopyableCode code="locationHint" /></td>
    <td><code>string</code></td>
    <td>An opaque location hint used to place the Node close to other resources. This field is for use by internal tools that use the public API. The location hint here on the NodeGroup overrides any location_hint present in the NodeTemplate.</td>
</tr>
<tr>
    <td><CopyableCode code="maintenanceInterval" /></td>
    <td><code>string</code></td>
    <td>Specifies the frequency of planned maintenance events. The accepted values are: `AS_NEEDED` and `RECURRENT`. (AS_NEEDED, RECURRENT)</td>
</tr>
<tr>
    <td><CopyableCode code="maintenancePolicy" /></td>
    <td><code>string</code></td>
    <td>Specifies how to handle instances when a node in the group undergoes maintenance. Set to one of: DEFAULT,RESTART_IN_PLACE, or MIGRATE_WITHIN_NODE_GROUP. The default value is DEFAULT. For more information, see Maintenance policies. (DEFAULT, MAINTENANCE_POLICY_UNSPECIFIED, MIGRATE_WITHIN_NODE_GROUP, RESTART_IN_PLACE)</td>
</tr>
<tr>
    <td><CopyableCode code="maintenanceWindow" /></td>
    <td><code>object</code></td>
    <td>Time window specified for daily maintenance operations. GCE's internal maintenance will be performed within this window. (id: NodeGroupMaintenanceWindow)</td>
</tr>
<tr>
    <td><CopyableCode code="nodeTemplate" /></td>
    <td><code>string</code></td>
    <td>URL of the node template to create the node group from.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="shareSettings" /></td>
    <td><code>object</code></td>
    <td>Share-settings for the node group (id: ShareSettings)</td>
</tr>
<tr>
    <td><CopyableCode code="size" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. [Output Only] The total number of nodes in the node group.</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td> (CREATING, DELETING, INVALID, READY)</td>
</tr>
<tr>
    <td><CopyableCode code="zone" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The name of the zone where the node group resides, such as us-central1-a.</td>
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
    <td><a href="#parameter-zone"><code>zone</code></a>, <a href="#parameter-node_group"><code>node_group</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Returns the specified NodeGroup. Get a list of available NodeGroups<br />by making a list() request.<br />Note: the "nodes" field should not be used. Use nodeGroups.listNodes<br />instead.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-zone"><code>zone</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a></td>
    <td>Retrieves a list of node groups available to the specified project.<br />Note: use nodeGroups.listNodes for more details about each group.</td>
</tr>
<tr>
    <td><a href="#aggregated_list"><CopyableCode code="aggregated_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-include_all_scopes"><code>include_all_scopes</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a>, <a href="#parameter-service_project_number"><code>service_project_number</code></a></td>
    <td>Retrieves an aggregated list of node groups.<br />Note: use nodeGroups.listNodes for more details about each group.<br /><br />To prevent failure, Google recommends that you set the<br />`returnPartialSuccess` parameter to `true`.</td>
</tr>
<tr>
    <td><a href="#insert"><CopyableCode code="insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-zone"><code>zone</code></a>, <a href="#parameter-initial_node_count"><code>initial_node_count</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a NodeGroup resource in the specified project using the data<br />included in the request.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-zone"><code>zone</code></a>, <a href="#parameter-node_group"><code>node_group</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Updates the specified node group.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-zone"><code>zone</code></a>, <a href="#parameter-node_group"><code>node_group</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes the specified NodeGroup resource.</td>
</tr>
<tr>
    <td><a href="#perform_maintenance"><CopyableCode code="perform_maintenance" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-zone"><code>zone</code></a>, <a href="#parameter-nodeGroup"><code>nodeGroup</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-requestId"><code>requestId</code></a></td>
    <td>Perform maintenance on a subset of nodes in the node group.</td>
</tr>
<tr>
    <td><a href="#set_node_template"><CopyableCode code="set_node_template" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-zone"><code>zone</code></a>, <a href="#parameter-nodeGroup"><code>nodeGroup</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-requestId"><code>requestId</code></a></td>
    <td>Updates the node template of the node group.</td>
</tr>
<tr>
    <td><a href="#simulate_maintenance_event"><CopyableCode code="simulate_maintenance_event" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-zone"><code>zone</code></a>, <a href="#parameter-nodeGroup"><code>nodeGroup</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-requestId"><code>requestId</code></a></td>
    <td>Simulates maintenance event on specified nodes from the node group.</td>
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
<tr id="parameter-initial_node_count">
    <td><CopyableCode code="initial_node_count" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: initialNodeCount)</td>
</tr>
<tr id="parameter-nodeGroup">
    <td><CopyableCode code="nodeGroup" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-node_group">
    <td><CopyableCode code="node_group" /></td>
    <td><code>string</code></td>
    <td> (wire: nodeGroup)</td>
</tr>
<tr id="parameter-project">
    <td><CopyableCode code="project" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE project = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-zone">
    <td><CopyableCode code="zone" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-include_all_scopes">
    <td><CopyableCode code="include_all_scopes" /></td>
    <td><code>boolean</code></td>
    <td> (wire: includeAllScopes)</td>
</tr>
<tr id="parameter-max_results">
    <td><CopyableCode code="max_results" /></td>
    <td><code>integer (uint32)</code></td>
    <td> (wire: maxResults)</td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-requestId">
    <td><CopyableCode code="requestId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
</tr>
<tr id="parameter-return_partial_success">
    <td><CopyableCode code="return_partial_success" /></td>
    <td><code>boolean</code></td>
    <td> (wire: returnPartialSuccess)</td>
</tr>
<tr id="parameter-service_project_number">
    <td><CopyableCode code="service_project_number" /></td>
    <td><code>string (int64)</code></td>
    <td> (wire: serviceProjectNumber)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' },
        { label: 'aggregated_list', value: 'aggregated_list' }
    ]}
>
<TabItem value="get">

Returns the specified NodeGroup. Get a list of available NodeGroups<br />by making a list() request.<br />Note: the "nodes" field should not be used. Use nodeGroups.listNodes<br />instead.

```sql
SELECT
id,
name,
autoscalingPolicy,
creationTimestamp,
description,
fingerprint,
kind,
locationHint,
maintenanceInterval,
maintenancePolicy,
maintenanceWindow,
nodeTemplate,
selfLink,
shareSettings,
size,
status,
zone
FROM google.compute.node_groups
WHERE zone = '{{ zone }}' -- required
AND node_group = '{{ node_group }}' -- required
AND project = '{{ project }}' -- required
;
```
</TabItem>
<TabItem value="list">

Retrieves a list of node groups available to the specified project.<br />Note: use nodeGroups.listNodes for more details about each group.

```sql
SELECT
id,
items,
kind,
nextPageToken,
selfLink,
warning
FROM google.compute.node_groups
WHERE zone = '{{ zone }}' -- required
AND project = '{{ project }}' -- required
AND filter = '{{ filter }}'
AND max_results = '{{ max_results }}'
AND order_by = '{{ order_by }}'
AND page_token = '{{ page_token }}'
AND return_partial_success = '{{ return_partial_success }}'
;
```
</TabItem>
<TabItem value="aggregated_list">

Retrieves an aggregated list of node groups.<br />Note: use nodeGroups.listNodes for more details about each group.<br /><br />To prevent failure, Google recommends that you set the<br />`returnPartialSuccess` parameter to `true`.

```sql
SELECT
id,
name,
autoscalingPolicy,
creationTimestamp,
description,
fingerprint,
kind,
locationHint,
maintenanceInterval,
maintenancePolicy,
maintenanceWindow,
nodeTemplate,
selfLink,
shareSettings,
size,
status,
zone
FROM google.compute.node_groups
WHERE project = '{{ project }}' -- required
AND filter = '{{ filter }}'
AND include_all_scopes = '{{ include_all_scopes }}'
AND max_results = '{{ max_results }}'
AND order_by = '{{ order_by }}'
AND page_token = '{{ page_token }}'
AND return_partial_success = '{{ return_partial_success }}'
AND service_project_number = '{{ service_project_number }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="insert"
    values={[
        { label: 'insert', value: 'insert' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="insert">

Creates a NodeGroup resource in the specified project using the data<br />included in the request.

```sql
INSERT INTO google.compute.node_groups (
data__autoscalingPolicy,
data__description,
data__fingerprint,
data__locationHint,
data__maintenanceInterval,
data__maintenancePolicy,
data__maintenanceWindow,
data__name,
data__nodeTemplate,
data__shareSettings,
zone,
initial_node_count,
project,
request_id
)
SELECT 
'{{ autoscalingPolicy }}',
'{{ description }}',
'{{ fingerprint }}',
'{{ locationHint }}',
'{{ maintenanceInterval }}',
'{{ maintenancePolicy }}',
'{{ maintenanceWindow }}',
'{{ name }}',
'{{ nodeTemplate }}',
'{{ shareSettings }}',
'{{ zone }}',
'{{ initial_node_count }}',
'{{ project }}',
'{{ request_id }}'
RETURNING
id,
name,
clientOperationId,
creationTimestamp,
description,
endTime,
error,
getHealthOperationMetadata,
getVersionOperationMetadata,
httpErrorMessage,
httpErrorStatusCode,
insertTime,
instancesBulkInsertOperationMetadata,
kind,
operationGroupId,
operationType,
progress,
region,
selfLink,
setCommonInstanceMetadataOperationMetadata,
startTime,
status,
statusMessage,
targetId,
targetLink,
user,
warnings,
zone
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: node_groups
  props:
    - name: zone
      value: "{{ zone }}"
      description: Required parameter for the node_groups resource.
    - name: initial_node_count
      value: "{{ initial_node_count }}"
      description: Required parameter for the node_groups resource.
    - name: project
      value: "{{ project }}"
      description: Required parameter for the node_groups resource.
    - name: autoscalingPolicy
      description: |
        Specifies how autoscaling should behave.
      value:
        maxNodes: {{ maxNodes }}
        minNodes: {{ minNodes }}
        mode: "{{ mode }}"
    - name: description
      value: "{{ description }}"
      description: |
        An optional description of this resource. Provide this property when you
        create the resource.
    - name: fingerprint
      value: "{{ fingerprint }}"
    - name: locationHint
      value: "{{ locationHint }}"
      description: |
        An opaque location hint used to place the Node close to other
        resources.
        This field is for use by internal tools that use the public API.
        The location hint here on the NodeGroup overrides any location_hint
        present in the NodeTemplate.
    - name: maintenanceInterval
      value: "{{ maintenanceInterval }}"
      description: |
        Specifies the frequency of planned maintenance events. The accepted values
        are: \`AS_NEEDED\` and \`RECURRENT\`.
      valid_values: ['AS_NEEDED', 'RECURRENT']
    - name: maintenancePolicy
      value: "{{ maintenancePolicy }}"
      description: |
        Specifies how to handle instances when a node in the group undergoes
        maintenance. Set to one of: DEFAULT,RESTART_IN_PLACE, or MIGRATE_WITHIN_NODE_GROUP.
        The default value is DEFAULT. For more information, see
        Maintenance policies.
      valid_values: ['DEFAULT', 'MAINTENANCE_POLICY_UNSPECIFIED', 'MIGRATE_WITHIN_NODE_GROUP', 'RESTART_IN_PLACE']
    - name: maintenanceWindow
      description: |
        Time window specified for daily maintenance operations. GCE's internal
        maintenance will be performed within this window.
      value:
        maintenanceDuration:
          nanos: {{ nanos }}
          seconds: "{{ seconds }}"
        startTime: "{{ startTime }}"
    - name: name
      value: "{{ name }}"
      description: |
        The name of the resource, provided by the client when initially creating
        the resource. The resource name must be 1-63 characters long, and comply
        withRFC1035.
        Specifically, the name must be 1-63 characters long and match the regular
        expression \`[a-z]([-a-z0-9]*[a-z0-9])?\` which means the first
        character must be a lowercase letter, and all following characters must be
        a dash, lowercase letter, or digit, except the last character, which cannot
        be a dash.
    - name: nodeTemplate
      value: "{{ nodeTemplate }}"
      description: |
        URL of the node template to create the node group from.
    - name: shareSettings
      description: |
        Share-settings for the node group
      value:
        projectMap: "{{ projectMap }}"
        shareType: "{{ shareType }}"
    - name: request_id
      value: "{{ request_id }}"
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

Updates the specified node group.

```sql
UPDATE google.compute.node_groups
SET 
data__autoscalingPolicy = '{{ autoscalingPolicy }}',
data__description = '{{ description }}',
data__fingerprint = '{{ fingerprint }}',
data__locationHint = '{{ locationHint }}',
data__maintenanceInterval = '{{ maintenanceInterval }}',
data__maintenancePolicy = '{{ maintenancePolicy }}',
data__maintenanceWindow = '{{ maintenanceWindow }}',
data__name = '{{ name }}',
data__nodeTemplate = '{{ nodeTemplate }}',
data__shareSettings = '{{ shareSettings }}'
WHERE 
zone = '{{ zone }}' --required
AND node_group = '{{ node_group }}' --required
AND project = '{{ project }}' --required
AND request_id = '{{ request_id}}'
RETURNING
id,
name,
clientOperationId,
creationTimestamp,
description,
endTime,
error,
getHealthOperationMetadata,
getVersionOperationMetadata,
httpErrorMessage,
httpErrorStatusCode,
insertTime,
instancesBulkInsertOperationMetadata,
kind,
operationGroupId,
operationType,
progress,
region,
selfLink,
setCommonInstanceMetadataOperationMetadata,
startTime,
status,
statusMessage,
targetId,
targetLink,
user,
warnings,
zone;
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

Deletes the specified NodeGroup resource.

```sql
DELETE FROM google.compute.node_groups
WHERE zone = '{{ zone }}' --required
AND node_group = '{{ node_group }}' --required
AND project = '{{ project }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="perform_maintenance"
    values={[
        { label: 'perform_maintenance', value: 'perform_maintenance' },
        { label: 'set_node_template', value: 'set_node_template' },
        { label: 'simulate_maintenance_event', value: 'simulate_maintenance_event' }
    ]}
>
<TabItem value="perform_maintenance">

Perform maintenance on a subset of nodes in the node group.

```sql
EXEC google.compute.node_groups.perform_maintenance 
@zone='{{ zone }}' --required, 
@nodeGroup='{{ nodeGroup }}' --required, 
@project='{{ project }}' --required, 
@requestId='{{ requestId }}' 
@@json=
'{
"nodes": "{{ nodes }}", 
"startTime": "{{ startTime }}"
}'
;
```
</TabItem>
<TabItem value="set_node_template">

Updates the node template of the node group.

```sql
EXEC google.compute.node_groups.set_node_template 
@zone='{{ zone }}' --required, 
@nodeGroup='{{ nodeGroup }}' --required, 
@project='{{ project }}' --required, 
@requestId='{{ requestId }}' 
@@json=
'{
"nodeTemplate": "{{ nodeTemplate }}"
}'
;
```
</TabItem>
<TabItem value="simulate_maintenance_event">

Simulates maintenance event on specified nodes from the node group.

```sql
EXEC google.compute.node_groups.simulate_maintenance_event 
@zone='{{ zone }}' --required, 
@nodeGroup='{{ nodeGroup }}' --required, 
@project='{{ project }}' --required, 
@requestId='{{ requestId }}' 
@@json=
'{
"nodes": "{{ nodes }}"
}'
;
```
</TabItem>
</Tabs>
