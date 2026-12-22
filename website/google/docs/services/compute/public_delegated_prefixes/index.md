--- 
title: public_delegated_prefixes
hide_title: false
hide_table_of_contents: false
keywords:
  - public_delegated_prefixes
  - compute
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the public_delegated_prefixes resource in the google compute service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>public_delegated_prefixes</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="public_delegated_prefixes" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.compute.public_delegated_prefixes" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'global_public_delegated_prefixes_get', value: 'global_public_delegated_prefixes_get' },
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
    <td>Output only. [Output Only] The unique identifier for the resource type. The server generates this identifier.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Name of the resource. Provided by the client when the resource is created. The name must be 1-63 characters long, and comply withRFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash. (pattern: <code>&#91;a-z&#93;(?:&#91;-a-z0-9&#93;&#123;0,61&#125;&#91;a-z0-9&#93;)?</code>)</td>
</tr>
<tr>
    <td><CopyableCode code="allocatablePrefixLength" /></td>
    <td><code>integer (int32)</code></td>
    <td>The allocatable prefix length supported by this public delegated prefix. This field is optional and cannot be set for prefixes in DELEGATION mode. It cannot be set for IPv4 prefixes either, and it always defaults to 32.</td>
</tr>
<tr>
    <td><CopyableCode code="byoipApiVersion" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The version of BYOIP API. (V1, V2)</td>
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
    <td><CopyableCode code="enableEnhancedIpv4Allocation" /></td>
    <td><code>boolean</code></td>
    <td>Output only. [Output Only] Whether this PDP supports enhanced IPv4 allocations. Applicable for IPv4 PDPs only.</td>
</tr>
<tr>
    <td><CopyableCode code="fingerprint" /></td>
    <td><code>string (byte)</code></td>
    <td>Fingerprint of this resource. A hash of the contents stored in this object. This field is used in optimistic locking. This field will be ignored when inserting a new PublicDelegatedPrefix. An up-to-date fingerprint must be provided in order to update thePublicDelegatedPrefix, otherwise the request will fail with error 412 conditionNotMet.  To see the latest fingerprint, make a get() request to retrieve a PublicDelegatedPrefix.</td>
</tr>
<tr>
    <td><CopyableCode code="ipCidrRange" /></td>
    <td><code>string</code></td>
    <td>The IP address range, in CIDR format, represented by this public delegated prefix.</td>
</tr>
<tr>
    <td><CopyableCode code="ipv6AccessType" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The internet access type for IPv6 Public Delegated Prefixes. Inherited from parent prefix. (EXTERNAL, INTERNAL)</td>
</tr>
<tr>
    <td><CopyableCode code="isLiveMigration" /></td>
    <td><code>boolean</code></td>
    <td>If true, the prefix will be live migrated.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of the resource. Alwayscompute#publicDelegatedPrefix for public delegated prefixes. (default: compute#publicDelegatedPrefix)</td>
</tr>
<tr>
    <td><CopyableCode code="mode" /></td>
    <td><code>string</code></td>
    <td>The public delegated prefix mode for IPv6 only. (DELEGATION, EXTERNAL_IPV6_FORWARDING_RULE_CREATION, EXTERNAL_IPV6_SUBNETWORK_CREATION, INTERNAL_IPV6_SUBNETWORK_CREATION)</td>
</tr>
<tr>
    <td><CopyableCode code="parentPrefix" /></td>
    <td><code>string</code></td>
    <td>The URL of parent prefix. Either PublicAdvertisedPrefix or PublicDelegatedPrefix.</td>
</tr>
<tr>
    <td><CopyableCode code="publicDelegatedSubPrefixs" /></td>
    <td><code>array</code></td>
    <td>The list of sub public delegated prefixes that exist for this public delegated prefix.</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] URL of the region where the public delegated prefix resides. This field applies only to the region resource. You must specify this field as part of the HTTP request URL. It is not settable as a field in the request body.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The status of the public delegated prefix, which can be one of following values:              - `INITIALIZING` The public delegated prefix is being initialized and      addresses cannot be created yet.      - `READY_TO_ANNOUNCE` The public delegated prefix is a live migration      prefix and is active.      - `ANNOUNCED` The public delegated prefix is announced and ready to      use.      - `DELETING` The public delegated prefix is being deprovsioned.      - `ACTIVE` The public delegated prefix is ready to use. (ACTIVE, ANNOUNCED, ANNOUNCED_TO_GOOGLE, ANNOUNCED_TO_INTERNET, DELETING, INITIALIZING, READY_TO_ANNOUNCE)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="global_public_delegated_prefixes_get">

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
    <td>Output only. [Output Only] The unique identifier for the resource type. The server generates this identifier.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Name of the resource. Provided by the client when the resource is created. The name must be 1-63 characters long, and comply withRFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash. (pattern: <code>&#91;a-z&#93;(?:&#91;-a-z0-9&#93;&#123;0,61&#125;&#91;a-z0-9&#93;)?</code>)</td>
</tr>
<tr>
    <td><CopyableCode code="allocatablePrefixLength" /></td>
    <td><code>integer (int32)</code></td>
    <td>The allocatable prefix length supported by this public delegated prefix. This field is optional and cannot be set for prefixes in DELEGATION mode. It cannot be set for IPv4 prefixes either, and it always defaults to 32.</td>
</tr>
<tr>
    <td><CopyableCode code="byoipApiVersion" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The version of BYOIP API. (V1, V2)</td>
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
    <td><CopyableCode code="enableEnhancedIpv4Allocation" /></td>
    <td><code>boolean</code></td>
    <td>Output only. [Output Only] Whether this PDP supports enhanced IPv4 allocations. Applicable for IPv4 PDPs only.</td>
</tr>
<tr>
    <td><CopyableCode code="fingerprint" /></td>
    <td><code>string (byte)</code></td>
    <td>Fingerprint of this resource. A hash of the contents stored in this object. This field is used in optimistic locking. This field will be ignored when inserting a new PublicDelegatedPrefix. An up-to-date fingerprint must be provided in order to update thePublicDelegatedPrefix, otherwise the request will fail with error 412 conditionNotMet.  To see the latest fingerprint, make a get() request to retrieve a PublicDelegatedPrefix.</td>
</tr>
<tr>
    <td><CopyableCode code="ipCidrRange" /></td>
    <td><code>string</code></td>
    <td>The IP address range, in CIDR format, represented by this public delegated prefix.</td>
</tr>
<tr>
    <td><CopyableCode code="ipv6AccessType" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The internet access type for IPv6 Public Delegated Prefixes. Inherited from parent prefix. (EXTERNAL, INTERNAL)</td>
</tr>
<tr>
    <td><CopyableCode code="isLiveMigration" /></td>
    <td><code>boolean</code></td>
    <td>If true, the prefix will be live migrated.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of the resource. Alwayscompute#publicDelegatedPrefix for public delegated prefixes. (default: compute#publicDelegatedPrefix)</td>
</tr>
<tr>
    <td><CopyableCode code="mode" /></td>
    <td><code>string</code></td>
    <td>The public delegated prefix mode for IPv6 only. (DELEGATION, EXTERNAL_IPV6_FORWARDING_RULE_CREATION, EXTERNAL_IPV6_SUBNETWORK_CREATION, INTERNAL_IPV6_SUBNETWORK_CREATION)</td>
</tr>
<tr>
    <td><CopyableCode code="parentPrefix" /></td>
    <td><code>string</code></td>
    <td>The URL of parent prefix. Either PublicAdvertisedPrefix or PublicDelegatedPrefix.</td>
</tr>
<tr>
    <td><CopyableCode code="publicDelegatedSubPrefixs" /></td>
    <td><code>array</code></td>
    <td>The list of sub public delegated prefixes that exist for this public delegated prefix.</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] URL of the region where the public delegated prefix resides. This field applies only to the region resource. You must specify this field as part of the HTTP request URL. It is not settable as a field in the request body.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The status of the public delegated prefix, which can be one of following values:              - `INITIALIZING` The public delegated prefix is being initialized and      addresses cannot be created yet.      - `READY_TO_ANNOUNCE` The public delegated prefix is a live migration      prefix and is active.      - `ANNOUNCED` The public delegated prefix is announced and ready to      use.      - `DELETING` The public delegated prefix is being deprovsioned.      - `ACTIVE` The public delegated prefix is ready to use. (ACTIVE, ANNOUNCED, ANNOUNCED_TO_GOOGLE, ANNOUNCED_TO_INTERNET, DELETING, INITIALIZING, READY_TO_ANNOUNCE)</td>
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
    <td>A list of PublicDelegatedPrefix resources.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of the resource. Alwayscompute#publicDelegatedPrefixList for public delegated prefixes. (default: compute#publicDelegatedPrefixList)</td>
