--- 
title: addresses
hide_title: false
hide_table_of_contents: false
keywords:
  - addresses
  - compute
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the addresses resource in the google compute service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>addresses</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="addresses" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.compute.addresses" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'global_addresses_get', value: 'global_addresses_get' },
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
    <td>Output only. [Output Only] The unique identifier for the resource. This identifier is defined by the server.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Name of the resource. Provided by the client when the resource is created. The name must be 1-63 characters long, and comply withRFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?`. The first character must be a lowercase letter, and all following characters (except for the last character) must be a dash, lowercase letter, or digit. The last character must be a lowercase letter or digit. (pattern: <code>&#91;a-z&#93;(?:&#91;-a-z0-9&#93;&#123;0,61&#125;&#91;a-z0-9&#93;)?</code>)</td>
</tr>
<tr>
    <td><CopyableCode code="address" /></td>
    <td><code>string</code></td>
    <td>The static IP address represented by this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="addressType" /></td>
    <td><code>string</code></td>
    <td>The type of address to reserve, either INTERNAL orEXTERNAL. If unspecified, defaults to EXTERNAL. (EXTERNAL, INTERNAL, UNSPECIFIED_TYPE)</td>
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
    <td><CopyableCode code="ipCollection" /></td>
    <td><code>string</code></td>
    <td>Reference to the source of IP addresses.  It supports the following cases:        -       Case 1: PublicDelegatedPrefix (PDP) for BYOIP external      addresses. If an IPv4 PDP is used, the PDP must support enhanced IPv4      allocations. If an IPv6 PDP is used, the PDP must be in      EXTERNAL_IPV6_FORWARDING_RULE_CREATION mode.    -       Case 2: Internal Range for global internal addresses.    Use one of the following formats to specify the resource:  For a Public Delegated Prefix:        -     Full resource URL:https://www.googleapis.com/compute/v1/projects/projectId/regions/region/publicDelegatedPrefixes/pdp    - Partial URL:       - projects/projectId/regions/region/publicDelegatedPrefixes/pdp-name       - regions/region/publicDelegatedPrefixes/pdp-name       For an Internal Range:        - Full URL:https://networkconnectivity.googleapis.com/v1/projects/project/locations/global/internalRanges/internal-range    - Partial URL:projects/project/locations/global/internalRanges/internal-range</td>
</tr>
<tr>
    <td><CopyableCode code="ipVersion" /></td>
    <td><code>string</code></td>
    <td>The IP version that will be used by this address. Valid options areIPV4 or IPV6. (IPV4, IPV6, UNSPECIFIED_VERSION)</td>
</tr>
<tr>
    <td><CopyableCode code="ipv6EndpointType" /></td>
    <td><code>string</code></td>
    <td>The endpoint type of this address, which should be VM or NETLB. This is used for deciding which type of endpoint this address can be used after the external IPv6 address reservation. (NETLB, VM)</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of the resource. Always compute#address for addresses. (default: compute#address)</td>
</tr>
<tr>
    <td><CopyableCode code="labelFingerprint" /></td>
    <td><code>string (byte)</code></td>
    <td>A fingerprint for the labels being applied to this Address, which is essentially a hash of the labels set used for optimistic locking. The fingerprint is initially generated by Compute Engine and changes after every request to modify or update labels. You must always provide an up-to-date fingerprint hash in order to update or change labels, otherwise the request will fail with error412 conditionNotMet.  To see the latest fingerprint, make a get() request to retrieve an Address.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Labels for this resource. These can only be added or modified by thesetLabels method. Each label key/value pair must comply withRFC1035. Label values may be empty.</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>The URL of the network in which to reserve the address. This field can only be used with INTERNAL type with theVPC_PEERING purpose.</td>
</tr>
<tr>
    <td><CopyableCode code="networkTier" /></td>
    <td><code>string</code></td>
    <td>This signifies the networking tier used for configuring this address and can only take the following values: PREMIUM orSTANDARD. Internal IP addresses are always Premium Tier; global external IP addresses are always Premium Tier; regional external IP addresses can be either Standard or Premium Tier.  If this field is not specified, it is assumed to be PREMIUM. (FIXED_STANDARD, PREMIUM, STANDARD, STANDARD_OVERRIDES_FIXED_STANDARD)</td>
</tr>
<tr>
    <td><CopyableCode code="prefixLength" /></td>
    <td><code>integer (int32)</code></td>
    <td>The prefix length if the resource represents an IP range.</td>
</tr>
<tr>
    <td><CopyableCode code="purpose" /></td>
    <td><code>string</code></td>
    <td>The purpose of this resource, which can be one of the following values:              - GCE_ENDPOINT for addresses that are used by VM      instances, alias IP ranges, load balancers, and similar resources.      - DNS_RESOLVER for a DNS resolver address in a subnetwork        for a Cloud DNS  inbound        forwarder IP addresses (regional internal IP address in a subnet of        a VPC network)      - VPC_PEERING for global internal IP addresses used for                  private services access allocated ranges.      - NAT_AUTO for the regional external IP addresses used by           Cloud NAT when allocating addresses using                      automatic NAT IP address allocation.      - IPSEC_INTERCONNECT for addresses created from a private      IP range that are reserved for a VLAN attachment in an      *HA VPN over Cloud Interconnect* configuration. These addresses      are regional resources.      - `SHARED_LOADBALANCER_VIP` for an internal IP address that is assigned      to multiple internal forwarding rules.      - `PRIVATE_SERVICE_CONNECT` for a private network address that is      used to configure Private Service Connect. Only global internal addresses      can use this purpose.      - `PASSTHROUGH_LOAD_BALANCER_AVAILABILITY_GROUP0` for addresses      that can only be assigned to global external Passthrough Network Load      Balancer forwarding rules, as an Availability Group 0 address.      - `PASSTHROUGH_LOAD_BALANCER_AVAILABILITY_GROUP1` for addresses that      can only be assigned to global external Passthrough Network Load Balancer      forwarding rules, as an Availability Group 1 address. (DNS_RESOLVER, GCE_ENDPOINT, IPSEC_INTERCONNECT, NAT_AUTO, PRIVATE_SERVICE_CONNECT, SERVERLESS, SHARED_LOADBALANCER_VIP, VPC_PEERING)</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The URL of the region where a regional address resides. For regional addresses, you must specify the region as a path parameter in the HTTP request URL. *This field is not applicable to global addresses.*</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The status of the address, which can be one ofRESERVING, RESERVED, or IN_USE. An address that is RESERVING is currently in the process of being reserved. A RESERVED address is currently reserved and available to use. An IN_USE address is currently being used by another resource and is not available. (IN_USE, RESERVED, RESERVING)</td>
</tr>
<tr>
    <td><CopyableCode code="subnetwork" /></td>
    <td><code>string</code></td>
    <td>The URL of the subnetwork in which to reserve the address. If an IP address is specified, it must be within the subnetwork's IP range. This field can only be used with INTERNAL type with aGCE_ENDPOINT or DNS_RESOLVER purpose.</td>
</tr>
<tr>
    <td><CopyableCode code="users" /></td>
    <td><code>array</code></td>
    <td>[Output Only] The URLs of the resources that are using this address.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="global_addresses_get">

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
    <td><CopyableCode code="address" /></td>
    <td><code>string</code></td>
    <td>The static IP address represented by this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="addressType" /></td>
    <td><code>string</code></td>
    <td>The type of address to reserve, either INTERNAL orEXTERNAL. If unspecified, defaults to EXTERNAL. (EXTERNAL, INTERNAL, UNSPECIFIED_TYPE)</td>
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
    <td><CopyableCode code="ipCollection" /></td>
    <td><code>string</code></td>
    <td>Reference to the source of IP addresses.  It supports the following cases:        -       Case 1: PublicDelegatedPrefix (PDP) for BYOIP external      addresses. If an IPv4 PDP is used, the PDP must support enhanced IPv4      allocations. If an IPv6 PDP is used, the PDP must be in      EXTERNAL_IPV6_FORWARDING_RULE_CREATION mode.    -       Case 2: Internal Range for global internal addresses.    Use one of the following formats to specify the resource:  For a Public Delegated Prefix:        -     Full resource URL:https://www.googleapis.com/compute/v1/projects/projectId/regions/region/publicDelegatedPrefixes/pdp    - Partial URL:       - projects/projectId/regions/region/publicDelegatedPrefixes/pdp-name       - regions/region/publicDelegatedPrefixes/pdp-name       For an Internal Range:        - Full URL:https://networkconnectivity.googleapis.com/v1/projects/project/locations/global/internalRanges/internal-range    - Partial URL:projects/project/locations/global/internalRanges/internal-range</td>
</tr>
<tr>
    <td><CopyableCode code="ipVersion" /></td>
    <td><code>string</code></td>
    <td>The IP version that will be used by this address. Valid options areIPV4 or IPV6. (IPV4, IPV6, UNSPECIFIED_VERSION)</td>
</tr>
<tr>
    <td><CopyableCode code="ipv6EndpointType" /></td>
    <td><code>string</code></td>
    <td>The endpoint type of this address, which should be VM or NETLB. This is used for deciding which type of endpoint this address can be used after the external IPv6 address reservation. (NETLB, VM)</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of the resource. Always compute#address for addresses. (default: compute#address)</td>
</tr>
<tr>
    <td><CopyableCode code="labelFingerprint" /></td>
    <td><code>string (byte)</code></td>
    <td>A fingerprint for the labels being applied to this Address, which is essentially a hash of the labels set used for optimistic locking. The fingerprint is initially generated by Compute Engine and changes after every request to modify or update labels. You must always provide an up-to-date fingerprint hash in order to update or change labels, otherwise the request will fail with error412 conditionNotMet.  To see the latest fingerprint, make a get() request to retrieve an Address.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Labels for this resource. These can only be added or modified by thesetLabels method. Each label key/value pair must comply withRFC1035. Label values may be empty.</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>The URL of the network in which to reserve the address. This field can only be used with INTERNAL type with theVPC_PEERING purpose.</td>
</tr>
<tr>
    <td><CopyableCode code="networkTier" /></td>
    <td><code>string</code></td>
    <td>This signifies the networking tier used for configuring this address and can only take the following values: PREMIUM orSTANDARD. Internal IP addresses are always Premium Tier; global external IP addresses are always Premium Tier; regional external IP addresses can be either Standard or Premium Tier.  If this field is not specified, it is assumed to be PREMIUM. (FIXED_STANDARD, PREMIUM, STANDARD, STANDARD_OVERRIDES_FIXED_STANDARD)</td>
</tr>
<tr>
    <td><CopyableCode code="prefixLength" /></td>
    <td><code>integer (int32)</code></td>
    <td>The prefix length if the resource represents an IP range.</td>
</tr>
<tr>
    <td><CopyableCode code="purpose" /></td>
    <td><code>string</code></td>
    <td>The purpose of this resource, which can be one of the following values:              - GCE_ENDPOINT for addresses that are used by VM      instances, alias IP ranges, load balancers, and similar resources.      - DNS_RESOLVER for a DNS resolver address in a subnetwork        for a Cloud DNS  inbound        forwarder IP addresses (regional internal IP address in a subnet of        a VPC network)      - VPC_PEERING for global internal IP addresses used for                  private services access allocated ranges.      - NAT_AUTO for the regional external IP addresses used by           Cloud NAT when allocating addresses using                      automatic NAT IP address allocation.      - IPSEC_INTERCONNECT for addresses created from a private      IP range that are reserved for a VLAN attachment in an      *HA VPN over Cloud Interconnect* configuration. These addresses      are regional resources.      - `SHARED_LOADBALANCER_VIP` for an internal IP address that is assigned      to multiple internal forwarding rules.      - `PRIVATE_SERVICE_CONNECT` for a private network address that is      used to configure Private Service Connect. Only global internal addresses      can use this purpose.      - `PASSTHROUGH_LOAD_BALANCER_AVAILABILITY_GROUP0` for addresses      that can only be assigned to global external Passthrough Network Load      Balancer forwarding rules, as an Availability Group 0 address.      - `PASSTHROUGH_LOAD_BALANCER_AVAILABILITY_GROUP1` for addresses that      can only be assigned to global external Passthrough Network Load Balancer      forwarding rules, as an Availability Group 1 address. (DNS_RESOLVER, GCE_ENDPOINT, IPSEC_INTERCONNECT, NAT_AUTO, PRIVATE_SERVICE_CONNECT, SERVERLESS, SHARED_LOADBALANCER_VIP, VPC_PEERING)</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The URL of the region where a regional address resides. For regional addresses, you must specify the region as a path parameter in the HTTP request URL. *This field is not applicable to global addresses.*</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The status of the address, which can be one ofRESERVING, RESERVED, or IN_USE. An address that is RESERVING is currently in the process of being reserved. A RESERVED address is currently reserved and available to use. An IN_USE address is currently being used by another resource and is not available. (IN_USE, RESERVED, RESERVING)</td>
</tr>
<tr>
    <td><CopyableCode code="subnetwork" /></td>
    <td><code>string</code></td>
    <td>The URL of the subnetwork in which to reserve the address. If an IP address is specified, it must be within the subnetwork's IP range. This field can only be used with INTERNAL type with aGCE_ENDPOINT or DNS_RESOLVER purpose.</td>
</tr>
<tr>
    <td><CopyableCode code="users" /></td>
    <td><code>array</code></td>
    <td>[Output Only] The URLs of the resources that are using this address.</td>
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
    <td>A list of Address resources.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of resource. Always compute#addressList for lists of addresses. (default: compute#addressList)</td>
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
    <td>Name of the resource. Provided by the client when the resource is created. The name must be 1-63 characters long, and comply withRFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?`. The first character must be a lowercase letter, and all following characters (except for the last character) must be a dash, lowercase letter, or digit. The last character must be a lowercase letter or digit. (pattern: <code>&#91;a-z&#93;(?:&#91;-a-z0-9&#93;&#123;0,61&#125;&#91;a-z0-9&#93;)?</code>)</td>
</tr>
<tr>
    <td><CopyableCode code="address" /></td>
    <td><code>string</code></td>
    <td>The static IP address represented by this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="addressType" /></td>
    <td><code>string</code></td>
    <td>The type of address to reserve, either INTERNAL orEXTERNAL. If unspecified, defaults to EXTERNAL. (EXTERNAL, INTERNAL, UNSPECIFIED_TYPE)</td>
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
    <td><CopyableCode code="ipCollection" /></td>
    <td><code>string</code></td>
    <td>Reference to the source of IP addresses.  It supports the following cases:        -       Case 1: PublicDelegatedPrefix (PDP) for BYOIP external      addresses. If an IPv4 PDP is used, the PDP must support enhanced IPv4      allocations. If an IPv6 PDP is used, the PDP must be in      EXTERNAL_IPV6_FORWARDING_RULE_CREATION mode.    -       Case 2: Internal Range for global internal addresses.    Use one of the following formats to specify the resource:  For a Public Delegated Prefix:        -     Full resource URL:https://www.googleapis.com/compute/v1/projects/projectId/regions/region/publicDelegatedPrefixes/pdp    - Partial URL:       - projects/projectId/regions/region/publicDelegatedPrefixes/pdp-name       - regions/region/publicDelegatedPrefixes/pdp-name       For an Internal Range:        - Full URL:https://networkconnectivity.googleapis.com/v1/projects/project/locations/global/internalRanges/internal-range    - Partial URL:projects/project/locations/global/internalRanges/internal-range</td>
</tr>
<tr>
    <td><CopyableCode code="ipVersion" /></td>
    <td><code>string</code></td>
    <td>The IP version that will be used by this address. Valid options areIPV4 or IPV6. (IPV4, IPV6, UNSPECIFIED_VERSION)</td>
</tr>
<tr>
    <td><CopyableCode code="ipv6EndpointType" /></td>
    <td><code>string</code></td>
    <td>The endpoint type of this address, which should be VM or NETLB. This is used for deciding which type of endpoint this address can be used after the external IPv6 address reservation. (NETLB, VM)</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of the resource. Always compute#address for addresses. (default: compute#address)</td>
</tr>
<tr>
    <td><CopyableCode code="labelFingerprint" /></td>
    <td><code>string (byte)</code></td>
    <td>A fingerprint for the labels being applied to this Address, which is essentially a hash of the labels set used for optimistic locking. The fingerprint is initially generated by Compute Engine and changes after every request to modify or update labels. You must always provide an up-to-date fingerprint hash in order to update or change labels, otherwise the request will fail with error412 conditionNotMet.  To see the latest fingerprint, make a get() request to retrieve an Address.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Labels for this resource. These can only be added or modified by thesetLabels method. Each label key/value pair must comply withRFC1035. Label values may be empty.</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>The URL of the network in which to reserve the address. This field can only be used with INTERNAL type with theVPC_PEERING purpose.</td>
</tr>
<tr>
    <td><CopyableCode code="networkTier" /></td>
    <td><code>string</code></td>
    <td>This signifies the networking tier used for configuring this address and can only take the following values: PREMIUM orSTANDARD. Internal IP addresses are always Premium Tier; global external IP addresses are always Premium Tier; regional external IP addresses can be either Standard or Premium Tier.  If this field is not specified, it is assumed to be PREMIUM. (FIXED_STANDARD, PREMIUM, STANDARD, STANDARD_OVERRIDES_FIXED_STANDARD)</td>
</tr>
<tr>
    <td><CopyableCode code="prefixLength" /></td>
    <td><code>integer (int32)</code></td>
    <td>The prefix length if the resource represents an IP range.</td>
</tr>
<tr>
    <td><CopyableCode code="purpose" /></td>
    <td><code>string</code></td>
    <td>The purpose of this resource, which can be one of the following values:              - GCE_ENDPOINT for addresses that are used by VM      instances, alias IP ranges, load balancers, and similar resources.      - DNS_RESOLVER for a DNS resolver address in a subnetwork        for a Cloud DNS  inbound        forwarder IP addresses (regional internal IP address in a subnet of        a VPC network)      - VPC_PEERING for global internal IP addresses used for                  private services access allocated ranges.      - NAT_AUTO for the regional external IP addresses used by           Cloud NAT when allocating addresses using                      automatic NAT IP address allocation.      - IPSEC_INTERCONNECT for addresses created from a private      IP range that are reserved for a VLAN attachment in an      *HA VPN over Cloud Interconnect* configuration. These addresses      are regional resources.      - `SHARED_LOADBALANCER_VIP` for an internal IP address that is assigned      to multiple internal forwarding rules.      - `PRIVATE_SERVICE_CONNECT` for a private network address that is      used to configure Private Service Connect. Only global internal addresses      can use this purpose.      - `PASSTHROUGH_LOAD_BALANCER_AVAILABILITY_GROUP0` for addresses      that can only be assigned to global external Passthrough Network Load      Balancer forwarding rules, as an Availability Group 0 address.      - `PASSTHROUGH_LOAD_BALANCER_AVAILABILITY_GROUP1` for addresses that      can only be assigned to global external Passthrough Network Load Balancer      forwarding rules, as an Availability Group 1 address. (DNS_RESOLVER, GCE_ENDPOINT, IPSEC_INTERCONNECT, NAT_AUTO, PRIVATE_SERVICE_CONNECT, SERVERLESS, SHARED_LOADBALANCER_VIP, VPC_PEERING)</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The URL of the region where a regional address resides. For regional addresses, you must specify the region as a path parameter in the HTTP request URL. *This field is not applicable to global addresses.*</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The status of the address, which can be one ofRESERVING, RESERVED, or IN_USE. An address that is RESERVING is currently in the process of being reserved. A RESERVED address is currently reserved and available to use. An IN_USE address is currently being used by another resource and is not available. (IN_USE, RESERVED, RESERVING)</td>
</tr>
<tr>
    <td><CopyableCode code="subnetwork" /></td>
    <td><code>string</code></td>
    <td>The URL of the subnetwork in which to reserve the address. If an IP address is specified, it must be within the subnetwork's IP range. This field can only be used with INTERNAL type with aGCE_ENDPOINT or DNS_RESOLVER purpose.</td>
</tr>
<tr>
    <td><CopyableCode code="users" /></td>
    <td><code>array</code></td>
    <td>[Output Only] The URLs of the resources that are using this address.</td>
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
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-address"><code>address</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Returns the specified address resource.</td>
</tr>
<tr>
    <td><a href="#global_addresses_get"><CopyableCode code="global_addresses_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-address"><code>address</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Returns the specified address resource.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a></td>
    <td>Retrieves a list of addresses contained within<br />the specified region.</td>
</tr>
<tr>
    <td><a href="#aggregated_list"><CopyableCode code="aggregated_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-include_all_scopes"><code>include_all_scopes</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a>, <a href="#parameter-service_project_number"><code>service_project_number</code></a></td>
    <td>Retrieves an aggregated list of addresses.<br /><br />To prevent failure, it is recommended that you set the<br />`returnPartialSuccess` parameter to `true`.</td>
</tr>
<tr>
    <td><a href="#insert"><CopyableCode code="insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates an address resource in the specified project by using the data<br />included in the request.</td>
</tr>
<tr>
    <td><a href="#global_addresses_insert"><CopyableCode code="global_addresses_insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates an address resource in the specified project by using the data<br />included in the request.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-address"><code>address</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes the specified address resource.</td>
</tr>
<tr>
    <td><a href="#global_addresses_delete"><CopyableCode code="global_addresses_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-address"><code>address</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes the specified address resource.</td>
</tr>
<tr>
    <td><a href="#global_addresses_list"><CopyableCode code="global_addresses_list" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-maxResults"><code>maxResults</code></a>, <a href="#parameter-orderBy"><code>orderBy</code></a>, <a href="#parameter-pageToken"><code>pageToken</code></a>, <a href="#parameter-returnPartialSuccess"><code>returnPartialSuccess</code></a></td>
    <td>Retrieves a list of global addresses.</td>
</tr>
<tr>
    <td><a href="#global_addresses_move"><CopyableCode code="global_addresses_move" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-address"><code>address</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-requestId"><code>requestId</code></a></td>
    <td>Moves the specified address resource from one project to another project.</td>
</tr>
<tr>
    <td><a href="#global_addresses_set_labels"><CopyableCode code="global_addresses_set_labels" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-resource"><code>resource</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Sets the labels on a GlobalAddress. To learn more about labels, read theLabeling<br />Resources documentation.</td>
</tr>
<tr>
    <td><a href="#move"><CopyableCode code="move" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-address"><code>address</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-requestId"><code>requestId</code></a></td>
    <td>Moves the specified address resource.</td>
</tr>
<tr>
    <td><a href="#set_labels"><CopyableCode code="set_labels" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-resource"><code>resource</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-requestId"><code>requestId</code></a></td>
    <td>Sets the labels on an Address. To learn more about labels, read theLabeling<br />Resources documentation.</td>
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
<tr id="parameter-address">
    <td><CopyableCode code="address" /></td>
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
<tr id="parameter-resource">
    <td><CopyableCode code="resource" /></td>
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
        { label: 'global_addresses_get', value: 'global_addresses_get' },
        { label: 'list', value: 'list' },
        { label: 'aggregated_list', value: 'aggregated_list' }
    ]}
