--- 
title: autoscalers
hide_title: false
hide_table_of_contents: false
keywords:
  - autoscalers
  - compute
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the autoscalers resource in the google compute service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>autoscalers</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="autoscalers" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.compute.autoscalers" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'region_autoscalers_get', value: 'region_autoscalers_get' },
        { label: 'list', value: 'list' },
        { label: 'region_autoscalers_list', value: 'region_autoscalers_list' },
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
    <td>Name of the resource. Provided by the client when the resource is created. The name must be 1-63 characters long, and comply withRFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash. (pattern: <code>&#91;a-z&#93;(?:&#91;-a-z0-9&#93;&#123;0,61&#125;&#91;a-z0-9&#93;)?</code>)</td>
</tr>
<tr>
    <td><CopyableCode code="autoscalingPolicy" /></td>
    <td><code>object</code></td>
    <td>The configuration parameters for the autoscaling algorithm. You can define one or more signals for an autoscaler: cpuUtilization,customMetricUtilizations, andloadBalancingUtilization.  If none of these are specified, the default will be to autoscale based oncpuUtilization to 0.6 or 60%. (id: AutoscalingPolicy)</td>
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
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of the resource. Always compute#autoscaler for autoscalers. (default: compute#autoscaler)</td>
</tr>
<tr>
    <td><CopyableCode code="recommendedSize" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. [Output Only] Target recommended MIG size (number of instances) computed by autoscaler. Autoscaler calculates the recommended MIG size even when the autoscaling policy mode is different from ON. This field is empty when autoscaler is not connected to an existing managed instance group or autoscaler did not generate its prediction.</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] URL of theregion where the instance group resides (for autoscalers living in regional scope).</td>
</tr>
<tr>
    <td><CopyableCode code="scalingScheduleStatus" /></td>
    <td><code>object</code></td>
    <td>Output only. [Output Only] Status information of existing scaling schedules.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The status of the autoscaler configuration. Current set of possible values:        - PENDING:      Autoscaler backend hasn't read new/updated configuration.    - DELETING:      Configuration is being deleted.    - ACTIVE:      Configuration is acknowledged to be effective. Some warnings might      be present in the statusDetails field.    - ERROR:      Configuration has errors. Actionable for users. Details are present in      the statusDetails field.   New values might be added in the future. (ACTIVE, DELETING, ERROR, PENDING)</td>
</tr>
<tr>
    <td><CopyableCode code="statusDetails" /></td>
    <td><code>array</code></td>
    <td>[Output Only] Human-readable details about the current state of the autoscaler. Read the documentation forCommonly returned status messages for examples of status messages you might encounter.</td>
</tr>
<tr>
    <td><CopyableCode code="target" /></td>
    <td><code>string</code></td>
    <td>URL of the managed instance group that this autoscaler will scale. This field is required when creating an autoscaler.</td>
</tr>
<tr>
    <td><CopyableCode code="zone" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] URL of thezone where the instance group resides (for autoscalers living in zonal scope).</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="region_autoscalers_get">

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
    <td>Name of the resource. Provided by the client when the resource is created. The name must be 1-63 characters long, and comply withRFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash. (pattern: <code>&#91;a-z&#93;(?:&#91;-a-z0-9&#93;&#123;0,61&#125;&#91;a-z0-9&#93;)?</code>)</td>
</tr>
<tr>
    <td><CopyableCode code="autoscalingPolicy" /></td>
    <td><code>object</code></td>
    <td>The configuration parameters for the autoscaling algorithm. You can define one or more signals for an autoscaler: cpuUtilization,customMetricUtilizations, andloadBalancingUtilization.  If none of these are specified, the default will be to autoscale based oncpuUtilization to 0.6 or 60%. (id: AutoscalingPolicy)</td>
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
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of the resource. Always compute#autoscaler for autoscalers. (default: compute#autoscaler)</td>
</tr>
<tr>
    <td><CopyableCode code="recommendedSize" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. [Output Only] Target recommended MIG size (number of instances) computed by autoscaler. Autoscaler calculates the recommended MIG size even when the autoscaling policy mode is different from ON. This field is empty when autoscaler is not connected to an existing managed instance group or autoscaler did not generate its prediction.</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] URL of theregion where the instance group resides (for autoscalers living in regional scope).</td>