</tr>
<tr>
    <td><CopyableCode code="nextPageToken" /></td>
    <td><code>string</code></td>
    <td>[Output Only] This token allows you to get the next page of results for list requests. If the number of results is larger thanmaxResults, use the nextPageToken as a value for the query parameter pageToken in the next list request. Subsequent list requests will have their own nextPageToken to continue paging through the results.</td>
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
<tr>
    <td><CopyableCode code="id" /></td>
    <td><code>string (uint64)</code></td>
    <td>Output only. [Output Only] The unique identifier for the resource type. The server generates this identifier.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Name of the resource. Provided by the client when the resource is created. The name must be 1-63 characters long, and comply withRFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash. (pattern: <code>&#91;a-z&#93;(?:&#91;-a-z0-9&#93;&#123;0,61&#125;&#91;a-z0-9&#93;)?</code>)</td>
</tr>
<tr>
    <td><CopyableCode code="allocatablePrefixLength" /></td>
    <td><code>integer (int32)</code></td>
    <td>The allocatable prefix length supported by this public delegated prefix. This field is optional and cannot be set for prefixes in DELEGATION mode. It cannot be set for IPv4 prefixes either, and it always defaults to 32.</td>
</tr>
<tr>
    <td><CopyableCode code="byoipApiVersion" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The version of BYOIP API. (V1, V2)</td>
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
    <td><CopyableCode code="enableEnhancedIpv4Allocation" /></td>
    <td><code>boolean</code></td>
    <td>Output only. [Output Only] Whether this PDP supports enhanced IPv4 allocations. Applicable for IPv4 PDPs only.</td>
</tr>
<tr>
    <td><CopyableCode code="fingerprint" /></td>
    <td><code>string (byte)</code></td>
    <td>Fingerprint of this resource. A hash of the contents stored in this object. This field is used in optimistic locking. This field will be ignored when inserting a new PublicDelegatedPrefix. An up-to-date fingerprint must be provided in order to update thePublicDelegatedPrefix, otherwise the request will fail with error 412 conditionNotMet.  To see the latest fingerprint, make a get() request to retrieve a PublicDelegatedPrefix.</td>
</tr>
<tr>
    <td><CopyableCode code="ipCidrRange" /></td>
    <td><code>string</code></td>
    <td>The IP address range, in CIDR format, represented by this public delegated prefix.</td>
</tr>
<tr>
    <td><CopyableCode code="ipv6AccessType" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The internet access type for IPv6 Public Delegated Prefixes. Inherited from parent prefix. (EXTERNAL, INTERNAL)</td>
</tr>
<tr>
    <td><CopyableCode code="isLiveMigration" /></td>
    <td><code>boolean</code></td>
    <td>If true, the prefix will be live migrated.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of the resource. Alwayscompute#publicDelegatedPrefix for public delegated prefixes. (default: compute#publicDelegatedPrefix)</td>
</tr>
<tr>
    <td><CopyableCode code="mode" /></td>
    <td><code>string</code></td>
    <td>The public delegated prefix mode for IPv6 only. (DELEGATION, EXTERNAL_IPV6_FORWARDING_RULE_CREATION, EXTERNAL_IPV6_SUBNETWORK_CREATION, INTERNAL_IPV6_SUBNETWORK_CREATION)</td>
</tr>
<tr>
    <td><CopyableCode code="parentPrefix" /></td>
    <td><code>string</code></td>
    <td>The URL of parent prefix. Either PublicAdvertisedPrefix or PublicDelegatedPrefix.</td>
</tr>
<tr>
    <td><CopyableCode code="publicDelegatedSubPrefixs" /></td>
    <td><code>array</code></td>
    <td>The list of sub public delegated prefixes that exist for this public delegated prefix.</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] URL of the region where the public delegated prefix resides. This field applies only to the region resource. You must specify this field as part of the HTTP request URL. It is not settable as a field in the request body.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The status of the public delegated prefix, which can be one of following values:              - `INITIALIZING` The public delegated prefix is being initialized and      addresses cannot be created yet.      - `READY_TO_ANNOUNCE` The public delegated prefix is a live migration      prefix and is active.      - `ANNOUNCED` The public delegated prefix is announced and ready to      use.      - `DELETING` The public delegated prefix is being deprovsioned.      - `ACTIVE` The public delegated prefix is ready to use. (ACTIVE, ANNOUNCED, ANNOUNCED_TO_GOOGLE, ANNOUNCED_TO_INTERNET, DELETING, INITIALIZING, READY_TO_ANNOUNCE)</td>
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
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-public_delegated_prefix"><code>public_delegated_prefix</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Returns the specified PublicDelegatedPrefix resource in the given region.</td>
</tr>
<tr>
    <td><a href="#global_public_delegated_prefixes_get"><CopyableCode code="global_public_delegated_prefixes_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-public_delegated_prefix"><code>public_delegated_prefix</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Returns the specified global PublicDelegatedPrefix resource.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a></td>
    <td>Lists the PublicDelegatedPrefixes for a project in the given region.</td>
