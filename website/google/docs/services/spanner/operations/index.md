--- 
title: operations
hide_title: false
hide_table_of_contents: false
keywords:
  - operations
  - spanner
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the operations resource in the google spanner service using SQL"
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
<tr><td><b>Id</b></td><td><CopyableCode code="google.spanner.operations" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_instance_configs_ssd_caches_operations_get"
    values={[
        { label: 'projects_instance_configs_ssd_caches_operations_get', value: 'projects_instance_configs_ssd_caches_operations_get' },
        { label: 'projects_instances_backups_operations_get', value: 'projects_instances_backups_operations_get' },
        { label: 'projects_instances_databases_operations_get', value: 'projects_instances_databases_operations_get' },
        { label: 'projects_instances_instance_partitions_operations_get', value: 'projects_instances_instance_partitions_operations_get' },
        { label: 'projects_instance_configs_operations_get', value: 'projects_instance_configs_operations_get' },
        { label: 'projects_instance_configs_ssd_caches_operations_list', value: 'projects_instance_configs_ssd_caches_operations_list' },
        { label: 'projects_instances_backups_operations_list', value: 'projects_instances_backups_operations_list' },
        { label: 'projects_instances_databases_operations_list', value: 'projects_instances_databases_operations_list' },
        { label: 'projects_instances_instance_partitions_operations_list', value: 'projects_instances_instance_partitions_operations_list' },
        { label: 'projects_instances_operations_get', value: 'projects_instances_operations_get' },
        { label: 'projects_instance_configs_operations_list', value: 'projects_instance_configs_operations_list' },
        { label: 'projects_instances_operations_list', value: 'projects_instances_operations_list' }
    ]}
>
<TabItem value="projects_instance_configs_ssd_caches_operations_get">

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
    <td>The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/&#123;unique_id&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="done" /></td>
    <td><code>boolean</code></td>
    <td>If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.</td>
</tr>
<tr>
    <td><CopyableCode code="error" /></td>
    <td><code>object</code></td>
    <td>The error result of the operation in case of failure or cancellation. (id: Status)</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>object</code></td>
    <td>Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.</td>
</tr>
<tr>
    <td><CopyableCode code="response" /></td>
    <td><code>object</code></td>
    <td>The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_instances_backups_operations_get">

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
    <td>The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/&#123;unique_id&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="done" /></td>
    <td><code>boolean</code></td>
    <td>If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.</td>
</tr>
<tr>
    <td><CopyableCode code="error" /></td>
    <td><code>object</code></td>
    <td>The error result of the operation in case of failure or cancellation. (id: Status)</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>object</code></td>
    <td>Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.</td>
</tr>
<tr>
    <td><CopyableCode code="response" /></td>
    <td><code>object</code></td>
    <td>The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_instances_databases_operations_get">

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
    <td>The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/&#123;unique_id&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="done" /></td>
    <td><code>boolean</code></td>
    <td>If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.</td>
</tr>
<tr>
    <td><CopyableCode code="error" /></td>
    <td><code>object</code></td>
    <td>The error result of the operation in case of failure or cancellation. (id: Status)</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>object</code></td>
    <td>Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.</td>
</tr>
<tr>
    <td><CopyableCode code="response" /></td>
    <td><code>object</code></td>
    <td>The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_instances_instance_partitions_operations_get">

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
    <td>The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/&#123;unique_id&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="done" /></td>
    <td><code>boolean</code></td>
    <td>If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.</td>
</tr>
<tr>
    <td><CopyableCode code="error" /></td>
    <td><code>object</code></td>
    <td>The error result of the operation in case of failure or cancellation. (id: Status)</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>object</code></td>
    <td>Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.</td>
</tr>
<tr>
    <td><CopyableCode code="response" /></td>
    <td><code>object</code></td>
    <td>The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_instance_configs_operations_get">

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
    <td>The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/&#123;unique_id&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="done" /></td>
    <td><code>boolean</code></td>
    <td>If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.</td>
</tr>
<tr>
    <td><CopyableCode code="error" /></td>
    <td><code>object</code></td>
    <td>The error result of the operation in case of failure or cancellation. (id: Status)</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>object</code></td>
    <td>Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.</td>
</tr>
<tr>
    <td><CopyableCode code="response" /></td>
    <td><code>object</code></td>
    <td>The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_instance_configs_ssd_caches_operations_list">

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
    <td>The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/&#123;unique_id&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="done" /></td>
    <td><code>boolean</code></td>
    <td>If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.</td>
