--- 
title: health_checks
hide_title: false
hide_table_of_contents: false
keywords:
  - health_checks
  - compute
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the health_checks resource in the google compute service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>health_checks</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="health_checks" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.compute.health_checks" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="region_health_checks_get"
    values={[
        { label: 'region_health_checks_get', value: 'region_health_checks_get' },
        { label: 'get', value: 'get' },
        { label: 'region_health_checks_list', value: 'region_health_checks_list' },
        { label: 'aggregated_list', value: 'aggregated_list' }
    ]}
>
<TabItem value="region_health_checks_get">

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
    <td>[Output Only] The unique identifier for the resource. This identifier is defined by the server.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Name of the resource. Provided by the client when the resource is created. The name must be 1-63 characters long, and comply withRFC1035. For example, a name that is 1-63 characters long, matches the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?`, and otherwise complies with RFC1035. This regular expression describes a name where the first character is a lowercase letter, and all following characters are a dash, lowercase letter, or digit, except the last character, which isn't a dash. (pattern: <code>&#91;a-z&#93;(?:&#91;-a-z0-9&#93;&#123;0,61&#125;&#91;a-z0-9&#93;)?</code>)</td>
</tr>
<tr>
    <td><CopyableCode code="checkIntervalSec" /></td>
    <td><code>integer (int32)</code></td>
    <td>How often (in seconds) to send a health check. The default value is 5 seconds.</td>
</tr>
<tr>
    <td><CopyableCode code="creationTimestamp" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Creation timestamp in3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>An optional description of this resource. Provide this property when you create the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="grpcHealthCheck" /></td>
    <td><code>object</code></td>
    <td> (id: GRPCHealthCheck)</td>
</tr>
<tr>
    <td><CopyableCode code="grpcTlsHealthCheck" /></td>
    <td><code>object</code></td>
    <td> (id: GRPCTLSHealthCheck)</td>
</tr>
<tr>
    <td><CopyableCode code="healthyThreshold" /></td>
    <td><code>integer (int32)</code></td>
    <td>A so-far unhealthy instance will be marked healthy after this many consecutive successes. The default value is 2.</td>
</tr>
<tr>
    <td><CopyableCode code="http2HealthCheck" /></td>
    <td><code>object</code></td>
    <td> (id: HTTP2HealthCheck)</td>
</tr>
<tr>
    <td><CopyableCode code="httpHealthCheck" /></td>
    <td><code>object</code></td>
    <td> (id: HTTPHealthCheck)</td>
</tr>
<tr>
    <td><CopyableCode code="httpsHealthCheck" /></td>
    <td><code>object</code></td>
    <td> (id: HTTPSHealthCheck)</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. Type of the resource. (default: compute#healthCheck)</td>
</tr>
<tr>
    <td><CopyableCode code="logConfig" /></td>
    <td><code>object</code></td>
    <td>Configure logging on this health check. (id: HealthCheckLogConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Region where the health check resides.  Not applicable to global health checks.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceRegions" /></td>
    <td><code>array</code></td>
    <td>The list of cloud regions from which health checks are performed. If any regions are specified, then exactly 3 regions should be specified. The region names must be valid names of Google Cloud regions. This can only be set for global health check. If this list is non-empty, then there are restrictions on what other health check fields are supported and what other resources can use this health check:        - SSL, HTTP2, GRPC, and GRPC_WITH_TLS protocols are not supported.    - The TCP request field is not supported.    - The proxyHeader field for HTTP, HTTPS, and TCP is not    supported.    - The checkIntervalSec field must be at least 30.    - The health check cannot be used with BackendService nor with managed    instance group auto-healing.</td>
</tr>
<tr>
    <td><CopyableCode code="sslHealthCheck" /></td>
    <td><code>object</code></td>
    <td> (id: SSLHealthCheck)</td>
</tr>
<tr>
    <td><CopyableCode code="tcpHealthCheck" /></td>
    <td><code>object</code></td>
    <td> (id: TCPHealthCheck)</td>
</tr>
<tr>
    <td><CopyableCode code="timeoutSec" /></td>
    <td><code>integer (int32)</code></td>
    <td>How long (in seconds) to wait before claiming failure. The default value is 5 seconds. It is invalid for timeoutSec to have greater value than checkIntervalSec.</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Specifies the type of the healthCheck, either TCP,SSL, HTTP, HTTPS,HTTP2, GRPC or GRPC_WITH_TLS. Exactly one of the protocol-specific health check fields must be specified, which must match type field. (GRPC, GRPC_WITH_TLS, HTTP, HTTP2, HTTPS, INVALID, SSL, TCP)</td>
</tr>
<tr>
    <td><CopyableCode code="unhealthyThreshold" /></td>
    <td><code>integer (int32)</code></td>
    <td>A so-far healthy instance will be marked unhealthy after this many consecutive failures. The default value is 2.</td>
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
    <td>[Output Only] The unique identifier for the resource. This identifier is defined by the server.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Name of the resource. Provided by the client when the resource is created. The name must be 1-63 characters long, and comply withRFC1035. For example, a name that is 1-63 characters long, matches the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?`, and otherwise complies with RFC1035. This regular expression describes a name where the first character is a lowercase letter, and all following characters are a dash, lowercase letter, or digit, except the last character, which isn't a dash. (pattern: <code>&#91;a-z&#93;(?:&#91;-a-z0-9&#93;&#123;0,61&#125;&#91;a-z0-9&#93;)?</code>)</td>