</tr>
<tr>
    <td><a href="#aggregated_list"><CopyableCode code="aggregated_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-include_all_scopes"><code>include_all_scopes</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a>, <a href="#parameter-service_project_number"><code>service_project_number</code></a></td>
    <td>Lists all PublicDelegatedPrefix resources owned by the specific project<br />across all scopes.<br /><br />To prevent failure, Google recommends that you set the<br />`returnPartialSuccess` parameter to `true`.</td>
</tr>
<tr>
    <td><a href="#insert"><CopyableCode code="insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a PublicDelegatedPrefix in the specified project in the given<br />region using the parameters that are included in the request.</td>
</tr>
<tr>
    <td><a href="#global_public_delegated_prefixes_insert"><CopyableCode code="global_public_delegated_prefixes_insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a global PublicDelegatedPrefix in the specified project using the<br />parameters that are included in the request.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-public_delegated_prefix"><code>public_delegated_prefix</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Patches the specified PublicDelegatedPrefix resource with the data included<br />in the request. This method supportsPATCH<br />semantics and usesJSON merge<br />patch format and processing rules.</td>
</tr>
<tr>
    <td><a href="#global_public_delegated_prefixes_patch"><CopyableCode code="global_public_delegated_prefixes_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-public_delegated_prefix"><code>public_delegated_prefix</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Patches the specified global PublicDelegatedPrefix resource with the data<br />included in the request. This method supportsPATCH<br />semantics and usesJSON merge<br />patch format and processing rules.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-public_delegated_prefix"><code>public_delegated_prefix</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes the specified PublicDelegatedPrefix in the given region.</td>
