--- 
title: service_attachments
hide_title: false
hide_table_of_contents: false
keywords:
  - service_attachments
  - compute
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: Query, deploy and manage google resources using SQL
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>service_attachments</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="service_attachments" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.compute.service_attachments" /></td></tr>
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
    <td>Output only. [Output Only] The unique identifier for the resource type. The server generates this identifier.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Name of the resource. Provided by the client when the resource is created. The name must be 1-63 characters long, and comply withRFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash. (pattern: <code>&#91;a-z&#93;(?:&#91;-a-z0-9&#93;&#123;0,61&#125;&#91;a-z0-9&#93;)?</code>)</td>
</tr>
<tr>
    <td><CopyableCode code="connectedEndpoints" /></td>
    <td><code>array</code></td>
    <td>Output only. [Output Only] An array of connections for all the consumers connected to this service attachment.</td>
</tr>
<tr>
    <td><CopyableCode code="connectionPreference" /></td>
    <td><code>string</code></td>
    <td>The connection preference of service attachment. The value can be set to ACCEPT_AUTOMATIC. An ACCEPT_AUTOMATIC service attachment is one that always accepts the connection from consumer forwarding rules. (ACCEPT_AUTOMATIC, ACCEPT_MANUAL, CONNECTION_PREFERENCE_UNSPECIFIED)</td>
</tr>
<tr>
    <td><CopyableCode code="consumerAcceptLists" /></td>
    <td><code>array</code></td>
    <td>Specifies which consumer projects or networks are allowed to connect to the service attachment. Each project or network has a connection limit. A given service attachment can manage connections at either the project or network level. Therefore, both the accept and reject lists for a given service attachment must contain either only projects or only networks or only endpoints.</td>
</tr>
<tr>
    <td><CopyableCode code="consumerRejectLists" /></td>
    <td><code>array</code></td>
    <td>Specifies a list of projects or networks that are not allowed to connect to this service attachment. The project can be specified using its project ID or project number and the network can be specified using its URL. A given service attachment can manage connections at either the project or network level. Therefore, both the reject and accept lists for a given service attachment must contain either only projects or only networks.</td>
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
    <td><CopyableCode code="domainNames" /></td>
    <td><code>array</code></td>
    <td>If specified, the domain name will be used during the integration between the PSC connected endpoints and the Cloud DNS. For example, this is a valid domain name: "p.mycompany.com.". Current max number of domain names supported is 1.</td>
</tr>
<tr>
    <td><CopyableCode code="enableProxyProtocol" /></td>
    <td><code>boolean</code></td>
    <td>If true, enable the proxy protocol which is for supplying client TCP/IP address data in TCP connections that traverse proxies on their way to destination servers.</td>
</tr>
<tr>
    <td><CopyableCode code="fingerprint" /></td>
    <td><code>string (byte)</code></td>
    <td>Fingerprint of this resource. A hash of the contents stored in this object. This field is used in optimistic locking. This field will be ignored when inserting a ServiceAttachment. An up-to-date fingerprint must be provided in order to patch/update the ServiceAttachment; otherwise, the request will fail with error 412 conditionNotMet. To see the latest fingerprint, make a get() request to retrieve the ServiceAttachment.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of the resource. Alwayscompute#serviceAttachment for service attachments. (default: compute#serviceAttachment)</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>object</code></td>
    <td>Metadata of the service attachment.</td>
</tr>
<tr>
    <td><CopyableCode code="natIpsPerEndpoint" /></td>
    <td><code>integer (uint32)</code></td>
    <td>The number of NAT IP addresses to be allocated per connected endpoint. If not specified, the default value is 1.</td>
</tr>
<tr>
    <td><CopyableCode code="natSubnets" /></td>
    <td><code>array</code></td>
    <td>An array of URLs where each entry is the URL of a subnet provided by the service producer to use for NAT in this service attachment.</td>
</tr>
<tr>
    <td><CopyableCode code="producerForwardingRule" /></td>
    <td><code>string</code></td>
    <td>The URL of a forwarding rule with loadBalancingScheme INTERNAL* that is serving the endpoint identified by this service attachment.</td>
</tr>
<tr>
    <td><CopyableCode code="propagatedConnectionLimit" /></td>
    <td><code>integer (uint32)</code></td>
    <td>The number of consumer spokes that connected Private Service Connect endpoints can be propagated to through Network Connectivity Center. This limit lets the service producer limit how many propagated Private Service Connect connections can be established to this service attachment from a single consumer.  If the connection preference of the service attachment is ACCEPT_MANUAL, the limit applies to each project or network that is listed in the consumer accept list. If the connection preference of the service attachment is ACCEPT_AUTOMATIC, the limit applies to each project that contains a connected endpoint.  If unspecified, the default propagated connection limit is 250.</td>
</tr>
<tr>
    <td><CopyableCode code="pscServiceAttachmentId" /></td>
    <td><code>object</code></td>
    <td>Output only. [Output Only] An 128-bit global unique ID of the PSC service attachment. (id: Uint128)</td>
</tr>
<tr>
    <td><CopyableCode code="reconcileConnections" /></td>
    <td><code>boolean</code></td>
    <td>This flag determines whether a consumer accept/reject list change can reconcile the statuses of existing ACCEPTED or REJECTED PSC endpoints.             -  If false, connection policy update will only affect existing PENDING     PSC endpoints. Existing ACCEPTED/REJECTED endpoints will remain untouched     regardless how the connection policy is modified .     -  If true,     update will affect both PENDING and ACCEPTED/REJECTED PSC endpoints. For     example, an ACCEPTED PSC endpoint will be moved to REJECTED if its project     is added to the reject list.   For newly created service attachment, this boolean defaults to false.</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] URL of the region where the service attachment resides. This field applies only to the region resource. You must specify this field as part of the HTTP request URL. It is not settable as a field in the request body.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="targetService" /></td>
    <td><code>string</code></td>
    <td>The URL of a service serving the endpoint identified by this service attachment.</td>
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
    <td>A list of ServiceAttachment resources.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of the resource. Alwayscompute#serviceAttachment for service attachments. (default: compute#serviceAttachmentList)</td>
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
    <td><CopyableCode code="connectedEndpoints" /></td>
    <td><code>array</code></td>
    <td>Output only. [Output Only] An array of connections for all the consumers connected to this service attachment.</td>
