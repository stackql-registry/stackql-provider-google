--- 
title: subnetworks
hide_title: false
hide_table_of_contents: false
keywords:
  - subnetworks
  - compute
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the subnetworks resource in the google compute service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>subnetworks</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="subnetworks" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.compute.subnetworks" /></td></tr>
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
    <td>Output only. [Output Only] The unique identifier for the resource. This identifier is defined by the server.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The name of the resource, provided by the client when initially creating the resource. The name must be 1-63 characters long, and comply withRFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash. (pattern: <code>&#91;a-z&#93;(?:&#91;-a-z0-9&#93;&#123;0,61&#125;&#91;a-z0-9&#93;)?</code>)</td>
</tr>
<tr>
    <td><CopyableCode code="allowSubnetCidrRoutesOverlap" /></td>
    <td><code>boolean</code></td>
    <td>Whether this subnetwork's ranges can conflict with existing custom routes. Setting this to true allows this subnetwork's primary and secondary ranges to overlap with (and contain) custom routes that have already been configured on the corresponding network.  For example if a static route has range 10.1.0.0/16, a subnet range 10.0.0.0/8 could only be created if allow_conflicting_routes=true.  Overlapping is only allowed on subnetwork operations; routes whose ranges conflict with this subnetwork's ranges won't be allowed unless route.allow_conflicting_subnetworks is set to true.  Typically packets destined to IPs within the subnetwork (which may contain private/sensitive data) are prevented from leaving the virtual network. Setting this field to true will disable this feature.  The default value is false and applies to all existing subnetworks and automatically created subnetworks.</td>
</tr>
<tr>
    <td><CopyableCode code="creationTimestamp" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Creation timestamp inRFC3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>An optional description of this resource. Provide this property when you create the resource. This field can be set only at resource creation time.</td>
</tr>
<tr>
    <td><CopyableCode code="enableFlowLogs" /></td>
    <td><code>boolean</code></td>
    <td>Whether to enable flow logging for this subnetwork. If this field is not explicitly set, it will not appear in get listings. If not set the default behavior is determined by the org policy, if there is no org policy specified, then it will default to disabled. This field isn't supported if the subnet purpose field is set toREGIONAL_MANAGED_PROXY. It is recommended to uselogConfig.enable field instead.</td>
</tr>
<tr>
    <td><CopyableCode code="externalIpv6Prefix" /></td>
    <td><code>string</code></td>
    <td>The external IPv6 address range that is owned by this subnetwork.</td>
</tr>
<tr>
    <td><CopyableCode code="fingerprint" /></td>
    <td><code>string (byte)</code></td>
    <td>Fingerprint of this resource. A hash of the contents stored in this object. This field is used in optimistic locking. This field will be ignored when inserting a Subnetwork. An up-to-date fingerprint must be provided in order to update the Subnetwork, otherwise the request will fail with error 412 conditionNotMet.  To see the latest fingerprint, make a get() request to retrieve a Subnetwork.</td>
</tr>
<tr>
    <td><CopyableCode code="gatewayAddress" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The gateway address for default routes to reach destination addresses outside this subnetwork.</td>
</tr>
<tr>
    <td><CopyableCode code="internalIpv6Prefix" /></td>
    <td><code>string</code></td>
    <td>The internal IPv6 address range that is owned by this subnetwork.</td>
</tr>
<tr>
    <td><CopyableCode code="ipCidrRange" /></td>
    <td><code>string</code></td>
    <td>The range of internal addresses that are owned by this subnetwork. Provide this property when you create the subnetwork. For example,10.0.0.0/8 or 100.64.0.0/10. Ranges must be unique and non-overlapping within a network. Only IPv4 is supported. This field is set at resource creation time. The range can be any range listed in theValid ranges list. The range can be expanded after creation usingexpandIpCidrRange.</td>
</tr>
<tr>
    <td><CopyableCode code="ipCollection" /></td>
    <td><code>string</code></td>
    <td>Reference to the source of IP, like a PublicDelegatedPrefix (PDP) for BYOIP. The PDP must be a sub-PDP in EXTERNAL_IPV6_SUBNETWORK_CREATION or INTERNAL_IPV6_SUBNETWORK_CREATION mode.  Use one of the following formats to specify a sub-PDP when creating a dual stack or IPv6-only subnetwork with external access using BYOIP:        -     Full resource URL, as inhttps://www.googleapis.com/compute/v1/projects/projectId/regions/region/publicDelegatedPrefixes/sub-pdp-name    -     Partial URL, as in                        - projects/projectId/regions/region/publicDelegatedPrefixes/sub-pdp-name           - regions/region/publicDelegatedPrefixes/sub-pdp-name</td>
</tr>
<tr>
    <td><CopyableCode code="ipv6AccessType" /></td>
    <td><code>string</code></td>
    <td>The access type of IPv6 address this subnet holds. It's immutable and can only be specified during creation or the first time the subnet is updated into IPV4_IPV6 dual stack. (EXTERNAL, INTERNAL)</td>
</tr>
<tr>
    <td><CopyableCode code="ipv6CidrRange" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] This field is for internal use.</td>
