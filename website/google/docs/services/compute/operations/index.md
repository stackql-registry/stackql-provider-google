--- 
title: operations
hide_title: false
hide_table_of_contents: false
keywords:
  - operations
  - compute
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the operations resource in the google compute service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>operations</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="operations" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.compute.operations" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="region_operations_get"
    values={[
        { label: 'region_operations_get', value: 'region_operations_get' },
        { label: 'zone_operations_get', value: 'zone_operations_get' },
        { label: 'get', value: 'get' },
        { label: 'region_operations_list', value: 'region_operations_list' },
        { label: 'zone_operations_list', value: 'zone_operations_list' },
        { label: 'aggregated_list', value: 'aggregated_list' },
        { label: 'global_organization_operations_get', value: 'global_organization_operations_get' },
        { label: 'global_organization_operations_list', value: 'global_organization_operations_list' }
    ]}
>
<TabItem value="region_operations_get">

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
    <td>[Output Only] The unique identifier for the operation. This identifier is defined by the server.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Name of the operation.</td>
</tr>
<tr>
    <td><CopyableCode code="clientOperationId" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The value of `requestId` if you provided it in the request. Not present otherwise.</td>
</tr>
<tr>
    <td><CopyableCode code="creationTimestamp" /></td>
    <td><code>string</code></td>
    <td>[Deprecated] This field is deprecated.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>[Output Only] A textual description of the operation, which is set when the operation is created.</td>
</tr>
<tr>
    <td><CopyableCode code="endTime" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The time that this operation was completed. This value is inRFC3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="error" /></td>
    <td><code>object</code></td>
    <td>[Output Only] If errors are generated during processing of the operation, this field will be populated.</td>