</tr>
<tr>
    <td><CopyableCode code="connectionPreference" /></td>
    <td><code>string</code></td>
    <td>The connection preference of service attachment. The value can be set to ACCEPT_AUTOMATIC. An ACCEPT_AUTOMATIC service attachment is one that always accepts the connection from consumer forwarding rules. (ACCEPT_AUTOMATIC, ACCEPT_MANUAL, CONNECTION_PREFERENCE_UNSPECIFIED)</td>
</tr>
<tr>
    <td><CopyableCode code="consumerAcceptLists" /></td>
    <td><code>array</code></td>
    <td>Specifies which consumer projects or networks are allowed to connect to the service attachment. Each project or network has a connection limit. A given service attachment can manage connections at either the project or network level. Therefore, both the accept and reject lists for a given service attachment must contain either only projects or only networks or only endpoints.</td>
</tr>
<tr>
    <td><CopyableCode code="consumerRejectLists" /></td>
    <td><code>array</code></td>
    <td>Specifies a list of projects or networks that are not allowed to connect to this service attachment. The project can be specified using its project ID or project number and the network can be specified using its URL. A given service attachment can manage connections at either the project or network level. Therefore, both the reject and accept lists for a given service attachment must contain either only projects or only networks.</td>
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
    <td><CopyableCode code="domainNames" /></td>
    <td><code>array</code></td>
    <td>If specified, the domain name will be used during the integration between the PSC connected endpoints and the Cloud DNS. For example, this is a valid domain name: "p.mycompany.com.". Current max number of domain names supported is 1.</td>
</tr>
<tr>
    <td><CopyableCode code="enableProxyProtocol" /></td>
    <td><code>boolean</code></td>
    <td>If true, enable the proxy protocol which is for supplying client TCP/IP address data in TCP connections that traverse proxies on their way to destination servers.</td>
</tr>
<tr>
    <td><CopyableCode code="fingerprint" /></td>
    <td><code>string (byte)</code></td>
    <td>Fingerprint of this resource. A hash of the contents stored in this object. This field is used in optimistic locking. This field will be ignored when inserting a ServiceAttachment. An up-to-date fingerprint must be provided in order to patch/update the ServiceAttachment; otherwise, the request will fail with error 412 conditionNotMet. To see the latest fingerprint, make a get() request to retrieve the ServiceAttachment.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of the resource. Alwayscompute#serviceAttachment for service attachments. (default: compute#serviceAttachment)</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>object</code></td>
    <td>Metadata of the service attachment.</td>
