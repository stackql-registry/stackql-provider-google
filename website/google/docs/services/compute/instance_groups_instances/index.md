--- 
title: instance_groups_instances
hide_title: false
hide_table_of_contents: false
keywords:
  - instance_groups_instances
  - compute
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the instance_groups_instances resource in the google compute service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>instance_groups_instances</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="instance_groups_instances" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.compute.instance_groups_instances" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="list_instances"
    values={[
        { label: 'list_instances', value: 'list_instances' },
        { label: 'region_instance_groups_list_instances', value: 'region_instance_groups_list_instances' }
    ]}
>
<TabItem value="list_instances">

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
    <td>Output only. [Output Only] Unique identifier for the resource; defined by the server.</td>
</tr>
<tr>
    <td><CopyableCode code="items" /></td>
    <td><code>array</code></td>
    <td>A list of InstanceWithNamedPorts resources.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The resource type, which is alwayscompute#instanceGroupsListInstances for the list of instances in the specified instance group. (default: compute#instanceGroupsListInstances)</td>
</tr>
<tr>
    <td><CopyableCode code="nextPageToken" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] This token allows you to get the next page of results for list requests. If the number of results is larger thanmaxResults, use the nextPageToken as a value for the query parameter pageToken in the next list request. Subsequent list requests will have their own nextPageToken to continue paging through the results.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Server-defined URL for this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="warning" /></td>
    <td><code>object</code></td>
    <td>Output only. [Output Only] Informational warning message.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="region_instance_groups_list_instances">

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
    <td>Output only. [Output Only] Unique identifier for the resource; defined by the server.</td>
</tr>
<tr>
    <td><CopyableCode code="items" /></td>
    <td><code>array</code></td>
    <td>A list of InstanceWithNamedPorts resources.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource type. (default: compute#regionInstanceGroupsListInstances)</td>
</tr>
<tr>
    <td><CopyableCode code="nextPageToken" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] This token allows you to get the next page of results for list requests. If the number of results is larger thanmaxResults, use the nextPageToken as a value for the query parameter pageToken in the next list request. Subsequent list requests will have their own nextPageToken to continue paging through the results.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Server-defined URL for this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="warning" /></td>
    <td><code>object</code></td>
    <td>Output only. [Output Only] Informational warning message.</td>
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
    <td><a href="#list_instances"><CopyableCode code="list_instances" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-zone"><code>zone</code></a>, <a href="#parameter-instance_group"><code>instance_group</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a></td>
    <td>Lists the instances in the specified instance group.<br />The orderBy query parameter is not supported.<br />The filter query parameter is supported, but only for<br />expressions that use `eq` (equal) or `ne` (not equal) operators.</td>
</tr>
<tr>
    <td><a href="#region_instance_groups_list_instances"><CopyableCode code="region_instance_groups_list_instances" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-instance_group"><code>instance_group</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a></td>
    <td>Lists the instances in the specified instance group and displays<br />information about the named ports. Depending on the specified options, this<br />method can list all instances or only the instances that are running.<br />The orderBy query parameter is not supported.</td>
</tr>
<tr>
    <td><a href="#add_instances"><CopyableCode code="add_instances" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-zone"><code>zone</code></a>, <a href="#parameter-instance_group"><code>instance_group</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Adds a list of instances to the specified instance group.  All of the<br />instances in the instance group must be in the same network/subnetwork.<br />Read <br />Adding instances for more information.</td>
</tr>
<tr>
    <td><a href="#remove_instances"><CopyableCode code="remove_instances" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-zone"><code>zone</code></a>, <a href="#parameter-instance_group"><code>instance_group</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Removes one or more instances from the specified instance group, but does<br />not delete those instances.<br /><br />If the group is part of a backend<br />service that has enabled<br />connection draining, it can take up to 60 seconds after the connection<br />draining duration before the VM instance is removed or deleted.</td>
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
<tr id="parameter-instance_group">
    <td><CopyableCode code="instance_group" /></td>
    <td><code>string</code></td>
    <td> (wire: instanceGroup)</td>
</tr>
<tr id="parameter-project">
    <td><CopyableCode code="project" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE project = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-region">
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td></td>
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
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="list_instances"
    values={[
        { label: 'list_instances', value: 'list_instances' },
        { label: 'region_instance_groups_list_instances', value: 'region_instance_groups_list_instances' }
    ]}
>
<TabItem value="list_instances">

Lists the instances in the specified instance group.<br />The orderBy query parameter is not supported.<br />The filter query parameter is supported, but only for<br />expressions that use `eq` (equal) or `ne` (not equal) operators.

```sql
SELECT
id,
items,
kind,
nextPageToken,
selfLink,
warning
FROM google.compute.instance_groups_instances
WHERE zone = '{{ zone }}' -- required
AND instance_group = '{{ instance_group }}' -- required
AND project = '{{ project }}' -- required
AND filter = '{{ filter }}'
AND max_results = '{{ max_results }}'
AND order_by = '{{ order_by }}'
AND page_token = '{{ page_token }}'
AND return_partial_success = '{{ return_partial_success }}'
;
```
</TabItem>
<TabItem value="region_instance_groups_list_instances">

Lists the instances in the specified instance group and displays<br />information about the named ports. Depending on the specified options, this<br />method can list all instances or only the instances that are running.<br />The orderBy query parameter is not supported.

```sql
SELECT
id,
items,
kind,
nextPageToken,
selfLink,
warning
FROM google.compute.instance_groups_instances
WHERE region = '{{ region }}' -- required
AND instance_group = '{{ instance_group }}' -- required
AND project = '{{ project }}' -- required
AND filter = '{{ filter }}'
AND max_results = '{{ max_results }}'
AND order_by = '{{ order_by }}'
AND page_token = '{{ page_token }}'
AND return_partial_success = '{{ return_partial_success }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="add_instances"
    values={[
        { label: 'add_instances', value: 'add_instances' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="add_instances">

Adds a list of instances to the specified instance group.  All of the<br />instances in the instance group must be in the same network/subnetwork.<br />Read <br />Adding instances for more information.

```sql
INSERT INTO google.compute.instance_groups_instances (
data__instances,
zone,
instance_group,
project,
request_id
)
SELECT 
'{{ instances }}',
'{{ zone }}',
'{{ instance_group }}',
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
- name: instance_groups_instances
  props:
    - name: zone
      value: "{{ zone }}"
      description: Required parameter for the instance_groups_instances resource.
    - name: instance_group
      value: "{{ instance_group }}"
      description: Required parameter for the instance_groups_instances resource.
    - name: project
      value: "{{ project }}"
      description: Required parameter for the instance_groups_instances resource.
    - name: instances
      description: |
        The list of instances to add to the instance group.
      value:
        - instance: "{{ instance }}"
    - name: request_id
      value: "{{ request_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="remove_instances"
    values={[
        { label: 'remove_instances', value: 'remove_instances' }
    ]}
>
<TabItem value="remove_instances">

Removes one or more instances from the specified instance group, but does<br />not delete those instances.<br /><br />If the group is part of a backend<br />service that has enabled<br />connection draining, it can take up to 60 seconds after the connection<br />draining duration before the VM instance is removed or deleted.

```sql
DELETE FROM google.compute.instance_groups_instances
WHERE zone = '{{ zone }}' --required
AND instance_group = '{{ instance_group }}' --required
AND project = '{{ project }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>
