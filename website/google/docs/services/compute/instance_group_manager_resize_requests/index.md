--- 
title: instance_group_manager_resize_requests
hide_title: false
hide_table_of_contents: false
keywords:
  - instance_group_manager_resize_requests
  - compute
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the instance_group_manager_resize_requests resource in the google compute service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>instance_group_manager_resize_requests</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="instance_group_manager_resize_requests" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.compute.instance_group_manager_resize_requests" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'region_instance_group_manager_resize_requests_get', value: 'region_instance_group_manager_resize_requests_get' },
        { label: 'list', value: 'list' },
        { label: 'region_instance_group_manager_resize_requests_list', value: 'region_instance_group_manager_resize_requests_list' }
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
    <td>Output only. A unique identifier for this resource type. The server generates this identifier.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The name of this resize request. The name must be 1-63 characters long, and comply withRFC1035. (pattern: <code>&#91;a-z&#93;(?:&#91;-a-z0-9&#93;&#123;0,61&#125;&#91;a-z0-9&#93;)?</code>)</td>
</tr>
<tr>
    <td><CopyableCode code="creationTimestamp" /></td>
    <td><code>string</code></td>
    <td>Output only. The creation timestamp for this resize request inRFC3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>An optional description of this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="instances" /></td>
    <td><code>array</code></td>
    <td>The names of instances to be created by this resize request. The number of names specified determines the number of instances to create. The group's target size will be increased by this number. This field cannot be used together with 'resize_by'.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource type, which is alwayscompute#instanceGroupManagerResizeRequest for resize requests. (default: compute#instanceGroupManagerResizeRequest)</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>Output only. The URL of a region where the resize request is located. Populated only for regional resize requests.</td>
</tr>
<tr>
    <td><CopyableCode code="requestedRunDuration" /></td>
    <td><code>object</code></td>
    <td>A Duration represents a fixed-length span of time represented as a count of seconds and fractions of seconds at nanosecond resolution. It is independent of any calendar and concepts like "day" or "month". Range is approximately 10,000 years. (id: Duration)</td>
</tr>
<tr>
    <td><CopyableCode code="resizeBy" /></td>
    <td><code>integer (int32)</code></td>
    <td>The number of instances to be created by this resize request. The group's target size will be increased by this number. This field cannot be used together with 'instances'.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>Output only. The URL for this resize request. The server defines this URL.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLinkWithId" /></td>
    <td><code>string</code></td>
    <td>Output only. Server-defined URL for this resource with the resource id.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Current state of the request. (ACCEPTED, CANCELLED, CREATING, FAILED, STATE_UNSPECIFIED, SUCCEEDED)</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>object</code></td>
    <td>Output only. Status of the request. (id: InstanceGroupManagerResizeRequestStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="zone" /></td>
    <td><code>string</code></td>
    <td>Output only. The URL of a zone where the resize request is located. Populated only for zonal resize requests.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="region_instance_group_manager_resize_requests_get">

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
    <td>Output only. A unique identifier for this resource type. The server generates this identifier.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The name of this resize request. The name must be 1-63 characters long, and comply withRFC1035. (pattern: <code>&#91;a-z&#93;(?:&#91;-a-z0-9&#93;&#123;0,61&#125;&#91;a-z0-9&#93;)?</code>)</td>
</tr>
<tr>
    <td><CopyableCode code="creationTimestamp" /></td>
    <td><code>string</code></td>
    <td>Output only. The creation timestamp for this resize request inRFC3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>An optional description of this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="instances" /></td>
    <td><code>array</code></td>
    <td>The names of instances to be created by this resize request. The number of names specified determines the number of instances to create. The group's target size will be increased by this number. This field cannot be used together with 'resize_by'.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource type, which is alwayscompute#instanceGroupManagerResizeRequest for resize requests. (default: compute#instanceGroupManagerResizeRequest)</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>Output only. The URL of a region where the resize request is located. Populated only for regional resize requests.</td>
</tr>
<tr>
    <td><CopyableCode code="requestedRunDuration" /></td>
    <td><code>object</code></td>
    <td>A Duration represents a fixed-length span of time represented as a count of seconds and fractions of seconds at nanosecond resolution. It is independent of any calendar and concepts like "day" or "month". Range is approximately 10,000 years. (id: Duration)</td>
</tr>
<tr>
    <td><CopyableCode code="resizeBy" /></td>
    <td><code>integer (int32)</code></td>
    <td>The number of instances to be created by this resize request. The group's target size will be increased by this number. This field cannot be used together with 'instances'.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>Output only. The URL for this resize request. The server defines this URL.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLinkWithId" /></td>
    <td><code>string</code></td>
    <td>Output only. Server-defined URL for this resource with the resource id.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Current state of the request. (ACCEPTED, CANCELLED, CREATING, FAILED, STATE_UNSPECIFIED, SUCCEEDED)</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>object</code></td>
    <td>Output only. Status of the request. (id: InstanceGroupManagerResizeRequestStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="zone" /></td>
    <td><code>string</code></td>
    <td>Output only. The URL of a zone where the resize request is located. Populated only for zonal resize requests.</td>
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
    <td>Output only. Unique identifier for the resource; defined by the server.</td>
</tr>
<tr>
    <td><CopyableCode code="items" /></td>
    <td><code>array</code></td>
    <td>A list of resize request resources.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. Type of the resource. Alwayscompute#instanceGroupManagerResizeRequestList for a list of resize requests. (default: compute#instanceGroupManagerResizeRequestList)</td>
</tr>
<tr>
    <td><CopyableCode code="nextPageToken" /></td>
    <td><code>string</code></td>
    <td>Output only. This token allows you to get the next page of results for list requests. If the number of results is larger than maxResults, use thenextPageToken as a value for the query parameterpageToken in the next list request. Subsequent list requests will have their own nextPageToken to continue paging through the results.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>Output only. Server-defined URL for this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="warning" /></td>
    <td><code>object</code></td>
    <td>Output only. Informational warning message.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="region_instance_group_manager_resize_requests_list">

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
    <td>Output only. Unique identifier for the resource; defined by the server.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="items" /></td>
    <td><code>array</code></td>
    <td>A list of Resize Request resources.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. Type of the resource. Alwayscompute#regionInstanceGroupManagerResizeRequestList for a list of Resize Requests. (default: compute#regionInstanceGroupManagerResizeRequestList)</td>
</tr>
<tr>
    <td><CopyableCode code="nextPageToken" /></td>
    <td><code>string</code></td>
    <td>Output only. This token allows you to get the next page of results for list requests. If the number of results is larger thanmaxResults, use the nextPageToken as a value for the query parameter pageToken in the next list request. Subsequent list requests will have their own nextPageToken to continue paging through the results.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>Output only. Server-defined URL for this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="unreachables" /></td>
    <td><code>array</code></td>
    <td>Output only. Unreachable resources.</td>
</tr>
<tr>
    <td><CopyableCode code="warning" /></td>
    <td><code>object</code></td>
    <td>Output only. Informational warning message.</td>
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
    <td><a href="#parameter-zone"><code>zone</code></a>, <a href="#parameter-instance_group_manager"><code>instance_group_manager</code></a>, <a href="#parameter-resize_request"><code>resize_request</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Returns all of the details about the specified resize request.</td>
</tr>
<tr>
    <td><a href="#region_instance_group_manager_resize_requests_get"><CopyableCode code="region_instance_group_manager_resize_requests_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-instance_group_manager"><code>instance_group_manager</code></a>, <a href="#parameter-resize_request"><code>resize_request</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Returns all of the details about the specified resize request.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-zone"><code>zone</code></a>, <a href="#parameter-instance_group_manager"><code>instance_group_manager</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a></td>
    <td>Retrieves a list of resize requests that are contained in the<br />managed instance group.</td>
</tr>
<tr>
    <td><a href="#region_instance_group_manager_resize_requests_list"><CopyableCode code="region_instance_group_manager_resize_requests_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-instance_group_manager"><code>instance_group_manager</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a></td>
    <td>Retrieves a list of Resize Requests that are contained in the<br />managed instance group.</td>
</tr>
<tr>
    <td><a href="#insert"><CopyableCode code="insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-zone"><code>zone</code></a>, <a href="#parameter-instance_group_manager"><code>instance_group_manager</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a new resize request that starts provisioning VMs immediately<br />or queues VM creation.</td>
</tr>
<tr>
    <td><a href="#region_instance_group_manager_resize_requests_insert"><CopyableCode code="region_instance_group_manager_resize_requests_insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-instance_group_manager"><code>instance_group_manager</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a new Resize Request that starts provisioning VMs immediately<br />or queues VM creation.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-zone"><code>zone</code></a>, <a href="#parameter-instance_group_manager"><code>instance_group_manager</code></a>, <a href="#parameter-resize_request"><code>resize_request</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes the specified, inactive resize request. Requests that are still<br />active cannot be deleted. Deleting request does not delete instances that<br />were provisioned previously.</td>
</tr>
<tr>
    <td><a href="#region_instance_group_manager_resize_requests_delete"><CopyableCode code="region_instance_group_manager_resize_requests_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-instance_group_manager"><code>instance_group_manager</code></a>, <a href="#parameter-resize_request"><code>resize_request</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes the specified, inactive resize request. Requests that are still<br />active cannot be deleted. Deleting request does not delete instances that<br />were provisioned previously.</td>
</tr>
<tr>
    <td><a href="#cancel"><CopyableCode code="cancel" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-zone"><code>zone</code></a>, <a href="#parameter-instanceGroupManager"><code>instanceGroupManager</code></a>, <a href="#parameter-resizeRequest"><code>resizeRequest</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-requestId"><code>requestId</code></a></td>
    <td>Cancels the specified resize request and removes it from the queue.<br />Cancelled resize request does no longer wait for the resources to be<br />provisioned. Cancel is only possible for requests that are accepted in the<br />queue.</td>
</tr>
<tr>
    <td><a href="#region_instance_group_manager_resize_requests_cancel"><CopyableCode code="region_instance_group_manager_resize_requests_cancel" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-instanceGroupManager"><code>instanceGroupManager</code></a>, <a href="#parameter-resizeRequest"><code>resizeRequest</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-requestId"><code>requestId</code></a></td>
    <td>Cancels the specified resize request.<br />Cancelled resize request no longer waits for the resources to be<br />provisioned. Cancel is only possible for requests that are in accepted<br />state.</td>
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
<tr id="parameter-instanceGroupManager">
    <td><CopyableCode code="instanceGroupManager" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-instance_group_manager">
    <td><CopyableCode code="instance_group_manager" /></td>
    <td><code>string</code></td>
    <td> (wire: instanceGroupManager)</td>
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
<tr id="parameter-resizeRequest">
    <td><CopyableCode code="resizeRequest" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-resize_request">
    <td><CopyableCode code="resize_request" /></td>
    <td><code>string</code></td>
    <td> (wire: resizeRequest)</td>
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
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'region_instance_group_manager_resize_requests_get', value: 'region_instance_group_manager_resize_requests_get' },
        { label: 'list', value: 'list' },
        { label: 'region_instance_group_manager_resize_requests_list', value: 'region_instance_group_manager_resize_requests_list' }
    ]}
>
<TabItem value="get">

Returns all of the details about the specified resize request.

```sql
SELECT
id,
name,
creationTimestamp,
description,
instances,
kind,
region,
requestedRunDuration,
resizeBy,
selfLink,
selfLinkWithId,
state,
status,
zone
FROM google.compute.instance_group_manager_resize_requests
WHERE zone = '{{ zone }}' -- required
AND instance_group_manager = '{{ instance_group_manager }}' -- required
AND resize_request = '{{ resize_request }}' -- required
AND project = '{{ project }}' -- required
;
```
</TabItem>
<TabItem value="region_instance_group_manager_resize_requests_get">

Returns all of the details about the specified resize request.

```sql
SELECT
id,
name,
creationTimestamp,
description,
instances,
kind,
region,
requestedRunDuration,
resizeBy,
selfLink,
selfLinkWithId,
state,
status,
zone
FROM google.compute.instance_group_manager_resize_requests
WHERE region = '{{ region }}' -- required
AND instance_group_manager = '{{ instance_group_manager }}' -- required
AND resize_request = '{{ resize_request }}' -- required
AND project = '{{ project }}' -- required
;
```
</TabItem>
<TabItem value="list">

Retrieves a list of resize requests that are contained in the<br />managed instance group.

```sql
SELECT
id,
items,
kind,
nextPageToken,
selfLink,
warning
FROM google.compute.instance_group_manager_resize_requests
WHERE zone = '{{ zone }}' -- required
AND instance_group_manager = '{{ instance_group_manager }}' -- required
AND project = '{{ project }}' -- required
AND filter = '{{ filter }}'
AND max_results = '{{ max_results }}'
AND order_by = '{{ order_by }}'
AND page_token = '{{ page_token }}'
AND return_partial_success = '{{ return_partial_success }}'
;
```
</TabItem>
<TabItem value="region_instance_group_manager_resize_requests_list">

Retrieves a list of Resize Requests that are contained in the<br />managed instance group.

```sql
SELECT
id,
etag,
items,
kind,
nextPageToken,
selfLink,
unreachables,
warning
FROM google.compute.instance_group_manager_resize_requests
WHERE region = '{{ region }}' -- required
AND instance_group_manager = '{{ instance_group_manager }}' -- required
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
    defaultValue="insert"
    values={[
        { label: 'insert', value: 'insert' },
        { label: 'region_instance_group_manager_resize_requests_insert', value: 'region_instance_group_manager_resize_requests_insert' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="insert">

Creates a new resize request that starts provisioning VMs immediately<br />or queues VM creation.

```sql
INSERT INTO google.compute.instance_group_manager_resize_requests (
data__description,
data__instances,
data__name,
data__requestedRunDuration,
data__resizeBy,
zone,
instance_group_manager,
project,
request_id
)
SELECT 
'{{ description }}',
'{{ instances }}',
'{{ name }}',
'{{ requestedRunDuration }}',
{{ resizeBy }},
'{{ zone }}',
'{{ instance_group_manager }}',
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
<TabItem value="region_instance_group_manager_resize_requests_insert">

Creates a new Resize Request that starts provisioning VMs immediately<br />or queues VM creation.

```sql
INSERT INTO google.compute.instance_group_manager_resize_requests (
data__description,
data__instances,
data__name,
data__requestedRunDuration,
data__resizeBy,
region,
instance_group_manager,
project,
request_id
)
SELECT 
'{{ description }}',
'{{ instances }}',
'{{ name }}',
'{{ requestedRunDuration }}',
{{ resizeBy }},
'{{ region }}',
'{{ instance_group_manager }}',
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
- name: instance_group_manager_resize_requests
  props:
    - name: zone
      value: "{{ zone }}"
      description: Required parameter for the instance_group_manager_resize_requests resource.
    - name: instance_group_manager
      value: "{{ instance_group_manager }}"
      description: Required parameter for the instance_group_manager_resize_requests resource.
    - name: project
      value: "{{ project }}"
      description: Required parameter for the instance_group_manager_resize_requests resource.
    - name: region
      value: "{{ region }}"
      description: Required parameter for the instance_group_manager_resize_requests resource.
    - name: description
      value: "{{ description }}"
      description: |
        An optional description of this resource.
    - name: instances
      description: |
        The names of instances to be created by this resize request. The number of
        names specified determines the number of instances to create. The group's
        target size will be increased by this number. This field cannot be used
        together with 'resize_by'.
      value:
        - fingerprint: "{{ fingerprint }}"
          name: "{{ name }}"
          preservedState:
            disks: "{{ disks }}"
            externalIPs: "{{ externalIPs }}"
            internalIPs: "{{ internalIPs }}"
            metadata: "{{ metadata }}"
          status: "{{ status }}"
    - name: name
      value: "{{ name }}"
      description: |
        The name of this resize request. The name must be 1-63 characters
        long, and comply withRFC1035.
    - name: requestedRunDuration
      description: |
        A Duration represents a fixed-length span of time represented
        as a count of seconds and fractions of seconds at nanosecond
        resolution. It is independent of any calendar and concepts like "day"
        or "month". Range is approximately 10,000 years.
      value:
        nanos: {{ nanos }}
        seconds: "{{ seconds }}"
    - name: resizeBy
      value: {{ resizeBy }}
      description: |
        The number of instances to be created by this resize request. The group's
        target size will be increased by this number. This field cannot be used
        together with 'instances'.
    - name: request_id
      value: "{{ request_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' },
        { label: 'region_instance_group_manager_resize_requests_delete', value: 'region_instance_group_manager_resize_requests_delete' }
    ]}
>
<TabItem value="delete">

Deletes the specified, inactive resize request. Requests that are still<br />active cannot be deleted. Deleting request does not delete instances that<br />were provisioned previously.

```sql
DELETE FROM google.compute.instance_group_manager_resize_requests
WHERE zone = '{{ zone }}' --required
AND instance_group_manager = '{{ instance_group_manager }}' --required
AND resize_request = '{{ resize_request }}' --required
AND project = '{{ project }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
<TabItem value="region_instance_group_manager_resize_requests_delete">

Deletes the specified, inactive resize request. Requests that are still<br />active cannot be deleted. Deleting request does not delete instances that<br />were provisioned previously.

```sql
DELETE FROM google.compute.instance_group_manager_resize_requests
WHERE region = '{{ region }}' --required
AND instance_group_manager = '{{ instance_group_manager }}' --required
AND resize_request = '{{ resize_request }}' --required
AND project = '{{ project }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="cancel"
    values={[
        { label: 'cancel', value: 'cancel' },
        { label: 'region_instance_group_manager_resize_requests_cancel', value: 'region_instance_group_manager_resize_requests_cancel' }
    ]}
>
<TabItem value="cancel">

Cancels the specified resize request and removes it from the queue.<br />Cancelled resize request does no longer wait for the resources to be<br />provisioned. Cancel is only possible for requests that are accepted in the<br />queue.

```sql
EXEC google.compute.instance_group_manager_resize_requests.cancel 
@zone='{{ zone }}' --required, 
@instanceGroupManager='{{ instanceGroupManager }}' --required, 
@resizeRequest='{{ resizeRequest }}' --required, 
@project='{{ project }}' --required, 
@requestId='{{ requestId }}'
;
```
</TabItem>
<TabItem value="region_instance_group_manager_resize_requests_cancel">

Cancels the specified resize request.<br />Cancelled resize request no longer waits for the resources to be<br />provisioned. Cancel is only possible for requests that are in accepted<br />state.

```sql
EXEC google.compute.instance_group_manager_resize_requests.region_instance_group_manager_resize_requests_cancel 
@region='{{ region }}' --required, 
@instanceGroupManager='{{ instanceGroupManager }}' --required, 
@resizeRequest='{{ resizeRequest }}' --required, 
@project='{{ project }}' --required, 
@requestId='{{ requestId }}'
;
```
</TabItem>
</Tabs>