</tr>
<tr>
    <td><CopyableCode code="checkIntervalSec" /></td>
    <td><code>integer (int32)</code></td>
    <td>How often (in seconds) to send a health check. The default value is 5 seconds.</td>
</tr>
<tr>
    <td><CopyableCode code="creationTimestamp" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Creation timestamp in3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>An optional description of this resource. Provide this property when you create the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="grpcHealthCheck" /></td>
    <td><code>object</code></td>
    <td> (id: GRPCHealthCheck)</td>
</tr>
<tr>
    <td><CopyableCode code="grpcTlsHealthCheck" /></td>
    <td><code>object</code></td>
    <td> (id: GRPCTLSHealthCheck)</td>
</tr>
<tr>
    <td><CopyableCode code="healthyThreshold" /></td>
    <td><code>integer (int32)</code></td>
    <td>A so-far unhealthy instance will be marked healthy after this many consecutive successes. The default value is 2.</td>
</tr>
<tr>
    <td><CopyableCode code="http2HealthCheck" /></td>
    <td><code>object</code></td>
    <td> (id: HTTP2HealthCheck)</td>
</tr>
<tr>
    <td><CopyableCode code="httpHealthCheck" /></td>
    <td><code>object</code></td>
    <td> (id: HTTPHealthCheck)</td>
