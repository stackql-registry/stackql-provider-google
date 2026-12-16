--- 
title: forwarding_rules
hide_title: false
hide_table_of_contents: false
keywords:
  - forwarding_rules
  - compute
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the forwarding_rules resource in the google compute service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>forwarding_rules</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="forwarding_rules" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.compute.forwarding_rules" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'global_forwarding_rules_get', value: 'global_forwarding_rules_get' },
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
    <td>[Output Only] The unique identifier for the resource. This identifier is defined by the server.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply withRFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.  For Private Service Connect forwarding rules that forward traffic to Google APIs, the forwarding rule name must be a 1-20 characters string with lowercase letters and numbers and must start with a letter.  For global external Passthrough Network Load Balancer forwarding rules, the forwarding rule name must be 1-43 characters long. For each global external Passthrough Network Load Balancer forwarding rule (a parent forwarding rule) that you create, Google Cloud generates two output-only child forwarding rules that are named by concatenating the parent forwarding rule name with the `-ag0` and `-ag1` suffixes, respectively. Refer to theavailabilityGroup field for further details. (pattern: <code>&#91;a-z&#93;(?:&#91;-a-z0-9&#93;&#123;0,61&#125;&#91;a-z0-9&#93;)?</code>)</td>
</tr>
<tr>
    <td><CopyableCode code="IPAddress" /></td>
    <td><code>string</code></td>
    <td>IP address for which this forwarding rule accepts traffic. When a client sends traffic to this IP address, the forwarding rule directs the traffic to the referenced target or backendService. While creating a forwarding rule, specifying an IPAddress is required under the following circumstances:         - When the target is set to targetGrpcProxy andvalidateForProxyless is set to true, theIPAddress should be set to 0.0.0.0.    - When the target is a Private Service Connect Google APIs    bundle, you must specify an IPAddress.   Otherwise, you can optionally specify an IP address that references an existing static (reserved) IP address resource. When omitted, Google Cloud assigns an ephemeral IP address.  Use one of the following formats to specify an IP address while creating a forwarding rule:  * IP address number, as in `100.1.2.3` * IPv6 address range, as in `2600:1234::/96` * Full resource URL, as inhttps://www.googleapis.com/compute/v1/projects/project_id/regions/region/addresses/address-name * Partial URL or by name, as in:        - projects/project_id/regions/region/addresses/address-name    - regions/region/addresses/address-name    - global/addresses/address-name    - address-name    The IP address can only be set at creation. Once set, it cannot be updated.  The forwarding rule's target or backendService, and in most cases, also the loadBalancingScheme, determine the type of IP address that you can use. For detailed information, see [IP address specifications](https://cloud.google.com/load-balancing/docs/forwarding-rule-concepts#ip_address_specifications).  When reading an IPAddress, the API always returns the IP address number.  When creating a global external Passthrough Network Load Balancer forwarding rule (a parent forwarding rule), you must use theIPAddresses field, but the Google Cloud generated child forwarding rules set the IPAddress field instead. Refer to theavailabilityGroup field for further details.</td>
</tr>
<tr>
    <td><CopyableCode code="IPProtocol" /></td>
    <td><code>string</code></td>
    <td>The IP protocol to which this rule applies.  For protocol forwarding, valid options are TCP, UDP, ESP,AH, SCTP, ICMP andL3_DEFAULT.  The valid IP protocols are different for different load balancing products as described in [Load balancing features](https://cloud.google.com/load-balancing/docs/features#protocols_from_the_load_balancer_to_the_backends). (AH, ESP, ICMP, L3_DEFAULT, SCTP, TCP, UDP)</td>
</tr>
<tr>
    <td><CopyableCode code="allPorts" /></td>
    <td><code>boolean</code></td>
    <td>The ports, portRange, and allPorts fields are mutually exclusive. Only packets addressed to ports in the specified range will be forwarded to the backends configured with this forwarding rule.  The allPorts field has the following limitations:        - It requires that the forwarding rule IPProtocol be TCP,    UDP, SCTP, or L3_DEFAULT.    - It's applicable only to the following products: internal passthrough    Network Load Balancers, backend service-based external passthrough Network    Load Balancers, and internal and external protocol forwarding.    - Set this field to true to allow packets addressed to any port or    packets lacking destination port information (for example, UDP fragments    after the first fragment) to be forwarded to the backends configured with    this forwarding rule. The L3_DEFAULT protocol requiresallPorts be set to true.</td>
</tr>
<tr>
    <td><CopyableCode code="allowGlobalAccess" /></td>
    <td><code>boolean</code></td>
    <td>If set to true, clients can access the internal passthrough Network Load Balancers, the regional internal Application Load Balancer, and the regional internal proxy Network Load Balancer from all regions. If false, only allows access from the local region the load balancer is located at. Note that for INTERNAL_MANAGED forwarding rules, this field cannot be changed after the forwarding rule is created.</td>
</tr>
<tr>
    <td><CopyableCode code="allowPscGlobalAccess" /></td>
    <td><code>boolean</code></td>
    <td>This is used in PSC consumer ForwardingRule to control whether the PSC endpoint can be accessed from another region.</td>
</tr>
<tr>
    <td><CopyableCode code="attachedExtensions" /></td>
    <td><code>array</code></td>
    <td>Output only. [Output Only]. The extensions that are attached to this ForwardingRule.</td>
</tr>
<tr>
    <td><CopyableCode code="backendService" /></td>
    <td><code>string</code></td>
    <td>Identifies the backend service to which the forwarding rule sends traffic.  It is a required field for the following load balancers:        - Internal passthrough Network Load Balancers    - Backend service-based regional external passthrough Network Load    Balancers    - Global external passthrough Network Load Balancers    It cannot be set by other load balancer types and protocol forwarding rules.</td>
</tr>
<tr>
    <td><CopyableCode code="baseForwardingRule" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The URL for the corresponding base forwarding rule. By base forwarding rule, we mean the forwarding rule that has the same IP address, protocol, and port settings with the current forwarding rule, but without sourceIPRanges specified. Always empty if the current forwarding rule does not have sourceIPRanges specified.</td>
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
    <td><CopyableCode code="externalManagedBackendBucketMigrationState" /></td>
    <td><code>string</code></td>
    <td>Specifies the canary migration state for the backend buckets attached to this forwarding rule. Possible values are PREPARE, TEST_BY_PERCENTAGE, and TEST_ALL_TRAFFIC.  To begin the migration from EXTERNAL to EXTERNAL_MANAGED, the state must be changed to PREPARE. The state must be changed to TEST_ALL_TRAFFIC before the loadBalancingScheme can be changed to EXTERNAL_MANAGED. Optionally, the TEST_BY_PERCENTAGE state can be used to migrate traffic to backend buckets attached to this forwarding rule by percentage using externalManagedBackendBucketMigrationTestingPercentage.  Rolling back a migration requires the states to be set in reverse order. So changing the scheme from EXTERNAL_MANAGED to EXTERNAL requires the state to be set to TEST_ALL_TRAFFIC at the same time. Optionally, the TEST_BY_PERCENTAGE state can be used to migrate some traffic back to EXTERNAL or PREPARE can be used to migrate all traffic back to EXTERNAL. (PREPARE, TEST_ALL_TRAFFIC, TEST_BY_PERCENTAGE)</td>
</tr>
<tr>
    <td><CopyableCode code="externalManagedBackendBucketMigrationTestingPercentage" /></td>
    <td><code>number (float)</code></td>
    <td>Determines the fraction of requests to backend buckets that should be processed by the global external Application Load Balancer.  The value of this field must be in the range [0, 100].  This value can only be set if the loadBalancingScheme in the BackendService is set to EXTERNAL (when using the classic Application Load Balancer) and the migration state is TEST_BY_PERCENTAGE.</td>
</tr>
<tr>
    <td><CopyableCode code="fingerprint" /></td>
    <td><code>string (byte)</code></td>
    <td>Fingerprint of this resource. A hash of the contents stored in this object. This field is used in optimistic locking. This field will be ignored when inserting a ForwardingRule. Include the fingerprint in patch request to ensure that you do not overwrite changes that were applied from another concurrent request.  To see the latest fingerprint, make a get() request to retrieve a ForwardingRule.</td>
</tr>
<tr>
    <td><CopyableCode code="ipCollection" /></td>
    <td><code>string</code></td>
    <td>Resource reference of a PublicDelegatedPrefix. The PDP must be a sub-PDP in EXTERNAL_IPV6_FORWARDING_RULE_CREATION mode.  Use one of the following formats to specify a sub-PDP when creating an IPv6 NetLB forwarding rule using BYOIP: Full resource URL, as inhttps://www.googleapis.com/compute/v1/projects/project_id/regions/region/publicDelegatedPrefixes/sub-pdp-name Partial URL, as in:        - projects/project_id/regions/region/publicDelegatedPrefixes/sub-pdp-name    - regions/region/publicDelegatedPrefixes/sub-pdp-name</td>
</tr>
<tr>
    <td><CopyableCode code="ipVersion" /></td>
    <td><code>string</code></td>
    <td>The IP Version that will be used by this forwarding rule.  Valid options are IPV4 or IPV6. (IPV4, IPV6, UNSPECIFIED_VERSION)</td>
</tr>
<tr>
    <td><CopyableCode code="isMirroringCollector" /></td>
    <td><code>boolean</code></td>
    <td>Indicates whether or not this load balancer can be used as a collector for packet mirroring. To prevent mirroring loops, instances behind this load balancer will not have their traffic mirrored even if aPacketMirroring rule applies to them. This can only be set to true for load balancers that have theirloadBalancingScheme set to INTERNAL.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of the resource. Alwayscompute#forwardingRule for forwarding rule resources. (default: compute#forwardingRule)</td>
</tr>
<tr>
    <td><CopyableCode code="labelFingerprint" /></td>
    <td><code>string (byte)</code></td>
    <td>A fingerprint for the labels being applied to this resource, which is essentially a hash of the labels set used for optimistic locking. The fingerprint is initially generated by Compute Engine and changes after every request to modify or update labels. You must always provide an up-to-date fingerprint hash in order to update or change labels, otherwise the request will fail with error412 conditionNotMet.  To see the latest fingerprint, make a get() request to retrieve a ForwardingRule.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Labels for this resource. These can only be added or modified by thesetLabels method. Each label key/value pair must comply withRFC1035. Label values may be empty.</td>
</tr>
<tr>
    <td><CopyableCode code="loadBalancingScheme" /></td>
    <td><code>string</code></td>
    <td>Specifies the forwarding rule type.  For more information, refer to  Forwarding rule product and scheme table. (EXTERNAL, EXTERNAL_MANAGED, INTERNAL, INTERNAL_MANAGED, INTERNAL_SELF_MANAGED, INVALID)</td>
</tr>
<tr>
    <td><CopyableCode code="metadataFilters" /></td>
    <td><code>array</code></td>
    <td>Opaque filter criteria used by load balancer to restrict routing configuration to a limited set of xDS compliant clients. In their xDS requests to load balancer, xDS clients present node metadata. When there is a match, the relevant configuration is made available to those proxies. Otherwise, all the resources (e.g.TargetHttpProxy, UrlMap) referenced by the ForwardingRule are not visible to those proxies.  For each metadataFilter in this list, if itsfilterMatchCriteria is set to MATCH_ANY, at least one of thefilterLabels must match the corresponding label provided in the metadata. If its filterMatchCriteria is set to MATCH_ALL, then all of its filterLabels must match with corresponding labels provided in the metadata. If multiplemetadataFilters are specified, all of them need to be satisfied in order to be considered a match.  metadataFilters specified here will be applifed before those specified in the UrlMap that thisForwardingRule references.  metadataFilters only applies to Loadbalancers that have their loadBalancingScheme set toINTERNAL_SELF_MANAGED.</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>This field is not used for global external load balancing.  For internal passthrough Network Load Balancers, this field identifies the network that the load balanced IP should belong to for this forwarding rule. If the subnetwork is specified, the network of the subnetwork will be used. If neither subnetwork nor this field is specified, the default network will be used.  For Private Service Connect forwarding rules that forward traffic to Google APIs, a network must be provided.</td>
</tr>
<tr>
    <td><CopyableCode code="networkTier" /></td>
    <td><code>string</code></td>
    <td>This signifies the networking tier used for configuring this load balancer and can only take the following values:PREMIUM, STANDARD.  For regional ForwardingRule, the valid values are PREMIUM andSTANDARD. For GlobalForwardingRule, the valid value isPREMIUM.  If this field is not specified, it is assumed to be PREMIUM. If IPAddress is specified, this value must be equal to the networkTier of the Address. (FIXED_STANDARD, PREMIUM, STANDARD, STANDARD_OVERRIDES_FIXED_STANDARD)</td>
</tr>
<tr>
    <td><CopyableCode code="noAutomateDnsZone" /></td>
    <td><code>boolean</code></td>
    <td>This is used in PSC consumer ForwardingRule to control whether it should try to auto-generate a DNS zone or not. Non-PSC forwarding rules do not use this field. Once set, this field is not mutable.</td>
</tr>
<tr>
    <td><CopyableCode code="portRange" /></td>
    <td><code>string</code></td>
    <td>The ports, portRange, and allPorts fields are mutually exclusive. Only packets addressed to ports in the specified range will be forwarded to the backends configured with this forwarding rule.  The portRange field has the following limitations:        - It requires that the forwarding rule IPProtocol be TCP,    UDP, or SCTP, and    - It's applicable only to the following products: external passthrough    Network Load Balancers, internal and external proxy Network Load Balancers,    internal and external Application Load Balancers, external protocol    forwarding, and Classic VPN.    - Some products have restrictions on what ports can be used. See     port specifications for details.    For external forwarding rules, two or more forwarding rules cannot use the same [IPAddress, IPProtocol] pair (specified inIPAddress, IPAddresses, IPProtocol fields) if they have overlapping portRanges.  For internal forwarding rules within the same VPC network, two or more forwarding rules cannot use the same [IPAddress, IPProtocol] pair, and cannot have overlapping portRanges.  @pattern: \\d+(?:-\\d+)?</td>
</tr>
<tr>
    <td><CopyableCode code="ports" /></td>
    <td><code>array</code></td>
    <td>The ports, portRange, and allPorts fields are mutually exclusive. Only packets addressed to ports in the specified range will be forwarded to the backends configured with this forwarding rule.  The ports field has the following limitations:        - It requires that the forwarding rule IPProtocol be TCP,    UDP, or SCTP, and    - It's applicable only to the following products: internal passthrough    Network Load Balancers, backend service-based external passthrough Network    Load Balancers, and internal protocol forwarding.    - You can specify a list of up to five ports by number, separated by    commas. The ports can be contiguous or discontiguous.    For external forwarding rules, two or more forwarding rules cannot use the same [IPAddress, IPProtocol] pair (specified inIPAddress, IPAddresses, IPProtocol fields) if they share at least one port number.  For internal forwarding rules within the same VPC network, two or more forwarding rules cannot use the same [IPAddress, IPProtocol] pair if they share at least one port number.  @pattern: \\d+(?:-\\d+)?</td>
</tr>
<tr>
    <td><CopyableCode code="pscConnectionId" /></td>
    <td><code>string (uint64)</code></td>
    <td>[Output Only] The PSC connection id of the PSC forwarding rule.</td>
</tr>
<tr>
    <td><CopyableCode code="pscConnectionStatus" /></td>
    <td><code>string</code></td>
    <td> (ACCEPTED, CLOSED, NEEDS_ATTENTION, PENDING, REJECTED, STATUS_UNSPECIFIED)</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] URL of the region where the regional forwarding rule resides. This field is not applicable to global forwarding rules. You must specify this field as part of the HTTP request URL. It is not settable as a field in the request body.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLinkWithId" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Server-defined URL for this resource with the resource id.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceDirectoryRegistrations" /></td>
    <td><code>array</code></td>
    <td>Service Directory resources to register this forwarding rule with. Currently, only supports a single Service Directory resource.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceLabel" /></td>
    <td><code>string</code></td>
    <td>An optional prefix to the service name for this forwarding rule. If specified, the prefix is the first label of the fully qualified service name.  The label must be 1-63 characters long, and comply withRFC1035. Specifically, the label must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.  This field is only used for internal load balancing. (pattern: <code>&#91;a-z&#93;(?:&#91;-a-z0-9&#93;&#123;0,61&#125;&#91;a-z0-9&#93;)?</code>)</td>
</tr>
<tr>
    <td><CopyableCode code="serviceName" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The internal fully qualified service name for this forwarding rule.  This field is only used for internal load balancing.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceIpRanges" /></td>
    <td><code>array</code></td>
    <td>If not empty, this forwarding rule will only forward the traffic when the source IP address matches one of the IP addresses or CIDR ranges set here. Note that a forwarding rule can only have up to 64 source IP ranges, and this field can only be used with a regional forwarding rule whose scheme isEXTERNAL. Each source_ip_range entry should be either an IP address (for example, 1.2.3.4) or a CIDR range (for example, 1.2.3.0/24).</td>
</tr>
<tr>
    <td><CopyableCode code="subnetwork" /></td>
    <td><code>string</code></td>
    <td>This field identifies the subnetwork that the load balanced IP should belong to for this forwarding rule, used with internal load balancers and external passthrough Network Load Balancers with IPv6.  If the network specified is in auto subnet mode, this field is optional. However, a subnetwork must be specified if the network is in custom subnet mode or when creating external forwarding rule with IPv6.</td>
</tr>
<tr>
    <td><CopyableCode code="target" /></td>
    <td><code>string</code></td>
    <td>The URL of the target resource to receive the matched traffic.  For regional forwarding rules, this target must be in the same region as the forwarding rule. For global forwarding rules, this target must be a global load balancing resource.  The forwarded traffic must be of a type appropriate to the target object.              -  For load balancers, see the "Target" column in [Port specifications](https://cloud.google.com/load-balancing/docs/forwarding-rule-concepts#ip_address_specifications).      -  For Private Service Connect forwarding rules that forward traffic to Google APIs, provide the name of a supported Google API bundle:                            -  vpc-sc -  APIs that support VPC Service Controls.              -  all-apis - All supported Google APIs.                        -  For Private Service Connect forwarding rules that forward traffic to managed services, the target must be a service attachment. The target is not mutable once set as a service attachment.     The following load balancers cannot set the target field (they should set the backendService field instead):        - Internal passthrough Network Load Balancers    - Backend service-based regional external passthrough Network Load    Balancers    - Global external passthrough Network Load Balancers</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="global_forwarding_rules_get">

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
    <td>Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply withRFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.  For Private Service Connect forwarding rules that forward traffic to Google APIs, the forwarding rule name must be a 1-20 characters string with lowercase letters and numbers and must start with a letter.  For global external Passthrough Network Load Balancer forwarding rules, the forwarding rule name must be 1-43 characters long. For each global external Passthrough Network Load Balancer forwarding rule (a parent forwarding rule) that you create, Google Cloud generates two output-only child forwarding rules that are named by concatenating the parent forwarding rule name with the `-ag0` and `-ag1` suffixes, respectively. Refer to theavailabilityGroup field for further details. (pattern: <code>&#91;a-z&#93;(?:&#91;-a-z0-9&#93;&#123;0,61&#125;&#91;a-z0-9&#93;)?</code>)</td>
</tr>
<tr>
    <td><CopyableCode code="IPAddress" /></td>
    <td><code>string</code></td>
    <td>IP address for which this forwarding rule accepts traffic. When a client sends traffic to this IP address, the forwarding rule directs the traffic to the referenced target or backendService. While creating a forwarding rule, specifying an IPAddress is required under the following circumstances:         - When the target is set to targetGrpcProxy andvalidateForProxyless is set to true, theIPAddress should be set to 0.0.0.0.    - When the target is a Private Service Connect Google APIs    bundle, you must specify an IPAddress.   Otherwise, you can optionally specify an IP address that references an existing static (reserved) IP address resource. When omitted, Google Cloud assigns an ephemeral IP address.  Use one of the following formats to specify an IP address while creating a forwarding rule:  * IP address number, as in `100.1.2.3` * IPv6 address range, as in `2600:1234::/96` * Full resource URL, as inhttps://www.googleapis.com/compute/v1/projects/project_id/regions/region/addresses/address-name * Partial URL or by name, as in:        - projects/project_id/regions/region/addresses/address-name    - regions/region/addresses/address-name    - global/addresses/address-name    - address-name    The IP address can only be set at creation. Once set, it cannot be updated.  The forwarding rule's target or backendService, and in most cases, also the loadBalancingScheme, determine the type of IP address that you can use. For detailed information, see [IP address specifications](https://cloud.google.com/load-balancing/docs/forwarding-rule-concepts#ip_address_specifications).  When reading an IPAddress, the API always returns the IP address number.  When creating a global external Passthrough Network Load Balancer forwarding rule (a parent forwarding rule), you must use theIPAddresses field, but the Google Cloud generated child forwarding rules set the IPAddress field instead. Refer to theavailabilityGroup field for further details.</td>
</tr>
<tr>
    <td><CopyableCode code="IPProtocol" /></td>
    <td><code>string</code></td>
    <td>The IP protocol to which this rule applies.  For protocol forwarding, valid options are TCP, UDP, ESP,AH, SCTP, ICMP andL3_DEFAULT.  The valid IP protocols are different for different load balancing products as described in [Load balancing features](https://cloud.google.com/load-balancing/docs/features#protocols_from_the_load_balancer_to_the_backends). (AH, ESP, ICMP, L3_DEFAULT, SCTP, TCP, UDP)</td>
</tr>
<tr>
    <td><CopyableCode code="allPorts" /></td>
    <td><code>boolean</code></td>
    <td>The ports, portRange, and allPorts fields are mutually exclusive. Only packets addressed to ports in the specified range will be forwarded to the backends configured with this forwarding rule.  The allPorts field has the following limitations:        - It requires that the forwarding rule IPProtocol be TCP,    UDP, SCTP, or L3_DEFAULT.    - It's applicable only to the following products: internal passthrough    Network Load Balancers, backend service-based external passthrough Network    Load Balancers, and internal and external protocol forwarding.    - Set this field to true to allow packets addressed to any port or    packets lacking destination port information (for example, UDP fragments    after the first fragment) to be forwarded to the backends configured with    this forwarding rule. The L3_DEFAULT protocol requiresallPorts be set to true.</td>
</tr>
<tr>
    <td><CopyableCode code="allowGlobalAccess" /></td>
    <td><code>boolean</code></td>
    <td>If set to true, clients can access the internal passthrough Network Load Balancers, the regional internal Application Load Balancer, and the regional internal proxy Network Load Balancer from all regions. If false, only allows access from the local region the load balancer is located at. Note that for INTERNAL_MANAGED forwarding rules, this field cannot be changed after the forwarding rule is created.</td>
</tr>
<tr>
    <td><CopyableCode code="allowPscGlobalAccess" /></td>
    <td><code>boolean</code></td>
    <td>This is used in PSC consumer ForwardingRule to control whether the PSC endpoint can be accessed from another region.</td>
</tr>
<tr>
    <td><CopyableCode code="attachedExtensions" /></td>
    <td><code>array</code></td>
    <td>Output only. [Output Only]. The extensions that are attached to this ForwardingRule.</td>
</tr>
<tr>
    <td><CopyableCode code="backendService" /></td>
    <td><code>string</code></td>
    <td>Identifies the backend service to which the forwarding rule sends traffic.  It is a required field for the following load balancers:        - Internal passthrough Network Load Balancers    - Backend service-based regional external passthrough Network Load    Balancers    - Global external passthrough Network Load Balancers    It cannot be set by other load balancer types and protocol forwarding rules.</td>
</tr>
<tr>
    <td><CopyableCode code="baseForwardingRule" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The URL for the corresponding base forwarding rule. By base forwarding rule, we mean the forwarding rule that has the same IP address, protocol, and port settings with the current forwarding rule, but without sourceIPRanges specified. Always empty if the current forwarding rule does not have sourceIPRanges specified.</td>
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
    <td><CopyableCode code="externalManagedBackendBucketMigrationState" /></td>
    <td><code>string</code></td>
    <td>Specifies the canary migration state for the backend buckets attached to this forwarding rule. Possible values are PREPARE, TEST_BY_PERCENTAGE, and TEST_ALL_TRAFFIC.  To begin the migration from EXTERNAL to EXTERNAL_MANAGED, the state must be changed to PREPARE. The state must be changed to TEST_ALL_TRAFFIC before the loadBalancingScheme can be changed to EXTERNAL_MANAGED. Optionally, the TEST_BY_PERCENTAGE state can be used to migrate traffic to backend buckets attached to this forwarding rule by percentage using externalManagedBackendBucketMigrationTestingPercentage.  Rolling back a migration requires the states to be set in reverse order. So changing the scheme from EXTERNAL_MANAGED to EXTERNAL requires the state to be set to TEST_ALL_TRAFFIC at the same time. Optionally, the TEST_BY_PERCENTAGE state can be used to migrate some traffic back to EXTERNAL or PREPARE can be used to migrate all traffic back to EXTERNAL. (PREPARE, TEST_ALL_TRAFFIC, TEST_BY_PERCENTAGE)</td>
</tr>
<tr>
    <td><CopyableCode code="externalManagedBackendBucketMigrationTestingPercentage" /></td>
    <td><code>number (float)</code></td>
    <td>Determines the fraction of requests to backend buckets that should be processed by the global external Application Load Balancer.  The value of this field must be in the range [0, 100].  This value can only be set if the loadBalancingScheme in the BackendService is set to EXTERNAL (when using the classic Application Load Balancer) and the migration state is TEST_BY_PERCENTAGE.</td>
</tr>
<tr>
    <td><CopyableCode code="fingerprint" /></td>
    <td><code>string (byte)</code></td>
    <td>Fingerprint of this resource. A hash of the contents stored in this object. This field is used in optimistic locking. This field will be ignored when inserting a ForwardingRule. Include the fingerprint in patch request to ensure that you do not overwrite changes that were applied from another concurrent request.  To see the latest fingerprint, make a get() request to retrieve a ForwardingRule.</td>
</tr>
<tr>
    <td><CopyableCode code="ipCollection" /></td>
    <td><code>string</code></td>
    <td>Resource reference of a PublicDelegatedPrefix. The PDP must be a sub-PDP in EXTERNAL_IPV6_FORWARDING_RULE_CREATION mode.  Use one of the following formats to specify a sub-PDP when creating an IPv6 NetLB forwarding rule using BYOIP: Full resource URL, as inhttps://www.googleapis.com/compute/v1/projects/project_id/regions/region/publicDelegatedPrefixes/sub-pdp-name Partial URL, as in:        - projects/project_id/regions/region/publicDelegatedPrefixes/sub-pdp-name    - regions/region/publicDelegatedPrefixes/sub-pdp-name</td>
</tr>
<tr>
    <td><CopyableCode code="ipVersion" /></td>
    <td><code>string</code></td>
    <td>The IP Version that will be used by this forwarding rule.  Valid options are IPV4 or IPV6. (IPV4, IPV6, UNSPECIFIED_VERSION)</td>
</tr>
<tr>
    <td><CopyableCode code="isMirroringCollector" /></td>
    <td><code>boolean</code></td>
    <td>Indicates whether or not this load balancer can be used as a collector for packet mirroring. To prevent mirroring loops, instances behind this load balancer will not have their traffic mirrored even if aPacketMirroring rule applies to them. This can only be set to true for load balancers that have theirloadBalancingScheme set to INTERNAL.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of the resource. Alwayscompute#forwardingRule for forwarding rule resources. (default: compute#forwardingRule)</td>
</tr>
<tr>
    <td><CopyableCode code="labelFingerprint" /></td>
    <td><code>string (byte)</code></td>
    <td>A fingerprint for the labels being applied to this resource, which is essentially a hash of the labels set used for optimistic locking. The fingerprint is initially generated by Compute Engine and changes after every request to modify or update labels. You must always provide an up-to-date fingerprint hash in order to update or change labels, otherwise the request will fail with error412 conditionNotMet.  To see the latest fingerprint, make a get() request to retrieve a ForwardingRule.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Labels for this resource. These can only be added or modified by thesetLabels method. Each label key/value pair must comply withRFC1035. Label values may be empty.</td>
</tr>
<tr>
    <td><CopyableCode code="loadBalancingScheme" /></td>
    <td><code>string</code></td>
    <td>Specifies the forwarding rule type.  For more information, refer to  Forwarding rule product and scheme table. (EXTERNAL, EXTERNAL_MANAGED, INTERNAL, INTERNAL_MANAGED, INTERNAL_SELF_MANAGED, INVALID)</td>
</tr>
<tr>
    <td><CopyableCode code="metadataFilters" /></td>
    <td><code>array</code></td>
    <td>Opaque filter criteria used by load balancer to restrict routing configuration to a limited set of xDS compliant clients. In their xDS requests to load balancer, xDS clients present node metadata. When there is a match, the relevant configuration is made available to those proxies. Otherwise, all the resources (e.g.TargetHttpProxy, UrlMap) referenced by the ForwardingRule are not visible to those proxies.  For each metadataFilter in this list, if itsfilterMatchCriteria is set to MATCH_ANY, at least one of thefilterLabels must match the corresponding label provided in the metadata. If its filterMatchCriteria is set to MATCH_ALL, then all of its filterLabels must match with corresponding labels provided in the metadata. If multiplemetadataFilters are specified, all of them need to be satisfied in order to be considered a match.  metadataFilters specified here will be applifed before those specified in the UrlMap that thisForwardingRule references.  metadataFilters only applies to Loadbalancers that have their loadBalancingScheme set toINTERNAL_SELF_MANAGED.</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>This field is not used for global external load balancing.  For internal passthrough Network Load Balancers, this field identifies the network that the load balanced IP should belong to for this forwarding rule. If the subnetwork is specified, the network of the subnetwork will be used. If neither subnetwork nor this field is specified, the default network will be used.  For Private Service Connect forwarding rules that forward traffic to Google APIs, a network must be provided.</td>
</tr>
<tr>
    <td><CopyableCode code="networkTier" /></td>
    <td><code>string</code></td>
    <td>This signifies the networking tier used for configuring this load balancer and can only take the following values:PREMIUM, STANDARD.  For regional ForwardingRule, the valid values are PREMIUM andSTANDARD. For GlobalForwardingRule, the valid value isPREMIUM.  If this field is not specified, it is assumed to be PREMIUM. If IPAddress is specified, this value must be equal to the networkTier of the Address. (FIXED_STANDARD, PREMIUM, STANDARD, STANDARD_OVERRIDES_FIXED_STANDARD)</td>
</tr>
<tr>
    <td><CopyableCode code="noAutomateDnsZone" /></td>
    <td><code>boolean</code></td>
    <td>This is used in PSC consumer ForwardingRule to control whether it should try to auto-generate a DNS zone or not. Non-PSC forwarding rules do not use this field. Once set, this field is not mutable.</td>
</tr>
<tr>
    <td><CopyableCode code="portRange" /></td>
    <td><code>string</code></td>
    <td>The ports, portRange, and allPorts fields are mutually exclusive. Only packets addressed to ports in the specified range will be forwarded to the backends configured with this forwarding rule.  The portRange field has the following limitations:        - It requires that the forwarding rule IPProtocol be TCP,    UDP, or SCTP, and    - It's applicable only to the following products: external passthrough    Network Load Balancers, internal and external proxy Network Load Balancers,    internal and external Application Load Balancers, external protocol    forwarding, and Classic VPN.    - Some products have restrictions on what ports can be used. See     port specifications for details.    For external forwarding rules, two or more forwarding rules cannot use the same [IPAddress, IPProtocol] pair (specified inIPAddress, IPAddresses, IPProtocol fields) if they have overlapping portRanges.  For internal forwarding rules within the same VPC network, two or more forwarding rules cannot use the same [IPAddress, IPProtocol] pair, and cannot have overlapping portRanges.  @pattern: \\d+(?:-\\d+)?</td>
</tr>
<tr>
    <td><CopyableCode code="ports" /></td>
    <td><code>array</code></td>
    <td>The ports, portRange, and allPorts fields are mutually exclusive. Only packets addressed to ports in the specified range will be forwarded to the backends configured with this forwarding rule.  The ports field has the following limitations:        - It requires that the forwarding rule IPProtocol be TCP,    UDP, or SCTP, and    - It's applicable only to the following products: internal passthrough    Network Load Balancers, backend service-based external passthrough Network    Load Balancers, and internal protocol forwarding.    - You can specify a list of up to five ports by number, separated by    commas. The ports can be contiguous or discontiguous.    For external forwarding rules, two or more forwarding rules cannot use the same [IPAddress, IPProtocol] pair (specified inIPAddress, IPAddresses, IPProtocol fields) if they share at least one port number.  For internal forwarding rules within the same VPC network, two or more forwarding rules cannot use the same [IPAddress, IPProtocol] pair if they share at least one port number.  @pattern: \\d+(?:-\\d+)?</td>
</tr>
<tr>
    <td><CopyableCode code="pscConnectionId" /></td>
    <td><code>string (uint64)</code></td>
    <td>[Output Only] The PSC connection id of the PSC forwarding rule.</td>
</tr>
<tr>
    <td><CopyableCode code="pscConnectionStatus" /></td>
    <td><code>string</code></td>
    <td> (ACCEPTED, CLOSED, NEEDS_ATTENTION, PENDING, REJECTED, STATUS_UNSPECIFIED)</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] URL of the region where the regional forwarding rule resides. This field is not applicable to global forwarding rules. You must specify this field as part of the HTTP request URL. It is not settable as a field in the request body.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLinkWithId" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Server-defined URL for this resource with the resource id.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceDirectoryRegistrations" /></td>
    <td><code>array</code></td>
    <td>Service Directory resources to register this forwarding rule with. Currently, only supports a single Service Directory resource.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceLabel" /></td>
    <td><code>string</code></td>
    <td>An optional prefix to the service name for this forwarding rule. If specified, the prefix is the first label of the fully qualified service name.  The label must be 1-63 characters long, and comply withRFC1035. Specifically, the label must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.  This field is only used for internal load balancing. (pattern: <code>&#91;a-z&#93;(?:&#91;-a-z0-9&#93;&#123;0,61&#125;&#91;a-z0-9&#93;)?</code>)</td>
</tr>
<tr>
    <td><CopyableCode code="serviceName" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The internal fully qualified service name for this forwarding rule.  This field is only used for internal load balancing.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceIpRanges" /></td>
    <td><code>array</code></td>
    <td>If not empty, this forwarding rule will only forward the traffic when the source IP address matches one of the IP addresses or CIDR ranges set here. Note that a forwarding rule can only have up to 64 source IP ranges, and this field can only be used with a regional forwarding rule whose scheme isEXTERNAL. Each source_ip_range entry should be either an IP address (for example, 1.2.3.4) or a CIDR range (for example, 1.2.3.0/24).</td>
</tr>
<tr>
    <td><CopyableCode code="subnetwork" /></td>
    <td><code>string</code></td>
    <td>This field identifies the subnetwork that the load balanced IP should belong to for this forwarding rule, used with internal load balancers and external passthrough Network Load Balancers with IPv6.  If the network specified is in auto subnet mode, this field is optional. However, a subnetwork must be specified if the network is in custom subnet mode or when creating external forwarding rule with IPv6.</td>
</tr>
<tr>
    <td><CopyableCode code="target" /></td>
    <td><code>string</code></td>
    <td>The URL of the target resource to receive the matched traffic.  For regional forwarding rules, this target must be in the same region as the forwarding rule. For global forwarding rules, this target must be a global load balancing resource.  The forwarded traffic must be of a type appropriate to the target object.              -  For load balancers, see the "Target" column in [Port specifications](https://cloud.google.com/load-balancing/docs/forwarding-rule-concepts#ip_address_specifications).      -  For Private Service Connect forwarding rules that forward traffic to Google APIs, provide the name of a supported Google API bundle:                            -  vpc-sc -  APIs that support VPC Service Controls.              -  all-apis - All supported Google APIs.                        -  For Private Service Connect forwarding rules that forward traffic to managed services, the target must be a service attachment. The target is not mutable once set as a service attachment.     The following load balancers cannot set the target field (they should set the backendService field instead):        - Internal passthrough Network Load Balancers    - Backend service-based regional external passthrough Network Load    Balancers    - Global external passthrough Network Load Balancers</td>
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
    <td>A list of ForwardingRule resources.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. Type of resource. (default: compute#forwardingRuleList)</td>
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
    <td>Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply withRFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.  For Private Service Connect forwarding rules that forward traffic to Google APIs, the forwarding rule name must be a 1-20 characters string with lowercase letters and numbers and must start with a letter.  For global external Passthrough Network Load Balancer forwarding rules, the forwarding rule name must be 1-43 characters long. For each global external Passthrough Network Load Balancer forwarding rule (a parent forwarding rule) that you create, Google Cloud generates two output-only child forwarding rules that are named by concatenating the parent forwarding rule name with the `-ag0` and `-ag1` suffixes, respectively. Refer to theavailabilityGroup field for further details. (pattern: <code>&#91;a-z&#93;(?:&#91;-a-z0-9&#93;&#123;0,61&#125;&#91;a-z0-9&#93;)?</code>)</td>
</tr>
<tr>
    <td><CopyableCode code="IPAddress" /></td>
    <td><code>string</code></td>
    <td>IP address for which this forwarding rule accepts traffic. When a client sends traffic to this IP address, the forwarding rule directs the traffic to the referenced target or backendService. While creating a forwarding rule, specifying an IPAddress is required under the following circumstances:         - When the target is set to targetGrpcProxy andvalidateForProxyless is set to true, theIPAddress should be set to 0.0.0.0.    - When the target is a Private Service Connect Google APIs    bundle, you must specify an IPAddress.   Otherwise, you can optionally specify an IP address that references an existing static (reserved) IP address resource. When omitted, Google Cloud assigns an ephemeral IP address.  Use one of the following formats to specify an IP address while creating a forwarding rule:  * IP address number, as in `100.1.2.3` * IPv6 address range, as in `2600:1234::/96` * Full resource URL, as inhttps://www.googleapis.com/compute/v1/projects/project_id/regions/region/addresses/address-name * Partial URL or by name, as in:        - projects/project_id/regions/region/addresses/address-name    - regions/region/addresses/address-name    - global/addresses/address-name    - address-name    The IP address can only be set at creation. Once set, it cannot be updated.  The forwarding rule's target or backendService, and in most cases, also the loadBalancingScheme, determine the type of IP address that you can use. For detailed information, see [IP address specifications](https://cloud.google.com/load-balancing/docs/forwarding-rule-concepts#ip_address_specifications).  When reading an IPAddress, the API always returns the IP address number.  When creating a global external Passthrough Network Load Balancer forwarding rule (a parent forwarding rule), you must use theIPAddresses field, but the Google Cloud generated child forwarding rules set the IPAddress field instead. Refer to theavailabilityGroup field for further details.</td>
</tr>
<tr>
    <td><CopyableCode code="IPProtocol" /></td>
    <td><code>string</code></td>
    <td>The IP protocol to which this rule applies.  For protocol forwarding, valid options are TCP, UDP, ESP,AH, SCTP, ICMP andL3_DEFAULT.  The valid IP protocols are different for different load balancing products as described in [Load balancing features](https://cloud.google.com/load-balancing/docs/features#protocols_from_the_load_balancer_to_the_backends). (AH, ESP, ICMP, L3_DEFAULT, SCTP, TCP, UDP)</td>
</tr>
<tr>
    <td><CopyableCode code="allPorts" /></td>
    <td><code>boolean</code></td>
    <td>The ports, portRange, and allPorts fields are mutually exclusive. Only packets addressed to ports in the specified range will be forwarded to the backends configured with this forwarding rule.  The allPorts field has the following limitations:        - It requires that the forwarding rule IPProtocol be TCP,    UDP, SCTP, or L3_DEFAULT.    - It's applicable only to the following products: internal passthrough    Network Load Balancers, backend service-based external passthrough Network    Load Balancers, and internal and external protocol forwarding.    - Set this field to true to allow packets addressed to any port or    packets lacking destination port information (for example, UDP fragments    after the first fragment) to be forwarded to the backends configured with    this forwarding rule. The L3_DEFAULT protocol requiresallPorts be set to true.</td>
</tr>
<tr>
    <td><CopyableCode code="allowGlobalAccess" /></td>
    <td><code>boolean</code></td>
    <td>If set to true, clients can access the internal passthrough Network Load Balancers, the regional internal Application Load Balancer, and the regional internal proxy Network Load Balancer from all regions. If false, only allows access from the local region the load balancer is located at. Note that for INTERNAL_MANAGED forwarding rules, this field cannot be changed after the forwarding rule is created.</td>
</tr>
<tr>
    <td><CopyableCode code="allowPscGlobalAccess" /></td>
    <td><code>boolean</code></td>
    <td>This is used in PSC consumer ForwardingRule to control whether the PSC endpoint can be accessed from another region.</td>
</tr>
<tr>
    <td><CopyableCode code="attachedExtensions" /></td>
    <td><code>array</code></td>
    <td>Output only. [Output Only]. The extensions that are attached to this ForwardingRule.</td>
</tr>
<tr>
    <td><CopyableCode code="backendService" /></td>
    <td><code>string</code></td>
    <td>Identifies the backend service to which the forwarding rule sends traffic.  It is a required field for the following load balancers:        - Internal passthrough Network Load Balancers    - Backend service-based regional external passthrough Network Load    Balancers    - Global external passthrough Network Load Balancers    It cannot be set by other load balancer types and protocol forwarding rules.</td>
</tr>
<tr>
    <td><CopyableCode code="baseForwardingRule" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The URL for the corresponding base forwarding rule. By base forwarding rule, we mean the forwarding rule that has the same IP address, protocol, and port settings with the current forwarding rule, but without sourceIPRanges specified. Always empty if the current forwarding rule does not have sourceIPRanges specified.</td>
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
    <td><CopyableCode code="externalManagedBackendBucketMigrationState" /></td>
    <td><code>string</code></td>
    <td>Specifies the canary migration state for the backend buckets attached to this forwarding rule. Possible values are PREPARE, TEST_BY_PERCENTAGE, and TEST_ALL_TRAFFIC.  To begin the migration from EXTERNAL to EXTERNAL_MANAGED, the state must be changed to PREPARE. The state must be changed to TEST_ALL_TRAFFIC before the loadBalancingScheme can be changed to EXTERNAL_MANAGED. Optionally, the TEST_BY_PERCENTAGE state can be used to migrate traffic to backend buckets attached to this forwarding rule by percentage using externalManagedBackendBucketMigrationTestingPercentage.  Rolling back a migration requires the states to be set in reverse order. So changing the scheme from EXTERNAL_MANAGED to EXTERNAL requires the state to be set to TEST_ALL_TRAFFIC at the same time. Optionally, the TEST_BY_PERCENTAGE state can be used to migrate some traffic back to EXTERNAL or PREPARE can be used to migrate all traffic back to EXTERNAL. (PREPARE, TEST_ALL_TRAFFIC, TEST_BY_PERCENTAGE)</td>
</tr>
<tr>
    <td><CopyableCode code="externalManagedBackendBucketMigrationTestingPercentage" /></td>
    <td><code>number (float)</code></td>
    <td>Determines the fraction of requests to backend buckets that should be processed by the global external Application Load Balancer.  The value of this field must be in the range [0, 100].  This value can only be set if the loadBalancingScheme in the BackendService is set to EXTERNAL (when using the classic Application Load Balancer) and the migration state is TEST_BY_PERCENTAGE.</td>
</tr>
<tr>
    <td><CopyableCode code="fingerprint" /></td>
    <td><code>string (byte)</code></td>
    <td>Fingerprint of this resource. A hash of the contents stored in this object. This field is used in optimistic locking. This field will be ignored when inserting a ForwardingRule. Include the fingerprint in patch request to ensure that you do not overwrite changes that were applied from another concurrent request.  To see the latest fingerprint, make a get() request to retrieve a ForwardingRule.</td>
</tr>
<tr>
    <td><CopyableCode code="ipCollection" /></td>
    <td><code>string</code></td>
    <td>Resource reference of a PublicDelegatedPrefix. The PDP must be a sub-PDP in EXTERNAL_IPV6_FORWARDING_RULE_CREATION mode.  Use one of the following formats to specify a sub-PDP when creating an IPv6 NetLB forwarding rule using BYOIP: Full resource URL, as inhttps://www.googleapis.com/compute/v1/projects/project_id/regions/region/publicDelegatedPrefixes/sub-pdp-name Partial URL, as in:        - projects/project_id/regions/region/publicDelegatedPrefixes/sub-pdp-name    - regions/region/publicDelegatedPrefixes/sub-pdp-name</td>
</tr>
<tr>
    <td><CopyableCode code="ipVersion" /></td>
    <td><code>string</code></td>
    <td>The IP Version that will be used by this forwarding rule.  Valid options are IPV4 or IPV6. (IPV4, IPV6, UNSPECIFIED_VERSION)</td>
</tr>
<tr>
    <td><CopyableCode code="isMirroringCollector" /></td>
    <td><code>boolean</code></td>
    <td>Indicates whether or not this load balancer can be used as a collector for packet mirroring. To prevent mirroring loops, instances behind this load balancer will not have their traffic mirrored even if aPacketMirroring rule applies to them. This can only be set to true for load balancers that have theirloadBalancingScheme set to INTERNAL.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of the resource. Alwayscompute#forwardingRule for forwarding rule resources. (default: compute#forwardingRule)</td>
</tr>
<tr>
    <td><CopyableCode code="labelFingerprint" /></td>
    <td><code>string (byte)</code></td>
    <td>A fingerprint for the labels being applied to this resource, which is essentially a hash of the labels set used for optimistic locking. The fingerprint is initially generated by Compute Engine and changes after every request to modify or update labels. You must always provide an up-to-date fingerprint hash in order to update or change labels, otherwise the request will fail with error412 conditionNotMet.  To see the latest fingerprint, make a get() request to retrieve a ForwardingRule.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Labels for this resource. These can only be added or modified by thesetLabels method. Each label key/value pair must comply withRFC1035. Label values may be empty.</td>
</tr>
<tr>
    <td><CopyableCode code="loadBalancingScheme" /></td>
    <td><code>string</code></td>
    <td>Specifies the forwarding rule type.  For more information, refer to  Forwarding rule product and scheme table. (EXTERNAL, EXTERNAL_MANAGED, INTERNAL, INTERNAL_MANAGED, INTERNAL_SELF_MANAGED, INVALID)</td>
</tr>
<tr>
    <td><CopyableCode code="metadataFilters" /></td>
    <td><code>array</code></td>
    <td>Opaque filter criteria used by load balancer to restrict routing configuration to a limited set of xDS compliant clients. In their xDS requests to load balancer, xDS clients present node metadata. When there is a match, the relevant configuration is made available to those proxies. Otherwise, all the resources (e.g.TargetHttpProxy, UrlMap) referenced by the ForwardingRule are not visible to those proxies.  For each metadataFilter in this list, if itsfilterMatchCriteria is set to MATCH_ANY, at least one of thefilterLabels must match the corresponding label provided in the metadata. If its filterMatchCriteria is set to MATCH_ALL, then all of its filterLabels must match with corresponding labels provided in the metadata. If multiplemetadataFilters are specified, all of them need to be satisfied in order to be considered a match.  metadataFilters specified here will be applifed before those specified in the UrlMap that thisForwardingRule references.  metadataFilters only applies to Loadbalancers that have their loadBalancingScheme set toINTERNAL_SELF_MANAGED.</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>This field is not used for global external load balancing.  For internal passthrough Network Load Balancers, this field identifies the network that the load balanced IP should belong to for this forwarding rule. If the subnetwork is specified, the network of the subnetwork will be used. If neither subnetwork nor this field is specified, the default network will be used.  For Private Service Connect forwarding rules that forward traffic to Google APIs, a network must be provided.</td>
</tr>
<tr>
    <td><CopyableCode code="networkTier" /></td>
    <td><code>string</code></td>
    <td>This signifies the networking tier used for configuring this load balancer and can only take the following values:PREMIUM, STANDARD.  For regional ForwardingRule, the valid values are PREMIUM andSTANDARD. For GlobalForwardingRule, the valid value isPREMIUM.  If this field is not specified, it is assumed to be PREMIUM. If IPAddress is specified, this value must be equal to the networkTier of the Address. (FIXED_STANDARD, PREMIUM, STANDARD, STANDARD_OVERRIDES_FIXED_STANDARD)</td>
</tr>
<tr>
    <td><CopyableCode code="noAutomateDnsZone" /></td>
    <td><code>boolean</code></td>
    <td>This is used in PSC consumer ForwardingRule to control whether it should try to auto-generate a DNS zone or not. Non-PSC forwarding rules do not use this field. Once set, this field is not mutable.</td>
</tr>
<tr>
    <td><CopyableCode code="portRange" /></td>
    <td><code>string</code></td>
    <td>The ports, portRange, and allPorts fields are mutually exclusive. Only packets addressed to ports in the specified range will be forwarded to the backends configured with this forwarding rule.  The portRange field has the following limitations:        - It requires that the forwarding rule IPProtocol be TCP,    UDP, or SCTP, and    - It's applicable only to the following products: external passthrough    Network Load Balancers, internal and external proxy Network Load Balancers,    internal and external Application Load Balancers, external protocol    forwarding, and Classic VPN.    - Some products have restrictions on what ports can be used. See     port specifications for details.    For external forwarding rules, two or more forwarding rules cannot use the same [IPAddress, IPProtocol] pair (specified inIPAddress, IPAddresses, IPProtocol fields) if they have overlapping portRanges.  For internal forwarding rules within the same VPC network, two or more forwarding rules cannot use the same [IPAddress, IPProtocol] pair, and cannot have overlapping portRanges.  @pattern: \\d+(?:-\\d+)?</td>
</tr>
<tr>
    <td><CopyableCode code="ports" /></td>
    <td><code>array</code></td>
    <td>The ports, portRange, and allPorts fields are mutually exclusive. Only packets addressed to ports in the specified range will be forwarded to the backends configured with this forwarding rule.  The ports field has the following limitations:        - It requires that the forwarding rule IPProtocol be TCP,    UDP, or SCTP, and    - It's applicable only to the following products: internal passthrough    Network Load Balancers, backend service-based external passthrough Network    Load Balancers, and internal protocol forwarding.    - You can specify a list of up to five ports by number, separated by    commas. The ports can be contiguous or discontiguous.    For external forwarding rules, two or more forwarding rules cannot use the same [IPAddress, IPProtocol] pair (specified inIPAddress, IPAddresses, IPProtocol fields) if they share at least one port number.  For internal forwarding rules within the same VPC network, two or more forwarding rules cannot use the same [IPAddress, IPProtocol] pair if they share at least one port number.  @pattern: \\d+(?:-\\d+)?</td>
</tr>
<tr>
    <td><CopyableCode code="pscConnectionId" /></td>
    <td><code>string (uint64)</code></td>
    <td>[Output Only] The PSC connection id of the PSC forwarding rule.</td>
</tr>
<tr>
    <td><CopyableCode code="pscConnectionStatus" /></td>
    <td><code>string</code></td>
    <td> (ACCEPTED, CLOSED, NEEDS_ATTENTION, PENDING, REJECTED, STATUS_UNSPECIFIED)</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] URL of the region where the regional forwarding rule resides. This field is not applicable to global forwarding rules. You must specify this field as part of the HTTP request URL. It is not settable as a field in the request body.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLinkWithId" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Server-defined URL for this resource with the resource id.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceDirectoryRegistrations" /></td>
    <td><code>array</code></td>
    <td>Service Directory resources to register this forwarding rule with. Currently, only supports a single Service Directory resource.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceLabel" /></td>
    <td><code>string</code></td>
    <td>An optional prefix to the service name for this forwarding rule. If specified, the prefix is the first label of the fully qualified service name.  The label must be 1-63 characters long, and comply withRFC1035. Specifically, the label must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.  This field is only used for internal load balancing. (pattern: <code>&#91;a-z&#93;(?:&#91;-a-z0-9&#93;&#123;0,61&#125;&#91;a-z0-9&#93;)?</code>)</td>
</tr>
<tr>
    <td><CopyableCode code="serviceName" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The internal fully qualified service name for this forwarding rule.  This field is only used for internal load balancing.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceIpRanges" /></td>
    <td><code>array</code></td>
    <td>If not empty, this forwarding rule will only forward the traffic when the source IP address matches one of the IP addresses or CIDR ranges set here. Note that a forwarding rule can only have up to 64 source IP ranges, and this field can only be used with a regional forwarding rule whose scheme isEXTERNAL. Each source_ip_range entry should be either an IP address (for example, 1.2.3.4) or a CIDR range (for example, 1.2.3.0/24).</td>
</tr>
<tr>
    <td><CopyableCode code="subnetwork" /></td>
    <td><code>string</code></td>
    <td>This field identifies the subnetwork that the load balanced IP should belong to for this forwarding rule, used with internal load balancers and external passthrough Network Load Balancers with IPv6.  If the network specified is in auto subnet mode, this field is optional. However, a subnetwork must be specified if the network is in custom subnet mode or when creating external forwarding rule with IPv6.</td>
</tr>
<tr>
    <td><CopyableCode code="target" /></td>
    <td><code>string</code></td>
    <td>The URL of the target resource to receive the matched traffic.  For regional forwarding rules, this target must be in the same region as the forwarding rule. For global forwarding rules, this target must be a global load balancing resource.  The forwarded traffic must be of a type appropriate to the target object.              -  For load balancers, see the "Target" column in [Port specifications](https://cloud.google.com/load-balancing/docs/forwarding-rule-concepts#ip_address_specifications).      -  For Private Service Connect forwarding rules that forward traffic to Google APIs, provide the name of a supported Google API bundle:                            -  vpc-sc -  APIs that support VPC Service Controls.              -  all-apis - All supported Google APIs.                        -  For Private Service Connect forwarding rules that forward traffic to managed services, the target must be a service attachment. The target is not mutable once set as a service attachment.     The following load balancers cannot set the target field (they should set the backendService field instead):        - Internal passthrough Network Load Balancers    - Backend service-based regional external passthrough Network Load    Balancers    - Global external passthrough Network Load Balancers</td>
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
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-forwarding_rule"><code>forwarding_rule</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-view"><code>view</code></a></td>
    <td>Returns the specified ForwardingRule resource.</td>
</tr>
<tr>
    <td><a href="#global_forwarding_rules_get"><CopyableCode code="global_forwarding_rules_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-forwarding_rule"><code>forwarding_rule</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-view"><code>view</code></a></td>
    <td>Returns the specified GlobalForwardingRule resource. Gets a list of<br />available forwarding rules by making a list() request.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a></td>
    <td>Retrieves a list of ForwardingRule resources available to the specified<br />project and region.</td>
</tr>
<tr>
    <td><a href="#aggregated_list"><CopyableCode code="aggregated_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-include_all_scopes"><code>include_all_scopes</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a>, <a href="#parameter-service_project_number"><code>service_project_number</code></a></td>
    <td>Retrieves an aggregated list of forwarding rules.<br /><br />To prevent failure, it is recommended that you set the<br />`returnPartialSuccess` parameter to `true`.</td>
</tr>
<tr>
    <td><a href="#insert"><CopyableCode code="insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a ForwardingRule resource in the specified project and region using<br />the data included in the request.</td>
</tr>
<tr>
    <td><a href="#global_forwarding_rules_insert"><CopyableCode code="global_forwarding_rules_insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a GlobalForwardingRule resource in the specified project using<br />the data included in the request.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-forwarding_rule"><code>forwarding_rule</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Updates the specified forwarding rule with the data included in the<br />request. This method supportsPATCH<br />semantics and uses theJSON merge<br />patch format and processing rules. Currently, you can only<br />patch the network_tier field.</td>
</tr>
<tr>
    <td><a href="#global_forwarding_rules_patch"><CopyableCode code="global_forwarding_rules_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-forwarding_rule"><code>forwarding_rule</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Updates the specified forwarding rule with the data included in the<br />request. This method supportsPATCH<br />semantics and uses theJSON merge<br />patch format and processing rules. Currently, you can only<br />patch the network_tier field.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-forwarding_rule"><code>forwarding_rule</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes the specified ForwardingRule resource.</td>
</tr>
<tr>
    <td><a href="#global_forwarding_rules_delete"><CopyableCode code="global_forwarding_rules_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-forwarding_rule"><code>forwarding_rule</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes the specified GlobalForwardingRule resource.</td>
</tr>
<tr>
    <td><a href="#global_forwarding_rules_list"><CopyableCode code="global_forwarding_rules_list" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-maxResults"><code>maxResults</code></a>, <a href="#parameter-orderBy"><code>orderBy</code></a>, <a href="#parameter-pageToken"><code>pageToken</code></a>, <a href="#parameter-returnPartialSuccess"><code>returnPartialSuccess</code></a></td>
    <td>Retrieves a list of GlobalForwardingRule resources available to the<br />specified project.</td>
</tr>
<tr>
    <td><a href="#global_forwarding_rules_set_labels"><CopyableCode code="global_forwarding_rules_set_labels" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-resource"><code>resource</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Sets the labels on the specified resource. To learn more about labels,<br />read the <br />Labeling resources documentation.</td>
</tr>
<tr>
    <td><a href="#global_forwarding_rules_set_target"><CopyableCode code="global_forwarding_rules_set_target" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-forwardingRule"><code>forwardingRule</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-requestId"><code>requestId</code></a></td>
    <td>Changes target URL for the GlobalForwardingRule resource. The new target<br />should be of the same type as the old target.</td>
</tr>
<tr>
    <td><a href="#set_labels"><CopyableCode code="set_labels" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-resource"><code>resource</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-requestId"><code>requestId</code></a></td>
    <td>Sets the labels on the specified resource. To learn more about labels,<br />read the <br />Labeling Resources documentation.</td>
</tr>
<tr>
    <td><a href="#set_target"><CopyableCode code="set_target" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-forwardingRule"><code>forwardingRule</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-requestId"><code>requestId</code></a></td>
    <td>Changes target URL for forwarding rule. The new target should be of the<br />same type as the old target.</td>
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
<tr id="parameter-forwardingRule">
    <td><CopyableCode code="forwardingRule" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-forwarding_rule">
    <td><CopyableCode code="forwarding_rule" /></td>
    <td><code>string</code></td>
    <td> (wire: forwardingRule)</td>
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
<tr id="parameter-view">
    <td><CopyableCode code="view" /></td>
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
        { label: 'global_forwarding_rules_get', value: 'global_forwarding_rules_get' },
        { label: 'list', value: 'list' },
        { label: 'aggregated_list', value: 'aggregated_list' }
    ]}
>
<TabItem value="get">

Returns the specified ForwardingRule resource.

```sql
SELECT
id,
name,
IPAddress,
IPProtocol,
allPorts,
allowGlobalAccess,
allowPscGlobalAccess,
attachedExtensions,
backendService,
baseForwardingRule,
creationTimestamp,
description,
externalManagedBackendBucketMigrationState,
externalManagedBackendBucketMigrationTestingPercentage,
fingerprint,
ipCollection,
ipVersion,
isMirroringCollector,
kind,
labelFingerprint,
labels,
loadBalancingScheme,
metadataFilters,
network,
networkTier,
noAutomateDnsZone,
portRange,
ports,
pscConnectionId,
pscConnectionStatus,
region,
selfLink,
selfLinkWithId,
serviceDirectoryRegistrations,
serviceLabel,
serviceName,
sourceIpRanges,
subnetwork,
target
FROM google.compute.forwarding_rules
WHERE region = '{{ region }}' -- required
AND forwarding_rule = '{{ forwarding_rule }}' -- required
AND project = '{{ project }}' -- required
AND view = '{{ view }}'
;
```
</TabItem>
<TabItem value="global_forwarding_rules_get">

Returns the specified GlobalForwardingRule resource. Gets a list of<br />available forwarding rules by making a list() request.

```sql
SELECT
id,
name,
IPAddress,
IPProtocol,
allPorts,
allowGlobalAccess,
allowPscGlobalAccess,
attachedExtensions,
backendService,
baseForwardingRule,
creationTimestamp,
description,
externalManagedBackendBucketMigrationState,
externalManagedBackendBucketMigrationTestingPercentage,
fingerprint,
ipCollection,
ipVersion,
isMirroringCollector,
kind,
labelFingerprint,
labels,
loadBalancingScheme,
metadataFilters,
network,
networkTier,
noAutomateDnsZone,
portRange,
ports,
pscConnectionId,
pscConnectionStatus,
region,
selfLink,
selfLinkWithId,
serviceDirectoryRegistrations,
serviceLabel,
serviceName,
sourceIpRanges,
subnetwork,
target
FROM google.compute.forwarding_rules
WHERE forwarding_rule = '{{ forwarding_rule }}' -- required
AND project = '{{ project }}' -- required
AND view = '{{ view }}'
;
```
</TabItem>
<TabItem value="list">

Retrieves a list of ForwardingRule resources available to the specified<br />project and region.

```sql
SELECT
id,
items,
kind,
nextPageToken,
selfLink,
warning
FROM google.compute.forwarding_rules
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

Retrieves an aggregated list of forwarding rules.<br /><br />To prevent failure, it is recommended that you set the<br />`returnPartialSuccess` parameter to `true`.

```sql
SELECT
id,
name,
IPAddress,
IPProtocol,
allPorts,
allowGlobalAccess,
allowPscGlobalAccess,
attachedExtensions,
backendService,
baseForwardingRule,
creationTimestamp,
description,
externalManagedBackendBucketMigrationState,
externalManagedBackendBucketMigrationTestingPercentage,
fingerprint,
ipCollection,
ipVersion,
isMirroringCollector,
kind,
labelFingerprint,
labels,
loadBalancingScheme,
metadataFilters,
network,
networkTier,
noAutomateDnsZone,
portRange,
ports,
pscConnectionId,
pscConnectionStatus,
region,
selfLink,
selfLinkWithId,
serviceDirectoryRegistrations,
serviceLabel,
serviceName,
sourceIpRanges,
subnetwork,
target
FROM google.compute.forwarding_rules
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
        { label: 'global_forwarding_rules_insert', value: 'global_forwarding_rules_insert' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="insert">

Creates a ForwardingRule resource in the specified project and region using<br />the data included in the request.

```sql
INSERT INTO google.compute.forwarding_rules (
data__IPAddress,
data__IPProtocol,
data__allPorts,
data__allowGlobalAccess,
data__allowPscGlobalAccess,
data__backendService,
data__description,
data__externalManagedBackendBucketMigrationState,
data__externalManagedBackendBucketMigrationTestingPercentage,
data__fingerprint,
data__id,
data__ipCollection,
data__ipVersion,
data__isMirroringCollector,
data__labelFingerprint,
data__labels,
data__loadBalancingScheme,
data__metadataFilters,
data__name,
data__network,
data__networkTier,
data__noAutomateDnsZone,
data__portRange,
data__ports,
data__pscConnectionId,
data__selfLink,
data__serviceDirectoryRegistrations,
data__serviceLabel,
data__serviceName,
data__sourceIpRanges,
data__subnetwork,
data__target,
region,
project,
request_id
)
SELECT 
'{{ IPAddress }}',
'{{ IPProtocol }}',
{{ allPorts }},
{{ allowGlobalAccess }},
{{ allowPscGlobalAccess }},
'{{ backendService }}',
'{{ description }}',
'{{ externalManagedBackendBucketMigrationState }}',
{{ externalManagedBackendBucketMigrationTestingPercentage }},
'{{ fingerprint }}',
'{{ id }}',
'{{ ipCollection }}',
'{{ ipVersion }}',
{{ isMirroringCollector }},
'{{ labelFingerprint }}',
'{{ labels }}',
'{{ loadBalancingScheme }}',
'{{ metadataFilters }}',
'{{ name }}',
'{{ network }}',
'{{ networkTier }}',
{{ noAutomateDnsZone }},
'{{ portRange }}',
'{{ ports }}',
'{{ pscConnectionId }}',
'{{ selfLink }}',
'{{ serviceDirectoryRegistrations }}',
'{{ serviceLabel }}',
'{{ serviceName }}',
'{{ sourceIpRanges }}',
'{{ subnetwork }}',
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
<TabItem value="global_forwarding_rules_insert">

Creates a GlobalForwardingRule resource in the specified project using<br />the data included in the request.

```sql
INSERT INTO google.compute.forwarding_rules (
data__IPAddress,
data__IPProtocol,
data__allPorts,
data__allowGlobalAccess,
data__allowPscGlobalAccess,
data__backendService,
data__description,
data__externalManagedBackendBucketMigrationState,
data__externalManagedBackendBucketMigrationTestingPercentage,
data__fingerprint,
data__id,
data__ipCollection,
data__ipVersion,
data__isMirroringCollector,
data__labelFingerprint,
data__labels,
data__loadBalancingScheme,
data__metadataFilters,
data__name,
data__network,
data__networkTier,
data__noAutomateDnsZone,
data__portRange,
data__ports,
data__pscConnectionId,
data__selfLink,
data__serviceDirectoryRegistrations,
data__serviceLabel,
data__serviceName,
data__sourceIpRanges,
data__subnetwork,
data__target,
project,
request_id
)
SELECT 
'{{ IPAddress }}',
'{{ IPProtocol }}',
{{ allPorts }},
{{ allowGlobalAccess }},
{{ allowPscGlobalAccess }},
'{{ backendService }}',
'{{ description }}',
'{{ externalManagedBackendBucketMigrationState }}',
{{ externalManagedBackendBucketMigrationTestingPercentage }},
'{{ fingerprint }}',
'{{ id }}',
'{{ ipCollection }}',
'{{ ipVersion }}',
{{ isMirroringCollector }},
'{{ labelFingerprint }}',
'{{ labels }}',
'{{ loadBalancingScheme }}',
'{{ metadataFilters }}',
'{{ name }}',
'{{ network }}',
'{{ networkTier }}',
{{ noAutomateDnsZone }},
'{{ portRange }}',
'{{ ports }}',
'{{ pscConnectionId }}',
'{{ selfLink }}',
'{{ serviceDirectoryRegistrations }}',
'{{ serviceLabel }}',
'{{ serviceName }}',
'{{ sourceIpRanges }}',
'{{ subnetwork }}',
'{{ target }}',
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
- name: forwarding_rules
  props:
    - name: region
      value: "{{ region }}"
      description: Required parameter for the forwarding_rules resource.
    - name: project
      value: "{{ project }}"
      description: Required parameter for the forwarding_rules resource.
    - name: IPAddress
      value: "{{ IPAddress }}"
      description: |
        IP address for which this forwarding rule accepts traffic. When a client
        sends traffic to this IP address, the forwarding rule directs the traffic
        to the referenced target or backendService.
        While creating a forwarding rule, specifying an IPAddress is
        required under the following circumstances:
        - When the target is set to targetGrpcProxy andvalidateForProxyless is set to true, theIPAddress should be set to 0.0.0.0.
        - When the target is a Private Service Connect Google APIs
        bundle, you must specify an IPAddress.
        Otherwise, you can optionally specify an IP address that references an
        existing static (reserved) IP address resource. When omitted, Google Cloud
        assigns an ephemeral IP address.
        Use one of the following formats to specify an IP address while creating a
        forwarding rule:
        * IP address number, as in \`100.1.2.3\`
        * IPv6 address range, as in \`2600:1234::/96\`
        * Full resource URL, as inhttps://www.googleapis.com/compute/v1/projects/project_id/regions/region/addresses/address-name
        * Partial URL or by name, as in:
        - projects/project_id/regions/region/addresses/address-name
        - regions/region/addresses/address-name
        - global/addresses/address-name
        - address-name
        The IP address can only be set at creation. Once set, it cannot be updated.
        The forwarding rule's target or backendService,
        and in most cases, also the loadBalancingScheme, determine the
        type of IP address that you can use. For detailed information, see
        [IP address
        specifications](https://cloud.google.com/load-balancing/docs/forwarding-rule-concepts#ip_address_specifications).
        When reading an IPAddress, the API always returns the IP
        address number.
        When creating a global external Passthrough Network Load Balancer
        forwarding rule (a parent forwarding rule), you must use theIPAddresses field, but the Google Cloud generated child
        forwarding rules set the IPAddress field instead. Refer to theavailabilityGroup field for further details.
    - name: IPProtocol
      value: "{{ IPProtocol }}"
      description: |
        The IP protocol to which this rule applies.
        For protocol forwarding, valid
        options are TCP, UDP, ESP,AH, SCTP, ICMP andL3_DEFAULT.
        The valid IP protocols are different for different load balancing products
        as described in [Load balancing
        features](https://cloud.google.com/load-balancing/docs/features#protocols_from_the_load_balancer_to_the_backends).
      valid_values: ['AH', 'ESP', 'ICMP', 'L3_DEFAULT', 'SCTP', 'TCP', 'UDP']
    - name: allPorts
      value: {{ allPorts }}
      description: |
        The ports, portRange, and allPorts
        fields are mutually exclusive. Only packets addressed to ports in the
        specified range will be forwarded to the backends configured with this
        forwarding rule.
        The allPorts field has the following limitations:
        - It requires that the forwarding rule IPProtocol be TCP,
        UDP, SCTP, or L3_DEFAULT.
        - It's applicable only to the following products: internal passthrough
        Network Load Balancers, backend service-based external passthrough Network
        Load Balancers, and internal and external protocol forwarding.
        - Set this field to true to allow packets addressed to any port or
        packets lacking destination port information (for example, UDP fragments
        after the first fragment) to be forwarded to the backends configured with
        this forwarding rule. The L3_DEFAULT protocol requiresallPorts be set to true.
    - name: allowGlobalAccess
      value: {{ allowGlobalAccess }}
      description: |
        If set to true, clients can access the internal passthrough Network Load
        Balancers, the regional internal Application Load Balancer, and the
        regional internal proxy Network Load Balancer from all regions.
        If false, only allows access from the local region the load balancer is
        located at. Note that for INTERNAL_MANAGED forwarding rules, this field
        cannot be changed after the forwarding rule is created.
    - name: allowPscGlobalAccess
      value: {{ allowPscGlobalAccess }}
      description: |
        This is used in PSC consumer ForwardingRule to control whether the PSC
        endpoint can be accessed from another region.
    - name: backendService
      value: "{{ backendService }}"
      description: |
        Identifies the backend service to which the forwarding rule sends traffic.
        It is a required field for the following load balancers:
        - Internal passthrough Network Load Balancers
        - Backend service-based regional external passthrough Network Load
        Balancers
        - Global external passthrough Network Load Balancers
        It cannot be set by other load balancer types and protocol forwarding
        rules.
    - name: description
      value: "{{ description }}"
      description: |
        An optional description of this resource. Provide this property when you
        create the resource.
    - name: externalManagedBackendBucketMigrationState
      value: "{{ externalManagedBackendBucketMigrationState }}"
      description: |
        Specifies the canary migration state for the backend buckets attached to
        this forwarding rule. Possible values are PREPARE, TEST_BY_PERCENTAGE, and
        TEST_ALL_TRAFFIC.
        To begin the migration from EXTERNAL to EXTERNAL_MANAGED, the state must be
        changed to PREPARE. The state must be changed to TEST_ALL_TRAFFIC before
        the loadBalancingScheme can be changed to EXTERNAL_MANAGED. Optionally, the
        TEST_BY_PERCENTAGE state can be used to migrate traffic to backend buckets
        attached to this forwarding rule by percentage using
        externalManagedBackendBucketMigrationTestingPercentage.
        Rolling back a migration requires the states to be set in reverse order. So
        changing the scheme from EXTERNAL_MANAGED to EXTERNAL requires the state to
        be set to TEST_ALL_TRAFFIC at the same time. Optionally, the
        TEST_BY_PERCENTAGE state can be used to migrate some traffic back to
        EXTERNAL or PREPARE can be used to migrate all traffic back to EXTERNAL.
      valid_values: ['PREPARE', 'TEST_ALL_TRAFFIC', 'TEST_BY_PERCENTAGE']
    - name: externalManagedBackendBucketMigrationTestingPercentage
      value: {{ externalManagedBackendBucketMigrationTestingPercentage }}
      description: |
        Determines the fraction of requests to backend buckets that should be
        processed by the global external Application Load Balancer.
        The value of this field must be in the range [0, 100].
        This value can only be set if the loadBalancingScheme in the BackendService
        is set to EXTERNAL (when using the classic Application Load Balancer) and
        the migration state is TEST_BY_PERCENTAGE.
    - name: fingerprint
      value: "{{ fingerprint }}"
      description: |
        Fingerprint of this resource. A hash of the contents stored in this object.
        This field is used in optimistic locking. This field will be ignored when
        inserting a ForwardingRule. Include the fingerprint in patch request to
        ensure that you do not overwrite changes that were applied from another
        concurrent request.
        To see the latest fingerprint, make a get() request to
        retrieve a ForwardingRule.
    - name: id
      value: "{{ id }}"
      description: |
        [Output Only] The unique identifier for the resource. This identifier is
        defined by the server.
    - name: ipCollection
      value: "{{ ipCollection }}"
      description: |
        Resource reference of a PublicDelegatedPrefix. The PDP must
        be a sub-PDP in EXTERNAL_IPV6_FORWARDING_RULE_CREATION mode.
        Use one of the following formats to specify a sub-PDP when creating an IPv6
        NetLB forwarding rule using BYOIP:
        Full resource URL, as inhttps://www.googleapis.com/compute/v1/projects/project_id/regions/region/publicDelegatedPrefixes/sub-pdp-name
        Partial URL, as in:
        - projects/project_id/regions/region/publicDelegatedPrefixes/sub-pdp-name
        - regions/region/publicDelegatedPrefixes/sub-pdp-name
    - name: ipVersion
      value: "{{ ipVersion }}"
      description: |
        The IP Version that will be used by this forwarding rule.  Valid options
        are IPV4 or IPV6.
      valid_values: ['IPV4', 'IPV6', 'UNSPECIFIED_VERSION']
    - name: isMirroringCollector
      value: {{ isMirroringCollector }}
      description: |
        Indicates whether or not this load balancer can be used as a collector for
        packet mirroring. To prevent mirroring loops, instances behind this
        load balancer will not have their traffic mirrored even if aPacketMirroring rule applies to them.
        This can only be set to true for load balancers that have theirloadBalancingScheme set to INTERNAL.
    - name: labelFingerprint
      value: "{{ labelFingerprint }}"
      description: |
        A fingerprint for the labels being applied to this resource, which is
        essentially a hash of the labels set used for optimistic locking. The
        fingerprint is initially generated by Compute Engine and changes after
        every request to modify or update labels. You must always provide an
        up-to-date fingerprint hash in order to update or change labels,
        otherwise the request will fail with error412 conditionNotMet.
        To see the latest fingerprint, make a get() request to
        retrieve a ForwardingRule.
    - name: labels
      value: "{{ labels }}"
      description: |
        Labels for this resource. These can only be added or modified by thesetLabels method. Each label key/value pair must comply withRFC1035.
        Label values may be empty.
    - name: loadBalancingScheme
      value: "{{ loadBalancingScheme }}"
      description: |
        Specifies the forwarding rule type.
        For more information, refer to
        Forwarding rule product and scheme table.
      valid_values: ['EXTERNAL', 'EXTERNAL_MANAGED', 'INTERNAL', 'INTERNAL_MANAGED', 'INTERNAL_SELF_MANAGED', 'INVALID']
    - name: metadataFilters
      description: |
        Opaque filter criteria used by load balancer to restrict routing
        configuration to a limited set of xDS
        compliant clients. In their xDS requests to load balancer, xDS clients
        present node
        metadata. When there is a match, the relevant configuration
        is made available to those proxies. Otherwise, all the resources (e.g.TargetHttpProxy, UrlMap)
        referenced by the ForwardingRule are not visible to
        those proxies.
        For each metadataFilter in this list, if itsfilterMatchCriteria is set to MATCH_ANY, at least one of thefilterLabels must match the corresponding label provided in
        the metadata. If its filterMatchCriteria is set to
        MATCH_ALL, then all of its filterLabels must match with
        corresponding labels provided in the metadata. If multiplemetadataFilters are specified, all of them need to be satisfied
        in order to be considered a match.
        metadataFilters specified here will be applifed before
        those specified in the UrlMap that thisForwardingRule references.
        metadataFilters only applies to Loadbalancers that have
        their loadBalancingScheme set toINTERNAL_SELF_MANAGED.
      value:
        - filterLabels: "{{ filterLabels }}"
          filterMatchCriteria: "{{ filterMatchCriteria }}"
    - name: name
      value: "{{ name }}"
      description: |
        Name of the resource; provided by the client when the resource is created.
        The name must be 1-63 characters long, and comply withRFC1035.
        Specifically, the name must be 1-63 characters long and match the regular
        expression \`[a-z]([-a-z0-9]*[a-z0-9])?\` which means the first
        character must be a lowercase letter, and all following characters must
        be a dash, lowercase letter, or digit, except the last character, which
        cannot be a dash.
        For Private Service Connect forwarding rules that forward traffic to Google
        APIs, the forwarding rule name must be a 1-20 characters string with
        lowercase letters and numbers and must start with a letter.
        For global external Passthrough Network Load Balancer forwarding rules, the
        forwarding rule name must be 1-43 characters long. For each global external
        Passthrough Network Load Balancer forwarding rule (a parent forwarding
        rule) that you create, Google Cloud generates two output-only child
        forwarding rules that are named by concatenating the parent forwarding rule
        name with the \`-ag0\` and \`-ag1\` suffixes, respectively. Refer to theavailabilityGroup field for further details.
    - name: network
      value: "{{ network }}"
      description: |
        This field is not used for global external load balancing.
        For internal passthrough Network Load Balancers, this field identifies the
        network that the load balanced IP should belong to for this forwarding
        rule.
        If the subnetwork is specified, the network of the subnetwork will be used.
        If neither subnetwork nor this field is specified, the default network will
        be used.
        For Private Service Connect forwarding rules that forward traffic to Google
        APIs, a network must be provided.
    - name: networkTier
      value: "{{ networkTier }}"
      description: |
        This signifies the networking tier used for configuring
        this load balancer and can only take the following values:PREMIUM, STANDARD.
        For regional ForwardingRule, the valid values are PREMIUM andSTANDARD. For GlobalForwardingRule, the valid value isPREMIUM.
        If this field is not specified, it is assumed to be PREMIUM.
        If IPAddress is specified, this value must be equal to the
        networkTier of the Address.
      valid_values: ['FIXED_STANDARD', 'PREMIUM', 'STANDARD', 'STANDARD_OVERRIDES_FIXED_STANDARD']
    - name: noAutomateDnsZone
      value: {{ noAutomateDnsZone }}
      description: |
        This is used in PSC consumer ForwardingRule to control whether it should
        try to auto-generate a DNS zone or not. Non-PSC forwarding rules do not use
        this field. Once set, this field is not mutable.
    - name: portRange
      value: "{{ portRange }}"
      description: |
        The ports, portRange, and allPorts
        fields are mutually exclusive. Only packets addressed to ports in the
        specified range will be forwarded to the backends configured with this
        forwarding rule.
        The portRange field has the following limitations:
        - It requires that the forwarding rule IPProtocol be TCP,
        UDP, or SCTP, and
        - It's applicable only to the following products: external passthrough
        Network Load Balancers, internal and external proxy Network Load Balancers,
        internal and external Application Load Balancers, external protocol
        forwarding, and Classic VPN.
        - Some products have restrictions on what ports can be used. See
        port specifications for details.
        For external forwarding rules, two or more forwarding rules cannot use the
        same [IPAddress, IPProtocol] pair (specified inIPAddress, IPAddresses, IPProtocol
        fields) if they have overlapping portRanges.
        For internal forwarding rules within the same VPC network, two or more
        forwarding rules cannot use the same [IPAddress, IPProtocol]
        pair, and cannot have overlapping portRanges.
        @pattern: \\d+(?:-\\d+)?
    - name: ports
      value:
        - "{{ ports }}"
      description: |
        The ports, portRange, and allPorts
        fields are mutually exclusive. Only packets addressed to ports in the
        specified range will be forwarded to the backends configured with this
        forwarding rule.
        The ports field has the following limitations:
        - It requires that the forwarding rule IPProtocol be TCP,
        UDP, or SCTP, and
        - It's applicable only to the following products: internal passthrough
        Network Load Balancers, backend service-based external passthrough Network
        Load Balancers, and internal protocol forwarding.
        - You can specify a list of up to five ports by number, separated by
        commas. The ports can be contiguous or discontiguous.
        For external forwarding rules, two or more forwarding rules cannot use the
        same [IPAddress, IPProtocol] pair (specified inIPAddress, IPAddresses, IPProtocol
        fields) if they share at least one port number.
        For internal forwarding rules within the same VPC network, two or more
        forwarding rules cannot use the same [IPAddress, IPProtocol]
        pair if they share at least one port number.
        @pattern: \\d+(?:-\\d+)?
    - name: pscConnectionId
      value: "{{ pscConnectionId }}"
      description: |
        [Output Only] The PSC connection id of the PSC forwarding rule.
    - name: selfLink
      value: "{{ selfLink }}"
      description: |
        [Output Only] Server-defined URL for the resource.
    - name: serviceDirectoryRegistrations
      description: |
        Service Directory resources to register this forwarding rule with.
        Currently, only supports a single Service Directory resource.
      value:
        - namespace: "{{ namespace }}"
          service: "{{ service }}"
          serviceDirectoryRegion: "{{ serviceDirectoryRegion }}"
    - name: serviceLabel
      value: "{{ serviceLabel }}"
      description: |
        An optional prefix to the service name for this forwarding rule.
        If specified, the prefix is the first label of the fully qualified service
        name.
        The label must be 1-63 characters long, and comply withRFC1035.
        Specifically, the label must be 1-63 characters long and match the regular
        expression \`[a-z]([-a-z0-9]*[a-z0-9])?\` which means the first
        character must be a lowercase letter, and all following characters must
        be a dash, lowercase letter, or digit, except the last character, which
        cannot be a dash.
        This field is only used for internal load balancing.
    - name: serviceName
      value: "{{ serviceName }}"
      description: |
        [Output Only]
        The internal fully qualified service name for this forwarding rule.
        This field is only used for internal load balancing.
    - name: sourceIpRanges
      value:
        - "{{ sourceIpRanges }}"
      description: |
        If not empty, this forwarding rule will only forward the traffic when the
        source IP address matches one of the IP addresses or CIDR ranges set here.
        Note that a forwarding rule can only have up to 64 source IP ranges, and
        this field can only be used with a regional forwarding rule whose scheme isEXTERNAL.
        Each source_ip_range entry should be either an IP address (for
        example, 1.2.3.4) or a CIDR range (for example, 1.2.3.0/24).
    - name: subnetwork
      value: "{{ subnetwork }}"
      description: |
        This field identifies the subnetwork that the load balanced IP should
        belong to for this forwarding rule, used with internal load balancers and
        external passthrough Network Load Balancers with IPv6.
        If the network specified is in auto subnet mode, this field is optional.
        However, a subnetwork must be specified if the network is in custom subnet
        mode or when creating external forwarding rule with IPv6.
    - name: target
      value: "{{ target }}"
      description: |
        The URL of the target resource to receive the matched traffic.  For
        regional forwarding rules, this target must be in the same region as the
        forwarding rule. For global forwarding rules, this target must be a global
        load balancing resource.
        The forwarded traffic must be of a type appropriate to the target object.
        -  For load balancers, see the "Target" column in [Port specifications](https://cloud.google.com/load-balancing/docs/forwarding-rule-concepts#ip_address_specifications).
        -  For Private Service Connect forwarding rules that forward traffic to Google APIs, provide the name of a supported Google API bundle:
        -  vpc-sc -  APIs that support VPC Service Controls.
        -  all-apis - All supported Google APIs.
        -  For Private Service Connect forwarding rules that forward traffic to managed services, the target must be a service attachment. The target is not mutable once set as a service attachment.
        The following load balancers cannot set the target field (they should set the backendService field instead):
        - Internal passthrough Network Load Balancers
        - Backend service-based regional external passthrough Network Load
        Balancers
        - Global external passthrough Network Load Balancers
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
        { label: 'global_forwarding_rules_patch', value: 'global_forwarding_rules_patch' }
    ]}
>
<TabItem value="patch">

Updates the specified forwarding rule with the data included in the<br />request. This method supportsPATCH<br />semantics and uses theJSON merge<br />patch format and processing rules. Currently, you can only<br />patch the network_tier field.

```sql
UPDATE google.compute.forwarding_rules
SET 
data__IPAddress = '{{ IPAddress }}',
data__IPProtocol = '{{ IPProtocol }}',
data__allPorts = {{ allPorts }},
data__allowGlobalAccess = {{ allowGlobalAccess }},
data__allowPscGlobalAccess = {{ allowPscGlobalAccess }},
data__backendService = '{{ backendService }}',
data__description = '{{ description }}',
data__externalManagedBackendBucketMigrationState = '{{ externalManagedBackendBucketMigrationState }}',
data__externalManagedBackendBucketMigrationTestingPercentage = {{ externalManagedBackendBucketMigrationTestingPercentage }},
data__fingerprint = '{{ fingerprint }}',
data__id = '{{ id }}',
data__ipCollection = '{{ ipCollection }}',
data__ipVersion = '{{ ipVersion }}',
data__isMirroringCollector = {{ isMirroringCollector }},
data__labelFingerprint = '{{ labelFingerprint }}',
data__labels = '{{ labels }}',
data__loadBalancingScheme = '{{ loadBalancingScheme }}',
data__metadataFilters = '{{ metadataFilters }}',
data__name = '{{ name }}',
data__network = '{{ network }}',
data__networkTier = '{{ networkTier }}',
data__noAutomateDnsZone = {{ noAutomateDnsZone }},
data__portRange = '{{ portRange }}',
data__ports = '{{ ports }}',
data__pscConnectionId = '{{ pscConnectionId }}',
data__selfLink = '{{ selfLink }}',
data__serviceDirectoryRegistrations = '{{ serviceDirectoryRegistrations }}',
data__serviceLabel = '{{ serviceLabel }}',
data__serviceName = '{{ serviceName }}',
data__sourceIpRanges = '{{ sourceIpRanges }}',
data__subnetwork = '{{ subnetwork }}',
data__target = '{{ target }}'
WHERE 
region = '{{ region }}' --required
AND forwarding_rule = '{{ forwarding_rule }}' --required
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
<TabItem value="global_forwarding_rules_patch">

Updates the specified forwarding rule with the data included in the<br />request. This method supportsPATCH<br />semantics and uses theJSON merge<br />patch format and processing rules. Currently, you can only<br />patch the network_tier field.

```sql
UPDATE google.compute.forwarding_rules
SET 
data__IPAddress = '{{ IPAddress }}',
data__IPProtocol = '{{ IPProtocol }}',
data__allPorts = {{ allPorts }},
data__allowGlobalAccess = {{ allowGlobalAccess }},
data__allowPscGlobalAccess = {{ allowPscGlobalAccess }},
data__backendService = '{{ backendService }}',
data__description = '{{ description }}',
data__externalManagedBackendBucketMigrationState = '{{ externalManagedBackendBucketMigrationState }}',
data__externalManagedBackendBucketMigrationTestingPercentage = {{ externalManagedBackendBucketMigrationTestingPercentage }},
data__fingerprint = '{{ fingerprint }}',
data__id = '{{ id }}',
data__ipCollection = '{{ ipCollection }}',
data__ipVersion = '{{ ipVersion }}',
data__isMirroringCollector = {{ isMirroringCollector }},
data__labelFingerprint = '{{ labelFingerprint }}',
data__labels = '{{ labels }}',
data__loadBalancingScheme = '{{ loadBalancingScheme }}',
data__metadataFilters = '{{ metadataFilters }}',
data__name = '{{ name }}',
data__network = '{{ network }}',
data__networkTier = '{{ networkTier }}',
data__noAutomateDnsZone = {{ noAutomateDnsZone }},
data__portRange = '{{ portRange }}',
data__ports = '{{ ports }}',
data__pscConnectionId = '{{ pscConnectionId }}',
data__selfLink = '{{ selfLink }}',
data__serviceDirectoryRegistrations = '{{ serviceDirectoryRegistrations }}',
data__serviceLabel = '{{ serviceLabel }}',
data__serviceName = '{{ serviceName }}',
data__sourceIpRanges = '{{ sourceIpRanges }}',
data__subnetwork = '{{ subnetwork }}',
data__target = '{{ target }}'
WHERE 
forwarding_rule = '{{ forwarding_rule }}' --required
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
        { label: 'global_forwarding_rules_delete', value: 'global_forwarding_rules_delete' }
    ]}
>
<TabItem value="delete">

Deletes the specified ForwardingRule resource.

```sql
DELETE FROM google.compute.forwarding_rules
WHERE region = '{{ region }}' --required
AND forwarding_rule = '{{ forwarding_rule }}' --required
AND project = '{{ project }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
<TabItem value="global_forwarding_rules_delete">

Deletes the specified GlobalForwardingRule resource.

```sql
DELETE FROM google.compute.forwarding_rules
WHERE forwarding_rule = '{{ forwarding_rule }}' --required
AND project = '{{ project }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="global_forwarding_rules_list"
    values={[
        { label: 'global_forwarding_rules_list', value: 'global_forwarding_rules_list' },
        { label: 'global_forwarding_rules_set_labels', value: 'global_forwarding_rules_set_labels' },
        { label: 'global_forwarding_rules_set_target', value: 'global_forwarding_rules_set_target' },
        { label: 'set_labels', value: 'set_labels' },
        { label: 'set_target', value: 'set_target' }
    ]}
>
<TabItem value="global_forwarding_rules_list">

Retrieves a list of GlobalForwardingRule resources available to the<br />specified project.

```sql
EXEC google.compute.forwarding_rules.global_forwarding_rules_list 
@project='{{ project }}' --required, 
@filter='{{ filter }}', 
@maxResults='{{ maxResults }}', 
@orderBy='{{ orderBy }}', 
@pageToken='{{ pageToken }}', 
@returnPartialSuccess={{ returnPartialSuccess }}
;
```
</TabItem>
<TabItem value="global_forwarding_rules_set_labels">

Sets the labels on the specified resource. To learn more about labels,<br />read the <br />Labeling resources documentation.

```sql
EXEC google.compute.forwarding_rules.global_forwarding_rules_set_labels 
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
<TabItem value="global_forwarding_rules_set_target">

Changes target URL for the GlobalForwardingRule resource. The new target<br />should be of the same type as the old target.

```sql
EXEC google.compute.forwarding_rules.global_forwarding_rules_set_target 
@forwardingRule='{{ forwardingRule }}' --required, 
@project='{{ project }}' --required, 
@requestId='{{ requestId }}' 
@@json=
'{
"target": "{{ target }}"
}'
;
```
</TabItem>
<TabItem value="set_labels">

Sets the labels on the specified resource. To learn more about labels,<br />read the <br />Labeling Resources documentation.

```sql
EXEC google.compute.forwarding_rules.set_labels 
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
<TabItem value="set_target">

Changes target URL for forwarding rule. The new target should be of the<br />same type as the old target.

```sql
EXEC google.compute.forwarding_rules.set_target 
@region='{{ region }}' --required, 
@forwardingRule='{{ forwardingRule }}' --required, 
@project='{{ project }}' --required, 
@requestId='{{ requestId }}' 
@@json=
'{
"target": "{{ target }}"
}'
;
```
</TabItem>
</Tabs>