</tr>
<tr>
    <td><CopyableCode code="natIpsPerEndpoint" /></td>
    <td><code>integer (uint32)</code></td>
    <td>The number of NAT IP addresses to be allocated per connected endpoint. If not specified, the default value is 1.</td>
</tr>
<tr>
    <td><CopyableCode code="natSubnets" /></td>
    <td><code>array</code></td>
    <td>An array of URLs where each entry is the URL of a subnet provided by the service producer to use for NAT in this service attachment.</td>
</tr>
<tr>
    <td><CopyableCode code="producerForwardingRule" /></td>
    <td><code>string</code></td>
    <td>The URL of a forwarding rule with loadBalancingScheme INTERNAL* that is serving the endpoint identified by this service attachment.</td>
</tr>
<tr>
    <td><CopyableCode code="propagatedConnectionLimit" /></td>
    <td><code>integer (uint32)</code></td>
    <td>The number of consumer spokes that connected Private Service Connect endpoints can be propagated to through Network Connectivity Center. This limit lets the service producer limit how many propagated Private Service Connect connections can be established to this service attachment from a single consumer.  If the connection preference of the service attachment is ACCEPT_MANUAL, the limit applies to each project or network that is listed in the consumer accept list. If the connection preference of the service attachment is ACCEPT_AUTOMATIC, the limit applies to each project that contains a connected endpoint.  If unspecified, the default propagated connection limit is 250.</td>
</tr>
<tr>
    <td><CopyableCode code="pscServiceAttachmentId" /></td>
    <td><code>object</code></td>
    <td>Output only. [Output Only] An 128-bit global unique ID of the PSC service attachment. (id: Uint128)</td>
</tr>
<tr>
    <td><CopyableCode code="reconcileConnections" /></td>
    <td><code>boolean</code></td>
    <td>This flag determines whether a consumer accept/reject list change can reconcile the statuses of existing ACCEPTED or REJECTED PSC endpoints.             -  If false, connection policy update will only affect existing PENDING     PSC endpoints. Existing ACCEPTED/REJECTED endpoints will remain untouched     regardless how the connection policy is modified .     -  If true,     update will affect both PENDING and ACCEPTED/REJECTED PSC endpoints. For     example, an ACCEPTED PSC endpoint will be moved to REJECTED if its project     is added to the reject list.   For newly created service attachment, this boolean defaults to false.</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] URL of the region where the service attachment resides. This field applies only to the region resource. You must specify this field as part of the HTTP request URL. It is not settable as a field in the request body.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="targetService" /></td>
    <td><code>string</code></td>
    <td>The URL of a service serving the endpoint identified by this service attachment.</td>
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
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-service_attachment"><code>service_attachment</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-show_nat_ips"><code>show_nat_ips</code></a></td>
    <td>Returns the specified ServiceAttachment resource in the given scope.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a></td>
    <td>Lists the ServiceAttachments for a project in the given scope.</td>
</tr>
<tr>
    <td><a href="#aggregated_list"><CopyableCode code="aggregated_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-include_all_scopes"><code>include_all_scopes</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a>, <a href="#parameter-service_project_number"><code>service_project_number</code></a></td>
    <td>Retrieves the list of all ServiceAttachment resources,<br />regional and global, available to the specified project.<br /><br />To prevent failure, Google recommends that you set the<br />`returnPartialSuccess` parameter to `true`.</td>
</tr>
<tr>
    <td><a href="#insert"><CopyableCode code="insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a ServiceAttachment in the specified project in the given scope<br />using the parameters that are included in the request.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-service_attachment"><code>service_attachment</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Patches the specified ServiceAttachment resource with the data included in<br />the request. This method supports PATCH<br />semantics and usesJSON merge<br />patch format and processing rules.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-service_attachment"><code>service_attachment</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes the specified ServiceAttachment in the given scope</td>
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
<tr id="parameter-region">
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-service_attachment">
    <td><CopyableCode code="service_attachment" /></td>
    <td><code>string</code></td>
    <td> (wire: serviceAttachment)</td>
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
<tr id="parameter-show_nat_ips">
    <td><CopyableCode code="show_nat_ips" /></td>
    <td><code>boolean</code></td>
    <td> (wire: showNatIps)</td>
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

Returns the specified ServiceAttachment resource in the given scope.