</tr>
<tr>
    <td><CopyableCode code="scalingScheduleStatus" /></td>
    <td><code>object</code></td>
    <td>Output only. [Output Only] Status information of existing scaling schedules.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The status of the autoscaler configuration. Current set of possible values:        - PENDING:      Autoscaler backend hasn't read new/updated configuration.    - DELETING:      Configuration is being deleted.    - ACTIVE:      Configuration is acknowledged to be effective. Some warnings might      be present in the statusDetails field.    - ERROR:      Configuration has errors. Actionable for users. Details are present in      the statusDetails field.   New values might be added in the future. (ACTIVE, DELETING, ERROR, PENDING)</td>
</tr>
<tr>
    <td><CopyableCode code="statusDetails" /></td>
    <td><code>array</code></td>
    <td>[Output Only] Human-readable details about the current state of the autoscaler. Read the documentation forCommonly returned status messages for examples of status messages you might encounter.</td>
</tr>
<tr>
    <td><CopyableCode code="target" /></td>
    <td><code>string</code></td>
    <td>URL of the managed instance group that this autoscaler will scale. This field is required when creating an autoscaler.</td>
</tr>
<tr>
    <td><CopyableCode code="zone" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] URL of thezone where the instance group resides (for autoscalers living in zonal scope).</td>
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
    <td>A list of Autoscaler resources.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of resource. Always compute#autoscalerList for lists of autoscalers. (default: compute#autoscalerList)</td>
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
<TabItem value="region_autoscalers_list">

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
    <td>A list of Autoscaler resources.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. Type of resource. (default: compute#regionAutoscalerList)</td>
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
    <td>Name of the resource. Provided by the client when the resource is created. The name must be 1-63 characters long, and comply withRFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash. (pattern: <code>&#91;a-z&#93;(?:&#91;-a-z0-9&#93;&#123;0,61&#125;&#91;a-z0-9&#93;)?</code>)</td>
</tr>
<tr>
    <td><CopyableCode code="autoscalingPolicy" /></td>
    <td><code>object</code></td>
    <td>The configuration parameters for the autoscaling algorithm. You can define one or more signals for an autoscaler: cpuUtilization,customMetricUtilizations, andloadBalancingUtilization.  If none of these are specified, the default will be to autoscale based oncpuUtilization to 0.6 or 60%. (id: AutoscalingPolicy)</td>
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
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of the resource. Always compute#autoscaler for autoscalers. (default: compute#autoscaler)</td>
</tr>
<tr>
    <td><CopyableCode code="recommendedSize" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. [Output Only] Target recommended MIG size (number of instances) computed by autoscaler. Autoscaler calculates the recommended MIG size even when the autoscaling policy mode is different from ON. This field is empty when autoscaler is not connected to an existing managed instance group or autoscaler did not generate its prediction.</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] URL of theregion where the instance group resides (for autoscalers living in regional scope).</td>
</tr>
<tr>
    <td><CopyableCode code="scalingScheduleStatus" /></td>
    <td><code>object</code></td>
    <td>Output only. [Output Only] Status information of existing scaling schedules.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The status of the autoscaler configuration. Current set of possible values:        - PENDING:      Autoscaler backend hasn't read new/updated configuration.    - DELETING:      Configuration is being deleted.    - ACTIVE:      Configuration is acknowledged to be effective. Some warnings might      be present in the statusDetails field.    - ERROR:      Configuration has errors. Actionable for users. Details are present in      the statusDetails field.   New values might be added in the future. (ACTIVE, DELETING, ERROR, PENDING)</td>
</tr>
<tr>
    <td><CopyableCode code="statusDetails" /></td>
    <td><code>array</code></td>
    <td>[Output Only] Human-readable details about the current state of the autoscaler. Read the documentation forCommonly returned status messages for examples of status messages you might encounter.</td>
</tr>
<tr>
    <td><CopyableCode code="target" /></td>
    <td><code>string</code></td>
    <td>URL of the managed instance group that this autoscaler will scale. This field is required when creating an autoscaler.</td>
</tr>
<tr>
    <td><CopyableCode code="zone" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] URL of thezone where the instance group resides (for autoscalers living in zonal scope).</td>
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
    <td><a href="#parameter-zone"><code>zone</code></a>, <a href="#parameter-autoscaler"><code>autoscaler</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Returns the specified autoscaler resource.</td>