</tr>
<tr>
    <td><CopyableCode code="error" /></td>
    <td><code>object</code></td>
    <td>The error result of the operation in case of failure or cancellation. (id: Status)</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>object</code></td>
    <td>Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.</td>
</tr>
<tr>
    <td><CopyableCode code="response" /></td>
    <td><code>object</code></td>
    <td>The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_instances_backups_operations_list">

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
    <td>The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/&#123;unique_id&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="done" /></td>
    <td><code>boolean</code></td>
    <td>If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.</td>
</tr>
<tr>
    <td><CopyableCode code="error" /></td>
    <td><code>object</code></td>
    <td>The error result of the operation in case of failure or cancellation. (id: Status)</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>object</code></td>
    <td>Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.</td>
</tr>
<tr>
    <td><CopyableCode code="response" /></td>
    <td><code>object</code></td>
    <td>The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_instances_databases_operations_list">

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
    <td>The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/&#123;unique_id&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="done" /></td>
    <td><code>boolean</code></td>
    <td>If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.</td>
</tr>
<tr>
    <td><CopyableCode code="error" /></td>
    <td><code>object</code></td>
    <td>The error result of the operation in case of failure or cancellation. (id: Status)</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>object</code></td>
    <td>Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.</td>
</tr>
<tr>
    <td><CopyableCode code="response" /></td>
    <td><code>object</code></td>
    <td>The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_instances_instance_partitions_operations_list">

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
    <td>The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/&#123;unique_id&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="done" /></td>
    <td><code>boolean</code></td>
    <td>If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.</td>
</tr>
<tr>
    <td><CopyableCode code="error" /></td>
    <td><code>object</code></td>
    <td>The error result of the operation in case of failure or cancellation. (id: Status)</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>object</code></td>
    <td>Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.</td>
</tr>
<tr>
    <td><CopyableCode code="response" /></td>
    <td><code>object</code></td>
    <td>The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_instances_operations_get">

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
    <td>The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/&#123;unique_id&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="done" /></td>
    <td><code>boolean</code></td>
    <td>If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.</td>
</tr>
<tr>
    <td><CopyableCode code="error" /></td>
    <td><code>object</code></td>
    <td>The error result of the operation in case of failure or cancellation. (id: Status)</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>object</code></td>
    <td>Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.</td>
</tr>
<tr>
    <td><CopyableCode code="response" /></td>
    <td><code>object</code></td>
    <td>The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_instance_configs_operations_list">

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
    <td>The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/&#123;unique_id&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="done" /></td>
    <td><code>boolean</code></td>
    <td>If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.</td>
</tr>
<tr>
    <td><CopyableCode code="error" /></td>
    <td><code>object</code></td>
    <td>The error result of the operation in case of failure or cancellation. (id: Status)</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>object</code></td>
    <td>Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.</td>
</tr>
<tr>
    <td><CopyableCode code="response" /></td>
    <td><code>object</code></td>
    <td>The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_instances_operations_list">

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
    <td>The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/&#123;unique_id&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="done" /></td>
    <td><code>boolean</code></td>
    <td>If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.</td>
</tr>
<tr>
    <td><CopyableCode code="error" /></td>
    <td><code>object</code></td>
    <td>The error result of the operation in case of failure or cancellation. (id: Status)</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>object</code></td>
    <td>Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.</td>
</tr>
<tr>
    <td><CopyableCode code="response" /></td>
    <td><code>object</code></td>
    <td>The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.</td>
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
    <td><a href="#projects_instance_configs_ssd_caches_operations_get"><CopyableCode code="projects_instance_configs_ssd_caches_operations_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-instance_configs_id"><code>instance_configs_id</code></a>, <a href="#parameter-ssd_caches_id"><code>ssd_caches_id</code></a>, <a href="#parameter-operations_id"><code>operations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.</td>
</tr>
<tr>
    <td><a href="#projects_instances_backups_operations_get"><CopyableCode code="projects_instances_backups_operations_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-backups_id"><code>backups_id</code></a>, <a href="#parameter-operations_id"><code>operations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.</td>
</tr>
<tr>
    <td><a href="#projects_instances_databases_operations_get"><CopyableCode code="projects_instances_databases_operations_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-databases_id"><code>databases_id</code></a>, <a href="#parameter-operations_id"><code>operations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.</td>
