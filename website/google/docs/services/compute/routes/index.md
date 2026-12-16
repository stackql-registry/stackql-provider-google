--- 
title: routes
hide_title: false
hide_table_of_contents: false
keywords:
  - routes
  - compute
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the routes resource in the google compute service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>routes</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="routes" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.compute.routes" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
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
    <td>Name of the resource. Provided by the client when the resource is created. The name must be 1-63 characters long, and comply withRFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?`. The first character must be a lowercase letter, and all following characters (except for the last character) must be a dash, lowercase letter, or digit. The last character must be a lowercase letter or digit. (pattern: <code>&#91;a-z&#93;(?:&#91;-a-z0-9&#93;&#123;0,61&#125;&#91;a-z0-9&#93;)?</code>)</td>
</tr>
<tr>
    <td><CopyableCode code="asPaths" /></td>
    <td><code>array</code></td>
    <td>Output only. [Output Only] AS path.</td>
</tr>
<tr>
    <td><CopyableCode code="creationTimestamp" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Creation timestamp inRFC3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>An optional description of this resource. Provide this field when you create the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="destRange" /></td>
    <td><code>string</code></td>
    <td>The destination range of outgoing packets that this route applies to. Both IPv4 and IPv6 are supported. Must specify an IPv4 range (e.g. 192.0.2.0/24) or an IPv6 range in RFC 4291 format (e.g. 2001:db8::/32). IPv6 range will be displayed using RFC 5952 compressed format.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of this resource. Always compute#routes for Route resources. (default: compute#route)</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>Fully-qualified URL of the network that this route applies to.</td>
</tr>
<tr>
    <td><CopyableCode code="nextHopGateway" /></td>
    <td><code>string</code></td>
    <td>The URL to a gateway that should handle matching packets. You can only specify the internet gateway using a full or partial valid URL: projects/project/global/gateways/default-internet-gateway</td>
</tr>
<tr>
    <td><CopyableCode code="nextHopHub" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The full resource name of the Network Connectivity Center hub that will handle matching packets.</td>
</tr>
<tr>
    <td><CopyableCode code="nextHopIlb" /></td>
    <td><code>string</code></td>
    <td>The URL to a forwarding rule of typeloadBalancingScheme=INTERNAL that should handle matching packets or the IP address of the forwarding Rule. For example, the following are all valid URLs:               - https://www.googleapis.com/compute/v1/projects/project/regions/region/forwardingRules/forwardingRule     - regions/region/forwardingRules/forwardingRule   If an IP address is provided, must specify an IPv4 address in dot-decimal notation or an IPv6 address in RFC 4291 format. For example, the following are all valid IP addresses:               - 10.128.0.56       - 2001:db8::2d9:51:0:0       - 2001:db8:0:0:2d9:51:0:0   IPv6 addresses will be displayed using RFC 5952 compressed format (e.g. 2001:db8::2d9:51:0:0). Should never be an IPv4-mapped IPv6 address.</td>
</tr>
<tr>
    <td><CopyableCode code="nextHopInstance" /></td>
    <td><code>string</code></td>
    <td>The URL to an instance that should handle matching packets. You can specify this as a full or partial URL. For example:  https://www.googleapis.com/compute/v1/projects/project/zones/zone/instances/</td>
</tr>
<tr>
    <td><CopyableCode code="nextHopInterRegionCost" /></td>
    <td><code>integer (uint32)</code></td>
    <td>Output only. [Output only] Internal fixed region-to-region cost that Google Cloud calculates based on factors such as network performance, distance, and available bandwidth between regions.</td>
</tr>
<tr>
    <td><CopyableCode code="nextHopInterconnectAttachment" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The URL to an InterconnectAttachment which is the next hop for the route. This field will only be populated for dynamic routes generated by Cloud Router with a linked interconnectAttachment or the static route generated by each L2 Interconnect Attachment.</td>
</tr>
<tr>
    <td><CopyableCode code="nextHopIp" /></td>
    <td><code>string</code></td>
    <td>The network IP address of an instance that should handle matching packets. Both IPv6 address and IPv4 addresses are supported. Must specify an IPv4 address in dot-decimal notation (e.g. 192.0.2.99) or an IPv6 address in RFC 4291 format (e.g. 2001:db8::2d9:51:0:0 or 2001:db8:0:0:2d9:51:0:0). IPv6 addresses will be displayed using RFC 5952 compressed format (e.g. 2001:db8::2d9:51:0:0). Should never be an IPv4-mapped IPv6 address.</td>
</tr>
<tr>
    <td><CopyableCode code="nextHopMed" /></td>
    <td><code>integer (uint32)</code></td>
    <td>Output only. [Output Only] Multi-Exit Discriminator, a BGP route metric that indicates the desirability of a particular route in a network.</td>
</tr>
<tr>
    <td><CopyableCode code="nextHopNetwork" /></td>
    <td><code>string</code></td>
    <td>The URL of the local network if it should handle matching packets.</td>
</tr>
<tr>
    <td><CopyableCode code="nextHopOrigin" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Indicates the origin of the route. Can be IGP (Interior Gateway Protocol), EGP (Exterior Gateway Protocol), or INCOMPLETE. (EGP, IGP, INCOMPLETE)</td>
</tr>
<tr>
    <td><CopyableCode code="nextHopPeering" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The network peering name that should handle matching packets, which should conform to RFC1035.</td>
</tr>
<tr>
    <td><CopyableCode code="nextHopVpnTunnel" /></td>
    <td><code>string</code></td>
    <td>The URL to a VpnTunnel that should handle matching packets.</td>
</tr>
<tr>
    <td><CopyableCode code="params" /></td>
    <td><code>object</code></td>
    <td>Input only. [Input Only] Additional params passed with the request, but not persisted as part of resource payload. (id: RouteParams)</td>
</tr>
<tr>
    <td><CopyableCode code="priority" /></td>
    <td><code>integer (uint32)</code></td>
    <td>The priority of this route. Priority is used to break ties in cases where there is more than one matching route of equal prefix length. In cases where multiple routes have equal prefix length, the one with the lowest-numbered priority value wins. The default value is `1000`. The priority value must be from `0` to `65535`, inclusive.</td>
</tr>
<tr>
    <td><CopyableCode code="routeStatus" /></td>
    <td><code>string</code></td>
    <td>[Output only] The status of the route. This status applies to dynamic routes learned by Cloud Routers. It is also applicable to routes undergoing migration. (ACTIVE, DROPPED, INACTIVE, PENDING)</td>
</tr>
<tr>
    <td><CopyableCode code="routeType" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The type of this route, which can be one of the following values: - 'TRANSIT' for a transit route that this router learned from another Cloud Router and will readvertise to one of its BGP peers  - 'SUBNET' for a route from a subnet of the VPC  - 'BGP' for a route learned from a BGP peer of this router  - 'STATIC' for a static route (BGP, STATIC, SUBNET, TRANSIT)</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Server-defined fully-qualified URL for this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="tags" /></td>
    <td><code>array</code></td>
    <td>A list of instance tags to which this route applies.</td>
</tr>
<tr>
    <td><CopyableCode code="warnings" /></td>
    <td><code>array</code></td>
    <td>Output only. [Output Only] If potential misconfigurations are detected for this route, this field will be populated with warning messages.</td>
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
    <td>A list of Route resources.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. Type of resource. (default: compute#routeList)</td>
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
    <td><a href="#parameter-route"><code>route</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Returns the specified Route resource.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a></td>
    <td>Retrieves the list of Route resources available to the specified project.</td>
</tr>
<tr>
    <td><a href="#insert"><CopyableCode code="insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a Route resource in the specified project using the data included<br />in the request.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-route"><code>route</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes the specified Route resource.</td>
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
<tr id="parameter-route">
    <td><CopyableCode code="route" /></td>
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
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Returns the specified Route resource.

```sql
SELECT
id,
name,
asPaths,
creationTimestamp,
description,
destRange,
kind,
network,
nextHopGateway,
nextHopHub,
nextHopIlb,
nextHopInstance,
nextHopInterRegionCost,
nextHopInterconnectAttachment,
nextHopIp,
nextHopMed,
nextHopNetwork,
nextHopOrigin,
nextHopPeering,
nextHopVpnTunnel,
params,
priority,
routeStatus,
routeType,
selfLink,
tags,
warnings
FROM google.compute.routes
WHERE route = '{{ route }}' -- required
AND project = '{{ project }}' -- required
;
```
</TabItem>
<TabItem value="list">

Retrieves the list of Route resources available to the specified project.

```sql
SELECT
id,
items,
kind,
nextPageToken,
selfLink,
warning
FROM google.compute.routes
WHERE project = '{{ project }}' -- required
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
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="insert">