```sql
SELECT
id,
name,
connectedEndpoints,
connectionPreference,
consumerAcceptLists,
consumerRejectLists,
creationTimestamp,
description,
domainNames,
enableProxyProtocol,
fingerprint,
kind,
metadata,
natIpsPerEndpoint,
natSubnets,
producerForwardingRule,
propagatedConnectionLimit,
pscServiceAttachmentId,
reconcileConnections,
region,
selfLink,
targetService
FROM google.compute.service_attachments
WHERE region = '{{ region }}' -- required
AND service_attachment = '{{ service_attachment }}' -- required
AND project = '{{ project }}' -- required
AND show_nat_ips = '{{ show_nat_ips }}'
;
```
</TabItem>
<TabItem value="list">

Lists the ServiceAttachments for a project in the given scope.

```sql
SELECT
id,
items,
kind,
nextPageToken,
selfLink,
warning
FROM google.compute.service_attachments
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

Retrieves the list of all ServiceAttachment resources,<br />regional and global, available to the specified project.<br /><br />To prevent failure, Google recommends that you set the<br />`returnPartialSuccess` parameter to `true`.

```sql
SELECT
id,
name,
connectedEndpoints,
connectionPreference,
consumerAcceptLists,
consumerRejectLists,
creationTimestamp,
description,
domainNames,
enableProxyProtocol,
fingerprint,
kind,
metadata,
natIpsPerEndpoint,
natSubnets,
producerForwardingRule,
propagatedConnectionLimit,
pscServiceAttachmentId,
reconcileConnections,
region,
selfLink,
targetService
FROM google.compute.service_attachments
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

Creates a ServiceAttachment in the specified project in the given scope<br />using the parameters that are included in the request.