</tr>
<tr>
    <td><CopyableCode code="getHealthOperationMetadata" /></td>
    <td><code>object</code></td>
    <td>Output only. Metadata for GetHealth operations. (id: GetHealthOperationMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="getVersionOperationMetadata" /></td>
    <td><code>object</code></td>
    <td> (id: GetVersionOperationMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="httpErrorMessage" /></td>
    <td><code>string</code></td>
    <td>[Output Only] If the operation fails, this field contains the HTTP error message that was returned, such as `NOT FOUND`.</td>
</tr>
<tr>
    <td><CopyableCode code="httpErrorStatusCode" /></td>
    <td><code>integer (int32)</code></td>
    <td>[Output Only] If the operation fails, this field contains the HTTP error status code that was returned. For example, a `404` means the resource was not found.</td>
</tr>
<tr>
    <td><CopyableCode code="insertTime" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The time that this operation was requested. This value is inRFC3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="instancesBulkInsertOperationMetadata" /></td>
    <td><code>object</code></td>
    <td> (id: InstancesBulkInsertOperationMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of the resource. Always `compute#operation` for Operation resources. (default: compute#operation)</td>
</tr>
<tr>
    <td><CopyableCode code="operationGroupId" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] An ID that represents a group of operations, such as when a group of operations results from a `bulkInsert` API request.</td>
</tr>
<tr>
    <td><CopyableCode code="operationType" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The type of operation, such as `insert`, `update`, or `delete`, and so on.</td>
</tr>
<tr>
    <td><CopyableCode code="progress" /></td>
    <td><code>integer (int32)</code></td>
    <td>[Output Only] An optional progress indicator that ranges from 0 to 100. There is no requirement that this be linear or support any granularity of operations. This should not be used to guess when the operation will be complete. This number should monotonically increase as the operation progresses.</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The URL of the region where the operation resides. Only applicable when performing regional operations.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="setCommonInstanceMetadataOperationMetadata" /></td>
    <td><code>object</code></td>
    <td>Output only. [Output Only] If the operation is for projects.setCommonInstanceMetadata, this field will contain information on all underlying zonal actions and their state. (id: SetCommonInstanceMetadataOperationMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The time that this operation was started by the server. This value is inRFC3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The status of the operation, which can be one of the following: `PENDING`, `RUNNING`, or `DONE`. (DONE, PENDING, RUNNING)</td>
</tr>
<tr>
    <td><CopyableCode code="statusMessage" /></td>
    <td><code>string</code></td>
    <td>[Output Only] An optional textual description of the current status of the operation.</td>
</tr>
<tr>
    <td><CopyableCode code="targetId" /></td>
    <td><code>string (uint64)</code></td>
    <td>[Output Only] The unique target ID, which identifies a specific incarnation of the target resource.</td>
</tr>
<tr>
    <td><CopyableCode code="targetLink" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The URL of the resource that the operation modifies. For operations related to creating a snapshot, this points to the disk that the snapshot was created from.</td>
</tr>
<tr>
    <td><CopyableCode code="user" /></td>
    <td><code>string</code></td>
    <td>[Output Only] User who requested the operation, for example: `user@example.com` or `alice_smith_identifier (global/workforcePools/example-com-us-employees)`.</td>
</tr>
<tr>
    <td><CopyableCode code="warnings" /></td>
    <td><code>array</code></td>
    <td>[Output Only] If warning messages are generated during processing of the operation, this field will be populated.</td>
</tr>
<tr>
    <td><CopyableCode code="zone" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The URL of the zone where the operation resides. Only applicable when performing per-zone operations.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="zone_operations_get">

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
    <td>[Output Only] The unique identifier for the operation. This identifier is defined by the server.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Name of the operation.</td>
</tr>
<tr>
    <td><CopyableCode code="clientOperationId" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The value of `requestId` if you provided it in the request. Not present otherwise.</td>
</tr>
<tr>
    <td><CopyableCode code="creationTimestamp" /></td>
    <td><code>string</code></td>
    <td>[Deprecated] This field is deprecated.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>[Output Only] A textual description of the operation, which is set when the operation is created.</td>
</tr>
<tr>
    <td><CopyableCode code="endTime" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The time that this operation was completed. This value is inRFC3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="error" /></td>
    <td><code>object</code></td>
    <td>[Output Only] If errors are generated during processing of the operation, this field will be populated.</td>
</tr>
<tr>
    <td><CopyableCode code="getHealthOperationMetadata" /></td>
    <td><code>object</code></td>
    <td>Output only. Metadata for GetHealth operations. (id: GetHealthOperationMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="getVersionOperationMetadata" /></td>
    <td><code>object</code></td>
    <td> (id: GetVersionOperationMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="httpErrorMessage" /></td>
    <td><code>string</code></td>
    <td>[Output Only] If the operation fails, this field contains the HTTP error message that was returned, such as `NOT FOUND`.</td>
</tr>
<tr>
    <td><CopyableCode code="httpErrorStatusCode" /></td>
    <td><code>integer (int32)</code></td>
    <td>[Output Only] If the operation fails, this field contains the HTTP error status code that was returned. For example, a `404` means the resource was not found.</td>
</tr>
<tr>
    <td><CopyableCode code="insertTime" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The time that this operation was requested. This value is inRFC3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="instancesBulkInsertOperationMetadata" /></td>
    <td><code>object</code></td>
    <td> (id: InstancesBulkInsertOperationMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of the resource. Always `compute#operation` for Operation resources. (default: compute#operation)</td>
</tr>
<tr>
    <td><CopyableCode code="operationGroupId" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] An ID that represents a group of operations, such as when a group of operations results from a `bulkInsert` API request.</td>
</tr>
<tr>
    <td><CopyableCode code="operationType" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The type of operation, such as `insert`, `update`, or `delete`, and so on.</td>
</tr>
<tr>
    <td><CopyableCode code="progress" /></td>
    <td><code>integer (int32)</code></td>
    <td>[Output Only] An optional progress indicator that ranges from 0 to 100. There is no requirement that this be linear or support any granularity of operations. This should not be used to guess when the operation will be complete. This number should monotonically increase as the operation progresses.</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The URL of the region where the operation resides. Only applicable when performing regional operations.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="setCommonInstanceMetadataOperationMetadata" /></td>
    <td><code>object</code></td>
    <td>Output only. [Output Only] If the operation is for projects.setCommonInstanceMetadata, this field will contain information on all underlying zonal actions and their state. (id: SetCommonInstanceMetadataOperationMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The time that this operation was started by the server. This value is inRFC3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The status of the operation, which can be one of the following: `PENDING`, `RUNNING`, or `DONE`. (DONE, PENDING, RUNNING)</td>
</tr>
<tr>
    <td><CopyableCode code="statusMessage" /></td>
    <td><code>string</code></td>
    <td>[Output Only] An optional textual description of the current status of the operation.</td>
</tr>
<tr>
    <td><CopyableCode code="targetId" /></td>
    <td><code>string (uint64)</code></td>
    <td>[Output Only] The unique target ID, which identifies a specific incarnation of the target resource.</td>
</tr>
<tr>
    <td><CopyableCode code="targetLink" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The URL of the resource that the operation modifies. For operations related to creating a snapshot, this points to the disk that the snapshot was created from.</td>
</tr>
<tr>
    <td><CopyableCode code="user" /></td>
    <td><code>string</code></td>
    <td>[Output Only] User who requested the operation, for example: `user@example.com` or `alice_smith_identifier (global/workforcePools/example-com-us-employees)`.</td>
</tr>
<tr>
    <td><CopyableCode code="warnings" /></td>
    <td><code>array</code></td>
    <td>[Output Only] If warning messages are generated during processing of the operation, this field will be populated.</td>
</tr>
<tr>
    <td><CopyableCode code="zone" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The URL of the zone where the operation resides. Only applicable when performing per-zone operations.</td>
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
    <td><CopyableCode code="id" /></td>
    <td><code>string (uint64)</code></td>
    <td>[Output Only] The unique identifier for the operation. This identifier is defined by the server.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Name of the operation.</td>
</tr>
<tr>
    <td><CopyableCode code="clientOperationId" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The value of `requestId` if you provided it in the request. Not present otherwise.</td>
</tr>
<tr>
    <td><CopyableCode code="creationTimestamp" /></td>
    <td><code>string</code></td>
    <td>[Deprecated] This field is deprecated.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>[Output Only] A textual description of the operation, which is set when the operation is created.</td>
</tr>
<tr>
    <td><CopyableCode code="endTime" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The time that this operation was completed. This value is inRFC3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="error" /></td>
    <td><code>object</code></td>
    <td>[Output Only] If errors are generated during processing of the operation, this field will be populated.</td>
</tr>
<tr>
    <td><CopyableCode code="getHealthOperationMetadata" /></td>
    <td><code>object</code></td>
    <td>Output only. Metadata for GetHealth operations. (id: GetHealthOperationMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="getVersionOperationMetadata" /></td>
    <td><code>object</code></td>
    <td> (id: GetVersionOperationMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="httpErrorMessage" /></td>
    <td><code>string</code></td>
    <td>[Output Only] If the operation fails, this field contains the HTTP error message that was returned, such as `NOT FOUND`.</td>
</tr>
<tr>
    <td><CopyableCode code="httpErrorStatusCode" /></td>
    <td><code>integer (int32)</code></td>
    <td>[Output Only] If the operation fails, this field contains the HTTP error status code that was returned. For example, a `404` means the resource was not found.</td>
</tr>
<tr>
    <td><CopyableCode code="insertTime" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The time that this operation was requested. This value is inRFC3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="instancesBulkInsertOperationMetadata" /></td>
    <td><code>object</code></td>
    <td> (id: InstancesBulkInsertOperationMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of the resource. Always `compute#operation` for Operation resources. (default: compute#operation)</td>
</tr>
<tr>
    <td><CopyableCode code="operationGroupId" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] An ID that represents a group of operations, such as when a group of operations results from a `bulkInsert` API request.</td>
</tr>
<tr>
    <td><CopyableCode code="operationType" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The type of operation, such as `insert`, `update`, or `delete`, and so on.</td>
</tr>
<tr>
    <td><CopyableCode code="progress" /></td>
    <td><code>integer (int32)</code></td>
    <td>[Output Only] An optional progress indicator that ranges from 0 to 100. There is no requirement that this be linear or support any granularity of operations. This should not be used to guess when the operation will be complete. This number should monotonically increase as the operation progresses.</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The URL of the region where the operation resides. Only applicable when performing regional operations.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="setCommonInstanceMetadataOperationMetadata" /></td>
    <td><code>object</code></td>
    <td>Output only. [Output Only] If the operation is for projects.setCommonInstanceMetadata, this field will contain information on all underlying zonal actions and their state. (id: SetCommonInstanceMetadataOperationMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The time that this operation was started by the server. This value is inRFC3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The status of the operation, which can be one of the following: `PENDING`, `RUNNING`, or `DONE`. (DONE, PENDING, RUNNING)</td>
</tr>
<tr>
    <td><CopyableCode code="statusMessage" /></td>
    <td><code>string</code></td>
    <td>[Output Only] An optional textual description of the current status of the operation.</td>
</tr>
<tr>
    <td><CopyableCode code="targetId" /></td>
    <td><code>string (uint64)</code></td>
    <td>[Output Only] The unique target ID, which identifies a specific incarnation of the target resource.</td>
</tr>
<tr>
    <td><CopyableCode code="targetLink" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The URL of the resource that the operation modifies. For operations related to creating a snapshot, this points to the disk that the snapshot was created from.</td>
</tr>
<tr>
    <td><CopyableCode code="user" /></td>
    <td><code>string</code></td>
    <td>[Output Only] User who requested the operation, for example: `user@example.com` or `alice_smith_identifier (global/workforcePools/example-com-us-employees)`.</td>
</tr>
<tr>
    <td><CopyableCode code="warnings" /></td>
    <td><code>array</code></td>
    <td>[Output Only] If warning messages are generated during processing of the operation, this field will be populated.</td>
</tr>
<tr>
    <td><CopyableCode code="zone" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The URL of the zone where the operation resides. Only applicable when performing per-zone operations.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="region_operations_list">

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
    <td>[Output Only] The unique identifier for the resource. This identifier is defined by the server.</td>
</tr>
<tr>
    <td><CopyableCode code="items" /></td>
    <td><code>array</code></td>
    <td>[Output Only] A list of Operation resources.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of resource. Always `compute#operations` for Operations resource. (default: compute#operationList)</td>
</tr>
<tr>
    <td><CopyableCode code="nextPageToken" /></td>
    <td><code>string</code></td>
    <td>[Output Only] This token allows you to get the next page of results for list requests. If the number of results is larger than `maxResults`, use the `nextPageToken` as a value for the query parameter `pageToken` in the next list request. Subsequent list requests will have their own `nextPageToken` to continue paging through the results.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Server-defined URL for this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="warning" /></td>
    <td><code>object</code></td>
    <td>[Output Only] Informational warning message.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="zone_operations_list">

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
    <td>[Output Only] The unique identifier for the resource. This identifier is defined by the server.</td>
</tr>
<tr>
    <td><CopyableCode code="items" /></td>
    <td><code>array</code></td>
    <td>[Output Only] A list of Operation resources.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of resource. Always `compute#operations` for Operations resource. (default: compute#operationList)</td>
</tr>
<tr>
    <td><CopyableCode code="nextPageToken" /></td>
    <td><code>string</code></td>
    <td>[Output Only] This token allows you to get the next page of results for list requests. If the number of results is larger than `maxResults`, use the `nextPageToken` as a value for the query parameter `pageToken` in the next list request. Subsequent list requests will have their own `nextPageToken` to continue paging through the results.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Server-defined URL for this resource.</td>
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
</tbody>
</table>
</TabItem>
<TabItem value="global_organization_operations_get">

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
    <td>[Output Only] The unique identifier for the operation. This identifier is defined by the server.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Name of the operation.</td>
</tr>
<tr>
    <td><CopyableCode code="clientOperationId" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The value of `requestId` if you provided it in the request. Not present otherwise.</td>
</tr>
<tr>
    <td><CopyableCode code="creationTimestamp" /></td>
    <td><code>string</code></td>
    <td>[Deprecated] This field is deprecated.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>[Output Only] A textual description of the operation, which is set when the operation is created.</td>
</tr>
<tr>
    <td><CopyableCode code="endTime" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The time that this operation was completed. This value is inRFC3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="error" /></td>
    <td><code>object</code></td>
    <td>[Output Only] If errors are generated during processing of the operation, this field will be populated.</td>
</tr>
<tr>
    <td><CopyableCode code="getHealthOperationMetadata" /></td>
    <td><code>object</code></td>
    <td>Output only. Metadata for GetHealth operations. (id: GetHealthOperationMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="getVersionOperationMetadata" /></td>
    <td><code>object</code></td>
    <td> (id: GetVersionOperationMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="httpErrorMessage" /></td>
    <td><code>string</code></td>
    <td>[Output Only] If the operation fails, this field contains the HTTP error message that was returned, such as `NOT FOUND`.</td>
</tr>
<tr>
    <td><CopyableCode code="httpErrorStatusCode" /></td>
    <td><code>integer (int32)</code></td>
    <td>[Output Only] If the operation fails, this field contains the HTTP error status code that was returned. For example, a `404` means the resource was not found.</td>
</tr>
<tr>
    <td><CopyableCode code="insertTime" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The time that this operation was requested. This value is inRFC3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="instancesBulkInsertOperationMetadata" /></td>
    <td><code>object</code></td>
    <td> (id: InstancesBulkInsertOperationMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of the resource. Always `compute#operation` for Operation resources. (default: compute#operation)</td>
</tr>
<tr>
    <td><CopyableCode code="operationGroupId" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] An ID that represents a group of operations, such as when a group of operations results from a `bulkInsert` API request.</td>
</tr>
<tr>
    <td><CopyableCode code="operationType" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The type of operation, such as `insert`, `update`, or `delete`, and so on.</td>
</tr>
<tr>
    <td><CopyableCode code="progress" /></td>
    <td><code>integer (int32)</code></td>
    <td>[Output Only] An optional progress indicator that ranges from 0 to 100. There is no requirement that this be linear or support any granularity of operations. This should not be used to guess when the operation will be complete. This number should monotonically increase as the operation progresses.</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The URL of the region where the operation resides. Only applicable when performing regional operations.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="setCommonInstanceMetadataOperationMetadata" /></td>
    <td><code>object</code></td>
    <td>Output only. [Output Only] If the operation is for projects.setCommonInstanceMetadata, this field will contain information on all underlying zonal actions and their state. (id: SetCommonInstanceMetadataOperationMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The time that this operation was started by the server. This value is inRFC3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The status of the operation, which can be one of the following: `PENDING`, `RUNNING`, or `DONE`. (DONE, PENDING, RUNNING)</td>
</tr>
<tr>
    <td><CopyableCode code="statusMessage" /></td>
    <td><code>string</code></td>
    <td>[Output Only] An optional textual description of the current status of the operation.</td>
</tr>
<tr>
    <td><CopyableCode code="targetId" /></td>
    <td><code>string (uint64)</code></td>
    <td>[Output Only] The unique target ID, which identifies a specific incarnation of the target resource.</td>
</tr>
<tr>
    <td><CopyableCode code="targetLink" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The URL of the resource that the operation modifies. For operations related to creating a snapshot, this points to the disk that the snapshot was created from.</td>
</tr>
<tr>
    <td><CopyableCode code="user" /></td>
    <td><code>string</code></td>
    <td>[Output Only] User who requested the operation, for example: `user@example.com` or `alice_smith_identifier (global/workforcePools/example-com-us-employees)`.</td>
</tr>
<tr>
    <td><CopyableCode code="warnings" /></td>
    <td><code>array</code></td>
    <td>[Output Only] If warning messages are generated during processing of the operation, this field will be populated.</td>
</tr>
<tr>
    <td><CopyableCode code="zone" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The URL of the zone where the operation resides. Only applicable when performing per-zone operations.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="global_organization_operations_list">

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
    <td>[Output Only] The unique identifier for the resource. This identifier is defined by the server.</td>
</tr>
<tr>
    <td><CopyableCode code="items" /></td>
    <td><code>array</code></td>
    <td>[Output Only] A list of Operation resources.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of resource. Always `compute#operations` for Operations resource. (default: compute#operationList)</td>
</tr>
<tr>
    <td><CopyableCode code="nextPageToken" /></td>
    <td><code>string</code></td>
    <td>[Output Only] This token allows you to get the next page of results for list requests. If the number of results is larger than `maxResults`, use the `nextPageToken` as a value for the query parameter `pageToken` in the next list request. Subsequent list requests will have their own `nextPageToken` to continue paging through the results.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Server-defined URL for this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="warning" /></td>
    <td><code>object</code></td>
    <td>[Output Only] Informational warning message.</td>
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
    <td><a href="#region_operations_get"><CopyableCode code="region_operations_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-operation"><code>operation</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Retrieves the specified region-specific Operations resource.</td>
</tr>
<tr>
    <td><a href="#zone_operations_get"><CopyableCode code="zone_operations_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-zone"><code>zone</code></a>, <a href="#parameter-operation"><code>operation</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Retrieves the specified zone-specific Operations resource.</td>
</tr>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-project"><code>project</code></a>, <a href="#parameter-operation"><code>operation</code></a></td>
    <td></td>
    <td>Retrieves the specified Operations resource.</td>
</tr>
<tr>
    <td><a href="#region_operations_list"><CopyableCode code="region_operations_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a></td>
    <td>Retrieves a list of Operation resources contained within<br />the specified region.</td>
</tr>
<tr>
    <td><a href="#zone_operations_list"><CopyableCode code="zone_operations_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-zone"><code>zone</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a></td>
    <td>Retrieves a list of Operation resources contained within<br />the specified zone.</td>
</tr>
<tr>
    <td><a href="#aggregated_list"><CopyableCode code="aggregated_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-include_all_scopes"><code>include_all_scopes</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a>, <a href="#parameter-service_project_number"><code>service_project_number</code></a></td>
    <td>Retrieves an aggregated list of all operations.<br /><br />To prevent failure, Google recommends that you set the<br />`returnPartialSuccess` parameter to `true`.</td>
</tr>
<tr>
    <td><a href="#global_organization_operations_get"><CopyableCode code="global_organization_operations_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-operation"><code>operation</code></a></td>
    <td><a href="#parameter-parent_id"><code>parent_id</code></a></td>
    <td>Retrieves the specified Operations resource. Gets a list of operations<br />by making a `list()` request.</td>
</tr>
<tr>
    <td><a href="#global_organization_operations_list"><CopyableCode code="global_organization_operations_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-parent_id"><code>parent_id</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a></td>
    <td>Retrieves a list of Operation resources contained within the specified<br />organization.</td>
</tr>
<tr>
    <td><a href="#region_operations_delete"><CopyableCode code="region_operations_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-operation"><code>operation</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Deletes the specified region-specific Operations resource.</td>
</tr>
<tr>
    <td><a href="#zone_operations_delete"><CopyableCode code="zone_operations_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-zone"><code>zone</code></a>, <a href="#parameter-operation"><code>operation</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Deletes the specified zone-specific Operations resource.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-project"><code>project</code></a>, <a href="#parameter-operation"><code>operation</code></a></td>
    <td></td>
    <td>Deletes the specified Operations resource.</td>
</tr>
<tr>
    <td><a href="#global_organization_operations_delete"><CopyableCode code="global_organization_operations_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-operation"><code>operation</code></a></td>
    <td><a href="#parameter-parent_id"><code>parent_id</code></a></td>
    <td>Deletes the specified Operations resource.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-maxResults"><code>maxResults</code></a>, <a href="#parameter-orderBy"><code>orderBy</code></a>, <a href="#parameter-pageToken"><code>pageToken</code></a>, <a href="#parameter-returnPartialSuccess"><code>returnPartialSuccess</code></a></td>
    <td>Retrieves a list of Operation resources contained within the specified<br />project.</td>
</tr>
<tr>
    <td><a href="#region_operations_wait"><CopyableCode code="region_operations_wait" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-operation"><code>operation</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Waits for the specified Operation resource to return as `DONE`<br />or for the request to approach the 2 minute deadline, and retrieves the<br />specified Operation resource. This method differs from the<br />`GET` method in that it waits for no more than the default<br />deadline (2 minutes) and then returns the current state of the operation,<br />which might be `DONE` or still in progress.<br /><br />This method is called on a best-effort basis. Specifically:<br />   <br />   <br />    - In uncommon cases, when the server is overloaded, the request might<br />    return before the default deadline is reached, or might return after zero<br />    seconds.<br />   - If the default deadline is reached, there is no guarantee that the<br />    operation is actually done when the method returns. Be prepared to retry<br />    if the operation is not `DONE`.</td>
</tr>
<tr>
    <td><a href="#wait"><CopyableCode code="wait" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-operation"><code>operation</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Waits for the specified Operation resource to return as `DONE`<br />or for the request to approach the 2 minute deadline, and retrieves the<br />specified Operation resource. This method differs from the<br />`GET` method in that it waits for no more than the default<br />deadline (2 minutes) and then returns the current state of the operation,<br />which might be `DONE` or still in progress.<br /><br />This method is called on a best-effort basis. Specifically:<br />   <br />   <br />    - In uncommon cases, when the server is overloaded, the request might<br />    return before the default deadline is reached, or might return after zero<br />    seconds.<br />   - If the default deadline is reached, there is no guarantee that the<br />    operation is actually done when the method returns. Be prepared to retry<br />    if the operation is not `DONE`.</td>
</tr>
<tr>
    <td><a href="#zone_operations_wait"><CopyableCode code="zone_operations_wait" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-zone"><code>zone</code></a>, <a href="#parameter-operation"><code>operation</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Waits for the specified Operation resource to return as `DONE`<br />or for the request to approach the 2 minute deadline, and retrieves the<br />specified Operation resource. This method waits for no more than the<br />2 minutes and then returns the current state of the<br />operation, which might be `DONE` or still in progress.<br /><br />This method is called on a best-effort basis. Specifically:<br />   <br />   <br />    - In uncommon cases, when the server is overloaded, the request might<br />    return before the default deadline is reached, or might return after zero<br />    seconds.<br />   - If the default deadline is reached, there is no guarantee that the<br />    operation is actually done when the method returns. Be prepared to retry<br />    if the operation is not `DONE`.</td>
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
<tr id="parameter-operation">
    <td><CopyableCode code="operation" /></td>
    <td><code>string</code></td>
    <td></td>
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
<tr id="parameter-include_all_scopes">
    <td><CopyableCode code="include_all_scopes" /></td>
    <td><code>boolean</code></td>
    <td> (wire: includeAllScopes)</td>
</tr>
<tr id="parameter-maxResults">
    <td><CopyableCode code="maxResults" /></td>
    <td><code>integer (uint32)</code></td>
    <td></td>
</tr>
<tr id="parameter-max_results">
    <td><CopyableCode code="max_results" /></td>
    <td><code>integer (uint32)</code></td>
    <td> (wire: maxResults)</td>
</tr>
<tr id="parameter-orderBy">
    <td><CopyableCode code="orderBy" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
</tr>
<tr id="parameter-pageToken">
    <td><CopyableCode code="pageToken" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-parent_id">
    <td><CopyableCode code="parent_id" /></td>
    <td><code>string</code></td>
    <td> (wire: parentId)</td>
</tr>
<tr id="parameter-returnPartialSuccess">
    <td><CopyableCode code="returnPartialSuccess" /></td>
    <td><code>boolean</code></td>
    <td></td>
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
    defaultValue="region_operations_get"
    values={[
        { label: 'region_operations_get', value: 'region_operations_get' },
        { label: 'zone_operations_get', value: 'zone_operations_get' },
        { label: 'get', value: 'get' },
        { label: 'region_operations_list', value: 'region_operations_list' },
        { label: 'zone_operations_list', value: 'zone_operations_list' },
        { label: 'aggregated_list', value: 'aggregated_list' },
        { label: 'global_organization_operations_get', value: 'global_organization_operations_get' },
        { label: 'global_organization_operations_list', value: 'global_organization_operations_list' }
    ]}
>
<TabItem value="region_operations_get">

Retrieves the specified region-specific Operations resource.

```sql
SELECT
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
FROM google.compute.operations
WHERE region = '{{ region }}' -- required
AND operation = '{{ operation }}' -- required
AND project = '{{ project }}' -- required
;
```
</TabItem>
<TabItem value="zone_operations_get">

Retrieves the specified zone-specific Operations resource.

```sql
SELECT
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
FROM google.compute.operations
WHERE zone = '{{ zone }}' -- required
AND operation = '{{ operation }}' -- required
AND project = '{{ project }}' -- required
;
```
</TabItem>
<TabItem value="get">

Retrieves the specified Operations resource.

```sql
SELECT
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
FROM google.compute.operations
WHERE project = '{{ project }}' -- required
AND operation = '{{ operation }}' -- required
;
```
</TabItem>
<TabItem value="region_operations_list">

Retrieves a list of Operation resources contained within<br />the specified region.

```sql
SELECT
id,
items,
kind,
nextPageToken,
selfLink,
warning
FROM google.compute.operations
WHERE region = '{{ region }}' -- required
AND project = '{{ project }}' -- required
AND filter = '{{ filter }}'
AND max_results = '{{ max_results }}'
AND order_by = '{{ order_by }}'
AND page_token = '{{ page_token }}'
AND return_partial_success = '{{ return_partial_success }}'
;
```
</TabItem>
<TabItem value="zone_operations_list">

Retrieves a list of Operation resources contained within<br />the specified zone.

```sql
SELECT
id,
items,
kind,
nextPageToken,
selfLink,
warning
FROM google.compute.operations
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

Retrieves an aggregated list of all operations.<br /><br />To prevent failure, Google recommends that you set the<br />`returnPartialSuccess` parameter to `true`.

```sql
SELECT
*
FROM google.compute.operations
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
<TabItem value="global_organization_operations_get">

Retrieves the specified Operations resource. Gets a list of operations<br />by making a `list()` request.

```sql
SELECT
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
FROM google.compute.operations
WHERE operation = '{{ operation }}' -- required
AND parent_id = '{{ parent_id }}'
;
```
</TabItem>
<TabItem value="global_organization_operations_list">

Retrieves a list of Operation resources contained within the specified<br />organization.

```sql
SELECT
id,
items,
kind,
nextPageToken,
selfLink,
warning
FROM google.compute.operations
WHERE filter = '{{ filter }}'
AND max_results = '{{ max_results }}'
AND order_by = '{{ order_by }}'
AND page_token = '{{ page_token }}'
AND parent_id = '{{ parent_id }}'
AND return_partial_success = '{{ return_partial_success }}'
;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="region_operations_delete"
    values={[
        { label: 'region_operations_delete', value: 'region_operations_delete' },
        { label: 'zone_operations_delete', value: 'zone_operations_delete' },
        { label: 'delete', value: 'delete' },
        { label: 'global_organization_operations_delete', value: 'global_organization_operations_delete' }
    ]}
>
<TabItem value="region_operations_delete">

Deletes the specified region-specific Operations resource.

```sql
DELETE FROM google.compute.operations
WHERE region = '{{ region }}' --required
AND operation = '{{ operation }}' --required
AND project = '{{ project }}' --required
;
```
</TabItem>
<TabItem value="zone_operations_delete">

Deletes the specified zone-specific Operations resource.

```sql
DELETE FROM google.compute.operations
WHERE zone = '{{ zone }}' --required
AND operation = '{{ operation }}' --required
AND project = '{{ project }}' --required
;
```
</TabItem>
<TabItem value="delete">

Deletes the specified Operations resource.

```sql
DELETE FROM google.compute.operations
WHERE project = '{{ project }}' --required
AND operation = '{{ operation }}' --required
;
```
</TabItem>
<TabItem value="global_organization_operations_delete">

Deletes the specified Operations resource.

```sql
DELETE FROM google.compute.operations
WHERE operation = '{{ operation }}' --required
AND parent_id = '{{ parent_id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' },
        { label: 'region_operations_wait', value: 'region_operations_wait' },
        { label: 'wait', value: 'wait' },
        { label: 'zone_operations_wait', value: 'zone_operations_wait' }
    ]}
>
<TabItem value="list">

Retrieves a list of Operation resources contained within the specified<br />project.

```sql
EXEC google.compute.operations.list 
@project='{{ project }}' --required, 
@filter='{{ filter }}', 
@maxResults='{{ maxResults }}', 
@orderBy='{{ orderBy }}', 
@pageToken='{{ pageToken }}', 
@returnPartialSuccess={{ returnPartialSuccess }}
;
```
</TabItem>
<TabItem value="region_operations_wait">

Waits for the specified Operation resource to return as `DONE`<br />or for the request to approach the 2 minute deadline, and retrieves the<br />specified Operation resource. This method differs from the<br />`GET` method in that it waits for no more than the default<br />deadline (2 minutes) and then returns the current state of the operation,<br />which might be `DONE` or still in progress.<br /><br />This method is called on a best-effort basis. Specifically:<br />   <br />   <br />    - In uncommon cases, when the server is overloaded, the request might<br />    return before the default deadline is reached, or might return after zero<br />    seconds.<br />   - If the default deadline is reached, there is no guarantee that the<br />    operation is actually done when the method returns. Be prepared to retry<br />    if the operation is not `DONE`.

```sql
EXEC google.compute.operations.region_operations_wait 
@region='{{ region }}' --required, 
@operation='{{ operation }}' --required, 
@project='{{ project }}' --required
;
```
</TabItem>
<TabItem value="wait">

Waits for the specified Operation resource to return as `DONE`<br />or for the request to approach the 2 minute deadline, and retrieves the<br />specified Operation resource. This method differs from the<br />`GET` method in that it waits for no more than the default<br />deadline (2 minutes) and then returns the current state of the operation,<br />which might be `DONE` or still in progress.<br /><br />This method is called on a best-effort basis. Specifically:<br />   <br />   <br />    - In uncommon cases, when the server is overloaded, the request might<br />    return before the default deadline is reached, or might return after zero<br />    seconds.<br />   - If the default deadline is reached, there is no guarantee that the<br />    operation is actually done when the method returns. Be prepared to retry<br />    if the operation is not `DONE`.

```sql
EXEC google.compute.operations.wait 
@operation='{{ operation }}' --required, 
@project='{{ project }}' --required
;
```
</TabItem>
<TabItem value="zone_operations_wait">

Waits for the specified Operation resource to return as `DONE`<br />or for the request to approach the 2 minute deadline, and retrieves the<br />specified Operation resource. This method waits for no more than the<br />2 minutes and then returns the current state of the<br />operation, which might be `DONE` or still in progress.<br /><br />This method is called on a best-effort basis. Specifically:<br />   <br />   <br />    - In uncommon cases, when the server is overloaded, the request might<br />    return before the default deadline is reached, or might return after zero<br />    seconds.<br />   - If the default deadline is reached, there is no guarantee that the<br />    operation is actually done when the method returns. Be prepared to retry<br />    if the operation is not `DONE`.

```sql
EXEC google.compute.operations.zone_operations_wait 
@zone='{{ zone }}' --required, 
@operation='{{ operation }}' --required, 
@project='{{ project }}' --required
;
```
</TabItem>
</Tabs>