>
<TabItem value="get">

Returns the specified address resource.

```sql
SELECT
id,
name,
address,
addressType,
creationTimestamp,
description,
ipCollection,
ipVersion,
ipv6EndpointType,
kind,
labelFingerprint,
labels,
network,
networkTier,
prefixLength,
purpose,
region,
selfLink,
status,
subnetwork,
users
FROM google.compute.addresses
WHERE region = '{{ region }}' -- required
AND address = '{{ address }}' -- required
AND project = '{{ project }}' -- required
;
```
</TabItem>
<TabItem value="global_addresses_get">

Returns the specified address resource.

```sql
SELECT
id,
name,
address,
addressType,
creationTimestamp,
description,
ipCollection,
ipVersion,
ipv6EndpointType,
kind,
labelFingerprint,
labels,
network,
networkTier,
prefixLength,
purpose,
region,
selfLink,
status,
subnetwork,
users
FROM google.compute.addresses
WHERE address = '{{ address }}' -- required
AND project = '{{ project }}' -- required
;
```
</TabItem>
<TabItem value="list">

Retrieves a list of addresses contained within<br />the specified region.

```sql
SELECT
id,
items,
kind,
nextPageToken,
selfLink,
warning
FROM google.compute.addresses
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

Retrieves an aggregated list of addresses.<br /><br />To prevent failure, it is recommended that you set the<br />`returnPartialSuccess` parameter to `true`.

```sql
SELECT
id,
name,
address,
addressType,
creationTimestamp,
description,
ipCollection,
ipVersion,
ipv6EndpointType,
kind,
labelFingerprint,
labels,
network,
networkTier,
prefixLength,
purpose,
region,
selfLink,
status,
subnetwork,
users
FROM google.compute.addresses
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
        { label: 'global_addresses_insert', value: 'global_addresses_insert' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="insert">

Creates an address resource in the specified project by using the data<br />included in the request.

```sql
INSERT INTO google.compute.addresses (
data__address,
data__addressType,
data__description,
data__ipCollection,
data__ipVersion,
data__ipv6EndpointType,
data__labelFingerprint,
data__labels,
data__name,
data__network,
data__networkTier,
data__prefixLength,
data__purpose,
data__selfLink,
data__subnetwork,
data__users,
region,
project,
request_id
)
SELECT 
'{{ address }}',
'{{ addressType }}',
'{{ description }}',
'{{ ipCollection }}',
'{{ ipVersion }}',
'{{ ipv6EndpointType }}',
'{{ labelFingerprint }}',
'{{ labels }}',
'{{ name }}',
'{{ network }}',
'{{ networkTier }}',
{{ prefixLength }},
'{{ purpose }}',
'{{ selfLink }}',
'{{ subnetwork }}',
'{{ users }}',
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
<TabItem value="global_addresses_insert">

Creates an address resource in the specified project by using the data<br />included in the request.

```sql
INSERT INTO google.compute.addresses (
data__address,
data__addressType,
data__description,
data__ipCollection,
data__ipVersion,
data__ipv6EndpointType,
data__labelFingerprint,
data__labels,
data__name,
data__network,
data__networkTier,
data__prefixLength,
data__purpose,
data__selfLink,
data__subnetwork,
data__users,
project,
request_id
)
SELECT 
'{{ address }}',
'{{ addressType }}',
'{{ description }}',
'{{ ipCollection }}',
'{{ ipVersion }}',
'{{ ipv6EndpointType }}',
'{{ labelFingerprint }}',
'{{ labels }}',
'{{ name }}',
'{{ network }}',
'{{ networkTier }}',
{{ prefixLength }},
'{{ purpose }}',
'{{ selfLink }}',
'{{ subnetwork }}',
'{{ users }}',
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
- name: addresses
  props:
    - name: region
      value: "{{ region }}"
      description: Required parameter for the addresses resource.
    - name: project
      value: "{{ project }}"
      description: Required parameter for the addresses resource.
    - name: address
      value: "{{ address }}"
      description: |
        The static IP address represented by this resource.
    - name: addressType
      value: "{{ addressType }}"
      description: |
        The type of address to reserve, either INTERNAL orEXTERNAL. If unspecified, defaults to EXTERNAL.
      valid_values: ['EXTERNAL', 'INTERNAL', 'UNSPECIFIED_TYPE']
    - name: description
      value: "{{ description }}"
      description: |
        An optional description of this resource. Provide this field when you
        create the resource.
    - name: ipCollection
      value: "{{ ipCollection }}"
      description: |
        Reference to the source of IP addresses.
        It supports the following cases:
        -
        Case 1: PublicDelegatedPrefix (PDP) for BYOIP external
        addresses. If an IPv4 PDP is used, the PDP must support enhanced IPv4
        allocations. If an IPv6 PDP is used, the PDP must be in
        EXTERNAL_IPV6_FORWARDING_RULE_CREATION mode.
        -
        Case 2: Internal Range for global internal addresses.
        Use one of the following formats to specify the resource:
        For a Public Delegated Prefix:
        -
        Full resource URL:https://www.googleapis.com/compute/v1/projects/projectId/regions/region/publicDelegatedPrefixes/pdp
        - Partial URL:
        - projects/projectId/regions/region/publicDelegatedPrefixes/pdp-name
        - regions/region/publicDelegatedPrefixes/pdp-name
        For an Internal Range:
        - Full URL:https://networkconnectivity.googleapis.com/v1/projects/project/locations/global/internalRanges/internal-range
        - Partial URL:projects/project/locations/global/internalRanges/internal-range
    - name: ipVersion
      value: "{{ ipVersion }}"
      description: |
        The IP version that will be used by this address. Valid options areIPV4 or IPV6.
      valid_values: ['IPV4', 'IPV6', 'UNSPECIFIED_VERSION']
    - name: ipv6EndpointType
      value: "{{ ipv6EndpointType }}"
      description: |
        The endpoint type of this address, which should be VM
        or NETLB. This is used for deciding which type of endpoint
        this address can be used after the external IPv6 address reservation.
      valid_values: ['NETLB', 'VM']
    - name: labelFingerprint
      value: "{{ labelFingerprint }}"
      description: |
        A fingerprint for the labels being applied to this Address, which is
        essentially a hash of the labels set used for optimistic locking. The
        fingerprint is initially generated by Compute Engine and changes after
        every request to modify or update labels. You must always provide an
        up-to-date fingerprint hash in order to update or change labels,
        otherwise the request will fail with error412 conditionNotMet.
        To see the latest fingerprint, make a get() request to
        retrieve an Address.
    - name: labels
      value: "{{ labels }}"
      description: |
        Labels for this resource. These can only be added or modified by thesetLabels method. Each label key/value pair must comply withRFC1035.
        Label values may be empty.
    - name: name
      value: "{{ name }}"
      description: |
        Name of the resource. Provided by the client when the resource is created.
        The name must be 1-63 characters long, and comply withRFC1035.
        Specifically, the name must be 1-63 characters long and match the regular
        expression \`[a-z]([-a-z0-9]*[a-z0-9])?\`. The first character
        must be a lowercase letter, and all following characters (except for the
        last character) must be a dash, lowercase letter, or digit. The last
        character must be a lowercase letter or digit.
    - name: network
      value: "{{ network }}"
      description: |
        The URL of the network in which to reserve the address. This field can
        only be used with INTERNAL type with theVPC_PEERING purpose.
    - name: networkTier
      value: "{{ networkTier }}"
      description: |
        This signifies the networking tier used for configuring this address and
        can only take the following values: PREMIUM orSTANDARD. Internal IP addresses are always Premium Tier;
        global external IP addresses are always Premium Tier; regional external IP
        addresses can be either Standard or Premium Tier.
        If this field is not specified, it is assumed to be PREMIUM.
      valid_values: ['FIXED_STANDARD', 'PREMIUM', 'STANDARD', 'STANDARD_OVERRIDES_FIXED_STANDARD']
    - name: prefixLength
      value: {{ prefixLength }}
      description: |
        The prefix length if the resource represents an IP range.
    - name: purpose
      value: "{{ purpose }}"
      description: |
        The purpose of this resource, which can be one of the following values:
        - GCE_ENDPOINT for addresses that are used by VM
        instances, alias IP ranges, load balancers, and similar resources.
        - DNS_RESOLVER for a DNS resolver address in a subnetwork
        for a Cloud DNS  inbound
        forwarder IP addresses (regional internal IP address in a subnet of
        a VPC network)
        - VPC_PEERING for global internal IP addresses used for
        private services access allocated ranges.
        - NAT_AUTO for the regional external IP addresses used by
        Cloud NAT when allocating addresses using
        automatic NAT IP address allocation.
        - IPSEC_INTERCONNECT for addresses created from a private
        IP range that are reserved for a VLAN attachment in an
        *HA VPN over Cloud Interconnect* configuration. These addresses
        are regional resources.
        - \`SHARED_LOADBALANCER_VIP\` for an internal IP address that is assigned
        to multiple internal forwarding rules.
        - \`PRIVATE_SERVICE_CONNECT\` for a private network address that is
        used to configure Private Service Connect. Only global internal addresses
        can use this purpose.
        - \`PASSTHROUGH_LOAD_BALANCER_AVAILABILITY_GROUP0\` for addresses
        that can only be assigned to global external Passthrough Network Load
        Balancer forwarding rules, as an Availability Group 0 address.
        - \`PASSTHROUGH_LOAD_BALANCER_AVAILABILITY_GROUP1\` for addresses that
        can only be assigned to global external Passthrough Network Load Balancer
        forwarding rules, as an Availability Group 1 address.
      valid_values: ['DNS_RESOLVER', 'GCE_ENDPOINT', 'IPSEC_INTERCONNECT', 'NAT_AUTO', 'PRIVATE_SERVICE_CONNECT', 'SERVERLESS', 'SHARED_LOADBALANCER_VIP', 'VPC_PEERING']
    - name: selfLink
      value: "{{ selfLink }}"
      description: |
        [Output Only] Server-defined URL for the resource.
    - name: subnetwork
      value: "{{ subnetwork }}"
      description: |
        The URL of the subnetwork in which to reserve the address. If an IP address
        is specified, it must be within the subnetwork's IP range. This field can
        only be used with INTERNAL type with aGCE_ENDPOINT or DNS_RESOLVER purpose.
    - name: users
      value:
        - "{{ users }}"
      description: |
        [Output Only] The URLs of the resources that are using this address.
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
        { label: 'global_addresses_delete', value: 'global_addresses_delete' }
    ]}
>
<TabItem value="delete">

Deletes the specified address resource.

```sql
DELETE FROM google.compute.addresses
WHERE region = '{{ region }}' --required
AND address = '{{ address }}' --required
AND project = '{{ project }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
<TabItem value="global_addresses_delete">

Deletes the specified address resource.

```sql
DELETE FROM google.compute.addresses
WHERE address = '{{ address }}' --required
AND project = '{{ project }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="global_addresses_list"
    values={[
        { label: 'global_addresses_list', value: 'global_addresses_list' },
        { label: 'global_addresses_move', value: 'global_addresses_move' },
        { label: 'global_addresses_set_labels', value: 'global_addresses_set_labels' },
        { label: 'move', value: 'move' },
        { label: 'set_labels', value: 'set_labels' }
    ]}
>
<TabItem value="global_addresses_list">

Retrieves a list of global addresses.

```sql
EXEC google.compute.addresses.global_addresses_list 
@project='{{ project }}' --required, 
@filter='{{ filter }}', 
@maxResults='{{ maxResults }}', 
@orderBy='{{ orderBy }}', 
@pageToken='{{ pageToken }}', 
@returnPartialSuccess={{ returnPartialSuccess }}
;
```
</TabItem>
<TabItem value="global_addresses_move">

Moves the specified address resource from one project to another project.

```sql
EXEC google.compute.addresses.global_addresses_move 
@address='{{ address }}' --required, 
@project='{{ project }}' --required, 
@requestId='{{ requestId }}' 
@@json=
'{
"description": "{{ description }}", 
"destinationAddress": "{{ destinationAddress }}"
}'
;
```
</TabItem>
<TabItem value="global_addresses_set_labels">

Sets the labels on a GlobalAddress. To learn more about labels, read theLabeling<br />Resources documentation.

```sql
EXEC google.compute.addresses.global_addresses_set_labels 
@resource='{{ resource }}' --required, 
@project='{{ project }}' --required 
@@json=
'{
"labelFingerprint": "{{ labelFingerprint }}", 
"labels": "{{ labels }}"
}'
;
```
</TabItem>
<TabItem value="move">

Moves the specified address resource.

```sql
EXEC google.compute.addresses.move 
@region='{{ region }}' --required, 
@address='{{ address }}' --required, 
@project='{{ project }}' --required, 
@requestId='{{ requestId }}' 
@@json=
'{
"description": "{{ description }}", 
"destinationAddress": "{{ destinationAddress }}"
}'
;
```
</TabItem>
<TabItem value="set_labels">

Sets the labels on an Address. To learn more about labels, read theLabeling<br />Resources documentation.

```sql
EXEC google.compute.addresses.set_labels 
@region='{{ region }}' --required, 
@resource='{{ resource }}' --required, 
@project='{{ project }}' --required, 
@requestId='{{ requestId }}' 
@@json=
'{
"labelFingerprint": "{{ labelFingerprint }}", 
"labels": "{{ labels }}"
}'
;
```
</TabItem>
</Tabs>