</tr>
<tr>
    <td><a href="#global_public_delegated_prefixes_delete"><CopyableCode code="global_public_delegated_prefixes_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-public_delegated_prefix"><code>public_delegated_prefix</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes the specified global PublicDelegatedPrefix.</td>
</tr>
<tr>
    <td><a href="#announce"><CopyableCode code="announce" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-publicDelegatedPrefix"><code>publicDelegatedPrefix</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-requestId"><code>requestId</code></a></td>
    <td>Announces the specified PublicDelegatedPrefix in the given region.</td>
</tr>
<tr>
    <td><a href="#global_public_delegated_prefixes_list"><CopyableCode code="global_public_delegated_prefixes_list" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-maxResults"><code>maxResults</code></a>, <a href="#parameter-orderBy"><code>orderBy</code></a>, <a href="#parameter-pageToken"><code>pageToken</code></a>, <a href="#parameter-returnPartialSuccess"><code>returnPartialSuccess</code></a></td>
    <td>Lists the global PublicDelegatedPrefixes for a project.</td>
</tr>
<tr>
    <td><a href="#withdraw"><CopyableCode code="withdraw" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-publicDelegatedPrefix"><code>publicDelegatedPrefix</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-requestId"><code>requestId</code></a></td>
    <td>Withdraws the specified PublicDelegatedPrefix in the given region.</td>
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
<tr id="parameter-project">
    <td><CopyableCode code="project" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE project = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-publicDelegatedPrefix">
    <td><CopyableCode code="publicDelegatedPrefix" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-public_delegated_prefix">
    <td><CopyableCode code="public_delegated_prefix" /></td>
    <td><code>string</code></td>
    <td> (wire: publicDelegatedPrefix)</td>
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
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'global_public_delegated_prefixes_get', value: 'global_public_delegated_prefixes_get' },
        { label: 'list', value: 'list' },
        { label: 'aggregated_list', value: 'aggregated_list' }
    ]}
