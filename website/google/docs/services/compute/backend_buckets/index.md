--- 
title: backend_buckets
hide_title: false
hide_table_of_contents: false
keywords:
  - backend_buckets
  - compute
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the backend_buckets resource in the google compute service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>backend_buckets</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="backend_buckets" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.compute.backend_buckets" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="region_backend_buckets_get"
    values={[
        { label: 'region_backend_buckets_get', value: 'region_backend_buckets_get' },
        { label: 'get', value: 'get' },
        { label: 'region_backend_buckets_list', value: 'region_backend_buckets_list' },
        { label: 'aggregated_list', value: 'aggregated_list' }
    ]}
>
<TabItem value="region_backend_buckets_get">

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
    <td>[Output Only] Unique identifier for the resource; defined by the server.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Name of the resource. Provided by the client when the resource is created. The name must be 1-63 characters long, and comply withRFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash. (pattern: <code>&#91;a-z&#93;(?:&#91;-a-z0-9&#93;&#123;0,61&#125;&#91;a-z0-9&#93;)?</code>)</td>
</tr>
<tr>
    <td><CopyableCode code="bucketName" /></td>
    <td><code>string</code></td>
    <td>Cloud Storage bucket name.</td>
</tr>
<tr>
    <td><CopyableCode code="cdnPolicy" /></td>
    <td><code>object</code></td>
    <td>Cloud CDN configuration for this BackendBucket. (id: BackendBucketCdnPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="compressionMode" /></td>
    <td><code>string</code></td>
    <td>Compress text responses using Brotli or gzip compression, based on the client's Accept-Encoding header. (AUTOMATIC, DISABLED)</td>
</tr>
<tr>
    <td><CopyableCode code="creationTimestamp" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Creation timestamp inRFC3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="customResponseHeaders" /></td>
    <td><code>array</code></td>
    <td>Headers that the Application Load Balancer should add to proxied responses.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>An optional textual description of the resource; provided by the client when the resource is created.</td>
</tr>
<tr>
    <td><CopyableCode code="edgeSecurityPolicy" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The resource URL for the edge security policy associated with this backend bucket.</td>
</tr>
<tr>
    <td><CopyableCode code="enableCdn" /></td>
    <td><code>boolean</code></td>
    <td>If true, enable Cloud CDN for this BackendBucket.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. Type of the resource. (default: compute#backendBucket)</td>
</tr>
<tr>
    <td><CopyableCode code="loadBalancingScheme" /></td>
    <td><code>string</code></td>
    <td>The value can only be INTERNAL_MANAGED for cross-region internal layer 7 load balancer.  If loadBalancingScheme is not specified, the backend bucket can be used by classic global external load balancers, or global application external load balancers, or both. (EXTERNAL_MANAGED, INTERNAL_MANAGED)</td>
</tr>
<tr>
    <td><CopyableCode code="params" /></td>
    <td><code>object</code></td>
    <td>Input only. [Input Only] Additional params passed with the request, but not persisted as part of resource payload. (id: BackendBucketParams)</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] URL of the region where the regional backend bucket resides. This field is not applicable to global backend buckets. You must specify this field as part of the HTTP request URL. It is not settable as a field in the request body.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="usedBy" /></td>
    <td><code>array</code></td>
    <td>Output only. [Output Only] List of resources referencing that backend bucket.</td>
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
    <td>[Output Only] Unique identifier for the resource; defined by the server.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Name of the resource. Provided by the client when the resource is created. The name must be 1-63 characters long, and comply withRFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash. (pattern: <code>&#91;a-z&#93;(?:&#91;-a-z0-9&#93;&#123;0,61&#125;&#91;a-z0-9&#93;)?</code>)</td>
</tr>
<tr>
    <td><CopyableCode code="bucketName" /></td>
    <td><code>string</code></td>
    <td>Cloud Storage bucket name.</td>
</tr>
<tr>
    <td><CopyableCode code="cdnPolicy" /></td>
    <td><code>object</code></td>
    <td>Cloud CDN configuration for this BackendBucket. (id: BackendBucketCdnPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="compressionMode" /></td>
    <td><code>string</code></td>
    <td>Compress text responses using Brotli or gzip compression, based on the client's Accept-Encoding header. (AUTOMATIC, DISABLED)</td>
</tr>
<tr>
    <td><CopyableCode code="creationTimestamp" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Creation timestamp inRFC3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="customResponseHeaders" /></td>
    <td><code>array</code></td>
    <td>Headers that the Application Load Balancer should add to proxied responses.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>An optional textual description of the resource; provided by the client when the resource is created.</td>
</tr>
<tr>
    <td><CopyableCode code="edgeSecurityPolicy" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The resource URL for the edge security policy associated with this backend bucket.</td>
</tr>
<tr>
    <td><CopyableCode code="enableCdn" /></td>
    <td><code>boolean</code></td>
    <td>If true, enable Cloud CDN for this BackendBucket.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. Type of the resource. (default: compute#backendBucket)</td>
</tr>
<tr>
    <td><CopyableCode code="loadBalancingScheme" /></td>
    <td><code>string</code></td>
    <td>The value can only be INTERNAL_MANAGED for cross-region internal layer 7 load balancer.  If loadBalancingScheme is not specified, the backend bucket can be used by classic global external load balancers, or global application external load balancers, or both. (EXTERNAL_MANAGED, INTERNAL_MANAGED)</td>
</tr>
<tr>
    <td><CopyableCode code="params" /></td>
    <td><code>object</code></td>
    <td>Input only. [Input Only] Additional params passed with the request, but not persisted as part of resource payload. (id: BackendBucketParams)</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] URL of the region where the regional backend bucket resides. This field is not applicable to global backend buckets. You must specify this field as part of the HTTP request URL. It is not settable as a field in the request body.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="usedBy" /></td>
    <td><code>array</code></td>
    <td>Output only. [Output Only] List of resources referencing that backend bucket.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="region_backend_buckets_list">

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
    <td>A list of BackendBucket resources.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. Type of resource. (default: compute#backendBucketList)</td>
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
    <td>[Output Only] Unique identifier for the resource; defined by the server.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Name of the resource. Provided by the client when the resource is created. The name must be 1-63 characters long, and comply withRFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash. (pattern: <code>&#91;a-z&#93;(?:&#91;-a-z0-9&#93;&#123;0,61&#125;&#91;a-z0-9&#93;)?</code>)</td>
</tr>
<tr>
    <td><CopyableCode code="bucketName" /></td>
    <td><code>string</code></td>
    <td>Cloud Storage bucket name.</td>
</tr>
<tr>
    <td><CopyableCode code="cdnPolicy" /></td>
    <td><code>object</code></td>
    <td>Cloud CDN configuration for this BackendBucket. (id: BackendBucketCdnPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="compressionMode" /></td>
    <td><code>string</code></td>
    <td>Compress text responses using Brotli or gzip compression, based on the client's Accept-Encoding header. (AUTOMATIC, DISABLED)</td>
</tr>
<tr>
    <td><CopyableCode code="creationTimestamp" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Creation timestamp inRFC3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="customResponseHeaders" /></td>
    <td><code>array</code></td>
    <td>Headers that the Application Load Balancer should add to proxied responses.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>An optional textual description of the resource; provided by the client when the resource is created.</td>
</tr>
<tr>
    <td><CopyableCode code="edgeSecurityPolicy" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The resource URL for the edge security policy associated with this backend bucket.</td>
</tr>
<tr>
    <td><CopyableCode code="enableCdn" /></td>
    <td><code>boolean</code></td>
    <td>If true, enable Cloud CDN for this BackendBucket.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. Type of the resource. (default: compute#backendBucket)</td>
</tr>
<tr>
    <td><CopyableCode code="loadBalancingScheme" /></td>
    <td><code>string</code></td>
    <td>The value can only be INTERNAL_MANAGED for cross-region internal layer 7 load balancer.  If loadBalancingScheme is not specified, the backend bucket can be used by classic global external load balancers, or global application external load balancers, or both. (EXTERNAL_MANAGED, INTERNAL_MANAGED)</td>
</tr>
<tr>
    <td><CopyableCode code="params" /></td>
    <td><code>object</code></td>
    <td>Input only. [Input Only] Additional params passed with the request, but not persisted as part of resource payload. (id: BackendBucketParams)</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] URL of the region where the regional backend bucket resides. This field is not applicable to global backend buckets. You must specify this field as part of the HTTP request URL. It is not settable as a field in the request body.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="usedBy" /></td>
    <td><code>array</code></td>
    <td>Output only. [Output Only] List of resources referencing that backend bucket.</td>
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
    <td><a href="#region_backend_buckets_get"><CopyableCode code="region_backend_buckets_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-backend_bucket"><code>backend_bucket</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Returns the specified regional BackendBucket resource.</td>
</tr>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-backend_bucket"><code>backend_bucket</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Returns the specified BackendBucket resource.</td>
</tr>
<tr>
    <td><a href="#region_backend_buckets_list"><CopyableCode code="region_backend_buckets_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a></td>
    <td>Retrieves the list of BackendBucket resources available to the specified<br />project in the given region.</td>
</tr>
<tr>
    <td><a href="#aggregated_list"><CopyableCode code="aggregated_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-include_all_scopes"><code>include_all_scopes</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a>, <a href="#parameter-service_project_number"><code>service_project_number</code></a></td>
    <td>Retrieves the list of all BackendBucket resources, regional and global,<br />available to the specified project.<br /><br />To prevent failure, it is recommended that you set the<br />`returnPartialSuccess` parameter to `true`.</td>
</tr>
<tr>
    <td><a href="#region_backend_buckets_insert"><CopyableCode code="region_backend_buckets_insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a RegionBackendBucket in the specified project in the given scope<br />using the parameters that are included in the request.</td>
</tr>
<tr>
    <td><a href="#insert"><CopyableCode code="insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a BackendBucket resource in the specified project using<br />the data included in the request.</td>
</tr>
<tr>
    <td><a href="#region_backend_buckets_patch"><CopyableCode code="region_backend_buckets_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-backend_bucket"><code>backend_bucket</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Updates the specified  BackendBucket resource with the data included in the<br />request. This method supportsPATCH<br />semantics and uses theJSON merge<br />patch format and processing rules.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-backend_bucket"><code>backend_bucket</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Updates the specified BackendBucket resource with the data included in the<br />request. This method supportsPATCH<br />semantics and uses theJSON merge<br />patch format and processing rules.</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-backend_bucket"><code>backend_bucket</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Updates the specified BackendBucket resource with the data included in the<br />request.</td>
</tr>
<tr>
    <td><a href="#region_backend_buckets_delete"><CopyableCode code="region_backend_buckets_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-backend_bucket"><code>backend_bucket</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes the specified regional BackendBucket resource.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-backend_bucket"><code>backend_bucket</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes the specified BackendBucket resource.</td>
</tr>
<tr>
    <td><a href="#add_signed_url_key"><CopyableCode code="add_signed_url_key" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-backendBucket"><code>backendBucket</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-requestId"><code>requestId</code></a></td>
    <td>Adds a key for validating requests with signed URLs for this backend<br />bucket.</td>
</tr>
<tr>
    <td><a href="#delete_signed_url_key"><CopyableCode code="delete_signed_url_key" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-backendBucket"><code>backendBucket</code></a>, <a href="#parameter-keyName"><code>keyName</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-requestId"><code>requestId</code></a></td>
    <td>Deletes a key for validating requests with signed URLs for this backend<br />bucket.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-maxResults"><code>maxResults</code></a>, <a href="#parameter-orderBy"><code>orderBy</code></a>, <a href="#parameter-pageToken"><code>pageToken</code></a>, <a href="#parameter-returnPartialSuccess"><code>returnPartialSuccess</code></a></td>
    <td>Retrieves the list of BackendBucket resources available to the specified<br />project.</td>
</tr>
<tr>
    <td><a href="#set_edge_security_policy"><CopyableCode code="set_edge_security_policy" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-backendBucket"><code>backendBucket</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-requestId"><code>requestId</code></a></td>
    <td>Sets the edge security policy for the specified backend bucket.</td>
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
<tr id="parameter-backendBucket">
    <td><CopyableCode code="backendBucket" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-backend_bucket">
    <td><CopyableCode code="backend_bucket" /></td>
    <td><code>string</code></td>
    <td> (wire: backendBucket)</td>
</tr>
<tr id="parameter-keyName">
    <td><CopyableCode code="keyName" /></td>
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
    defaultValue="region_backend_buckets_get"
    values={[
        { label: 'region_backend_buckets_get', value: 'region_backend_buckets_get' },
        { label: 'get', value: 'get' },
        { label: 'region_backend_buckets_list', value: 'region_backend_buckets_list' },
        { label: 'aggregated_list', value: 'aggregated_list' }
    ]}
>
<TabItem value="region_backend_buckets_get">

Returns the specified regional BackendBucket resource.

```sql
SELECT
id,
name,
bucketName,
cdnPolicy,
compressionMode,
creationTimestamp,
customResponseHeaders,
description,
edgeSecurityPolicy,
enableCdn,
kind,
loadBalancingScheme,
params,
region,
selfLink,
usedBy
FROM google.compute.backend_buckets
WHERE region = '{{ region }}' -- required
AND backend_bucket = '{{ backend_bucket }}' -- required
AND project = '{{ project }}' -- required
;
```
</TabItem>
<TabItem value="get">

Returns the specified BackendBucket resource.

```sql
SELECT
id,
name,
bucketName,
cdnPolicy,
compressionMode,
creationTimestamp,
customResponseHeaders,
description,
edgeSecurityPolicy,
enableCdn,
kind,
loadBalancingScheme,
params,
region,
selfLink,
usedBy
FROM google.compute.backend_buckets
WHERE backend_bucket = '{{ backend_bucket }}' -- required
AND project = '{{ project }}' -- required
;
```
</TabItem>
<TabItem value="region_backend_buckets_list">

Retrieves the list of BackendBucket resources available to the specified<br />project in the given region.

```sql
SELECT
id,
items,
kind,
nextPageToken,
selfLink,
warning
FROM google.compute.backend_buckets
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

Retrieves the list of all BackendBucket resources, regional and global,<br />available to the specified project.<br /><br />To prevent failure, it is recommended that you set the<br />`returnPartialSuccess` parameter to `true`.

```sql
SELECT
id,
name,
bucketName,
cdnPolicy,
compressionMode,
creationTimestamp,
customResponseHeaders,
description,
edgeSecurityPolicy,
enableCdn,
kind,
loadBalancingScheme,
params,
region,
selfLink,
usedBy
FROM google.compute.backend_buckets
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
    defaultValue="region_backend_buckets_insert"
    values={[
        { label: 'region_backend_buckets_insert', value: 'region_backend_buckets_insert' },
        { label: 'insert', value: 'insert' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="region_backend_buckets_insert">

Creates a RegionBackendBucket in the specified project in the given scope<br />using the parameters that are included in the request.

```sql
INSERT INTO google.compute.backend_buckets (
data__bucketName,
data__cdnPolicy,
data__compressionMode,
data__creationTimestamp,
data__customResponseHeaders,
data__description,
data__edgeSecurityPolicy,
data__enableCdn,
data__id,
data__loadBalancingScheme,
data__name,
data__params,
data__selfLink,
region,
project,
request_id
)
SELECT 
'{{ bucketName }}',
'{{ cdnPolicy }}',
'{{ compressionMode }}',
'{{ creationTimestamp }}',
'{{ customResponseHeaders }}',
'{{ description }}',
'{{ edgeSecurityPolicy }}',
{{ enableCdn }},
'{{ id }}',
'{{ loadBalancingScheme }}',
'{{ name }}',
'{{ params }}',
'{{ selfLink }}',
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

Creates a BackendBucket resource in the specified project using<br />the data included in the request.

```sql
INSERT INTO google.compute.backend_buckets (
data__bucketName,
data__cdnPolicy,
data__compressionMode,
data__creationTimestamp,
data__customResponseHeaders,
data__description,
data__edgeSecurityPolicy,
data__enableCdn,
data__id,
data__loadBalancingScheme,
data__name,
data__params,
data__selfLink,
project,
request_id
)
SELECT 
'{{ bucketName }}',
'{{ cdnPolicy }}',
'{{ compressionMode }}',
'{{ creationTimestamp }}',
'{{ customResponseHeaders }}',
'{{ description }}',
'{{ edgeSecurityPolicy }}',
{{ enableCdn }},
'{{ id }}',
'{{ loadBalancingScheme }}',
'{{ name }}',
'{{ params }}',
'{{ selfLink }}',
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
- name: backend_buckets
  props:
    - name: region
      value: "{{ region }}"
      description: Required parameter for the backend_buckets resource.
    - name: project
      value: "{{ project }}"
      description: Required parameter for the backend_buckets resource.
    - name: bucketName
      value: "{{ bucketName }}"
      description: |
        Cloud Storage bucket name.
    - name: cdnPolicy
      description: |
        Cloud CDN configuration for this BackendBucket.
      value:
        bypassCacheOnRequestHeaders:
          - headerName: "{{ headerName }}"
        cacheKeyPolicy:
          includeHttpHeaders:
            - "{{ includeHttpHeaders }}"
          queryStringWhitelist:
            - "{{ queryStringWhitelist }}"
        cacheMode: "{{ cacheMode }}"
        clientTtl: {{ clientTtl }}
        defaultTtl: {{ defaultTtl }}
        maxTtl: {{ maxTtl }}
        negativeCaching: {{ negativeCaching }}
        negativeCachingPolicy:
          - code: {{ code }}
            ttl: {{ ttl }}
        requestCoalescing: {{ requestCoalescing }}
        serveWhileStale: {{ serveWhileStale }}
        signedUrlCacheMaxAgeSec: "{{ signedUrlCacheMaxAgeSec }}"
        signedUrlKeyNames:
          - "{{ signedUrlKeyNames }}"
    - name: compressionMode
      value: "{{ compressionMode }}"
      description: |
        Compress text responses using Brotli or gzip compression, based on
        the client's Accept-Encoding header.
      valid_values: ['AUTOMATIC', 'DISABLED']
    - name: creationTimestamp
      value: "{{ creationTimestamp }}"
      description: |
        [Output Only] Creation timestamp inRFC3339
        text format.
    - name: customResponseHeaders
      value:
        - "{{ customResponseHeaders }}"
      description: |
        Headers that the Application Load Balancer should add to proxied responses.
    - name: description
      value: "{{ description }}"
      description: |
        An optional textual description of the resource; provided by the client
        when the resource is created.
    - name: edgeSecurityPolicy
      value: "{{ edgeSecurityPolicy }}"
      description: |
        [Output Only] The resource URL for the edge security policy associated with
        this backend bucket.
    - name: enableCdn
      value: {{ enableCdn }}
      description: |
        If true, enable Cloud CDN for this BackendBucket.
    - name: id
      value: "{{ id }}"
      description: |
        [Output Only] Unique identifier for the resource; defined by the server.
    - name: loadBalancingScheme
      value: "{{ loadBalancingScheme }}"
      description: |
        The value can only be INTERNAL_MANAGED for cross-region internal layer 7
        load balancer.
        If loadBalancingScheme is not specified, the backend bucket can be used by
        classic global external load balancers, or global application external load
        balancers, or both.
      valid_values: ['EXTERNAL_MANAGED', 'INTERNAL_MANAGED']
    - name: name
      value: "{{ name }}"
      description: |
        Name of the resource. Provided by the client when the resource is created.
        The name must be 1-63 characters long, and comply withRFC1035.
        Specifically, the name must be 1-63 characters long and match the regular
        expression \`[a-z]([-a-z0-9]*[a-z0-9])?\` which means the first
        character must be a lowercase letter, and all following characters must
        be a dash, lowercase letter, or digit, except the last character, which
        cannot be a dash.
    - name: params
      description: |
        Input only. [Input Only] Additional params passed with the request, but not persisted
        as part of resource payload.
      value:
        resourceManagerTags: "{{ resourceManagerTags }}"
    - name: selfLink
      value: "{{ selfLink }}"
      description: |
        [Output Only] Server-defined URL for the resource.
    - name: request_id
      value: "{{ request_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="region_backend_buckets_patch"
    values={[
        { label: 'region_backend_buckets_patch', value: 'region_backend_buckets_patch' },
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="region_backend_buckets_patch">

Updates the specified  BackendBucket resource with the data included in the<br />request. This method supportsPATCH<br />semantics and uses theJSON merge<br />patch format and processing rules.

```sql
UPDATE google.compute.backend_buckets
SET 
data__bucketName = '{{ bucketName }}',
data__cdnPolicy = '{{ cdnPolicy }}',
data__compressionMode = '{{ compressionMode }}',
data__creationTimestamp = '{{ creationTimestamp }}',
data__customResponseHeaders = '{{ customResponseHeaders }}',
data__description = '{{ description }}',
data__edgeSecurityPolicy = '{{ edgeSecurityPolicy }}',
data__enableCdn = {{ enableCdn }},
data__id = '{{ id }}',
data__loadBalancingScheme = '{{ loadBalancingScheme }}',
data__name = '{{ name }}',
data__params = '{{ params }}',
data__selfLink = '{{ selfLink }}'
WHERE 
region = '{{ region }}' --required
AND backend_bucket = '{{ backend_bucket }}' --required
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

Updates the specified BackendBucket resource with the data included in the<br />request. This method supportsPATCH<br />semantics and uses theJSON merge<br />patch format and processing rules.

```sql
UPDATE google.compute.backend_buckets
SET 
data__bucketName = '{{ bucketName }}',
data__cdnPolicy = '{{ cdnPolicy }}',
data__compressionMode = '{{ compressionMode }}',
data__creationTimestamp = '{{ creationTimestamp }}',
data__customResponseHeaders = '{{ customResponseHeaders }}',
data__description = '{{ description }}',
data__edgeSecurityPolicy = '{{ edgeSecurityPolicy }}',
data__enableCdn = {{ enableCdn }},
data__id = '{{ id }}',
data__loadBalancingScheme = '{{ loadBalancingScheme }}',
data__name = '{{ name }}',
data__params = '{{ params }}',
data__selfLink = '{{ selfLink }}'
WHERE 
backend_bucket = '{{ backend_bucket }}' --required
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
    defaultValue="update"
    values={[
        { label: 'update', value: 'update' }
    ]}
>
<TabItem value="update">

Updates the specified BackendBucket resource with the data included in the<br />request.

```sql
REPLACE google.compute.backend_buckets
SET 
data__bucketName = '{{ bucketName }}',
data__cdnPolicy = '{{ cdnPolicy }}',
data__compressionMode = '{{ compressionMode }}',
data__creationTimestamp = '{{ creationTimestamp }}',
data__customResponseHeaders = '{{ customResponseHeaders }}',
data__description = '{{ description }}',
data__edgeSecurityPolicy = '{{ edgeSecurityPolicy }}',
data__enableCdn = {{ enableCdn }},
data__id = '{{ id }}',
data__loadBalancingScheme = '{{ loadBalancingScheme }}',
data__name = '{{ name }}',
data__params = '{{ params }}',
data__selfLink = '{{ selfLink }}'
WHERE 
backend_bucket = '{{ backend_bucket }}' --required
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
    defaultValue="region_backend_buckets_delete"
    values={[
        { label: 'region_backend_buckets_delete', value: 'region_backend_buckets_delete' },
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="region_backend_buckets_delete">

Deletes the specified regional BackendBucket resource.

```sql
DELETE FROM google.compute.backend_buckets
WHERE region = '{{ region }}' --required
AND backend_bucket = '{{ backend_bucket }}' --required
AND project = '{{ project }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
<TabItem value="delete">

Deletes the specified BackendBucket resource.

```sql
DELETE FROM google.compute.backend_buckets
WHERE backend_bucket = '{{ backend_bucket }}' --required
AND project = '{{ project }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="add_signed_url_key"
    values={[
        { label: 'add_signed_url_key', value: 'add_signed_url_key' },
        { label: 'delete_signed_url_key', value: 'delete_signed_url_key' },
        { label: 'list', value: 'list' },
        { label: 'set_edge_security_policy', value: 'set_edge_security_policy' }
    ]}
>
<TabItem value="add_signed_url_key">

Adds a key for validating requests with signed URLs for this backend<br />bucket.

```sql
EXEC google.compute.backend_buckets.add_signed_url_key 
@backendBucket='{{ backendBucket }}' --required, 
@project='{{ project }}' --required, 
@requestId='{{ requestId }}' 
@@json=
'{
"keyName": "{{ keyName }}", 
"keyValue": "{{ keyValue }}"
}'
;
```
</TabItem>
<TabItem value="delete_signed_url_key">

Deletes a key for validating requests with signed URLs for this backend<br />bucket.

```sql
EXEC google.compute.backend_buckets.delete_signed_url_key 
@backendBucket='{{ backendBucket }}' --required, 
@keyName='{{ keyName }}' --required, 
@project='{{ project }}' --required, 
@requestId='{{ requestId }}'
;
```
</TabItem>
<TabItem value="list">

Retrieves the list of BackendBucket resources available to the specified<br />project.

```sql
EXEC google.compute.backend_buckets.list 
@project='{{ project }}' --required, 
@filter='{{ filter }}', 
@maxResults='{{ maxResults }}', 
@orderBy='{{ orderBy }}', 
@pageToken='{{ pageToken }}', 
@returnPartialSuccess={{ returnPartialSuccess }}
;
```
</TabItem>
<TabItem value="set_edge_security_policy">

Sets the edge security policy for the specified backend bucket.

```sql
EXEC google.compute.backend_buckets.set_edge_security_policy 
@backendBucket='{{ backendBucket }}' --required, 
@project='{{ project }}' --required, 
@requestId='{{ requestId }}' 
@@json=
'{
"securityPolicy": "{{ securityPolicy }}"
}'
;
```
</TabItem>
</Tabs>