</tr>
<tr>
    <td><a href="#region_autoscalers_get"><CopyableCode code="region_autoscalers_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-autoscaler"><code>autoscaler</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Returns the specified autoscaler.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-zone"><code>zone</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a></td>
    <td>Retrieves a list of autoscalers contained within<br />the specified zone.</td>
</tr>
<tr>
    <td><a href="#region_autoscalers_list"><CopyableCode code="region_autoscalers_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a></td>
    <td>Retrieves a list of autoscalers contained within<br />the specified region.</td>
</tr>
<tr>
    <td><a href="#aggregated_list"><CopyableCode code="aggregated_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-include_all_scopes"><code>include_all_scopes</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a>, <a href="#parameter-service_project_number"><code>service_project_number</code></a></td>
    <td>Retrieves an aggregated list of autoscalers.<br /><br />To prevent failure, it is recommended that you set the<br />`returnPartialSuccess` parameter to `true`.</td>
</tr>
<tr>
    <td><a href="#insert"><CopyableCode code="insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-zone"><code>zone</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates an autoscaler in the specified project using the data<br />included in the request.</td>
</tr>
<tr>
    <td><a href="#region_autoscalers_insert"><CopyableCode code="region_autoscalers_insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates an autoscaler in the specified project using<br />the data included in the request.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-zone"><code>zone</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-autoscaler"><code>autoscaler</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Updates an autoscaler in the specified project using the data<br />included in the request. This method supportsPATCH<br />semantics and uses theJSON merge<br />patch format and processing rules.</td>
</tr>
<tr>
    <td><a href="#region_autoscalers_patch"><CopyableCode code="region_autoscalers_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-autoscaler"><code>autoscaler</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Updates an autoscaler in the specified project using<br />the data included in the request. This method supportsPATCH<br />semantics and uses theJSON merge<br />patch format and processing rules.</td>
</tr>
<tr>
    <td><a href="#region_autoscalers_update"><CopyableCode code="region_autoscalers_update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-autoscaler"><code>autoscaler</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Updates an autoscaler in the specified project using<br />the data included in the request.</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-zone"><code>zone</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-autoscaler"><code>autoscaler</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Updates an autoscaler in the specified project using the data<br />included in the request.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-zone"><code>zone</code></a>, <a href="#parameter-autoscaler"><code>autoscaler</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes the specified autoscaler.</td>
</tr>
<tr>
    <td><a href="#region_autoscalers_delete"><CopyableCode code="region_autoscalers_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-autoscaler"><code>autoscaler</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes the specified autoscaler.</td>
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
<tr id="parameter-autoscaler">
    <td><CopyableCode code="autoscaler" /></td>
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
<tr id="parameter-autoscaler">
    <td><CopyableCode code="autoscaler" /></td>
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
        { label: 'region_autoscalers_get', value: 'region_autoscalers_get' },
        { label: 'list', value: 'list' },
        { label: 'region_autoscalers_list', value: 'region_autoscalers_list' },
        { label: 'aggregated_list', value: 'aggregated_list' }
    ]}
>
<TabItem value="get">

Returns the specified autoscaler resource.

```sql
SELECT
id,
name,
autoscalingPolicy,
creationTimestamp,
description,
kind,
recommendedSize,
region,
scalingScheduleStatus,
selfLink,
status,
statusDetails,
target,
zone
FROM google.compute.autoscalers
WHERE zone = '{{ zone }}' -- required
AND autoscaler = '{{ autoscaler }}' -- required
AND project = '{{ project }}' -- required
;
```
</TabItem>
<TabItem value="region_autoscalers_get">

Returns the specified autoscaler.

```sql
SELECT
id,
name,
autoscalingPolicy,
creationTimestamp,
description,
kind,
recommendedSize,
region,
scalingScheduleStatus,
selfLink,
status,
statusDetails,
target,
zone
FROM google.compute.autoscalers
WHERE region = '{{ region }}' -- required
AND autoscaler = '{{ autoscaler }}' -- required
AND project = '{{ project }}' -- required
;
```
</TabItem>
<TabItem value="list">

Retrieves a list of autoscalers contained within<br />the specified zone.