>
<TabItem value="get">

Returns the specified PublicDelegatedPrefix resource in the given region.

```sql
SELECT
id,
name,
allocatablePrefixLength,
byoipApiVersion,
creationTimestamp,
description,
enableEnhancedIpv4Allocation,
fingerprint,
ipCidrRange,
ipv6AccessType,
isLiveMigration,
kind,
mode,
parentPrefix,
publicDelegatedSubPrefixs,
region,
selfLink,
status
FROM google.compute.public_delegated_prefixes
WHERE region = '{{ region }}' -- required
AND public_delegated_prefix = '{{ public_delegated_prefix }}' -- required
AND project = '{{ project }}' -- required
;
```
</TabItem>
<TabItem value="global_public_delegated_prefixes_get">

Returns the specified global PublicDelegatedPrefix resource.

```sql
SELECT
id,
name,
allocatablePrefixLength,
byoipApiVersion,
creationTimestamp,
description,
enableEnhancedIpv4Allocation,
fingerprint,
ipCidrRange,
ipv6AccessType,
isLiveMigration,
kind,
mode,
parentPrefix,
publicDelegatedSubPrefixs,
region,
selfLink,
status
FROM google.compute.public_delegated_prefixes
WHERE public_delegated_prefix = '{{ public_delegated_prefix }}' -- required
AND project = '{{ project }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists the PublicDelegatedPrefixes for a project in the given region.

```sql
SELECT
id,
items,
kind,
nextPageToken,
selfLink,
warning
FROM google.compute.public_delegated_prefixes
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

Lists all PublicDelegatedPrefix resources owned by the specific project<br />across all scopes.<br /><br />To prevent failure, Google recommends that you set the<br />`returnPartialSuccess` parameter to `true`.

```sql
SELECT
id,
name,
allocatablePrefixLength,
byoipApiVersion,
creationTimestamp,
description,
enableEnhancedIpv4Allocation,
fingerprint,
ipCidrRange,
ipv6AccessType,
isLiveMigration,
kind,
mode,
parentPrefix,
publicDelegatedSubPrefixs,
region,
selfLink,
status
FROM google.compute.public_delegated_prefixes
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
        { label: 'global_public_delegated_prefixes_insert', value: 'global_public_delegated_prefixes_insert' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="insert">

Creates a PublicDelegatedPrefix in the specified project in the given<br />region using the parameters that are included in the request.

```sql
INSERT INTO google.compute.public_delegated_prefixes (
data__allocatablePrefixLength,
data__description,
data__fingerprint,
data__ipCidrRange,
data__isLiveMigration,
data__mode,
data__name,
data__parentPrefix,
data__publicDelegatedSubPrefixs,
data__status,
region,
project,
request_id
)
SELECT 
{{ allocatablePrefixLength }},
'{{ description }}',
'{{ fingerprint }}',
'{{ ipCidrRange }}',
{{ isLiveMigration }},
'{{ mode }}',
'{{ name }}',
'{{ parentPrefix }}',
'{{ publicDelegatedSubPrefixs }}',
'{{ status }}',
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
<TabItem value="global_public_delegated_prefixes_insert">

Creates a global PublicDelegatedPrefix in the specified project using the<br />parameters that are included in the request.