</tr>
<tr>
    <td><CopyableCode code="ipv6GceEndpoint" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Possible endpoints of this subnetwork. It can be one of the following:        - VM_ONLY: The subnetwork can be used for creating instances and    IPv6 addresses with VM endpoint type. Such a subnetwork gets external IPv6    ranges from a public delegated prefix and cannot be used to create NetLb.    - VM_AND_FR: The subnetwork can be used for creating both VM    instances and Forwarding Rules. It can also be used to reserve IPv6    addresses with both VM and FR endpoint types. Such a subnetwork gets its    IPv6 range from Google IP Pool directly. (VM_AND_FR, VM_ONLY)</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of the resource. Always compute#subnetwork for Subnetwork resources. (default: compute#subnetwork)</td>
</tr>
<tr>
    <td><CopyableCode code="logConfig" /></td>
    <td><code>object</code></td>
    <td>This field denotes the VPC flow logging options for this subnetwork. If logging is enabled, logs are exported to Cloud Logging. (id: SubnetworkLogConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>The URL of the network to which this subnetwork belongs, provided by the client when initially creating the subnetwork. This field can be set only at resource creation time.</td>
</tr>
<tr>
    <td><CopyableCode code="params" /></td>
    <td><code>object</code></td>
    <td>Input only. [Input Only] Additional params passed with the request, but not persisted as part of resource payload. (id: SubnetworkParams)</td>
</tr>
<tr>
    <td><CopyableCode code="privateIpGoogleAccess" /></td>
    <td><code>boolean</code></td>
    <td>Whether the VMs in this subnet can access Google services without assigned external IP addresses. This field can be both set at resource creation time and updated using setPrivateIpGoogleAccess.</td>
</tr>
<tr>
    <td><CopyableCode code="privateIpv6GoogleAccess" /></td>
    <td><code>string</code></td>
    <td>This field is for internal use.  This field can be both set at resource creation time and updated usingpatch. (DISABLE_GOOGLE_ACCESS, ENABLE_BIDIRECTIONAL_ACCESS_TO_GOOGLE, ENABLE_OUTBOUND_VM_ACCESS_TO_GOOGLE)</td>
</tr>
<tr>
    <td><CopyableCode code="purpose" /></td>
    <td><code>string</code></td>
    <td> (GLOBAL_MANAGED_PROXY, INTERNAL_HTTPS_LOAD_BALANCER, PEER_MIGRATION, PRIVATE, PRIVATE_NAT, PRIVATE_RFC_1918, PRIVATE_SERVICE_CONNECT, REGIONAL_MANAGED_PROXY)</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>URL of the region where the Subnetwork resides. This field can be set only at resource creation time.</td>
</tr>
<tr>
    <td><CopyableCode code="reservedInternalRange" /></td>
    <td><code>string</code></td>
    <td>The URL of the reserved internal range.</td>
</tr>
<tr>
    <td><CopyableCode code="resolveSubnetMask" /></td>
    <td><code>string</code></td>
    <td>Configures subnet mask resolution for this subnetwork. (ARP_ALL_RANGES, ARP_BROADCAST_PRIMARY_RANGE, ARP_BROADCAST_PRIMARY_RANGE_WITH_LEARNING, ARP_PRIMARY_RANGE)</td>
</tr>
<tr>
    <td><CopyableCode code="role" /></td>
    <td><code>string</code></td>
    <td>The role of subnetwork. Currently, this field is only used when purpose is set to GLOBAL_MANAGED_PROXY orREGIONAL_MANAGED_PROXY. The value can be set toACTIVE or BACKUP. An ACTIVE subnetwork is one that is currently being used for Envoy-based load balancers in a region. A BACKUP subnetwork is one that is ready to be promoted to ACTIVE or is currently draining. This field can be updated with a patch request. (ACTIVE, BACKUP)</td>
</tr>
<tr>
    <td><CopyableCode code="secondaryIpRanges" /></td>
    <td><code>array</code></td>
    <td>An array of configurations for secondary IP ranges for VM instances contained in this subnetwork. The primary IP of such VM must belong to the primary ipCidrRange of the subnetwork. The alias IPs may belong to either primary or secondary ranges. This field can be updated with apatch request. Supports both IPv4 and IPv6 ranges.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="stackType" /></td>
    <td><code>string</code></td>
    <td>The stack type for the subnet. If set to IPV4_ONLY, new VMs in the subnet are assigned IPv4 addresses only. If set toIPV4_IPV6, new VMs in the subnet can be assigned both IPv4 and IPv6 addresses. If not specified, IPV4_ONLY is used.  This field can be both set at resource creation time and updated usingpatch. (IPV4_IPV6, IPV4_ONLY, IPV6_ONLY)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The state of the subnetwork, which can be one of the following values:READY: Subnetwork is created and ready to useDRAINING: only applicable to subnetworks that have the purpose set to INTERNAL_HTTPS_LOAD_BALANCER and indicates that connections to the load balancer are being drained. A subnetwork that is draining cannot be used or modified until it reaches a status ofREADY (DRAINING, READY)</td>
</tr>
<tr>
    <td><CopyableCode code="systemReservedExternalIpv6Ranges" /></td>
    <td><code>array</code></td>
    <td>Output only. [Output Only] The array of external IPv6 network ranges reserved from the subnetwork's external IPv6 range for system use.</td>
</tr>
<tr>
    <td><CopyableCode code="systemReservedInternalIpv6Ranges" /></td>
    <td><code>array</code></td>
    <td>Output only. [Output Only] The array of internal IPv6 network ranges reserved from the subnetwork's internal IPv6 range for system use.</td>
</tr>
<tr>
    <td><CopyableCode code="utilizationDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. [Output Only] The current IP utilization of all subnetwork ranges. Contains the total number of allocated and free IPs in each range. (id: SubnetworkUtilizationDetails)</td>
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
    <td>A list of Subnetwork resources.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of resource. Always compute#subnetworkList for lists of subnetworks. (default: compute#subnetworkList)</td>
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
    <td>The name of the resource, provided by the client when initially creating the resource. The name must be 1-63 characters long, and comply withRFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash. (pattern: <code>&#91;a-z&#93;(?:&#91;-a-z0-9&#93;&#123;0,61&#125;&#91;a-z0-9&#93;)?</code>)</td>
</tr>
<tr>
    <td><CopyableCode code="allowSubnetCidrRoutesOverlap" /></td>
    <td><code>boolean</code></td>
    <td>Whether this subnetwork's ranges can conflict with existing custom routes. Setting this to true allows this subnetwork's primary and secondary ranges to overlap with (and contain) custom routes that have already been configured on the corresponding network.  For example if a static route has range 10.1.0.0/16, a subnet range 10.0.0.0/8 could only be created if allow_conflicting_routes=true.  Overlapping is only allowed on subnetwork operations; routes whose ranges conflict with this subnetwork's ranges won't be allowed unless route.allow_conflicting_subnetworks is set to true.  Typically packets destined to IPs within the subnetwork (which may contain private/sensitive data) are prevented from leaving the virtual network. Setting this field to true will disable this feature.  The default value is false and applies to all existing subnetworks and automatically created subnetworks.</td>
</tr>
<tr>
    <td><CopyableCode code="creationTimestamp" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Creation timestamp inRFC3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>An optional description of this resource. Provide this property when you create the resource. This field can be set only at resource creation time.</td>
</tr>
<tr>
    <td><CopyableCode code="enableFlowLogs" /></td>
    <td><code>boolean</code></td>
    <td>Whether to enable flow logging for this subnetwork. If this field is not explicitly set, it will not appear in get listings. If not set the default behavior is determined by the org policy, if there is no org policy specified, then it will default to disabled. This field isn't supported if the subnet purpose field is set toREGIONAL_MANAGED_PROXY. It is recommended to uselogConfig.enable field instead.</td>
</tr>
<tr>
    <td><CopyableCode code="externalIpv6Prefix" /></td>
    <td><code>string</code></td>
    <td>The external IPv6 address range that is owned by this subnetwork.</td>
</tr>
<tr>
    <td><CopyableCode code="fingerprint" /></td>
    <td><code>string (byte)</code></td>
    <td>Fingerprint of this resource. A hash of the contents stored in this object. This field is used in optimistic locking. This field will be ignored when inserting a Subnetwork. An up-to-date fingerprint must be provided in order to update the Subnetwork, otherwise the request will fail with error 412 conditionNotMet.  To see the latest fingerprint, make a get() request to retrieve a Subnetwork.</td>
</tr>
<tr>
    <td><CopyableCode code="gatewayAddress" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The gateway address for default routes to reach destination addresses outside this subnetwork.</td>
</tr>
<tr>
    <td><CopyableCode code="internalIpv6Prefix" /></td>
    <td><code>string</code></td>
    <td>The internal IPv6 address range that is owned by this subnetwork.</td>
</tr>
<tr>
    <td><CopyableCode code="ipCidrRange" /></td>
    <td><code>string</code></td>
    <td>The range of internal addresses that are owned by this subnetwork. Provide this property when you create the subnetwork. For example,10.0.0.0/8 or 100.64.0.0/10. Ranges must be unique and non-overlapping within a network. Only IPv4 is supported. This field is set at resource creation time. The range can be any range listed in theValid ranges list. The range can be expanded after creation usingexpandIpCidrRange.</td>
</tr>
<tr>
    <td><CopyableCode code="ipCollection" /></td>
    <td><code>string</code></td>
    <td>Reference to the source of IP, like a PublicDelegatedPrefix (PDP) for BYOIP. The PDP must be a sub-PDP in EXTERNAL_IPV6_SUBNETWORK_CREATION or INTERNAL_IPV6_SUBNETWORK_CREATION mode.  Use one of the following formats to specify a sub-PDP when creating a dual stack or IPv6-only subnetwork with external access using BYOIP:        -     Full resource URL, as inhttps://www.googleapis.com/compute/v1/projects/projectId/regions/region/publicDelegatedPrefixes/sub-pdp-name    -     Partial URL, as in                        - projects/projectId/regions/region/publicDelegatedPrefixes/sub-pdp-name           - regions/region/publicDelegatedPrefixes/sub-pdp-name</td>
</tr>
<tr>
    <td><CopyableCode code="ipv6AccessType" /></td>
    <td><code>string</code></td>
    <td>The access type of IPv6 address this subnet holds. It's immutable and can only be specified during creation or the first time the subnet is updated into IPV4_IPV6 dual stack. (EXTERNAL, INTERNAL)</td>
</tr>
<tr>
    <td><CopyableCode code="ipv6CidrRange" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] This field is for internal use.</td>
</tr>
<tr>
    <td><CopyableCode code="ipv6GceEndpoint" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Possible endpoints of this subnetwork. It can be one of the following:        - VM_ONLY: The subnetwork can be used for creating instances and    IPv6 addresses with VM endpoint type. Such a subnetwork gets external IPv6    ranges from a public delegated prefix and cannot be used to create NetLb.    - VM_AND_FR: The subnetwork can be used for creating both VM    instances and Forwarding Rules. It can also be used to reserve IPv6    addresses with both VM and FR endpoint types. Such a subnetwork gets its    IPv6 range from Google IP Pool directly. (VM_AND_FR, VM_ONLY)</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of the resource. Always compute#subnetwork for Subnetwork resources. (default: compute#subnetwork)</td>
</tr>
<tr>
    <td><CopyableCode code="logConfig" /></td>
    <td><code>object</code></td>
    <td>This field denotes the VPC flow logging options for this subnetwork. If logging is enabled, logs are exported to Cloud Logging. (id: SubnetworkLogConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>The URL of the network to which this subnetwork belongs, provided by the client when initially creating the subnetwork. This field can be set only at resource creation time.</td>
</tr>
<tr>
    <td><CopyableCode code="params" /></td>
    <td><code>object</code></td>
    <td>Input only. [Input Only] Additional params passed with the request, but not persisted as part of resource payload. (id: SubnetworkParams)</td>
</tr>
<tr>
    <td><CopyableCode code="privateIpGoogleAccess" /></td>
    <td><code>boolean</code></td>
    <td>Whether the VMs in this subnet can access Google services without assigned external IP addresses. This field can be both set at resource creation time and updated using setPrivateIpGoogleAccess.</td>
</tr>
<tr>
    <td><CopyableCode code="privateIpv6GoogleAccess" /></td>
    <td><code>string</code></td>
    <td>This field is for internal use.  This field can be both set at resource creation time and updated usingpatch. (DISABLE_GOOGLE_ACCESS, ENABLE_BIDIRECTIONAL_ACCESS_TO_GOOGLE, ENABLE_OUTBOUND_VM_ACCESS_TO_GOOGLE)</td>
</tr>
<tr>
    <td><CopyableCode code="purpose" /></td>
    <td><code>string</code></td>
    <td> (GLOBAL_MANAGED_PROXY, INTERNAL_HTTPS_LOAD_BALANCER, PEER_MIGRATION, PRIVATE, PRIVATE_NAT, PRIVATE_RFC_1918, PRIVATE_SERVICE_CONNECT, REGIONAL_MANAGED_PROXY)</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>URL of the region where the Subnetwork resides. This field can be set only at resource creation time.</td>
</tr>
<tr>
    <td><CopyableCode code="reservedInternalRange" /></td>
    <td><code>string</code></td>
    <td>The URL of the reserved internal range.</td>
</tr>
<tr>
    <td><CopyableCode code="resolveSubnetMask" /></td>
    <td><code>string</code></td>
    <td>Configures subnet mask resolution for this subnetwork. (ARP_ALL_RANGES, ARP_BROADCAST_PRIMARY_RANGE, ARP_BROADCAST_PRIMARY_RANGE_WITH_LEARNING, ARP_PRIMARY_RANGE)</td>
</tr>
<tr>
    <td><CopyableCode code="role" /></td>
    <td><code>string</code></td>
    <td>The role of subnetwork. Currently, this field is only used when purpose is set to GLOBAL_MANAGED_PROXY orREGIONAL_MANAGED_PROXY. The value can be set toACTIVE or BACKUP. An ACTIVE subnetwork is one that is currently being used for Envoy-based load balancers in a region. A BACKUP subnetwork is one that is ready to be promoted to ACTIVE or is currently draining. This field can be updated with a patch request. (ACTIVE, BACKUP)</td>
</tr>
<tr>
    <td><CopyableCode code="secondaryIpRanges" /></td>
    <td><code>array</code></td>
    <td>An array of configurations for secondary IP ranges for VM instances contained in this subnetwork. The primary IP of such VM must belong to the primary ipCidrRange of the subnetwork. The alias IPs may belong to either primary or secondary ranges. This field can be updated with apatch request. Supports both IPv4 and IPv6 ranges.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="stackType" /></td>
    <td><code>string</code></td>
    <td>The stack type for the subnet. If set to IPV4_ONLY, new VMs in the subnet are assigned IPv4 addresses only. If set toIPV4_IPV6, new VMs in the subnet can be assigned both IPv4 and IPv6 addresses. If not specified, IPV4_ONLY is used.  This field can be both set at resource creation time and updated usingpatch. (IPV4_IPV6, IPV4_ONLY, IPV6_ONLY)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The state of the subnetwork, which can be one of the following values:READY: Subnetwork is created and ready to useDRAINING: only applicable to subnetworks that have the purpose set to INTERNAL_HTTPS_LOAD_BALANCER and indicates that connections to the load balancer are being drained. A subnetwork that is draining cannot be used or modified until it reaches a status ofREADY (DRAINING, READY)</td>
</tr>
<tr>
    <td><CopyableCode code="systemReservedExternalIpv6Ranges" /></td>
    <td><code>array</code></td>
    <td>Output only. [Output Only] The array of external IPv6 network ranges reserved from the subnetwork's external IPv6 range for system use.</td>
</tr>
<tr>
    <td><CopyableCode code="systemReservedInternalIpv6Ranges" /></td>
    <td><code>array</code></td>
    <td>Output only. [Output Only] The array of internal IPv6 network ranges reserved from the subnetwork's internal IPv6 range for system use.</td>
</tr>
<tr>
    <td><CopyableCode code="utilizationDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. [Output Only] The current IP utilization of all subnetwork ranges. Contains the total number of allocated and free IPs in each range. (id: SubnetworkUtilizationDetails)</td>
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
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-subnetwork"><code>subnetwork</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-views"><code>views</code></a></td>
    <td>Returns the specified subnetwork.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a>, <a href="#parameter-views"><code>views</code></a></td>
    <td>Retrieves a list of subnetworks available to the specified<br />project.</td>
</tr>
<tr>
    <td><a href="#aggregated_list"><CopyableCode code="aggregated_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-include_all_scopes"><code>include_all_scopes</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a>, <a href="#parameter-service_project_number"><code>service_project_number</code></a>, <a href="#parameter-views"><code>views</code></a></td>
    <td>Retrieves an aggregated list of subnetworks.<br /><br />To prevent failure, Google recommends that you set the<br />`returnPartialSuccess` parameter to `true`.</td>
</tr>
<tr>
    <td><a href="#insert"><CopyableCode code="insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a subnetwork in the specified project using the data<br />included in the request.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-subnetwork"><code>subnetwork</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-drain_timeout_seconds"><code>drain_timeout_seconds</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Patches the specified subnetwork with the data included in the request.<br />Only certain fields can be updated with a patch request<br />as indicated in the field descriptions.<br />You must specify the current fingerprint of the<br />subnetwork resource being patched.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-subnetwork"><code>subnetwork</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes the specified subnetwork.</td>
</tr>
<tr>
    <td><a href="#expand_ip_cidr_range"><CopyableCode code="expand_ip_cidr_range" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-subnetwork"><code>subnetwork</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-requestId"><code>requestId</code></a></td>
    <td>Expands the IP CIDR range of the subnetwork to a specified value.</td>
</tr>
<tr>
    <td><a href="#set_private_ip_google_access"><CopyableCode code="set_private_ip_google_access" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-subnetwork"><code>subnetwork</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-requestId"><code>requestId</code></a></td>
    <td>Set whether VMs in this subnet can access Google services without assigning<br />external IP addresses through Private Google Access.</td>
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
<tr id="parameter-subnetwork">
    <td><CopyableCode code="subnetwork" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-drain_timeout_seconds">
    <td><CopyableCode code="drain_timeout_seconds" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: drainTimeoutSeconds)</td>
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
<tr id="parameter-service_project_number">
    <td><CopyableCode code="service_project_number" /></td>
    <td><code>string (int64)</code></td>
    <td> (wire: serviceProjectNumber)</td>
</tr>
<tr id="parameter-views">
    <td><CopyableCode code="views" /></td>
    <td><code>string</code></td>
    <td></td>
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

Returns the specified subnetwork.

```sql
SELECT
id,
name,
allowSubnetCidrRoutesOverlap,
creationTimestamp,
description,
enableFlowLogs,
externalIpv6Prefix,
fingerprint,
gatewayAddress,
internalIpv6Prefix,
ipCidrRange,
ipCollection,
ipv6AccessType,
ipv6CidrRange,
ipv6GceEndpoint,
kind,
logConfig,
network,
params,
privateIpGoogleAccess,
privateIpv6GoogleAccess,
purpose,
region,
reservedInternalRange,
resolveSubnetMask,
role,
secondaryIpRanges,
selfLink,
stackType,
state,
systemReservedExternalIpv6Ranges,
systemReservedInternalIpv6Ranges,
utilizationDetails
FROM google.compute.subnetworks
WHERE region = '{{ region }}' -- required
AND subnetwork = '{{ subnetwork }}' -- required
AND project = '{{ project }}' -- required
AND views = '{{ views }}'
;
```
</TabItem>
<TabItem value="list">

Retrieves a list of subnetworks available to the specified<br />project.

```sql
SELECT
id,
items,
kind,
nextPageToken,
selfLink,
warning
FROM google.compute.subnetworks
WHERE region = '{{ region }}' -- required
AND project = '{{ project }}' -- required
AND filter = '{{ filter }}'
AND max_results = '{{ max_results }}'
AND order_by = '{{ order_by }}'
AND page_token = '{{ page_token }}'
AND return_partial_success = '{{ return_partial_success }}'
AND views = '{{ views }}'
;
```
</TabItem>
<TabItem value="aggregated_list">

Retrieves an aggregated list of subnetworks.<br /><br />To prevent failure, Google recommends that you set the<br />`returnPartialSuccess` parameter to `true`.

```sql
SELECT
id,
name,
allowSubnetCidrRoutesOverlap,
creationTimestamp,
description,
enableFlowLogs,
externalIpv6Prefix,
fingerprint,
gatewayAddress,
internalIpv6Prefix,
ipCidrRange,
ipCollection,
ipv6AccessType,
ipv6CidrRange,
ipv6GceEndpoint,
kind,
logConfig,
network,
params,
privateIpGoogleAccess,
privateIpv6GoogleAccess,
purpose,
region,
reservedInternalRange,
resolveSubnetMask,
role,
secondaryIpRanges,
selfLink,
stackType,
state,
systemReservedExternalIpv6Ranges,
systemReservedInternalIpv6Ranges,
utilizationDetails
FROM google.compute.subnetworks
WHERE project = '{{ project }}' -- required
AND filter = '{{ filter }}'
AND include_all_scopes = '{{ include_all_scopes }}'
AND max_results = '{{ max_results }}'
AND order_by = '{{ order_by }}'
AND page_token = '{{ page_token }}'
AND return_partial_success = '{{ return_partial_success }}'
AND service_project_number = '{{ service_project_number }}'
AND views = '{{ views }}'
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

Creates a subnetwork in the specified project using the data<br />included in the request.

```sql
INSERT INTO google.compute.subnetworks (
data__allowSubnetCidrRoutesOverlap,
data__description,
data__enableFlowLogs,
data__externalIpv6Prefix,
data__fingerprint,
data__internalIpv6Prefix,
data__ipCidrRange,
data__ipCollection,
data__ipv6AccessType,
data__logConfig,
data__name,
data__network,
data__params,
data__privateIpGoogleAccess,
data__privateIpv6GoogleAccess,
data__purpose,
data__region,
data__reservedInternalRange,
data__resolveSubnetMask,
data__role,
data__secondaryIpRanges,
data__selfLink,
data__stackType,
region,
project,
request_id
)
SELECT 
{{ allowSubnetCidrRoutesOverlap }},
'{{ description }}',
{{ enableFlowLogs }},
'{{ externalIpv6Prefix }}',
'{{ fingerprint }}',
'{{ internalIpv6Prefix }}',
'{{ ipCidrRange }}',
'{{ ipCollection }}',
'{{ ipv6AccessType }}',
'{{ logConfig }}',
'{{ name }}',
'{{ network }}',
'{{ params }}',
{{ privateIpGoogleAccess }},
'{{ privateIpv6GoogleAccess }}',
'{{ purpose }}',
'{{ region }}',
'{{ reservedInternalRange }}',
'{{ resolveSubnetMask }}',
'{{ role }}',
'{{ secondaryIpRanges }}',
'{{ selfLink }}',
'{{ stackType }}',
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
- name: subnetworks
  props:
    - name: region
      value: "{{ region }}"
      description: Required parameter for the subnetworks resource.
    - name: project
      value: "{{ project }}"
      description: Required parameter for the subnetworks resource.
    - name: allowSubnetCidrRoutesOverlap
      value: {{ allowSubnetCidrRoutesOverlap }}
      description: |
        Whether this subnetwork's ranges can conflict with existing custom routes.
        Setting this to true allows this subnetwork's primary and secondary ranges
        to overlap with (and contain) custom routes that have already been
        configured on the corresponding network.
        For example if a static route has range 10.1.0.0/16, a subnet
        range 10.0.0.0/8 could only be created if allow_conflicting_routes=true.
        Overlapping is only allowed on subnetwork operations; routes
        whose ranges conflict with this subnetwork's ranges won't be allowed unless
        route.allow_conflicting_subnetworks is set to true.
        Typically packets destined to IPs within the subnetwork (which may contain
        private/sensitive data) are prevented from leaving the virtual network.
        Setting this field to true will disable this feature.
        The default value is false and applies to all existing subnetworks and
        automatically created subnetworks.
    - name: description
      value: "{{ description }}"
      description: |
        An optional description of this resource. Provide this property when you
        create the resource. This field can be set only at resource creation time.
    - name: enableFlowLogs
      value: {{ enableFlowLogs }}
      description: |
        Whether to enable flow logging for this subnetwork. If this field is not
        explicitly set, it will not appear in get listings. If not set
        the default behavior is determined by the org policy, if there is no org
        policy specified, then it will default to disabled. This field isn't
        supported if the subnet purpose field is set toREGIONAL_MANAGED_PROXY. It is recommended to uselogConfig.enable field instead.
    - name: externalIpv6Prefix
      value: "{{ externalIpv6Prefix }}"
      description: |
        The external IPv6 address range that is owned by this
        subnetwork.
    - name: fingerprint
      value: "{{ fingerprint }}"
      description: |
        Fingerprint of this resource. A hash of the contents stored in this object.
        This field is used in optimistic locking. This field will be ignored when
        inserting a Subnetwork. An up-to-date fingerprint must be
        provided in order to update the Subnetwork, otherwise the
        request will fail with error 412 conditionNotMet.
        To see the latest fingerprint, make a get() request to
        retrieve a Subnetwork.
    - name: internalIpv6Prefix
      value: "{{ internalIpv6Prefix }}"
      description: |
        The internal IPv6 address range that is owned by this
        subnetwork.
    - name: ipCidrRange
      value: "{{ ipCidrRange }}"
      description: |
        The range of internal addresses that are owned by this subnetwork.
        Provide this property when you create the subnetwork. For example,10.0.0.0/8 or 100.64.0.0/10. Ranges must
        be unique and non-overlapping within a network. Only IPv4 is supported.
        This field is set at resource creation time. The range can be any range
        listed in theValid
        ranges list. The range can be expanded after creation usingexpandIpCidrRange.
    - name: ipCollection
      value: "{{ ipCollection }}"
      description: |
        Reference to the source of IP, like a PublicDelegatedPrefix
        (PDP) for BYOIP. The PDP must be a sub-PDP in
        EXTERNAL_IPV6_SUBNETWORK_CREATION or INTERNAL_IPV6_SUBNETWORK_CREATION
        mode.
        Use one of the following formats to specify a sub-PDP when creating a dual
        stack or IPv6-only subnetwork with external access using BYOIP:
        -
        Full resource URL, as inhttps://www.googleapis.com/compute/v1/projects/projectId/regions/region/publicDelegatedPrefixes/sub-pdp-name
        -
        Partial URL, as in
        - projects/projectId/regions/region/publicDelegatedPrefixes/sub-pdp-name
        - regions/region/publicDelegatedPrefixes/sub-pdp-name
    - name: ipv6AccessType
      value: "{{ ipv6AccessType }}"
      description: |
        The access type of IPv6 address this subnet holds. It's immutable and can
        only be specified during creation or the first time the subnet is updated
        into IPV4_IPV6 dual stack.
      valid_values: ['EXTERNAL', 'INTERNAL']
    - name: logConfig
      description: |
        This field denotes the VPC flow logging options for this subnetwork.
        If logging is enabled, logs are exported to Cloud Logging.
      value:
        aggregationInterval: "{{ aggregationInterval }}"
        enable: {{ enable }}
        filterExpr: "{{ filterExpr }}"
        flowSampling: {{ flowSampling }}
        metadata: "{{ metadata }}"
        metadataFields:
          - "{{ metadataFields }}"
    - name: name
      value: "{{ name }}"
      description: |
        The name of the resource, provided by the client when initially creating
        the resource. The name must be 1-63 characters long, and comply withRFC1035.
        Specifically, the name must be 1-63 characters long and match the regular
        expression \`[a-z]([-a-z0-9]*[a-z0-9])?\` which means the first
        character must be a lowercase letter, and all following characters must
        be a dash, lowercase letter, or digit, except the last character, which
        cannot be a dash.
    - name: network
      value: "{{ network }}"
      description: |
        The URL of the network to which this subnetwork belongs, provided by the
        client when initially creating the subnetwork. This field can be set only
        at resource creation time.
    - name: params
      description: |
        Input only. [Input Only] Additional params passed with the request, but not persisted
        as part of resource payload.
      value:
        resourceManagerTags: "{{ resourceManagerTags }}"
    - name: privateIpGoogleAccess
      value: {{ privateIpGoogleAccess }}
      description: |
        Whether the VMs in this subnet can access Google services without assigned
        external IP addresses. This field can be both set at resource creation
        time and updated using setPrivateIpGoogleAccess.
    - name: privateIpv6GoogleAccess
      value: "{{ privateIpv6GoogleAccess }}"
      description: |
        This field is for internal use.
        This field can be both set at resource creation time and updated usingpatch.
      valid_values: ['DISABLE_GOOGLE_ACCESS', 'ENABLE_BIDIRECTIONAL_ACCESS_TO_GOOGLE', 'ENABLE_OUTBOUND_VM_ACCESS_TO_GOOGLE']
    - name: purpose
      value: "{{ purpose }}"
      valid_values: ['GLOBAL_MANAGED_PROXY', 'INTERNAL_HTTPS_LOAD_BALANCER', 'PEER_MIGRATION', 'PRIVATE', 'PRIVATE_NAT', 'PRIVATE_RFC_1918', 'PRIVATE_SERVICE_CONNECT', 'REGIONAL_MANAGED_PROXY']
    - name: region
      value: "{{ region }}"
      description: |
        URL of the region where the Subnetwork resides. This
        field can be set only at resource creation time.
    - name: reservedInternalRange
      value: "{{ reservedInternalRange }}"
      description: |
        The URL of the reserved internal range.
    - name: resolveSubnetMask
      value: "{{ resolveSubnetMask }}"
      description: |
        Configures subnet mask resolution for this subnetwork.
      valid_values: ['ARP_ALL_RANGES', 'ARP_BROADCAST_PRIMARY_RANGE', 'ARP_BROADCAST_PRIMARY_RANGE_WITH_LEARNING', 'ARP_PRIMARY_RANGE']
    - name: role
      value: "{{ role }}"
      description: |
        The role of subnetwork. Currently, this field is only used when
        purpose is set to GLOBAL_MANAGED_PROXY orREGIONAL_MANAGED_PROXY. The value can be set toACTIVE or BACKUP. An ACTIVE
        subnetwork is one that is currently being used for Envoy-based load
        balancers in a region. A BACKUP subnetwork is one that is
        ready to be promoted to ACTIVE or is currently draining.
        This field can be updated with a patch request.
      valid_values: ['ACTIVE', 'BACKUP']
    - name: secondaryIpRanges
      description: |
        An array of configurations for secondary IP ranges for VM instances
        contained in this subnetwork. The primary IP of such VM must belong to the
        primary ipCidrRange of the subnetwork. The alias IPs may belong to either
        primary or secondary ranges. This field can be updated with apatch request. Supports both IPv4 and IPv6 ranges.
      value:
        - ipCidrRange: "{{ ipCidrRange }}"
          ipCollection: "{{ ipCollection }}"
          ipVersion: "{{ ipVersion }}"
          rangeName: "{{ rangeName }}"
          reservedInternalRange: "{{ reservedInternalRange }}"
    - name: selfLink
      value: "{{ selfLink }}"
      description: |
        [Output Only] Server-defined URL for the resource.
    - name: stackType
      value: "{{ stackType }}"
      description: |
        The stack type for the subnet. If set to IPV4_ONLY, new VMs
        in the subnet are assigned IPv4 addresses only. If set toIPV4_IPV6, new VMs in the subnet can be assigned both IPv4 and
        IPv6 addresses. If not specified, IPV4_ONLY is used.
        This field can be both set at resource creation time and updated usingpatch.
      valid_values: ['IPV4_IPV6', 'IPV4_ONLY', 'IPV6_ONLY']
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

Patches the specified subnetwork with the data included in the request.<br />Only certain fields can be updated with a patch request<br />as indicated in the field descriptions.<br />You must specify the current fingerprint of the<br />subnetwork resource being patched.

```sql
UPDATE google.compute.subnetworks
SET 
data__allowSubnetCidrRoutesOverlap = {{ allowSubnetCidrRoutesOverlap }},
data__description = '{{ description }}',
data__enableFlowLogs = {{ enableFlowLogs }},
data__externalIpv6Prefix = '{{ externalIpv6Prefix }}',
data__fingerprint = '{{ fingerprint }}',
data__internalIpv6Prefix = '{{ internalIpv6Prefix }}',
data__ipCidrRange = '{{ ipCidrRange }}',
data__ipCollection = '{{ ipCollection }}',
data__ipv6AccessType = '{{ ipv6AccessType }}',
data__logConfig = '{{ logConfig }}',
data__name = '{{ name }}',
data__network = '{{ network }}',
data__params = '{{ params }}',
data__privateIpGoogleAccess = {{ privateIpGoogleAccess }},
data__privateIpv6GoogleAccess = '{{ privateIpv6GoogleAccess }}',
data__purpose = '{{ purpose }}',
data__region = '{{ region }}',
data__reservedInternalRange = '{{ reservedInternalRange }}',
data__resolveSubnetMask = '{{ resolveSubnetMask }}',
data__role = '{{ role }}',
data__secondaryIpRanges = '{{ secondaryIpRanges }}',
data__selfLink = '{{ selfLink }}',
data__stackType = '{{ stackType }}'
WHERE 
region = '{{ region }}' --required
AND subnetwork = '{{ subnetwork }}' --required
AND project = '{{ project }}' --required
AND drain_timeout_seconds = '{{ drain_timeout_seconds}}'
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

Deletes the specified subnetwork.

```sql
DELETE FROM google.compute.subnetworks
WHERE region = '{{ region }}' --required
AND subnetwork = '{{ subnetwork }}' --required
AND project = '{{ project }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="expand_ip_cidr_range"
    values={[
        { label: 'expand_ip_cidr_range', value: 'expand_ip_cidr_range' },
        { label: 'set_private_ip_google_access', value: 'set_private_ip_google_access' }
    ]}
>
<TabItem value="expand_ip_cidr_range">

Expands the IP CIDR range of the subnetwork to a specified value.

```sql
EXEC google.compute.subnetworks.expand_ip_cidr_range 
@region='{{ region }}' --required, 
@subnetwork='{{ subnetwork }}' --required, 
@project='{{ project }}' --required, 
@requestId='{{ requestId }}' 
@@json=
'{
"ipCidrRange": "{{ ipCidrRange }}"
}'
;
```
</TabItem>
<TabItem value="set_private_ip_google_access">

Set whether VMs in this subnet can access Google services without assigning<br />external IP addresses through Private Google Access.

```sql
EXEC google.compute.subnetworks.set_private_ip_google_access 
@region='{{ region }}' --required, 
@subnetwork='{{ subnetwork }}' --required, 
@project='{{ project }}' --required, 
@requestId='{{ requestId }}' 
@@json=
'{
"privateIpGoogleAccess": {{ privateIpGoogleAccess }}
}'
;
```
</TabItem>
</Tabs>