```sql
SELECT
id,
items,
kind,
nextPageToken,
selfLink,
warning
FROM google.compute.autoscalers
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
<TabItem value="region_autoscalers_list">

Retrieves a list of autoscalers contained within<br />the specified region.

```sql
SELECT
id,
items,
kind,
nextPageToken,
selfLink,
warning
FROM google.compute.autoscalers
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

Retrieves an aggregated list of autoscalers.<br /><br />To prevent failure, it is recommended that you set the<br />`returnPartialSuccess` parameter to `true`.

```sql
SELECT
id,
name,
autoscalingPolicy,
creationTimestamp,
description,
kind,
recommendedSize,
region,
scalingScheduleStatus,
selfLink,
status,
statusDetails,
target,
zone
FROM google.compute.autoscalers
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
        { label: 'region_autoscalers_insert', value: 'region_autoscalers_insert' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="insert">

Creates an autoscaler in the specified project using the data<br />included in the request.

```sql
INSERT INTO google.compute.autoscalers (
data__autoscalingPolicy,
data__description,
data__name,
data__selfLink,
data__status,
data__statusDetails,
data__target,
zone,
project,
request_id
)
SELECT 
'{{ autoscalingPolicy }}',
'{{ description }}',
'{{ name }}',
'{{ selfLink }}',
'{{ status }}',
'{{ statusDetails }}',
'{{ target }}',
'{{ zone }}',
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
<TabItem value="region_autoscalers_insert">

Creates an autoscaler in the specified project using<br />the data included in the request.

```sql
INSERT INTO google.compute.autoscalers (
data__autoscalingPolicy,
data__description,
data__name,
data__selfLink,
data__status,
data__statusDetails,
data__target,
region,
project,
request_id
)
SELECT 
'{{ autoscalingPolicy }}',
'{{ description }}',
'{{ name }}',
'{{ selfLink }}',
'{{ status }}',
'{{ statusDetails }}',
'{{ target }}',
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
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: autoscalers
  props:
    - name: zone
      value: "{{ zone }}"
      description: Required parameter for the autoscalers resource.
    - name: project
      value: "{{ project }}"
      description: Required parameter for the autoscalers resource.
    - name: region
      value: "{{ region }}"
      description: Required parameter for the autoscalers resource.
    - name: autoscalingPolicy
      description: |
        The configuration parameters for the autoscaling algorithm. You can define
        one or more signals for an autoscaler: cpuUtilization,customMetricUtilizations, andloadBalancingUtilization.
        If none of these are specified, the default will be to autoscale based oncpuUtilization to 0.6 or 60%.
      value:
        coolDownPeriodSec: {{ coolDownPeriodSec }}
        cpuUtilization:
          predictiveMethod: "{{ predictiveMethod }}"
          utilizationTarget: {{ utilizationTarget }}
        customMetricUtilizations:
          - filter: "{{ filter }}"
            metric: "{{ metric }}"
            singleInstanceAssignment: {{ singleInstanceAssignment }}
            utilizationTarget: {{ utilizationTarget }}
            utilizationTargetType: "{{ utilizationTargetType }}"
        loadBalancingUtilization:
          utilizationTarget: {{ utilizationTarget }}
        maxNumReplicas: {{ maxNumReplicas }}
        minNumReplicas: {{ minNumReplicas }}
        mode: "{{ mode }}"
        scaleInControl:
          maxScaledInReplicas:
            calculated: {{ calculated }}
            fixed: {{ fixed }}
            percent: {{ percent }}
          timeWindowSec: {{ timeWindowSec }}
        scalingSchedules: "{{ scalingSchedules }}"
        stabilizationPeriodSec: {{ stabilizationPeriodSec }}
    - name: description
      value: "{{ description }}"
      description: |
        An optional description of this resource. Provide this property when you
        create the resource.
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
    - name: selfLink
      value: "{{ selfLink }}"
      description: |
        [Output Only] Server-defined URL for the resource.
    - name: status
      value: "{{ status }}"
      description: |
        [Output Only] The status of the autoscaler configuration. Current set of
        possible values:
        - PENDING:
        Autoscaler backend hasn't read new/updated configuration.
        - DELETING:
        Configuration is being deleted.
        - ACTIVE:
        Configuration is acknowledged to be effective. Some warnings might
        be present in the statusDetails field.
        - ERROR:
        Configuration has errors. Actionable for users. Details are present in
        the statusDetails field.
        New values might be added in the future.
      valid_values: ['ACTIVE', 'DELETING', 'ERROR', 'PENDING']
    - name: statusDetails
      description: |
        [Output Only] Human-readable details about the current state of the
        autoscaler. Read the documentation forCommonly
        returned status messages for examples of status messages you might
        encounter.
      value:
        - message: "{{ message }}"
          type: "{{ type }}"
    - name: target
      value: "{{ target }}"
      description: |
        URL of the managed instance group that this autoscaler will scale. This
        field is required when creating an autoscaler.
    - name: request_id
      value: "{{ request_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="patch"
    values={[
        { label: 'patch', value: 'patch' },
        { label: 'region_autoscalers_patch', value: 'region_autoscalers_patch' }
    ]}
>
<TabItem value="patch">

Updates an autoscaler in the specified project using the data<br />included in the request. This method supportsPATCH<br />semantics and uses theJSON merge<br />patch format and processing rules.

```sql
UPDATE google.compute.autoscalers
SET 
data__autoscalingPolicy = '{{ autoscalingPolicy }}',
data__description = '{{ description }}',
data__name = '{{ name }}',
data__selfLink = '{{ selfLink }}',
data__status = '{{ status }}',
data__statusDetails = '{{ statusDetails }}',
data__target = '{{ target }}'
WHERE 
zone = '{{ zone }}' --required
AND project = '{{ project }}' --required
AND autoscaler = '{{ autoscaler}}'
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
<TabItem value="region_autoscalers_patch">