</tr>
<tr>
    <td><a href="#projects_instances_instance_partitions_operations_get"><CopyableCode code="projects_instances_instance_partitions_operations_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-instance_partitions_id"><code>instance_partitions_id</code></a>, <a href="#parameter-operations_id"><code>operations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.</td>
</tr>
<tr>
    <td><a href="#projects_instance_configs_operations_get"><CopyableCode code="projects_instance_configs_operations_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-instance_configs_id"><code>instance_configs_id</code></a>, <a href="#parameter-operations_id"><code>operations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.</td>
</tr>
<tr>
    <td><a href="#projects_instance_configs_ssd_caches_operations_list"><CopyableCode code="projects_instance_configs_ssd_caches_operations_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-instance_configs_id"><code>instance_configs_id</code></a>, <a href="#parameter-ssd_caches_id"><code>ssd_caches_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a></td>
    <td>Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.</td>
</tr>
<tr>
    <td><a href="#projects_instances_backups_operations_list"><CopyableCode code="projects_instances_backups_operations_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-backups_id"><code>backups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a></td>
    <td>Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.</td>
</tr>
<tr>
    <td><a href="#projects_instances_databases_operations_list"><CopyableCode code="projects_instances_databases_operations_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-databases_id"><code>databases_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a></td>
    <td>Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.</td>
</tr>
<tr>
    <td><a href="#projects_instances_instance_partitions_operations_list"><CopyableCode code="projects_instances_instance_partitions_operations_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-instance_partitions_id"><code>instance_partitions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a></td>
    <td>Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.</td>
</tr>
<tr>
    <td><a href="#projects_instances_operations_get"><CopyableCode code="projects_instances_operations_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-operations_id"><code>operations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.</td>
</tr>
<tr>
    <td><a href="#projects_instance_configs_operations_list"><CopyableCode code="projects_instance_configs_operations_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-instance_configs_id"><code>instance_configs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a></td>
    <td>Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.</td>
</tr>
<tr>
    <td><a href="#projects_instances_operations_list"><CopyableCode code="projects_instances_operations_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a></td>
    <td>Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.</td>
</tr>
<tr>
    <td><a href="#projects_instance_configs_ssd_caches_operations_delete"><CopyableCode code="projects_instance_configs_ssd_caches_operations_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-instance_configs_id"><code>instance_configs_id</code></a>, <a href="#parameter-ssd_caches_id"><code>ssd_caches_id</code></a>, <a href="#parameter-operations_id"><code>operations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.</td>
</tr>
<tr>
    <td><a href="#projects_instances_backups_operations_delete"><CopyableCode code="projects_instances_backups_operations_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-backups_id"><code>backups_id</code></a>, <a href="#parameter-operations_id"><code>operations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.</td>
</tr>
<tr>
    <td><a href="#projects_instances_databases_operations_delete"><CopyableCode code="projects_instances_databases_operations_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-databases_id"><code>databases_id</code></a>, <a href="#parameter-operations_id"><code>operations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.</td>
</tr>
<tr>
    <td><a href="#projects_instances_instance_partitions_operations_delete"><CopyableCode code="projects_instances_instance_partitions_operations_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-instance_partitions_id"><code>instance_partitions_id</code></a>, <a href="#parameter-operations_id"><code>operations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.</td>
</tr>
<tr>
    <td><a href="#projects_instance_configs_operations_delete"><CopyableCode code="projects_instance_configs_operations_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-instance_configs_id"><code>instance_configs_id</code></a>, <a href="#parameter-operations_id"><code>operations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.</td>
</tr>
<tr>
    <td><a href="#projects_instances_operations_delete"><CopyableCode code="projects_instances_operations_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-operations_id"><code>operations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.</td>
</tr>
<tr>
    <td><a href="#projects_instance_configs_operations_cancel"><CopyableCode code="projects_instance_configs_operations_cancel" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-instanceConfigsId"><code>instanceConfigsId</code></a>, <a href="#parameter-operationsId"><code>operationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of `1`, corresponding to `Code.CANCELLED`.</td>
</tr>
<tr>
    <td><a href="#projects_instance_configs_ssd_caches_operations_cancel"><CopyableCode code="projects_instance_configs_ssd_caches_operations_cancel" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-instanceConfigsId"><code>instanceConfigsId</code></a>, <a href="#parameter-ssdCachesId"><code>ssdCachesId</code></a>, <a href="#parameter-operationsId"><code>operationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of `1`, corresponding to `Code.CANCELLED`.</td>