Creates a Route resource in the specified project using the data included<br />in the request.

```sql
INSERT INTO google.compute.routes (
data__description,
data__destRange,
data__name,
data__network,
data__nextHopGateway,
data__nextHopIlb,
data__nextHopInstance,
data__nextHopIp,
data__nextHopNetwork,
data__nextHopVpnTunnel,
data__params,
data__priority,
data__routeStatus,
data__selfLink,
data__tags,
project,
request_id
)
SELECT 
'{{ description }}',
'{{ destRange }}',
'{{ name }}',
'{{ network }}',
'{{ nextHopGateway }}',
'{{ nextHopIlb }}',
'{{ nextHopInstance }}',
'{{ nextHopIp }}',
'{{ nextHopNetwork }}',
'{{ nextHopVpnTunnel }}',
'{{ params }}',
{{ priority }},
'{{ routeStatus }}',
'{{ selfLink }}',
'{{ tags }}',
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
- name: routes
  props:
    - name: project
      value: "{{ project }}"
      description: Required parameter for the routes resource.
    - name: description
      value: "{{ description }}"
      description: |
        An optional description of this resource. Provide this field when you
        create the resource.
    - name: destRange
      value: "{{ destRange }}"
      description: |
        The destination range of outgoing packets that this route applies to. Both
        IPv4 and IPv6 are supported.
        Must specify an IPv4 range (e.g. 192.0.2.0/24) or an IPv6 range in RFC 4291
        format (e.g. 2001:db8::/32). IPv6 range will be displayed using RFC 5952
        compressed format.
    - name: name
      value: "{{ name }}"
      description: |
        Name of the resource. Provided by the client when the resource is created.
        The name must be 1-63 characters long, and comply withRFC1035.
        Specifically, the name must be 1-63 characters long and match the regular
        expression \`[a-z]([-a-z0-9]*[a-z0-9])?\`. The first character must be a
        lowercase letter, and all following characters (except for the last
        character) must be a dash, lowercase letter, or digit. The last character
        must be a lowercase letter or digit.
    - name: network
      value: "{{ network }}"
      description: |
        Fully-qualified URL of the network that this route applies to.
    - name: nextHopGateway
      value: "{{ nextHopGateway }}"
      description: |
        The URL to a gateway that should handle matching packets.
        You can only specify the internet gateway using a full or
        partial valid URL: projects/project/global/gateways/default-internet-gateway
    - name: nextHopIlb
      value: "{{ nextHopIlb }}"
      description: |
        The URL to a forwarding rule of typeloadBalancingScheme=INTERNAL that should handle matching
        packets or the IP address of the forwarding Rule.
        For example, the following are all valid URLs:
        - https://www.googleapis.com/compute/v1/projects/project/regions/region/forwardingRules/forwardingRule
        - regions/region/forwardingRules/forwardingRule
        If an IP address is provided, must specify an IPv4 address in dot-decimal
        notation or an IPv6 address in RFC 4291 format. For example, the following
        are all valid IP addresses:
        - 10.128.0.56
        - 2001:db8::2d9:51:0:0
        - 2001:db8:0:0:2d9:51:0:0
        IPv6 addresses will be displayed using RFC 5952 compressed format (e.g.
        2001:db8::2d9:51:0:0). Should never be an IPv4-mapped IPv6 address.
    - name: nextHopInstance
      value: "{{ nextHopInstance }}"
      description: |
        The URL to an instance that should handle matching packets. You can specify
        this as a full or partial URL.
        For example:
        https://www.googleapis.com/compute/v1/projects/project/zones/zone/instances/
    - name: nextHopIp
      value: "{{ nextHopIp }}"
      description: |
        The network IP address of an instance that should handle matching packets.
        Both IPv6 address and IPv4 addresses are supported.
        Must specify an IPv4 address in dot-decimal notation (e.g. 192.0.2.99) or
        an IPv6 address in RFC 4291 format (e.g. 2001:db8::2d9:51:0:0 or
        2001:db8:0:0:2d9:51:0:0). IPv6 addresses will be displayed using RFC 5952
        compressed format (e.g. 2001:db8::2d9:51:0:0). Should never be an
        IPv4-mapped IPv6 address.
    - name: nextHopNetwork
      value: "{{ nextHopNetwork }}"
      description: |
        The URL of the local network if it should handle matching packets.
    - name: nextHopVpnTunnel
      value: "{{ nextHopVpnTunnel }}"
      description: |
        The URL to a VpnTunnel that should handle matching packets.
    - name: params
      description: |
        Input only. [Input Only] Additional params passed with the request, but not persisted
        as part of resource payload.
      value:
        resourceManagerTags: "{{ resourceManagerTags }}"
    - name: priority
      value: {{ priority }}
      description: |
        The priority of this route. Priority is used to break ties in cases
        where there is more than one matching route of equal prefix length. In
        cases where multiple routes have equal prefix length, the one with the
        lowest-numbered priority value wins. The default value is \`1000\`. The
        priority value must be from \`0\` to \`65535\`, inclusive.
    - name: routeStatus
      value: "{{ routeStatus }}"
      description: |
        [Output only] The status of the route. This status applies to
        dynamic routes learned by Cloud Routers. It is also applicable to routes
        undergoing migration.
      valid_values: ['ACTIVE', 'DROPPED', 'INACTIVE', 'PENDING']
    - name: selfLink
      value: "{{ selfLink }}"
      description: |
        [Output Only] Server-defined fully-qualified URL for this resource.
    - name: tags
      value:
        - "{{ tags }}"
      description: |
        A list of instance tags to which this route applies.
    - name: request_id
      value: "{{ request_id }}"
`}</CodeBlock>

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

Deletes the specified Route resource.

```sql
DELETE FROM google.compute.routes
WHERE route = '{{ route }}' --required
AND project = '{{ project }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>