Updates an autoscaler in the specified project using<br />the data included in the request. This method supportsPATCH<br />semantics and uses theJSON merge<br />patch format and processing rules.

```sql
UPDATE google.compute.autoscalers
SET 
data__autoscalingPolicy = '{{ autoscalingPolicy }}',
data__description = '{{ description }}',
data__name = '{{ name }}',
data__selfLink = '{{ selfLink }}',
data__status = '{{ status }}',
data__statusDetails = '{{ statusDetails }}',
data__target = '{{ target }}'
WHERE 
region = '{{ region }}' --required
AND project = '{{ project }}' --required
AND autoscaler = '{{ autoscaler}}'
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
    defaultValue="region_autoscalers_update"
    values={[
        { label: 'region_autoscalers_update', value: 'region_autoscalers_update' },
        { label: 'update', value: 'update' }
    ]}
>
<TabItem value="region_autoscalers_update">

Updates an autoscaler in the specified project using<br />the data included in the request.

```sql
REPLACE google.compute.autoscalers
SET 
data__autoscalingPolicy = '{{ autoscalingPolicy }}',
data__description = '{{ description }}',
data__name = '{{ name }}',
data__selfLink = '{{ selfLink }}',
data__status = '{{ status }}',
data__statusDetails = '{{ statusDetails }}',
data__target = '{{ target }}'
WHERE 
region = '{{ region }}' --required
AND project = '{{ project }}' --required
AND autoscaler = '{{ autoscaler}}'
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

Updates an autoscaler in the specified project using the data<br />included in the request.

```sql
REPLACE google.compute.autoscalers
SET 
data__autoscalingPolicy = '{{ autoscalingPolicy }}',
data__description = '{{ description }}',
data__name = '{{ name }}',
data__selfLink = '{{ selfLink }}',
data__status = '{{ status }}',
data__statusDetails = '{{ statusDetails }}',
data__target = '{{ target }}'
WHERE 
zone = '{{ zone }}' --required
AND project = '{{ project }}' --required
AND autoscaler = '{{ autoscaler}}'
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
        { label: 'delete', value: 'delete' },
        { label: 'region_autoscalers_delete', value: 'region_autoscalers_delete' }
    ]}
>
<TabItem value="delete">

Deletes the specified autoscaler.

```sql
DELETE FROM google.compute.autoscalers
WHERE zone = '{{ zone }}' --required
AND autoscaler = '{{ autoscaler }}' --required
AND project = '{{ project }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
<TabItem value="region_autoscalers_delete">

Deletes the specified autoscaler.

```sql
DELETE FROM google.compute.autoscalers
WHERE region = '{{ region }}' --required
AND autoscaler = '{{ autoscaler }}' --required
AND project = '{{ project }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>