</tr>
<tr>
    <td><a href="#projects_instances_backups_operations_cancel"><CopyableCode code="projects_instances_backups_operations_cancel" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-instancesId"><code>instancesId</code></a>, <a href="#parameter-backupsId"><code>backupsId</code></a>, <a href="#parameter-operationsId"><code>operationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of `1`, corresponding to `Code.CANCELLED`.</td>
</tr>
<tr>
    <td><a href="#projects_instances_databases_operations_cancel"><CopyableCode code="projects_instances_databases_operations_cancel" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-instancesId"><code>instancesId</code></a>, <a href="#parameter-databasesId"><code>databasesId</code></a>, <a href="#parameter-operationsId"><code>operationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of `1`, corresponding to `Code.CANCELLED`.</td>
</tr>
<tr>
    <td><a href="#projects_instances_instance_partitions_operations_cancel"><CopyableCode code="projects_instances_instance_partitions_operations_cancel" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-instancesId"><code>instancesId</code></a>, <a href="#parameter-instancePartitionsId"><code>instancePartitionsId</code></a>, <a href="#parameter-operationsId"><code>operationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of `1`, corresponding to `Code.CANCELLED`.</td>
</tr>
<tr>
    <td><a href="#projects_instances_operations_cancel"><CopyableCode code="projects_instances_operations_cancel" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-instancesId"><code>instancesId</code></a>, <a href="#parameter-operationsId"><code>operationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of `1`, corresponding to `Code.CANCELLED`.</td>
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
<tr id="parameter-backupsId">
    <td><CopyableCode code="backupsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-backups_id">
    <td><CopyableCode code="backups_id" /></td>
    <td><code>string</code></td>
    <td> (wire: backupsId)</td>
</tr>
<tr id="parameter-databasesId">
    <td><CopyableCode code="databasesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-databases_id">
    <td><CopyableCode code="databases_id" /></td>
    <td><code>string</code></td>
    <td> (wire: databasesId)</td>
</tr>
<tr id="parameter-instanceConfigsId">
    <td><CopyableCode code="instanceConfigsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-instancePartitionsId">
    <td><CopyableCode code="instancePartitionsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-instance_configs_id">
    <td><CopyableCode code="instance_configs_id" /></td>
    <td><code>string</code></td>
    <td> (wire: instanceConfigsId)</td>