```sql
INSERT INTO google.compute.public_delegated_prefixes (
data__allocatablePrefixLength,
data__description,
data__fingerprint,
data__ipCidrRange,
data__isLiveMigration,
data__mode,
data__name,
data__parentPrefix,
data__publicDelegatedSubPrefixs,
data__status,
project,
request_id
)
SELECT 
{{ allocatablePrefixLength }},
'{{ description }}',
'{{ fingerprint }}',
'{{ ipCidrRange }}',
{{ isLiveMigration }},
'{{ mode }}',
'{{ name }}',
'{{ parentPrefix }}',
'{{ publicDelegatedSubPrefixs }}',
'{{ status }}',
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
- name: public_delegated_prefixes
  props:
    - name: region
      value: "{{ region }}"
      description: Required parameter for the public_delegated_prefixes resource.
    - name: project
      value: "{{ project }}"
      description: Required parameter for the public_delegated_prefixes resource.
    - name: allocatablePrefixLength
      value: {{ allocatablePrefixLength }}
      description: |
        The allocatable prefix length supported by this public delegated prefix.
        This field is optional and cannot be set for prefixes in DELEGATION mode.
        It cannot be set for IPv4 prefixes either, and it always defaults to 32.
    - name: description
      value: "{{ description }}"
      description: |
        An optional description of this resource. Provide this property when you
        create the resource.
    - name: fingerprint
      value: "{{ fingerprint }}"
      description: |
        Fingerprint of this resource. A hash of the contents stored in this object.
        This field is used in optimistic locking. This field will be ignored when
        inserting a new PublicDelegatedPrefix. An up-to-date
        fingerprint must be provided in order to update thePublicDelegatedPrefix, otherwise the request will fail with
        error 412 conditionNotMet.
        To see the latest fingerprint, make a get() request to
        retrieve a PublicDelegatedPrefix.
    - name: ipCidrRange
      value: "{{ ipCidrRange }}"
      description: |
        The IP address range, in CIDR format, represented by this public
        delegated prefix.
    - name: isLiveMigration
      value: {{ isLiveMigration }}
      description: |
        If true, the prefix will be live migrated.
    - name: mode
      value: "{{ mode }}"
      description: |
        The public delegated prefix mode for IPv6 only.
      valid_values: ['DELEGATION', 'EXTERNAL_IPV6_FORWARDING_RULE_CREATION', 'EXTERNAL_IPV6_SUBNETWORK_CREATION', 'INTERNAL_IPV6_SUBNETWORK_CREATION']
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
    - name: parentPrefix
      value: "{{ parentPrefix }}"
      description: |
        The URL of parent prefix. Either PublicAdvertisedPrefix or
        PublicDelegatedPrefix.
    - name: publicDelegatedSubPrefixs
      description: |
        The list of sub public delegated prefixes that exist for this public
        delegated prefix.
      value:
        - allocatablePrefixLength: {{ allocatablePrefixLength }}
          delegateeProject: "{{ delegateeProject }}"
          description: "{{ description }}"
          enableEnhancedIpv4Allocation: {{ enableEnhancedIpv4Allocation }}
          ipCidrRange: "{{ ipCidrRange }}"
          ipv6AccessType: "{{ ipv6AccessType }}"
          isAddress: {{ isAddress }}
          mode: "{{ mode }}"
          name: "{{ name }}"
          region: "{{ region }}"
          status: "{{ status }}"
    - name: status
      value: "{{ status }}"
      description: |
        [Output Only] The status of the public delegated prefix, which can be one
        of following values:
        - \`INITIALIZING\` The public delegated prefix is being initialized and
        addresses cannot be created yet.
        - \`READY_TO_ANNOUNCE\` The public delegated prefix is a live migration
        prefix and is active.
        - \`ANNOUNCED\` The public delegated prefix is announced and ready to
        use.
        - \`DELETING\` The public delegated prefix is being deprovsioned.
        - \`ACTIVE\` The public delegated prefix is ready to use.
      valid_values: ['ACTIVE', 'ANNOUNCED', 'ANNOUNCED_TO_GOOGLE', 'ANNOUNCED_TO_INTERNET', 'DELETING', 'INITIALIZING', 'READY_TO_ANNOUNCE']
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
        { label: 'global_public_delegated_prefixes_patch', value: 'global_public_delegated_prefixes_patch' }
    ]}
>
<TabItem value="patch">

Patches the specified PublicDelegatedPrefix resource with the data included<br />in the request. This method supportsPATCH<br />semantics and usesJSON merge<br />patch format and processing rules.

```sql
UPDATE google.compute.public_delegated_prefixes
SET 
data__allocatablePrefixLength = {{ allocatablePrefixLength }},
data__description = '{{ description }}',
data__fingerprint = '{{ fingerprint }}',
data__ipCidrRange = '{{ ipCidrRange }}',
data__isLiveMigration = {{ isLiveMigration }},
data__mode = '{{ mode }}',
data__name = '{{ name }}',
data__parentPrefix = '{{ parentPrefix }}',
data__publicDelegatedSubPrefixs = '{{ publicDelegatedSubPrefixs }}',
data__status = '{{ status }}'
WHERE 
region = '{{ region }}' --required
AND public_delegated_prefix = '{{ public_delegated_prefix }}' --required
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
<TabItem value="global_public_delegated_prefixes_patch">