</tr>
<tr>
    <td><CopyableCode code="httpsHealthCheck" /></td>
    <td><code>object</code></td>
    <td> (id: HTTPSHealthCheck)</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. Type of the resource. (default: compute#healthCheck)</td>
</tr>
<tr>
    <td><CopyableCode code="logConfig" /></td>
    <td><code>object</code></td>
    <td>Configure logging on this health check. (id: HealthCheckLogConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Region where the health check resides.  Not applicable to global health checks.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceRegions" /></td>
    <td><code>array</code></td>
    <td>The list of cloud regions from which health checks are performed. If any regions are specified, then exactly 3 regions should be specified. The region names must be valid names of Google Cloud regions. This can only be set for global health check. If this list is non-empty, then there are restrictions on what other health check fields are supported and what other resources can use this health check:        - SSL, HTTP2, GRPC, and GRPC_WITH_TLS protocols are not supported.    - The TCP request field is not supported.    - The proxyHeader field for HTTP, HTTPS, and TCP is not    supported.    - The checkIntervalSec field must be at least 30.    - The health check cannot be used with BackendService nor with managed    instance group auto-healing.</td>
</tr>
<tr>
    <td><CopyableCode code="sslHealthCheck" /></td>
    <td><code>object</code></td>
    <td> (id: SSLHealthCheck)</td>
</tr>
<tr>
    <td><CopyableCode code="tcpHealthCheck" /></td>
    <td><code>object</code></td>
    <td> (id: TCPHealthCheck)</td>
</tr>
<tr>
    <td><CopyableCode code="timeoutSec" /></td>
    <td><code>integer (int32)</code></td>
    <td>How long (in seconds) to wait before claiming failure. The default value is 5 seconds. It is invalid for timeoutSec to have greater value than checkIntervalSec.</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Specifies the type of the healthCheck, either TCP,SSL, HTTP, HTTPS,HTTP2, GRPC or GRPC_WITH_TLS. Exactly one of the protocol-specific health check fields must be specified, which must match type field. (GRPC, GRPC_WITH_TLS, HTTP, HTTP2, HTTPS, INVALID, SSL, TCP)</td>
</tr>
<tr>
    <td><CopyableCode code="unhealthyThreshold" /></td>
    <td><code>integer (int32)</code></td>
    <td>A so-far healthy instance will be marked unhealthy after this many consecutive failures. The default value is 2.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="region_health_checks_list">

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
    <td>A list of HealthCheck resources.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. Type of resource. (default: compute#healthCheckList)</td>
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
    <td>[Output Only] The unique identifier for the resource. This identifier is defined by the server.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Name of the resource. Provided by the client when the resource is created. The name must be 1-63 characters long, and comply withRFC1035. For example, a name that is 1-63 characters long, matches the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?`, and otherwise complies with RFC1035. This regular expression describes a name where the first character is a lowercase letter, and all following characters are a dash, lowercase letter, or digit, except the last character, which isn't a dash. (pattern: <code>&#91;a-z&#93;(?:&#91;-a-z0-9&#93;&#123;0,61&#125;&#91;a-z0-9&#93;)?</code>)</td>
</tr>
<tr>
    <td><CopyableCode code="checkIntervalSec" /></td>
    <td><code>integer (int32)</code></td>
    <td>How often (in seconds) to send a health check. The default value is 5 seconds.</td>
</tr>
<tr>
    <td><CopyableCode code="creationTimestamp" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Creation timestamp in3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>An optional description of this resource. Provide this property when you create the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="grpcHealthCheck" /></td>
    <td><code>object</code></td>
    <td> (id: GRPCHealthCheck)</td>
</tr>
<tr>
    <td><CopyableCode code="grpcTlsHealthCheck" /></td>
    <td><code>object</code></td>
    <td> (id: GRPCTLSHealthCheck)</td>
</tr>
<tr>
    <td><CopyableCode code="healthyThreshold" /></td>
    <td><code>integer (int32)</code></td>
    <td>A so-far unhealthy instance will be marked healthy after this many consecutive successes. The default value is 2.</td>
</tr>
<tr>
    <td><CopyableCode code="http2HealthCheck" /></td>
    <td><code>object</code></td>
    <td> (id: HTTP2HealthCheck)</td>
</tr>
<tr>
    <td><CopyableCode code="httpHealthCheck" /></td>
    <td><code>object</code></td>
    <td> (id: HTTPHealthCheck)</td>
</tr>
<tr>
    <td><CopyableCode code="httpsHealthCheck" /></td>
    <td><code>object</code></td>
    <td> (id: HTTPSHealthCheck)</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. Type of the resource. (default: compute#healthCheck)</td>
</tr>
<tr>
    <td><CopyableCode code="logConfig" /></td>
    <td><code>object</code></td>
    <td>Configure logging on this health check. (id: HealthCheckLogConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Region where the health check resides.  Not applicable to global health checks.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceRegions" /></td>
    <td><code>array</code></td>
    <td>The list of cloud regions from which health checks are performed. If any regions are specified, then exactly 3 regions should be specified. The region names must be valid names of Google Cloud regions. This can only be set for global health check. If this list is non-empty, then there are restrictions on what other health check fields are supported and what other resources can use this health check:        - SSL, HTTP2, GRPC, and GRPC_WITH_TLS protocols are not supported.    - The TCP request field is not supported.    - The proxyHeader field for HTTP, HTTPS, and TCP is not    supported.    - The checkIntervalSec field must be at least 30.    - The health check cannot be used with BackendService nor with managed    instance group auto-healing.</td>
</tr>
<tr>
    <td><CopyableCode code="sslHealthCheck" /></td>
    <td><code>object</code></td>
    <td> (id: SSLHealthCheck)</td>
</tr>
<tr>
    <td><CopyableCode code="tcpHealthCheck" /></td>
    <td><code>object</code></td>
    <td> (id: TCPHealthCheck)</td>
</tr>
<tr>
    <td><CopyableCode code="timeoutSec" /></td>
    <td><code>integer (int32)</code></td>
    <td>How long (in seconds) to wait before claiming failure. The default value is 5 seconds. It is invalid for timeoutSec to have greater value than checkIntervalSec.</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Specifies the type of the healthCheck, either TCP,SSL, HTTP, HTTPS,HTTP2, GRPC or GRPC_WITH_TLS. Exactly one of the protocol-specific health check fields must be specified, which must match type field. (GRPC, GRPC_WITH_TLS, HTTP, HTTP2, HTTPS, INVALID, SSL, TCP)</td>
</tr>
<tr>
    <td><CopyableCode code="unhealthyThreshold" /></td>
    <td><code>integer (int32)</code></td>
    <td>A so-far healthy instance will be marked unhealthy after this many consecutive failures. The default value is 2.</td>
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
    <td><a href="#region_health_checks_get"><CopyableCode code="region_health_checks_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-health_check"><code>health_check</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Returns the specified HealthCheck resource.</td>
</tr>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-health_check"><code>health_check</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Returns the specified HealthCheck resource.</td>
</tr>
<tr>
    <td><a href="#region_health_checks_list"><CopyableCode code="region_health_checks_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a></td>
    <td>Retrieves the list of HealthCheck resources available to the specified<br />project.</td>
</tr>
<tr>
    <td><a href="#aggregated_list"><CopyableCode code="aggregated_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-include_all_scopes"><code>include_all_scopes</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a>, <a href="#parameter-service_project_number"><code>service_project_number</code></a></td>
    <td>Retrieves the list of all HealthCheck resources, regional and global,<br />available to the specified project.<br /><br />To prevent failure, Google recommends that you set the<br />`returnPartialSuccess` parameter to `true`.</td>
</tr>
<tr>
    <td><a href="#region_health_checks_insert"><CopyableCode code="region_health_checks_insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a HealthCheck resource in the specified project using the data<br />included in the request.</td>
</tr>
<tr>
    <td><a href="#insert"><CopyableCode code="insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a HealthCheck resource in the specified project using the data<br />included in the request.</td>
</tr>
<tr>
    <td><a href="#region_health_checks_patch"><CopyableCode code="region_health_checks_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-health_check"><code>health_check</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Updates a HealthCheck resource in the specified project using the data<br />included in the request. This method supportsPATCH<br />semantics and uses theJSON merge<br />patch format and processing rules.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-health_check"><code>health_check</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Updates a HealthCheck resource in the specified project using the data<br />included in the request. This method supportsPATCH<br />semantics and uses theJSON merge<br />patch format and processing rules.</td>
</tr>
<tr>
    <td><a href="#region_health_checks_update"><CopyableCode code="region_health_checks_update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-health_check"><code>health_check</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Updates a HealthCheck resource in the specified project using the data<br />included in the request.</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-health_check"><code>health_check</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Updates a HealthCheck resource in the specified project using the data<br />included in the request.</td>
</tr>
<tr>
    <td><a href="#region_health_checks_delete"><CopyableCode code="region_health_checks_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-health_check"><code>health_check</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes the specified HealthCheck resource.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-health_check"><code>health_check</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes the specified HealthCheck resource.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-maxResults"><code>maxResults</code></a>, <a href="#parameter-orderBy"><code>orderBy</code></a>, <a href="#parameter-pageToken"><code>pageToken</code></a>, <a href="#parameter-returnPartialSuccess"><code>returnPartialSuccess</code></a></td>
    <td>Retrieves the list of HealthCheck resources available to the specified<br />project.</td>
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
<tr id="parameter-health_check">
    <td><CopyableCode code="health_check" /></td>
    <td><code>string</code></td>
    <td> (wire: healthCheck)</td>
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
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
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
    defaultValue="region_health_checks_get"
    values={[
        { label: 'region_health_checks_get', value: 'region_health_checks_get' },
        { label: 'get', value: 'get' },
        { label: 'region_health_checks_list', value: 'region_health_checks_list' },
        { label: 'aggregated_list', value: 'aggregated_list' }
    ]}
>
<TabItem value="region_health_checks_get">

Returns the specified HealthCheck resource.

```sql
SELECT
id,
name,
checkIntervalSec,
creationTimestamp,
description,
grpcHealthCheck,
grpcTlsHealthCheck,
healthyThreshold,
http2HealthCheck,
httpHealthCheck,
httpsHealthCheck,
kind,
logConfig,
region,
selfLink,
sourceRegions,
sslHealthCheck,
tcpHealthCheck,
timeoutSec,
type,
unhealthyThreshold
FROM google.compute.health_checks
WHERE region = '{{ region }}' -- required
AND health_check = '{{ health_check }}' -- required
AND project = '{{ project }}' -- required
;
```
</TabItem>
<TabItem value="get">

Returns the specified HealthCheck resource.

```sql
SELECT
id,
name,
checkIntervalSec,
creationTimestamp,
description,
grpcHealthCheck,
grpcTlsHealthCheck,
healthyThreshold,
http2HealthCheck,
httpHealthCheck,
httpsHealthCheck,
kind,
logConfig,
region,
selfLink,
sourceRegions,
sslHealthCheck,
tcpHealthCheck,
timeoutSec,
type,
unhealthyThreshold
FROM google.compute.health_checks
WHERE health_check = '{{ health_check }}' -- required
AND project = '{{ project }}' -- required
;
```
</TabItem>
<TabItem value="region_health_checks_list">

Retrieves the list of HealthCheck resources available to the specified<br />project.

```sql
SELECT
id,
items,
kind,
nextPageToken,
selfLink,
warning
FROM google.compute.health_checks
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
<TabItem value="aggregated_list">

Retrieves the list of all HealthCheck resources, regional and global,<br />available to the specified project.<br /><br />To prevent failure, Google recommends that you set the<br />`returnPartialSuccess` parameter to `true`.

```sql
SELECT
id,
name,
checkIntervalSec,
creationTimestamp,
description,
grpcHealthCheck,
grpcTlsHealthCheck,
healthyThreshold,
http2HealthCheck,
httpHealthCheck,
httpsHealthCheck,
kind,
logConfig,
region,
selfLink,
sourceRegions,
sslHealthCheck,
tcpHealthCheck,
timeoutSec,
type,
unhealthyThreshold
FROM google.compute.health_checks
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
    defaultValue="region_health_checks_insert"
    values={[
        { label: 'region_health_checks_insert', value: 'region_health_checks_insert' },
        { label: 'insert', value: 'insert' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="region_health_checks_insert">

Creates a HealthCheck resource in the specified project using the data<br />included in the request.

```sql
INSERT INTO google.compute.health_checks (
data__checkIntervalSec,
data__description,
data__grpcHealthCheck,
data__grpcTlsHealthCheck,
data__healthyThreshold,
data__http2HealthCheck,
data__httpHealthCheck,
data__httpsHealthCheck,
data__id,
data__logConfig,
data__name,
data__selfLink,
data__sourceRegions,
data__sslHealthCheck,
data__tcpHealthCheck,
data__timeoutSec,
data__type,
data__unhealthyThreshold,
region,
project,
request_id
)
SELECT 
{{ checkIntervalSec }},
'{{ description }}',
'{{ grpcHealthCheck }}',
'{{ grpcTlsHealthCheck }}',
{{ healthyThreshold }},
'{{ http2HealthCheck }}',
'{{ httpHealthCheck }}',
'{{ httpsHealthCheck }}',
'{{ id }}',
'{{ logConfig }}',
'{{ name }}',
'{{ selfLink }}',
'{{ sourceRegions }}',
'{{ sslHealthCheck }}',
'{{ tcpHealthCheck }}',
{{ timeoutSec }},
'{{ type }}',
{{ unhealthyThreshold }},
'{{ region }}',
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
<TabItem value="insert">

Creates a HealthCheck resource in the specified project using the data<br />included in the request.

```sql
INSERT INTO google.compute.health_checks (
data__checkIntervalSec,
data__description,
data__grpcHealthCheck,
data__grpcTlsHealthCheck,
data__healthyThreshold,
data__http2HealthCheck,
data__httpHealthCheck,
data__httpsHealthCheck,
data__id,
data__logConfig,
data__name,
data__selfLink,
data__sourceRegions,
data__sslHealthCheck,
data__tcpHealthCheck,
data__timeoutSec,
data__type,
data__unhealthyThreshold,
project,
request_id
)
SELECT 
{{ checkIntervalSec }},
'{{ description }}',
'{{ grpcHealthCheck }}',
'{{ grpcTlsHealthCheck }}',
{{ healthyThreshold }},
'{{ http2HealthCheck }}',
'{{ httpHealthCheck }}',
'{{ httpsHealthCheck }}',
'{{ id }}',
'{{ logConfig }}',
'{{ name }}',
'{{ selfLink }}',
'{{ sourceRegions }}',
'{{ sslHealthCheck }}',
'{{ tcpHealthCheck }}',
{{ timeoutSec }},
'{{ type }}',
{{ unhealthyThreshold }},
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
- name: health_checks
  props:
    - name: region
      value: "{{ region }}"
      description: Required parameter for the health_checks resource.
    - name: project
      value: "{{ project }}"
      description: Required parameter for the health_checks resource.
    - name: checkIntervalSec
      value: {{ checkIntervalSec }}
      description: |
        How often (in seconds) to send a health check. The default value is 5
        seconds.
    - name: description
      value: "{{ description }}"
      description: |
        An optional description of this resource. Provide this property when you
        create the resource.
    - name: grpcHealthCheck
      value:
        grpcServiceName: "{{ grpcServiceName }}"
        port: {{ port }}
        portName: "{{ portName }}"
        portSpecification: "{{ portSpecification }}"
    - name: grpcTlsHealthCheck
      value:
        grpcServiceName: "{{ grpcServiceName }}"
        port: {{ port }}
        portSpecification: "{{ portSpecification }}"
    - name: healthyThreshold
      value: {{ healthyThreshold }}
      description: |
        A so-far unhealthy instance will be marked healthy after this
        many consecutive successes. The default value is 2.
    - name: http2HealthCheck
      value:
        host: "{{ host }}"
        port: {{ port }}
        portName: "{{ portName }}"
        portSpecification: "{{ portSpecification }}"
        proxyHeader: "{{ proxyHeader }}"
        requestPath: "{{ requestPath }}"
        response: "{{ response }}"
    - name: httpHealthCheck
      value:
        host: "{{ host }}"
        port: {{ port }}
        portName: "{{ portName }}"
        portSpecification: "{{ portSpecification }}"
        proxyHeader: "{{ proxyHeader }}"
        requestPath: "{{ requestPath }}"
        response: "{{ response }}"
    - name: httpsHealthCheck
      value:
        host: "{{ host }}"
        port: {{ port }}
        portName: "{{ portName }}"
        portSpecification: "{{ portSpecification }}"
        proxyHeader: "{{ proxyHeader }}"
        requestPath: "{{ requestPath }}"
        response: "{{ response }}"
    - name: id
      value: "{{ id }}"
      description: |
        [Output Only] The unique identifier for the resource. This identifier is
        defined by the server.
    - name: logConfig
      description: |
        Configure logging on this health check.
      value:
        enable: {{ enable }}
    - name: name
      value: "{{ name }}"
      description: |
        Name of the resource. Provided by the client when the resource is created.
        The name must be 1-63 characters long, and comply withRFC1035.
        For example, a name that is 1-63 characters long, matches the regular
        expression \`[a-z]([-a-z0-9]*[a-z0-9])?\`, and otherwise complies with
        RFC1035. This regular expression describes a name where the first
        character is a lowercase letter, and all following characters are a dash,
        lowercase letter, or digit, except the last character, which isn't a dash.
    - name: selfLink
      value: "{{ selfLink }}"
      description: |
        [Output Only] Server-defined URL for the resource.
    - name: sourceRegions
      value:
        - "{{ sourceRegions }}"
      description: |
        The list of cloud regions from which health checks are performed. If any
        regions are specified, then exactly 3 regions should be specified. The
        region names must be valid names of Google Cloud regions.
        This can only be set for global health check.
        If this list is non-empty, then there are restrictions
        on what other health check fields are supported and what other resources
        can use this health check:
        - SSL, HTTP2, GRPC, and GRPC_WITH_TLS protocols are not supported.
        - The TCP request field is not supported.
        - The proxyHeader field for HTTP, HTTPS, and TCP is not
        supported.
        - The checkIntervalSec field must be at least 30.
        - The health check cannot be used with BackendService nor with managed
        instance group auto-healing.
    - name: sslHealthCheck
      value:
        port: {{ port }}
        portName: "{{ portName }}"
        portSpecification: "{{ portSpecification }}"
        proxyHeader: "{{ proxyHeader }}"
        request: "{{ request }}"
        response: "{{ response }}"
    - name: tcpHealthCheck
      value:
        port: {{ port }}
        portName: "{{ portName }}"
        portSpecification: "{{ portSpecification }}"
        proxyHeader: "{{ proxyHeader }}"
        request: "{{ request }}"
        response: "{{ response }}"
    - name: timeoutSec
      value: {{ timeoutSec }}
      description: |
        How long (in seconds) to wait before claiming failure. The default value is
        5 seconds. It is invalid for timeoutSec to have greater
        value than checkIntervalSec.
    - name: type
      value: "{{ type }}"
      description: |
        Specifies the type of the healthCheck, either TCP,SSL, HTTP, HTTPS,HTTP2, GRPC or GRPC_WITH_TLS.
        Exactly one of the protocol-specific health check fields must be specified,
        which must match type field.
      valid_values: ['GRPC', 'GRPC_WITH_TLS', 'HTTP', 'HTTP2', 'HTTPS', 'INVALID', 'SSL', 'TCP']
    - name: unhealthyThreshold
      value: {{ unhealthyThreshold }}
      description: |
        A so-far healthy instance will be marked unhealthy after this many
        consecutive failures. The default value is 2.
    - name: request_id
      value: "{{ request_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="region_health_checks_patch"
    values={[
        { label: 'region_health_checks_patch', value: 'region_health_checks_patch' },
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="region_health_checks_patch">

Updates a HealthCheck resource in the specified project using the data<br />included in the request. This method supportsPATCH<br />semantics and uses theJSON merge<br />patch format and processing rules.

```sql
UPDATE google.compute.health_checks
SET 
data__checkIntervalSec = {{ checkIntervalSec }},
data__description = '{{ description }}',
data__grpcHealthCheck = '{{ grpcHealthCheck }}',
data__grpcTlsHealthCheck = '{{ grpcTlsHealthCheck }}',
data__healthyThreshold = {{ healthyThreshold }},
data__http2HealthCheck = '{{ http2HealthCheck }}',
data__httpHealthCheck = '{{ httpHealthCheck }}',
data__httpsHealthCheck = '{{ httpsHealthCheck }}',
data__id = '{{ id }}',
data__logConfig = '{{ logConfig }}',
data__name = '{{ name }}',
data__selfLink = '{{ selfLink }}',
data__sourceRegions = '{{ sourceRegions }}',
data__sslHealthCheck = '{{ sslHealthCheck }}',
data__tcpHealthCheck = '{{ tcpHealthCheck }}',
data__timeoutSec = {{ timeoutSec }},
data__type = '{{ type }}',
data__unhealthyThreshold = {{ unhealthyThreshold }}
WHERE 
region = '{{ region }}' --required
AND health_check = '{{ health_check }}' --required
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
<TabItem value="patch">

Updates a HealthCheck resource in the specified project using the data<br />included in the request. This method supportsPATCH<br />semantics and uses theJSON merge<br />patch format and processing rules.

```sql
UPDATE google.compute.health_checks
SET 
data__checkIntervalSec = {{ checkIntervalSec }},
data__description = '{{ description }}',
data__grpcHealthCheck = '{{ grpcHealthCheck }}',
data__grpcTlsHealthCheck = '{{ grpcTlsHealthCheck }}',
data__healthyThreshold = {{ healthyThreshold }},
data__http2HealthCheck = '{{ http2HealthCheck }}',
data__httpHealthCheck = '{{ httpHealthCheck }}',
data__httpsHealthCheck = '{{ httpsHealthCheck }}',
data__id = '{{ id }}',
data__logConfig = '{{ logConfig }}',
data__name = '{{ name }}',
data__selfLink = '{{ selfLink }}',
data__sourceRegions = '{{ sourceRegions }}',
data__sslHealthCheck = '{{ sslHealthCheck }}',
data__tcpHealthCheck = '{{ tcpHealthCheck }}',
data__timeoutSec = {{ timeoutSec }},
data__type = '{{ type }}',
data__unhealthyThreshold = {{ unhealthyThreshold }}
WHERE 
health_check = '{{ health_check }}' --required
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


## `REPLACE` examples

<Tabs
    defaultValue="region_health_checks_update"
    values={[
        { label: 'region_health_checks_update', value: 'region_health_checks_update' },
        { label: 'update', value: 'update' }
    ]}
>
<TabItem value="region_health_checks_update">

Updates a HealthCheck resource in the specified project using the data<br />included in the request.

```sql
REPLACE google.compute.health_checks
SET 
data__checkIntervalSec = {{ checkIntervalSec }},
data__description = '{{ description }}',
data__grpcHealthCheck = '{{ grpcHealthCheck }}',
data__grpcTlsHealthCheck = '{{ grpcTlsHealthCheck }}',
data__healthyThreshold = {{ healthyThreshold }},
data__http2HealthCheck = '{{ http2HealthCheck }}',
data__httpHealthCheck = '{{ httpHealthCheck }}',
data__httpsHealthCheck = '{{ httpsHealthCheck }}',
data__id = '{{ id }}',
data__logConfig = '{{ logConfig }}',
data__name = '{{ name }}',
data__selfLink = '{{ selfLink }}',
data__sourceRegions = '{{ sourceRegions }}',
data__sslHealthCheck = '{{ sslHealthCheck }}',
data__tcpHealthCheck = '{{ tcpHealthCheck }}',
data__timeoutSec = {{ timeoutSec }},
data__type = '{{ type }}',
data__unhealthyThreshold = {{ unhealthyThreshold }}
WHERE 
region = '{{ region }}' --required
AND health_check = '{{ health_check }}' --required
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
<TabItem value="update">

Updates a HealthCheck resource in the specified project using the data<br />included in the request.

```sql
REPLACE google.compute.health_checks
SET 
data__checkIntervalSec = {{ checkIntervalSec }},
data__description = '{{ description }}',
data__grpcHealthCheck = '{{ grpcHealthCheck }}',
data__grpcTlsHealthCheck = '{{ grpcTlsHealthCheck }}',
data__healthyThreshold = {{ healthyThreshold }},
data__http2HealthCheck = '{{ http2HealthCheck }}',
data__httpHealthCheck = '{{ httpHealthCheck }}',
data__httpsHealthCheck = '{{ httpsHealthCheck }}',
data__id = '{{ id }}',
data__logConfig = '{{ logConfig }}',
data__name = '{{ name }}',
data__selfLink = '{{ selfLink }}',
data__sourceRegions = '{{ sourceRegions }}',
data__sslHealthCheck = '{{ sslHealthCheck }}',
data__tcpHealthCheck = '{{ tcpHealthCheck }}',
data__timeoutSec = {{ timeoutSec }},
data__type = '{{ type }}',
data__unhealthyThreshold = {{ unhealthyThreshold }}
WHERE 
health_check = '{{ health_check }}' --required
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
    defaultValue="region_health_checks_delete"
    values={[
        { label: 'region_health_checks_delete', value: 'region_health_checks_delete' },
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="region_health_checks_delete">

Deletes the specified HealthCheck resource.

```sql
DELETE FROM google.compute.health_checks
WHERE region = '{{ region }}' --required
AND health_check = '{{ health_check }}' --required
AND project = '{{ project }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
<TabItem value="delete">

Deletes the specified HealthCheck resource.

```sql
DELETE FROM google.compute.health_checks
WHERE health_check = '{{ health_check }}' --required
AND project = '{{ project }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="list">

Retrieves the list of HealthCheck resources available to the specified<br />project.

```sql
EXEC google.compute.health_checks.list 
@project='{{ project }}' --required, 
@filter='{{ filter }}', 
@maxResults='{{ maxResults }}', 
@orderBy='{{ orderBy }}', 
@pageToken='{{ pageToken }}', 
@returnPartialSuccess={{ returnPartialSuccess }}
;
```
</TabItem>
</Tabs>