</tr>
<tr id="parameter-instance_partitions_id">
    <td><CopyableCode code="instance_partitions_id" /></td>
    <td><code>string</code></td>
    <td> (wire: instancePartitionsId)</td>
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
<tr id="parameter-operationsId">
    <td><CopyableCode code="operationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-operations_id">
    <td><CopyableCode code="operations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: operationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-ssdCachesId">
    <td><CopyableCode code="ssdCachesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-ssd_caches_id">
    <td><CopyableCode code="ssd_caches_id" /></td>
    <td><code>string</code></td>
    <td> (wire: ssdCachesId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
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
<tr id="parameter-return_partial_success">
    <td><CopyableCode code="return_partial_success" /></td>
    <td><code>boolean</code></td>
    <td> (wire: returnPartialSuccess)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_instance_configs_ssd_caches_operations_get"
    values={[
        { label: 'projects_instance_configs_ssd_caches_operations_get', value: 'projects_instance_configs_ssd_caches_operations_get' },
        { label: 'projects_instances_backups_operations_get', value: 'projects_instances_backups_operations_get' },
        { label: 'projects_instances_databases_operations_get', value: 'projects_instances_databases_operations_get' },
        { label: 'projects_instances_instance_partitions_operations_get', value: 'projects_instances_instance_partitions_operations_get' },
        { label: 'projects_instance_configs_operations_get', value: 'projects_instance_configs_operations_get' },
        { label: 'projects_instance_configs_ssd_caches_operations_list', value: 'projects_instance_configs_ssd_caches_operations_list' },
        { label: 'projects_instances_backups_operations_list', value: 'projects_instances_backups_operations_list' },
        { label: 'projects_instances_databases_operations_list', value: 'projects_instances_databases_operations_list' },
        { label: 'projects_instances_instance_partitions_operations_list', value: 'projects_instances_instance_partitions_operations_list' },
        { label: 'projects_instances_operations_get', value: 'projects_instances_operations_get' },
        { label: 'projects_instance_configs_operations_list', value: 'projects_instance_configs_operations_list' },
        { label: 'projects_instances_operations_list', value: 'projects_instances_operations_list' }
    ]}
>
<TabItem value="projects_instance_configs_ssd_caches_operations_get">

Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.

```sql
SELECT
name,
done,
error,
metadata,
response
FROM google.spanner.operations
WHERE instance_configs_id = '{{ instance_configs_id }}' -- required
AND ssd_caches_id = '{{ ssd_caches_id }}' -- required
AND operations_id = '{{ operations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_instances_backups_operations_get">

Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.

```sql
SELECT
name,
done,
error,
metadata,
response
FROM google.spanner.operations
WHERE instances_id = '{{ instances_id }}' -- required
AND backups_id = '{{ backups_id }}' -- required
AND operations_id = '{{ operations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_instances_databases_operations_get">

Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.

```sql
SELECT
name,
done,
error,
metadata,
response
FROM google.spanner.operations
WHERE instances_id = '{{ instances_id }}' -- required
AND databases_id = '{{ databases_id }}' -- required
AND operations_id = '{{ operations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_instances_instance_partitions_operations_get">

Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.

```sql
SELECT
name,
done,
error,
metadata,
response
FROM google.spanner.operations
WHERE instances_id = '{{ instances_id }}' -- required
AND instance_partitions_id = '{{ instance_partitions_id }}' -- required
AND operations_id = '{{ operations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_instance_configs_operations_get">

Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.

```sql
SELECT
name,
done,
error,
metadata,
response
FROM google.spanner.operations
WHERE instance_configs_id = '{{ instance_configs_id }}' -- required
AND operations_id = '{{ operations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_instance_configs_ssd_caches_operations_list">

Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.

```sql
SELECT
name,
done,
error,
metadata,
response
FROM google.spanner.operations
WHERE instance_configs_id = '{{ instance_configs_id }}' -- required
AND ssd_caches_id = '{{ ssd_caches_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND return_partial_success = '{{ return_partial_success }}'
;
```
</TabItem>
<TabItem value="projects_instances_backups_operations_list">

Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.

```sql
SELECT
name,
done,
error,
metadata,
response
FROM google.spanner.operations
WHERE instances_id = '{{ instances_id }}' -- required
AND backups_id = '{{ backups_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND return_partial_success = '{{ return_partial_success }}'
;
```
</TabItem>
<TabItem value="projects_instances_databases_operations_list">

Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.

```sql
SELECT
name,
done,
error,
metadata,
response
FROM google.spanner.operations
WHERE instances_id = '{{ instances_id }}' -- required
AND databases_id = '{{ databases_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND return_partial_success = '{{ return_partial_success }}'
;
```
</TabItem>
<TabItem value="projects_instances_instance_partitions_operations_list">

Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.

```sql
SELECT
name,
done,
error,
metadata,
response
FROM google.spanner.operations
WHERE instances_id = '{{ instances_id }}' -- required
AND instance_partitions_id = '{{ instance_partitions_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND return_partial_success = '{{ return_partial_success }}'
;
```
</TabItem>
<TabItem value="projects_instances_operations_get">

Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.

```sql
SELECT
name,
done,
error,
metadata,
response
FROM google.spanner.operations
WHERE instances_id = '{{ instances_id }}' -- required
AND operations_id = '{{ operations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_instance_configs_operations_list">

Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.

```sql
SELECT
name,
done,
error,
metadata,
response
FROM google.spanner.operations
WHERE instance_configs_id = '{{ instance_configs_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND return_partial_success = '{{ return_partial_success }}'
;
```
</TabItem>
<TabItem value="projects_instances_operations_list">

Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.

```sql
SELECT
name,
done,
error,
metadata,
response
FROM google.spanner.operations
WHERE instances_id = '{{ instances_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND return_partial_success = '{{ return_partial_success }}'
;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_instance_configs_ssd_caches_operations_delete"
    values={[
        { label: 'projects_instance_configs_ssd_caches_operations_delete', value: 'projects_instance_configs_ssd_caches_operations_delete' },
        { label: 'projects_instances_backups_operations_delete', value: 'projects_instances_backups_operations_delete' },
        { label: 'projects_instances_databases_operations_delete', value: 'projects_instances_databases_operations_delete' },
        { label: 'projects_instances_instance_partitions_operations_delete', value: 'projects_instances_instance_partitions_operations_delete' },
        { label: 'projects_instance_configs_operations_delete', value: 'projects_instance_configs_operations_delete' },
        { label: 'projects_instances_operations_delete', value: 'projects_instances_operations_delete' }
    ]}
>
<TabItem value="projects_instance_configs_ssd_caches_operations_delete">

Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.

```sql
DELETE FROM google.spanner.operations
WHERE instance_configs_id = '{{ instance_configs_id }}' --required
AND ssd_caches_id = '{{ ssd_caches_id }}' --required
AND operations_id = '{{ operations_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_instances_backups_operations_delete">

Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.

```sql
DELETE FROM google.spanner.operations
WHERE instances_id = '{{ instances_id }}' --required
AND backups_id = '{{ backups_id }}' --required
AND operations_id = '{{ operations_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_instances_databases_operations_delete">

Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.

```sql
DELETE FROM google.spanner.operations
WHERE instances_id = '{{ instances_id }}' --required
AND databases_id = '{{ databases_id }}' --required
AND operations_id = '{{ operations_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_instances_instance_partitions_operations_delete">

Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.

```sql
DELETE FROM google.spanner.operations
WHERE instances_id = '{{ instances_id }}' --required
AND instance_partitions_id = '{{ instance_partitions_id }}' --required
AND operations_id = '{{ operations_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_instance_configs_operations_delete">

Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.

```sql
DELETE FROM google.spanner.operations
WHERE instance_configs_id = '{{ instance_configs_id }}' --required
AND operations_id = '{{ operations_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_instances_operations_delete">

Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.

```sql
DELETE FROM google.spanner.operations
WHERE instances_id = '{{ instances_id }}' --required
AND operations_id = '{{ operations_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="projects_instance_configs_operations_cancel"
    values={[
        { label: 'projects_instance_configs_operations_cancel', value: 'projects_instance_configs_operations_cancel' },
        { label: 'projects_instance_configs_ssd_caches_operations_cancel', value: 'projects_instance_configs_ssd_caches_operations_cancel' },
        { label: 'projects_instances_backups_operations_cancel', value: 'projects_instances_backups_operations_cancel' },
        { label: 'projects_instances_databases_operations_cancel', value: 'projects_instances_databases_operations_cancel' },
        { label: 'projects_instances_instance_partitions_operations_cancel', value: 'projects_instances_instance_partitions_operations_cancel' },
        { label: 'projects_instances_operations_cancel', value: 'projects_instances_operations_cancel' }
    ]}
>
<TabItem value="projects_instance_configs_operations_cancel">

Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of `1`, corresponding to `Code.CANCELLED`.

```sql
EXEC google.spanner.operations.projects_instance_configs_operations_cancel 
@instanceConfigsId='{{ instanceConfigsId }}' --required, 
@operationsId='{{ operationsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_instance_configs_ssd_caches_operations_cancel">

Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of `1`, corresponding to `Code.CANCELLED`.

```sql
EXEC google.spanner.operations.projects_instance_configs_ssd_caches_operations_cancel 
@instanceConfigsId='{{ instanceConfigsId }}' --required, 
@ssdCachesId='{{ ssdCachesId }}' --required, 
@operationsId='{{ operationsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_instances_backups_operations_cancel">

Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of `1`, corresponding to `Code.CANCELLED`.

```sql
EXEC google.spanner.operations.projects_instances_backups_operations_cancel 
@instancesId='{{ instancesId }}' --required, 
@backupsId='{{ backupsId }}' --required, 
@operationsId='{{ operationsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_instances_databases_operations_cancel">

Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of `1`, corresponding to `Code.CANCELLED`.

```sql
EXEC google.spanner.operations.projects_instances_databases_operations_cancel 
@instancesId='{{ instancesId }}' --required, 
@databasesId='{{ databasesId }}' --required, 
@operationsId='{{ operationsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_instances_instance_partitions_operations_cancel">

Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of `1`, corresponding to `Code.CANCELLED`.

```sql
EXEC google.spanner.operations.projects_instances_instance_partitions_operations_cancel 
@instancesId='{{ instancesId }}' --required, 
@instancePartitionsId='{{ instancePartitionsId }}' --required, 
@operationsId='{{ operationsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_instances_operations_cancel">

Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of `1`, corresponding to `Code.CANCELLED`.

```sql
EXEC google.spanner.operations.projects_instances_operations_cancel 
@instancesId='{{ instancesId }}' --required, 
@operationsId='{{ operationsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