Patches the specified global PublicDelegatedPrefix resource with the data<br />included in the request. This method supportsPATCH<br />semantics and usesJSON merge<br />patch format and processing rules.

```sql
UPDATE google.compute.public_delegated_prefixes
SET 
data__allocatablePrefixLength = {{ allocatablePrefixLength }},
data__description = '{{ description }}',
data__fingerprint = '{{ fingerprint }}',
data__ipCidrRange = '{{ ipCidrRange }}',
data__isLiveMigration = {{ isLiveMigration }},
data__mode = '{{ mode }}',
data__name = '{{ name }}',
data__parentPrefix = '{{ parentPrefix }}',
data__publicDelegatedSubPrefixs = '{{ publicDelegatedSubPrefixs }}',
data__status = '{{ status }}'
WHERE 
public_delegated_prefix = '{{ public_delegated_prefix }}' --required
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
        { label: 'delete', value: 'delete' },
        { label: 'global_public_delegated_prefixes_delete', value: 'global_public_delegated_prefixes_delete' }
    ]}
>
<TabItem value="delete">

Deletes the specified PublicDelegatedPrefix in the given region.

```sql
DELETE FROM google.compute.public_delegated_prefixes
WHERE region = '{{ region }}' --required
AND public_delegated_prefix = '{{ public_delegated_prefix }}' --required
AND project = '{{ project }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
<TabItem value="global_public_delegated_prefixes_delete">

Deletes the specified global PublicDelegatedPrefix.

```sql
DELETE FROM google.compute.public_delegated_prefixes
WHERE public_delegated_prefix = '{{ public_delegated_prefix }}' --required
AND project = '{{ project }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="announce"
    values={[
        { label: 'announce', value: 'announce' },
        { label: 'global_public_delegated_prefixes_list', value: 'global_public_delegated_prefixes_list' },
        { label: 'withdraw', value: 'withdraw' }
    ]}
>
<TabItem value="announce">

Announces the specified PublicDelegatedPrefix in the given region.

```sql
EXEC google.compute.public_delegated_prefixes.announce 
@region='{{ region }}' --required, 
@publicDelegatedPrefix='{{ publicDelegatedPrefix }}' --required, 
@project='{{ project }}' --required, 
@requestId='{{ requestId }}'
;
```
</TabItem>
<TabItem value="global_public_delegated_prefixes_list">

Lists the global PublicDelegatedPrefixes for a project.

```sql
EXEC google.compute.public_delegated_prefixes.global_public_delegated_prefixes_list 
@project='{{ project }}' --required, 
@filter='{{ filter }}', 
@maxResults='{{ maxResults }}', 
@orderBy='{{ orderBy }}', 
@pageToken='{{ pageToken }}', 
@returnPartialSuccess={{ returnPartialSuccess }}
;
```
</TabItem>
<TabItem value="withdraw">

Withdraws the specified PublicDelegatedPrefix in the given region.

```sql
EXEC google.compute.public_delegated_prefixes.withdraw 
@region='{{ region }}' --required, 
@publicDelegatedPrefix='{{ publicDelegatedPrefix }}' --required, 
@project='{{ project }}' --required, 
@requestId='{{ requestId }}'
;
```
</TabItem>
</Tabs>