```sql
INSERT INTO google.compute.service_attachments (
data__connectionPreference,
data__consumerAcceptLists,
data__consumerRejectLists,
data__description,
data__domainNames,
data__enableProxyProtocol,
data__fingerprint,
data__metadata,
data__name,
data__natIpsPerEndpoint,
data__natSubnets,
data__producerForwardingRule,
data__propagatedConnectionLimit,
data__reconcileConnections,
data__targetService,
region,
project,
request_id
)
SELECT 
'{{ connectionPreference }}',
'{{ consumerAcceptLists }}',
'{{ consumerRejectLists }}',
'{{ description }}',
'{{ domainNames }}',
{{ enableProxyProtocol }},
'{{ fingerprint }}',
'{{ metadata }}',
'{{ name }}',
{{ natIpsPerEndpoint }},
'{{ natSubnets }}',
'{{ producerForwardingRule }}',
{{ propagatedConnectionLimit }},
{{ reconcileConnections }},
'{{ targetService }}',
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
- name: service_attachments
  props:
    - name: region
      value: "{{ region }}"
      description: Required parameter for the service_attachments resource.
    - name: project
      value: "{{ project }}"
      description: Required parameter for the service_attachments resource.
    - name: connectionPreference
      value: "{{ connectionPreference }}"
      description: |
        The connection preference of service attachment. The value can be set
        to ACCEPT_AUTOMATIC. An ACCEPT_AUTOMATIC
        service attachment is one that always accepts the connection from consumer
        forwarding rules.
      valid_values: ['ACCEPT_AUTOMATIC', 'ACCEPT_MANUAL', 'CONNECTION_PREFERENCE_UNSPECIFIED']
    - name: consumerAcceptLists
      description: |
        Specifies which consumer projects or networks are allowed to connect to the
        service attachment. Each project or network has a connection limit. A given
        service attachment can manage connections at either the project or network
        level. Therefore, both the accept and reject lists for a given service
        attachment must contain either only projects or only networks or only
        endpoints.
      value:
        - connectionLimit: {{ connectionLimit }}
          endpointUrl: "{{ endpointUrl }}"
          networkUrl: "{{ networkUrl }}"
          projectIdOrNum: "{{ projectIdOrNum }}"
    - name: consumerRejectLists
      value:
        - "{{ consumerRejectLists }}"
      description: |
        Specifies a list of projects or networks that are not allowed to connect to
        this service attachment. The project can be specified using its project ID
        or project number and the network can be specified using its URL. A given
        service attachment can manage connections at either the project or network
        level. Therefore, both the reject and accept lists for a given service
        attachment must contain either only projects or only networks.
    - name: description
      value: "{{ description }}"
      description: |
        An optional description of this resource. Provide this property when you
        create the resource.
    - name: domainNames
      value:
        - "{{ domainNames }}"
      description: |
        If specified, the domain name will be used during the integration between
        the PSC connected endpoints and the Cloud DNS. For example, this is a valid
        domain name: "p.mycompany.com.". Current max number of domain names
        supported is 1.
    - name: enableProxyProtocol
      value: {{ enableProxyProtocol }}
      description: |
        If true, enable the proxy protocol which is for supplying client TCP/IP
        address data in TCP connections that traverse proxies on their way to
        destination servers.
    - name: fingerprint
      value: "{{ fingerprint }}"
      description: |
        Fingerprint of this resource. A hash of the contents stored in this object.
        This field is used in optimistic locking. This field will be ignored when
        inserting a ServiceAttachment. An up-to-date fingerprint must
        be provided in order to patch/update the ServiceAttachment; otherwise, the
        request will fail with error 412 conditionNotMet. To see the
        latest fingerprint, make a get() request to retrieve the
        ServiceAttachment.
    - name: metadata
      value: "{{ metadata }}"
      description: |
        Metadata of the service attachment.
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
    - name: natIpsPerEndpoint
      value: {{ natIpsPerEndpoint }}
      description: |
        The number of NAT IP addresses to be allocated per connected endpoint.
        If not specified, the default value is 1.
    - name: natSubnets
      value:
        - "{{ natSubnets }}"
      description: |
        An array of URLs where each entry is the URL of a subnet provided
        by the service producer to use for NAT in this service attachment.
    - name: producerForwardingRule
      value: "{{ producerForwardingRule }}"
      description: |
        The URL of a forwarding rule with loadBalancingScheme INTERNAL* that is
        serving the endpoint identified by this service attachment.
    - name: propagatedConnectionLimit
      value: {{ propagatedConnectionLimit }}
      description: |
        The number of consumer spokes that connected Private Service Connect
        endpoints can be propagated to through Network Connectivity Center. This
        limit lets the service producer limit how many propagated Private Service
        Connect connections can be established to this service attachment from a
        single consumer.
        If the connection preference of the service attachment is ACCEPT_MANUAL,
        the limit applies to each project or network that is listed in the consumer
        accept list. If the connection preference of the service attachment is
        ACCEPT_AUTOMATIC, the limit applies to each project that contains a
        connected endpoint.
        If unspecified, the default propagated connection limit is 250.
    - name: reconcileConnections
      value: {{ reconcileConnections }}
      description: |
        This flag determines whether a consumer accept/reject list change can
        reconcile the statuses of existing ACCEPTED or REJECTED PSC endpoints.
        -  If false, connection policy update will only affect existing PENDING
        PSC endpoints. Existing ACCEPTED/REJECTED endpoints will remain untouched
        regardless how the connection policy is modified .
        -  If true,
        update will affect both PENDING and ACCEPTED/REJECTED PSC endpoints. For
        example, an ACCEPTED PSC endpoint will be moved to REJECTED if its project
        is added to the reject list.
        For newly created service attachment, this boolean defaults to false.
    - name: targetService
      value: "{{ targetService }}"
      description: |
        The URL of a service serving the endpoint identified by this service
        attachment.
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

Patches the specified ServiceAttachment resource with the data included in<br />the request. This method supports PATCH<br />semantics and usesJSON merge<br />patch format and processing rules.

```sql
UPDATE google.compute.service_attachments
SET 
data__connectionPreference = '{{ connectionPreference }}',
data__consumerAcceptLists = '{{ consumerAcceptLists }}',
data__consumerRejectLists = '{{ consumerRejectLists }}',
data__description = '{{ description }}',
data__domainNames = '{{ domainNames }}',
data__enableProxyProtocol = {{ enableProxyProtocol }},
data__fingerprint = '{{ fingerprint }}',
data__metadata = '{{ metadata }}',
data__name = '{{ name }}',
data__natIpsPerEndpoint = {{ natIpsPerEndpoint }},
data__natSubnets = '{{ natSubnets }}',
data__producerForwardingRule = '{{ producerForwardingRule }}',
data__propagatedConnectionLimit = {{ propagatedConnectionLimit }},
data__reconcileConnections = {{ reconcileConnections }},
data__targetService = '{{ targetService }}'
WHERE 
region = '{{ region }}' --required
AND service_attachment = '{{ service_attachment }}' --required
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

Deletes the specified ServiceAttachment in the given scope

```sql
DELETE FROM google.compute.service_attachments
WHERE region = '{{ region }}' --required
AND service_attachment = '{{ service_attachment }}' --required
AND project = '{{ project }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>
