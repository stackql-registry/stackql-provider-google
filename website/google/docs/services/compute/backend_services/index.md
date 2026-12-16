--- 
title: backend_services
hide_title: false
hide_table_of_contents: false
keywords:
  - backend_services
  - compute
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the backend_services resource in the google compute service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>backend_services</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="backend_services" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.compute.backend_services" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="region_backend_services_get"
    values={[
        { label: 'region_backend_services_get', value: 'region_backend_services_get' },
        { label: 'get', value: 'get' },
        { label: 'region_backend_services_list', value: 'region_backend_services_list' },
        { label: 'aggregated_list', value: 'aggregated_list' }
    ]}
>
<TabItem value="region_backend_services_get">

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
    <td>Name of the resource. Provided by the client when the resource is created. The name must be 1-63 characters long, and comply withRFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash. (pattern: <code>&#91;a-z&#93;(?:&#91;-a-z0-9&#93;&#123;0,61&#125;&#91;a-z0-9&#93;)?</code>)</td>
</tr>
<tr>
    <td><CopyableCode code="affinityCookieTtlSec" /></td>
    <td><code>integer (int32)</code></td>
    <td>Lifetime of cookies in seconds. This setting is applicable to Application Load Balancers and Traffic Director and requires GENERATED_COOKIE or HTTP_COOKIE session affinity.  If set to 0, the cookie is non-persistent and lasts only until the end of the browser session (or equivalent). The maximum allowed value is two weeks (1,209,600).  Not supported when the backend service is referenced by a URL map that is bound to target gRPC proxy that has validateForProxyless field set to true.</td>
</tr>
<tr>
    <td><CopyableCode code="backends" /></td>
    <td><code>array</code></td>
    <td>The list of backends that serve this BackendService.</td>
</tr>
<tr>
    <td><CopyableCode code="cdnPolicy" /></td>
    <td><code>object</code></td>
    <td>Cloud CDN configuration for this BackendService. Only available for specified load balancer types. (id: BackendServiceCdnPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="circuitBreakers" /></td>
    <td><code>object</code></td>
    <td>Settings controlling the volume of requests, connections and retries to this backend service. (id: CircuitBreakers)</td>
</tr>
<tr>
    <td><CopyableCode code="compressionMode" /></td>
    <td><code>string</code></td>
    <td>Compress text responses using Brotli or gzip compression, based on the client's Accept-Encoding header. (AUTOMATIC, DISABLED)</td>
</tr>
<tr>
    <td><CopyableCode code="connectionDraining" /></td>
    <td><code>object</code></td>
    <td>connectionDraining cannot be specified with haPolicy. (id: ConnectionDraining)</td>
</tr>
<tr>
    <td><CopyableCode code="connectionTrackingPolicy" /></td>
    <td><code>object</code></td>
    <td>Connection Tracking configuration for this BackendService. Connection tracking policy settings are only available for external passthrough Network Load Balancers and internal passthrough Network Load Balancers.  connectionTrackingPolicy cannot be specified with haPolicy. (id: BackendServiceConnectionTrackingPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="consistentHash" /></td>
    <td><code>object</code></td>
    <td>Consistent Hash-based load balancing can be used to provide soft session affinity based on HTTP headers, cookies or other properties. This load balancing policy is applicable only for HTTP connections. The affinity to a particular destination host will be lost when one or more hosts are added/removed from the destination service. This field specifies parameters that control consistent hashing. This field is only applicable whenlocalityLbPolicy is set to MAGLEV orRING_HASH.  This field is applicable to either:        - A regional backend service with the service protocol set to HTTP,    HTTPS, HTTP2 or H2C, and load_balancing_scheme set to    INTERNAL_MANAGED.     - A global backend service with the    load_balancing_scheme set to INTERNAL_SELF_MANAGED. (id: ConsistentHashLoadBalancerSettings)</td>
</tr>
<tr>
    <td><CopyableCode code="creationTimestamp" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Creation timestamp inRFC3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="customMetrics" /></td>
    <td><code>array</code></td>
    <td>List of custom metrics that are used for theWEIGHTED_ROUND_ROBIN locality_lb_policy.</td>
</tr>
<tr>
    <td><CopyableCode code="customRequestHeaders" /></td>
    <td><code>array</code></td>
    <td>Headers that the load balancer adds to proxied requests. See [Creating custom headers](https://cloud.google.com/load-balancing/docs/custom-headers).</td>
</tr>
<tr>
    <td><CopyableCode code="customResponseHeaders" /></td>
    <td><code>array</code></td>
    <td>Headers that the load balancer adds to proxied responses. See [Creating custom headers](https://cloud.google.com/load-balancing/docs/custom-headers).</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>An optional description of this resource. Provide this property when you create the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="edgeSecurityPolicy" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The resource URL for the edge security policy associated with this backend service.</td>
</tr>
<tr>
    <td><CopyableCode code="enableCDN" /></td>
    <td><code>boolean</code></td>
    <td>If true, enables Cloud CDN for the backend service of a global external Application Load Balancer.</td>
</tr>
<tr>
    <td><CopyableCode code="externalManagedMigrationState" /></td>
    <td><code>string</code></td>
    <td>Specifies the canary migration state. Possible values are PREPARE, TEST_BY_PERCENTAGE, and TEST_ALL_TRAFFIC.  To begin the migration from EXTERNAL to EXTERNAL_MANAGED, the state must be changed to PREPARE. The state must be changed to TEST_ALL_TRAFFIC before the loadBalancingScheme can be changed to EXTERNAL_MANAGED. Optionally, the TEST_BY_PERCENTAGE state can be used to migrate traffic by percentage using externalManagedMigrationTestingPercentage.  Rolling back a migration requires the states to be set in reverse order. So changing the scheme from EXTERNAL_MANAGED to EXTERNAL requires the state to be set to TEST_ALL_TRAFFIC at the same time. Optionally, the TEST_BY_PERCENTAGE state can be used to migrate some traffic back to EXTERNAL or PREPARE can be used to migrate all traffic back to EXTERNAL. (PREPARE, TEST_ALL_TRAFFIC, TEST_BY_PERCENTAGE)</td>
</tr>
<tr>
    <td><CopyableCode code="externalManagedMigrationTestingPercentage" /></td>
    <td><code>number (float)</code></td>
    <td>Determines the fraction of requests that should be processed by the Global external Application Load Balancer.  The value of this field must be in the range [0, 100].  Session affinity options will slightly affect this routing behavior, for more details, see:Session Affinity.  This value can only be set if the loadBalancingScheme in the BackendService is set to EXTERNAL (when using the classic Application Load Balancer) and the migration state is TEST_BY_PERCENTAGE.</td>
</tr>
<tr>
    <td><CopyableCode code="failoverPolicy" /></td>
    <td><code>object</code></td>
    <td>Requires at least one backend instance group to be defined as a backup (failover) backend. For load balancers that have configurable failover: [Internal passthrough Network Load Balancers](https://cloud.google.com/load-balancing/docs/internal/failover-overview) and [external passthrough Network Load Balancers](https://cloud.google.com/load-balancing/docs/network/networklb-failover-overview). failoverPolicy cannot be specified with haPolicy.failoverPolicy cannot be used by global external Passthrough Network Load Balancers. (id: BackendServiceFailoverPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="fingerprint" /></td>
    <td><code>string (byte)</code></td>
    <td>Fingerprint of this resource. A hash of the contents stored in this object. This field is used in optimistic locking. This field will be ignored when inserting a BackendService. An up-to-date fingerprint must be provided in order to update the BackendService, otherwise the request will fail with error 412 conditionNotMet.  To see the latest fingerprint, make a get() request to retrieve a BackendService.</td>
</tr>
<tr>
    <td><CopyableCode code="haPolicy" /></td>
    <td><code>object</code></td>
    <td>Configures self-managed High Availability (HA) for External and Internal Protocol Forwarding.  The backends of this regional backend service must only specify zonal network endpoint groups (NEGs) of type GCE_VM_IP.  When haPolicy is set for an Internal Passthrough Network Load Balancer, the regional backend service must set the network field. All zonal NEGs must belong to the same network. However, individual NEGs can belong to different subnetworks of that network.  When haPolicy is specified, the set of attached network endpoints across all backends comprise an High Availability domain from which one endpoint is selected as the active endpoint (the leader) that receives all traffic.  haPolicy can be added only at backend service creation time. Once set up, it cannot be deleted.  Note that haPolicy is not for load balancing, and therefore cannot be specified with sessionAffinity, connectionTrackingPolicy, and failoverPolicy.  haPolicy requires customers to be responsible for tracking backend endpoint health and electing a leader among the healthy endpoints. Therefore, haPolicy cannot be specified with healthChecks. haPolicy can only be specified for External Passthrough Network Load Balancers and Internal Passthrough Network Load Balancers.haPolicy cannot be used by global external Passthrough Network Load Balancers. (id: BackendServiceHAPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="healthChecks" /></td>
    <td><code>array</code></td>
    <td>The list of URLs to the healthChecks, httpHealthChecks (legacy), or httpsHealthChecks (legacy) resource for health checking this backend service. Not all backend services support legacy health checks. See Load balancer guide. Currently, at most one health check can be specified for each backend service. Backend services with instance group or zonal NEG backends must have a health check unless haPolicy is specified. Backend services with internet or serverless NEG backends must not have a health check.  healthChecks[] cannot be specified with haPolicy.</td>
</tr>
<tr>
    <td><CopyableCode code="iap" /></td>
    <td><code>object</code></td>
    <td>The configurations for Identity-Aware Proxy on this resource. Not available for internal passthrough Network Load Balancers and external passthrough Network Load Balancers. (id: BackendServiceIAP)</td>
</tr>
<tr>
    <td><CopyableCode code="ipAddressSelectionPolicy" /></td>
    <td><code>string</code></td>
    <td>Specifies a preference for traffic sent from the proxy to the backend (or from the client to the backend for proxyless gRPC). The possible values are:        - IPV4_ONLY: Only send IPv4 traffic to the backends of the    backend service (Instance Group, Managed Instance Group, Network Endpoint    Group), regardless of traffic from the client to the proxy. Only IPv4    health checks are used to check the health of the backends. This is the    default setting.    - PREFER_IPV6: Prioritize the connection to the endpoint's    IPv6 address over its IPv4 address (provided there is a healthy IPv6    address).    - IPV6_ONLY: Only send IPv6 traffic to the backends of the    backend service (Instance Group, Managed Instance Group, Network Endpoint    Group), regardless of traffic from the client to the proxy. Only IPv6    health checks are used to check the health of the backends.    This field is applicable to either:        -  Advanced global external Application Load Balancer (load balancing    scheme EXTERNAL_MANAGED),     -  Regional external Application Load    Balancer,     -  Internal proxy Network Load Balancer (load balancing    scheme INTERNAL_MANAGED),     -  Regional internal Application Load    Balancer (load balancing scheme INTERNAL_MANAGED),     -  Traffic    Director with Envoy proxies and proxyless gRPC (load balancing scheme    INTERNAL_SELF_MANAGED). (IPV4_ONLY, IPV6_ONLY, IP_ADDRESS_SELECTION_POLICY_UNSPECIFIED, PREFER_IPV6)</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of resource. Always compute#backendService for backend services. (default: compute#backendService)</td>
</tr>
<tr>
    <td><CopyableCode code="loadBalancingScheme" /></td>
    <td><code>string</code></td>
    <td>Specifies the load balancer type. A backend service created for one type of load balancer cannot be used with another. For more information, refer to Backend services product and scheme table. (EXTERNAL, EXTERNAL_MANAGED, INTERNAL, INTERNAL_MANAGED, INTERNAL_SELF_MANAGED, INVALID_LOAD_BALANCING_SCHEME)</td>
</tr>
<tr>
    <td><CopyableCode code="localityLbPolicies" /></td>
    <td><code>array</code></td>
    <td>A list of locality load-balancing policies to be used in order of preference. When you use localityLbPolicies, you must set at least one value for either the localityLbPolicies[].policy or the localityLbPolicies[].customPolicy field. localityLbPolicies overrides any value set in the localityLbPolicy field.  For an example of how to use this field, seeDefine a list of preferred policies.  Caution: This field and its children are intended for use in a service mesh that includes gRPC clients only. Envoy proxies can't use backend services that have this configuration.</td>
</tr>
<tr>
    <td><CopyableCode code="localityLbPolicy" /></td>
    <td><code>string</code></td>
    <td>The load balancing algorithm used within the scope of the locality. The possible values are:        - ROUND_ROBIN: This is a simple policy in which each healthy    backend is selected in round robin order. This is the default.    - LEAST_REQUEST: An O(1) algorithm which    selects two random healthy hosts and picks the host which has fewer active    requests.    - RING_HASH: The ring/modulo hash load balancer implements    consistent hashing to backends. The algorithm has the property that the    addition/removal of a host from a set of N hosts only affects 1/N of the    requests.    - RANDOM: The load balancer selects a random healthy    host.    - ORIGINAL_DESTINATION: Backend host is selected    based on the client connection metadata, i.e., connections are opened to    the same address as the destination address of the incoming connection    before the connection was redirected to the load balancer.    - MAGLEV: used as a drop in replacement for the ring hash    load balancer. Maglev is not as stable as ring hash but has faster table    lookup build times and host selection times. For more information about    Maglev, see Maglev:    A Fast and Reliable Software Network Load Balancer.    - WEIGHTED_ROUND_ROBIN: Per-endpoint Weighted Round Robin    Load Balancing using weights computed from Backend reported Custom Metrics.    If set, the Backend Service responses are expected to contain non-standard    HTTP response header field Endpoint-Load-Metrics. The reported    metrics to use for computing the weights are specified via thecustomMetrics field.    - WEIGHTED_MAGLEV: Per-endpoint weighted load balancing via    health check reported weights. If set, the backend service must configure    an HTTP-based Health Check, and health check replies are expected to    contain the non-standard HTTP response header fieldX-Load-Balancing-Endpoint-Weight to specify the per-endpoint    weights. If set, load balancing is weighted based on the per-endpoint    weights reported in the last processed health check replies, as long as    every instance either reported a valid weight or had UNAVAILABLE_WEIGHT.    Otherwise, load balancing remains equal-weight.    This field is applicable to either:        - A regional backend service with the service protocol set to HTTP,    HTTPS, HTTP2 or H2C, and load_balancing_scheme set to    INTERNAL_MANAGED.     - A global backend service with the    load_balancing_scheme set to INTERNAL_SELF_MANAGED, INTERNAL_MANAGED, or    EXTERNAL_MANAGED.    If sessionAffinity is not configured—that is, if session affinity remains at the default value of NONE—then the default value for localityLbPolicy is ROUND_ROBIN. If session affinity is set to a value other than NONE, then the default value for localityLbPolicy isMAGLEV.  Only ROUND_ROBIN and RING_HASH are supported when the backend service is referenced by a URL map that is bound to target gRPC proxy that has validateForProxyless field set to true.  localityLbPolicy cannot be specified with haPolicy. (INVALID_LB_POLICY, LEAST_REQUEST, MAGLEV, ORIGINAL_DESTINATION, RANDOM, RING_HASH, ROUND_ROBIN, WEIGHTED_GCP_RENDEZVOUS, WEIGHTED_MAGLEV, WEIGHTED_ROUND_ROBIN)</td>
</tr>
<tr>
    <td><CopyableCode code="logConfig" /></td>
    <td><code>object</code></td>
    <td>This field denotes the logging options for the load balancer traffic served by this backend service. If logging is enabled, logs will be exported to Stackdriver. (id: BackendServiceLogConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="maxStreamDuration" /></td>
    <td><code>object</code></td>
    <td>Specifies the default maximum duration (timeout) for streams to this service. Duration is computed from the beginning of the stream until the response has been completely processed, including all retries. A stream that does not complete in this duration is closed.  If not specified, there will be no timeout limit, i.e. the maximum duration is infinite.  This value can be overridden in the PathMatcher configuration of the UrlMap that references this backend service.  This field is only allowed when the loadBalancingScheme of the backend service is INTERNAL_SELF_MANAGED. (id: Duration)</td>
</tr>
<tr>
    <td><CopyableCode code="metadatas" /></td>
    <td><code>object</code></td>
    <td>Deployment metadata associated with the resource to be set by a GKE hub controller and read by the backend RCTH</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>The URL of the network to which this backend service belongs.  This field must be set for Internal Passthrough Network Load Balancers when the haPolicy is enabled, and for External Passthrough Network Load Balancers when the haPolicy fastIpMove is enabled.  This field can only be specified when the load balancing scheme is set toINTERNAL, or when the load balancing scheme is set toEXTERNAL and haPolicy fastIpMove is enabled.</td>
</tr>
<tr>
    <td><CopyableCode code="networkPassThroughLbTrafficPolicy" /></td>
    <td><code>object</code></td>
    <td>Configures traffic steering properties of internal passthrough Network Load Balancers.  networkPassThroughLbTrafficPolicy cannot be specified with haPolicy. (id: BackendServiceNetworkPassThroughLbTrafficPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="orchestrationInfo" /></td>
    <td><code>object</code></td>
    <td>Information about the resource or system that manages the backend service. (id: BackendServiceOrchestrationInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="outlierDetection" /></td>
    <td><code>object</code></td>
    <td>Settings controlling the ejection of unhealthy backend endpoints from the load balancing pool of each individual proxy instance that processes the traffic for the given backend service. If not set, this feature is considered disabled.  Results of the outlier detection algorithm (ejection of endpoints from the load balancing pool and returning them back to the pool) are executed independently by each proxy instance of the load balancer. In most cases, more than one proxy instance handles the traffic received by a backend service. Thus, it is possible that an unhealthy endpoint is detected and ejected by only some of the proxies, and while this happens, other proxies may continue to send requests to the same unhealthy endpoint until they detect and eject the unhealthy endpoint.  Applicable backend endpoints can be:        - VM instances in an Instance Group    - Endpoints in a Zonal NEG (GCE_VM_IP, GCE_VM_IP_PORT)    - Endpoints in a Hybrid Connectivity NEG (NON_GCP_PRIVATE_IP_PORT)    - Serverless NEGs, that resolve to Cloud Run, App Engine, or Cloud    Functions Services     - Private Service Connect NEGs, that resolve to    Google-managed regional API endpoints or managed services published using    Private Service Connect    Applicable backend service types can be:        - A global backend service with the loadBalancingScheme set to    INTERNAL_SELF_MANAGED or EXTERNAL_MANAGED.     - A regional backend    service with the service protocol set to HTTP, HTTPS, HTTP2 or H2C, and    loadBalancingScheme set to INTERNAL_MANAGED or EXTERNAL_MANAGED. Not    supported for Serverless NEGs.    Not supported when the backend service is referenced by a URL map that is bound to target gRPC proxy that has validateForProxyless field set to true. (id: OutlierDetection)</td>
</tr>
<tr>
    <td><CopyableCode code="params" /></td>
    <td><code>object</code></td>
    <td>Input only. [Input Only] Additional params passed with the request, but not persisted as part of resource payload. (id: BackendServiceParams)</td>
</tr>
<tr>
    <td><CopyableCode code="port" /></td>
    <td><code>integer (int32)</code></td>
    <td>Deprecated in favor of portName. The TCP port to connect on the backend. The default value is 80. For internal passthrough Network Load Balancers and external passthrough Network Load Balancers, omit port.</td>
</tr>
<tr>
    <td><CopyableCode code="portName" /></td>
    <td><code>string</code></td>
    <td>A named port on a backend instance group representing the port for communication to the backend VMs in that group. The named port must be [defined on each backend instance group](https://cloud.google.com/load-balancing/docs/backend-service#named_ports). This parameter has no meaning if the backends are NEGs. For internal passthrough Network Load Balancers and external passthrough Network Load Balancers, omit port_name.</td>
</tr>
<tr>
    <td><CopyableCode code="protocol" /></td>
    <td><code>string</code></td>
    <td>The protocol this BackendService uses to communicate with backends.  Possible values are HTTP, HTTPS, HTTP2, H2C, TCP, SSL, UDP, GRPC, or UNSPECIFIED, depending on the chosen load balancer or Traffic Director configuration. Refer to  Load balancing features for more information.  Must be set to GRPC when the backend service is referenced by a URL map that is bound to target gRPC proxy. (GRPC, H2C, HTTP, HTTP2, HTTPS, SSL, TCP, UDP, UNSPECIFIED)</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] URL of the region where the regional backend service resides. This field is not applicable to global backend services. You must specify this field as part of the HTTP request URL. It is not settable as a field in the request body.</td>
</tr>
<tr>
    <td><CopyableCode code="securityPolicy" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The resource URL for the security policy associated with this backend service.</td>
</tr>
<tr>
    <td><CopyableCode code="securitySettings" /></td>
    <td><code>object</code></td>
    <td>This field specifies the security settings that apply to this backend service. This field is applicable to a global backend service with the load_balancing_scheme set to INTERNAL_SELF_MANAGED. (id: SecuritySettings)</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceBindings" /></td>
    <td><code>array</code></td>
    <td>URLs of networkservices.ServiceBinding resources.  Can only be set if load balancing scheme is INTERNAL_SELF_MANAGED. If set, lists of backends and health checks must be both empty.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceLbPolicy" /></td>
    <td><code>string</code></td>
    <td>URL to networkservices.ServiceLbPolicy resource.  Can only be set if load balancing scheme is EXTERNAL_MANAGED, INTERNAL_MANAGED or INTERNAL_SELF_MANAGED for a global backend service, and EXTERNAL_MANAGED or INTERNAL_MANAGED for a regional backend service. For a global backend service, the service lb policy must be global. For a regional backend service, the service lb policy must be regional and in the same region.</td>
</tr>
<tr>
    <td><CopyableCode code="sessionAffinity" /></td>
    <td><code>string</code></td>
    <td>Type of session affinity to use. The default is NONE.  Only NONE and HEADER_FIELD are supported when the backend service is referenced by a URL map that is bound to target gRPC proxy that has validateForProxyless field set to true.  For more details, see: [Session Affinity](https://cloud.google.com/load-balancing/docs/backend-service#session_affinity).  sessionAffinity cannot be specified with haPolicy. (CLIENT_IP, CLIENT_IP_NO_DESTINATION, CLIENT_IP_PORT_PROTO, CLIENT_IP_PROTO, GENERATED_COOKIE, HEADER_FIELD, HTTP_COOKIE, NONE, STRONG_COOKIE_AFFINITY)</td>
</tr>
<tr>
    <td><CopyableCode code="strongSessionAffinityCookie" /></td>
    <td><code>object</code></td>
    <td>Describes the HTTP cookie used for stateful session affinity. This field is applicable and required if the sessionAffinity is set toSTRONG_COOKIE_AFFINITY. (id: BackendServiceHttpCookie)</td>
</tr>
<tr>
    <td><CopyableCode code="subsetting" /></td>
    <td><code>object</code></td>
    <td>subsetting cannot be specified with haPolicy. (id: Subsetting)</td>
</tr>
<tr>
    <td><CopyableCode code="timeoutSec" /></td>
    <td><code>integer (int32)</code></td>
    <td>The backend service timeout has a different meaning depending on the type of load balancer. For more information see, Backend service settings. The default is 30 seconds. The full range of timeout values allowed goes from 1 through 2,147,483,647 seconds.  This value can be overridden in the PathMatcher configuration of the UrlMap that references this backend service.  Not supported when the backend service is referenced by a URL map that is bound to target gRPC proxy that has validateForProxyless field set to true. Instead, use maxStreamDuration.</td>
</tr>
<tr>
    <td><CopyableCode code="tlsSettings" /></td>
    <td><code>object</code></td>
    <td>Configuration for Backend Authenticated TLS and mTLS. May only be specified when the backend protocol is SSL, HTTPS or HTTP2. (id: BackendServiceTlsSettings)</td>
</tr>
<tr>
    <td><CopyableCode code="usedBy" /></td>
    <td><code>array</code></td>
    <td>Output only. [Output Only] List of resources referencing given backend service.</td>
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
    <td>Name of the resource. Provided by the client when the resource is created. The name must be 1-63 characters long, and comply withRFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash. (pattern: <code>&#91;a-z&#93;(?:&#91;-a-z0-9&#93;&#123;0,61&#125;&#91;a-z0-9&#93;)?</code>)</td>
</tr>
<tr>
    <td><CopyableCode code="affinityCookieTtlSec" /></td>
    <td><code>integer (int32)</code></td>
    <td>Lifetime of cookies in seconds. This setting is applicable to Application Load Balancers and Traffic Director and requires GENERATED_COOKIE or HTTP_COOKIE session affinity.  If set to 0, the cookie is non-persistent and lasts only until the end of the browser session (or equivalent). The maximum allowed value is two weeks (1,209,600).  Not supported when the backend service is referenced by a URL map that is bound to target gRPC proxy that has validateForProxyless field set to true.</td>
</tr>
<tr>
    <td><CopyableCode code="backends" /></td>
    <td><code>array</code></td>
    <td>The list of backends that serve this BackendService.</td>
</tr>
<tr>
    <td><CopyableCode code="cdnPolicy" /></td>
    <td><code>object</code></td>
    <td>Cloud CDN configuration for this BackendService. Only available for specified load balancer types. (id: BackendServiceCdnPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="circuitBreakers" /></td>
    <td><code>object</code></td>
    <td>Settings controlling the volume of requests, connections and retries to this backend service. (id: CircuitBreakers)</td>
</tr>
<tr>
    <td><CopyableCode code="compressionMode" /></td>
    <td><code>string</code></td>
    <td>Compress text responses using Brotli or gzip compression, based on the client's Accept-Encoding header. (AUTOMATIC, DISABLED)</td>
</tr>
<tr>
    <td><CopyableCode code="connectionDraining" /></td>
    <td><code>object</code></td>
    <td>connectionDraining cannot be specified with haPolicy. (id: ConnectionDraining)</td>
</tr>
<tr>
    <td><CopyableCode code="connectionTrackingPolicy" /></td>
    <td><code>object</code></td>
    <td>Connection Tracking configuration for this BackendService. Connection tracking policy settings are only available for external passthrough Network Load Balancers and internal passthrough Network Load Balancers.  connectionTrackingPolicy cannot be specified with haPolicy. (id: BackendServiceConnectionTrackingPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="consistentHash" /></td>
    <td><code>object</code></td>
    <td>Consistent Hash-based load balancing can be used to provide soft session affinity based on HTTP headers, cookies or other properties. This load balancing policy is applicable only for HTTP connections. The affinity to a particular destination host will be lost when one or more hosts are added/removed from the destination service. This field specifies parameters that control consistent hashing. This field is only applicable whenlocalityLbPolicy is set to MAGLEV orRING_HASH.  This field is applicable to either:        - A regional backend service with the service protocol set to HTTP,    HTTPS, HTTP2 or H2C, and load_balancing_scheme set to    INTERNAL_MANAGED.     - A global backend service with the    load_balancing_scheme set to INTERNAL_SELF_MANAGED. (id: ConsistentHashLoadBalancerSettings)</td>
</tr>
<tr>
    <td><CopyableCode code="creationTimestamp" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Creation timestamp inRFC3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="customMetrics" /></td>
    <td><code>array</code></td>
    <td>List of custom metrics that are used for theWEIGHTED_ROUND_ROBIN locality_lb_policy.</td>
</tr>
<tr>
    <td><CopyableCode code="customRequestHeaders" /></td>
    <td><code>array</code></td>
    <td>Headers that the load balancer adds to proxied requests. See [Creating custom headers](https://cloud.google.com/load-balancing/docs/custom-headers).</td>
</tr>
<tr>
    <td><CopyableCode code="customResponseHeaders" /></td>
    <td><code>array</code></td>
    <td>Headers that the load balancer adds to proxied responses. See [Creating custom headers](https://cloud.google.com/load-balancing/docs/custom-headers).</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>An optional description of this resource. Provide this property when you create the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="edgeSecurityPolicy" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The resource URL for the edge security policy associated with this backend service.</td>
</tr>
<tr>
    <td><CopyableCode code="enableCDN" /></td>
    <td><code>boolean</code></td>
    <td>If true, enables Cloud CDN for the backend service of a global external Application Load Balancer.</td>
</tr>
<tr>
    <td><CopyableCode code="externalManagedMigrationState" /></td>
    <td><code>string</code></td>
    <td>Specifies the canary migration state. Possible values are PREPARE, TEST_BY_PERCENTAGE, and TEST_ALL_TRAFFIC.  To begin the migration from EXTERNAL to EXTERNAL_MANAGED, the state must be changed to PREPARE. The state must be changed to TEST_ALL_TRAFFIC before the loadBalancingScheme can be changed to EXTERNAL_MANAGED. Optionally, the TEST_BY_PERCENTAGE state can be used to migrate traffic by percentage using externalManagedMigrationTestingPercentage.  Rolling back a migration requires the states to be set in reverse order. So changing the scheme from EXTERNAL_MANAGED to EXTERNAL requires the state to be set to TEST_ALL_TRAFFIC at the same time. Optionally, the TEST_BY_PERCENTAGE state can be used to migrate some traffic back to EXTERNAL or PREPARE can be used to migrate all traffic back to EXTERNAL. (PREPARE, TEST_ALL_TRAFFIC, TEST_BY_PERCENTAGE)</td>
</tr>
<tr>
    <td><CopyableCode code="externalManagedMigrationTestingPercentage" /></td>
    <td><code>number (float)</code></td>
    <td>Determines the fraction of requests that should be processed by the Global external Application Load Balancer.  The value of this field must be in the range [0, 100].  Session affinity options will slightly affect this routing behavior, for more details, see:Session Affinity.  This value can only be set if the loadBalancingScheme in the BackendService is set to EXTERNAL (when using the classic Application Load Balancer) and the migration state is TEST_BY_PERCENTAGE.</td>
</tr>
<tr>
    <td><CopyableCode code="failoverPolicy" /></td>
    <td><code>object</code></td>
    <td>Requires at least one backend instance group to be defined as a backup (failover) backend. For load balancers that have configurable failover: [Internal passthrough Network Load Balancers](https://cloud.google.com/load-balancing/docs/internal/failover-overview) and [external passthrough Network Load Balancers](https://cloud.google.com/load-balancing/docs/network/networklb-failover-overview). failoverPolicy cannot be specified with haPolicy.failoverPolicy cannot be used by global external Passthrough Network Load Balancers. (id: BackendServiceFailoverPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="fingerprint" /></td>
    <td><code>string (byte)</code></td>
    <td>Fingerprint of this resource. A hash of the contents stored in this object. This field is used in optimistic locking. This field will be ignored when inserting a BackendService. An up-to-date fingerprint must be provided in order to update the BackendService, otherwise the request will fail with error 412 conditionNotMet.  To see the latest fingerprint, make a get() request to retrieve a BackendService.</td>
</tr>
<tr>
    <td><CopyableCode code="haPolicy" /></td>
    <td><code>object</code></td>
    <td>Configures self-managed High Availability (HA) for External and Internal Protocol Forwarding.  The backends of this regional backend service must only specify zonal network endpoint groups (NEGs) of type GCE_VM_IP.  When haPolicy is set for an Internal Passthrough Network Load Balancer, the regional backend service must set the network field. All zonal NEGs must belong to the same network. However, individual NEGs can belong to different subnetworks of that network.  When haPolicy is specified, the set of attached network endpoints across all backends comprise an High Availability domain from which one endpoint is selected as the active endpoint (the leader) that receives all traffic.  haPolicy can be added only at backend service creation time. Once set up, it cannot be deleted.  Note that haPolicy is not for load balancing, and therefore cannot be specified with sessionAffinity, connectionTrackingPolicy, and failoverPolicy.  haPolicy requires customers to be responsible for tracking backend endpoint health and electing a leader among the healthy endpoints. Therefore, haPolicy cannot be specified with healthChecks. haPolicy can only be specified for External Passthrough Network Load Balancers and Internal Passthrough Network Load Balancers.haPolicy cannot be used by global external Passthrough Network Load Balancers. (id: BackendServiceHAPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="healthChecks" /></td>
    <td><code>array</code></td>
    <td>The list of URLs to the healthChecks, httpHealthChecks (legacy), or httpsHealthChecks (legacy) resource for health checking this backend service. Not all backend services support legacy health checks. See Load balancer guide. Currently, at most one health check can be specified for each backend service. Backend services with instance group or zonal NEG backends must have a health check unless haPolicy is specified. Backend services with internet or serverless NEG backends must not have a health check.  healthChecks[] cannot be specified with haPolicy.</td>
</tr>
<tr>
    <td><CopyableCode code="iap" /></td>
    <td><code>object</code></td>
    <td>The configurations for Identity-Aware Proxy on this resource. Not available for internal passthrough Network Load Balancers and external passthrough Network Load Balancers. (id: BackendServiceIAP)</td>
</tr>
<tr>
    <td><CopyableCode code="ipAddressSelectionPolicy" /></td>
    <td><code>string</code></td>
    <td>Specifies a preference for traffic sent from the proxy to the backend (or from the client to the backend for proxyless gRPC). The possible values are:        - IPV4_ONLY: Only send IPv4 traffic to the backends of the    backend service (Instance Group, Managed Instance Group, Network Endpoint    Group), regardless of traffic from the client to the proxy. Only IPv4    health checks are used to check the health of the backends. This is the    default setting.    - PREFER_IPV6: Prioritize the connection to the endpoint's    IPv6 address over its IPv4 address (provided there is a healthy IPv6    address).    - IPV6_ONLY: Only send IPv6 traffic to the backends of the    backend service (Instance Group, Managed Instance Group, Network Endpoint    Group), regardless of traffic from the client to the proxy. Only IPv6    health checks are used to check the health of the backends.    This field is applicable to either:        -  Advanced global external Application Load Balancer (load balancing    scheme EXTERNAL_MANAGED),     -  Regional external Application Load    Balancer,     -  Internal proxy Network Load Balancer (load balancing    scheme INTERNAL_MANAGED),     -  Regional internal Application Load    Balancer (load balancing scheme INTERNAL_MANAGED),     -  Traffic    Director with Envoy proxies and proxyless gRPC (load balancing scheme    INTERNAL_SELF_MANAGED). (IPV4_ONLY, IPV6_ONLY, IP_ADDRESS_SELECTION_POLICY_UNSPECIFIED, PREFER_IPV6)</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of resource. Always compute#backendService for backend services. (default: compute#backendService)</td>
</tr>
<tr>
    <td><CopyableCode code="loadBalancingScheme" /></td>
    <td><code>string</code></td>
    <td>Specifies the load balancer type. A backend service created for one type of load balancer cannot be used with another. For more information, refer to Backend services product and scheme table. (EXTERNAL, EXTERNAL_MANAGED, INTERNAL, INTERNAL_MANAGED, INTERNAL_SELF_MANAGED, INVALID_LOAD_BALANCING_SCHEME)</td>
</tr>
<tr>
    <td><CopyableCode code="localityLbPolicies" /></td>
    <td><code>array</code></td>
    <td>A list of locality load-balancing policies to be used in order of preference. When you use localityLbPolicies, you must set at least one value for either the localityLbPolicies[].policy or the localityLbPolicies[].customPolicy field. localityLbPolicies overrides any value set in the localityLbPolicy field.  For an example of how to use this field, seeDefine a list of preferred policies.  Caution: This field and its children are intended for use in a service mesh that includes gRPC clients only. Envoy proxies can't use backend services that have this configuration.</td>
</tr>
<tr>
    <td><CopyableCode code="localityLbPolicy" /></td>
    <td><code>string</code></td>
    <td>The load balancing algorithm used within the scope of the locality. The possible values are:        - ROUND_ROBIN: This is a simple policy in which each healthy    backend is selected in round robin order. This is the default.    - LEAST_REQUEST: An O(1) algorithm which    selects two random healthy hosts and picks the host which has fewer active    requests.    - RING_HASH: The ring/modulo hash load balancer implements    consistent hashing to backends. The algorithm has the property that the    addition/removal of a host from a set of N hosts only affects 1/N of the    requests.    - RANDOM: The load balancer selects a random healthy    host.    - ORIGINAL_DESTINATION: Backend host is selected    based on the client connection metadata, i.e., connections are opened to    the same address as the destination address of the incoming connection    before the connection was redirected to the load balancer.    - MAGLEV: used as a drop in replacement for the ring hash    load balancer. Maglev is not as stable as ring hash but has faster table    lookup build times and host selection times. For more information about    Maglev, see Maglev:    A Fast and Reliable Software Network Load Balancer.    - WEIGHTED_ROUND_ROBIN: Per-endpoint Weighted Round Robin    Load Balancing using weights computed from Backend reported Custom Metrics.    If set, the Backend Service responses are expected to contain non-standard    HTTP response header field Endpoint-Load-Metrics. The reported    metrics to use for computing the weights are specified via thecustomMetrics field.    - WEIGHTED_MAGLEV: Per-endpoint weighted load balancing via    health check reported weights. If set, the backend service must configure    an HTTP-based Health Check, and health check replies are expected to    contain the non-standard HTTP response header fieldX-Load-Balancing-Endpoint-Weight to specify the per-endpoint    weights. If set, load balancing is weighted based on the per-endpoint    weights reported in the last processed health check replies, as long as    every instance either reported a valid weight or had UNAVAILABLE_WEIGHT.    Otherwise, load balancing remains equal-weight.    This field is applicable to either:        - A regional backend service with the service protocol set to HTTP,    HTTPS, HTTP2 or H2C, and load_balancing_scheme set to    INTERNAL_MANAGED.     - A global backend service with the    load_balancing_scheme set to INTERNAL_SELF_MANAGED, INTERNAL_MANAGED, or    EXTERNAL_MANAGED.    If sessionAffinity is not configured—that is, if session affinity remains at the default value of NONE—then the default value for localityLbPolicy is ROUND_ROBIN. If session affinity is set to a value other than NONE, then the default value for localityLbPolicy isMAGLEV.  Only ROUND_ROBIN and RING_HASH are supported when the backend service is referenced by a URL map that is bound to target gRPC proxy that has validateForProxyless field set to true.  localityLbPolicy cannot be specified with haPolicy. (INVALID_LB_POLICY, LEAST_REQUEST, MAGLEV, ORIGINAL_DESTINATION, RANDOM, RING_HASH, ROUND_ROBIN, WEIGHTED_GCP_RENDEZVOUS, WEIGHTED_MAGLEV, WEIGHTED_ROUND_ROBIN)</td>
</tr>
<tr>
    <td><CopyableCode code="logConfig" /></td>
    <td><code>object</code></td>
    <td>This field denotes the logging options for the load balancer traffic served by this backend service. If logging is enabled, logs will be exported to Stackdriver. (id: BackendServiceLogConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="maxStreamDuration" /></td>
    <td><code>object</code></td>
    <td>Specifies the default maximum duration (timeout) for streams to this service. Duration is computed from the beginning of the stream until the response has been completely processed, including all retries. A stream that does not complete in this duration is closed.  If not specified, there will be no timeout limit, i.e. the maximum duration is infinite.  This value can be overridden in the PathMatcher configuration of the UrlMap that references this backend service.  This field is only allowed when the loadBalancingScheme of the backend service is INTERNAL_SELF_MANAGED. (id: Duration)</td>
</tr>
<tr>
    <td><CopyableCode code="metadatas" /></td>
    <td><code>object</code></td>
    <td>Deployment metadata associated with the resource to be set by a GKE hub controller and read by the backend RCTH</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>The URL of the network to which this backend service belongs.  This field must be set for Internal Passthrough Network Load Balancers when the haPolicy is enabled, and for External Passthrough Network Load Balancers when the haPolicy fastIpMove is enabled.  This field can only be specified when the load balancing scheme is set toINTERNAL, or when the load balancing scheme is set toEXTERNAL and haPolicy fastIpMove is enabled.</td>
</tr>
<tr>
    <td><CopyableCode code="networkPassThroughLbTrafficPolicy" /></td>
    <td><code>object</code></td>
    <td>Configures traffic steering properties of internal passthrough Network Load Balancers.  networkPassThroughLbTrafficPolicy cannot be specified with haPolicy. (id: BackendServiceNetworkPassThroughLbTrafficPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="orchestrationInfo" /></td>
    <td><code>object</code></td>
    <td>Information about the resource or system that manages the backend service. (id: BackendServiceOrchestrationInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="outlierDetection" /></td>
    <td><code>object</code></td>
    <td>Settings controlling the ejection of unhealthy backend endpoints from the load balancing pool of each individual proxy instance that processes the traffic for the given backend service. If not set, this feature is considered disabled.  Results of the outlier detection algorithm (ejection of endpoints from the load balancing pool and returning them back to the pool) are executed independently by each proxy instance of the load balancer. In most cases, more than one proxy instance handles the traffic received by a backend service. Thus, it is possible that an unhealthy endpoint is detected and ejected by only some of the proxies, and while this happens, other proxies may continue to send requests to the same unhealthy endpoint until they detect and eject the unhealthy endpoint.  Applicable backend endpoints can be:        - VM instances in an Instance Group    - Endpoints in a Zonal NEG (GCE_VM_IP, GCE_VM_IP_PORT)    - Endpoints in a Hybrid Connectivity NEG (NON_GCP_PRIVATE_IP_PORT)    - Serverless NEGs, that resolve to Cloud Run, App Engine, or Cloud    Functions Services     - Private Service Connect NEGs, that resolve to    Google-managed regional API endpoints or managed services published using    Private Service Connect    Applicable backend service types can be:        - A global backend service with the loadBalancingScheme set to    INTERNAL_SELF_MANAGED or EXTERNAL_MANAGED.     - A regional backend    service with the service protocol set to HTTP, HTTPS, HTTP2 or H2C, and    loadBalancingScheme set to INTERNAL_MANAGED or EXTERNAL_MANAGED. Not    supported for Serverless NEGs.    Not supported when the backend service is referenced by a URL map that is bound to target gRPC proxy that has validateForProxyless field set to true. (id: OutlierDetection)</td>
</tr>
<tr>
    <td><CopyableCode code="params" /></td>
    <td><code>object</code></td>
    <td>Input only. [Input Only] Additional params passed with the request, but not persisted as part of resource payload. (id: BackendServiceParams)</td>
</tr>
<tr>
    <td><CopyableCode code="port" /></td>
    <td><code>integer (int32)</code></td>
    <td>Deprecated in favor of portName. The TCP port to connect on the backend. The default value is 80. For internal passthrough Network Load Balancers and external passthrough Network Load Balancers, omit port.</td>
</tr>
<tr>
    <td><CopyableCode code="portName" /></td>
    <td><code>string</code></td>
    <td>A named port on a backend instance group representing the port for communication to the backend VMs in that group. The named port must be [defined on each backend instance group](https://cloud.google.com/load-balancing/docs/backend-service#named_ports). This parameter has no meaning if the backends are NEGs. For internal passthrough Network Load Balancers and external passthrough Network Load Balancers, omit port_name.</td>
</tr>
<tr>
    <td><CopyableCode code="protocol" /></td>
    <td><code>string</code></td>
    <td>The protocol this BackendService uses to communicate with backends.  Possible values are HTTP, HTTPS, HTTP2, H2C, TCP, SSL, UDP, GRPC, or UNSPECIFIED, depending on the chosen load balancer or Traffic Director configuration. Refer to  Load balancing features for more information.  Must be set to GRPC when the backend service is referenced by a URL map that is bound to target gRPC proxy. (GRPC, H2C, HTTP, HTTP2, HTTPS, SSL, TCP, UDP, UNSPECIFIED)</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] URL of the region where the regional backend service resides. This field is not applicable to global backend services. You must specify this field as part of the HTTP request URL. It is not settable as a field in the request body.</td>
</tr>
<tr>
    <td><CopyableCode code="securityPolicy" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The resource URL for the security policy associated with this backend service.</td>
</tr>
<tr>
    <td><CopyableCode code="securitySettings" /></td>
    <td><code>object</code></td>
    <td>This field specifies the security settings that apply to this backend service. This field is applicable to a global backend service with the load_balancing_scheme set to INTERNAL_SELF_MANAGED. (id: SecuritySettings)</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceBindings" /></td>
    <td><code>array</code></td>
    <td>URLs of networkservices.ServiceBinding resources.  Can only be set if load balancing scheme is INTERNAL_SELF_MANAGED. If set, lists of backends and health checks must be both empty.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceLbPolicy" /></td>
    <td><code>string</code></td>
    <td>URL to networkservices.ServiceLbPolicy resource.  Can only be set if load balancing scheme is EXTERNAL_MANAGED, INTERNAL_MANAGED or INTERNAL_SELF_MANAGED for a global backend service, and EXTERNAL_MANAGED or INTERNAL_MANAGED for a regional backend service. For a global backend service, the service lb policy must be global. For a regional backend service, the service lb policy must be regional and in the same region.</td>
</tr>
<tr>
    <td><CopyableCode code="sessionAffinity" /></td>
    <td><code>string</code></td>
    <td>Type of session affinity to use. The default is NONE.  Only NONE and HEADER_FIELD are supported when the backend service is referenced by a URL map that is bound to target gRPC proxy that has validateForProxyless field set to true.  For more details, see: [Session Affinity](https://cloud.google.com/load-balancing/docs/backend-service#session_affinity).  sessionAffinity cannot be specified with haPolicy. (CLIENT_IP, CLIENT_IP_NO_DESTINATION, CLIENT_IP_PORT_PROTO, CLIENT_IP_PROTO, GENERATED_COOKIE, HEADER_FIELD, HTTP_COOKIE, NONE, STRONG_COOKIE_AFFINITY)</td>
</tr>
<tr>
    <td><CopyableCode code="strongSessionAffinityCookie" /></td>
    <td><code>object</code></td>
    <td>Describes the HTTP cookie used for stateful session affinity. This field is applicable and required if the sessionAffinity is set toSTRONG_COOKIE_AFFINITY. (id: BackendServiceHttpCookie)</td>
</tr>
<tr>
    <td><CopyableCode code="subsetting" /></td>
    <td><code>object</code></td>
    <td>subsetting cannot be specified with haPolicy. (id: Subsetting)</td>
</tr>
<tr>
    <td><CopyableCode code="timeoutSec" /></td>
    <td><code>integer (int32)</code></td>
    <td>The backend service timeout has a different meaning depending on the type of load balancer. For more information see, Backend service settings. The default is 30 seconds. The full range of timeout values allowed goes from 1 through 2,147,483,647 seconds.  This value can be overridden in the PathMatcher configuration of the UrlMap that references this backend service.  Not supported when the backend service is referenced by a URL map that is bound to target gRPC proxy that has validateForProxyless field set to true. Instead, use maxStreamDuration.</td>
</tr>
<tr>
    <td><CopyableCode code="tlsSettings" /></td>
    <td><code>object</code></td>
    <td>Configuration for Backend Authenticated TLS and mTLS. May only be specified when the backend protocol is SSL, HTTPS or HTTP2. (id: BackendServiceTlsSettings)</td>
</tr>
<tr>
    <td><CopyableCode code="usedBy" /></td>
    <td><code>array</code></td>
    <td>Output only. [Output Only] List of resources referencing given backend service.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="region_backend_services_list">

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
    <td>A list of BackendService resources.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of resource. Alwayscompute#backendServiceList for lists of backend services. (default: compute#backendServiceList)</td>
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
    <td>Name of the resource. Provided by the client when the resource is created. The name must be 1-63 characters long, and comply withRFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash. (pattern: <code>&#91;a-z&#93;(?:&#91;-a-z0-9&#93;&#123;0,61&#125;&#91;a-z0-9&#93;)?</code>)</td>
</tr>
<tr>
    <td><CopyableCode code="affinityCookieTtlSec" /></td>
    <td><code>integer (int32)</code></td>
    <td>Lifetime of cookies in seconds. This setting is applicable to Application Load Balancers and Traffic Director and requires GENERATED_COOKIE or HTTP_COOKIE session affinity.  If set to 0, the cookie is non-persistent and lasts only until the end of the browser session (or equivalent). The maximum allowed value is two weeks (1,209,600).  Not supported when the backend service is referenced by a URL map that is bound to target gRPC proxy that has validateForProxyless field set to true.</td>
</tr>
<tr>
    <td><CopyableCode code="backends" /></td>
    <td><code>array</code></td>
    <td>The list of backends that serve this BackendService.</td>
</tr>
<tr>
    <td><CopyableCode code="cdnPolicy" /></td>
    <td><code>object</code></td>
    <td>Cloud CDN configuration for this BackendService. Only available for specified load balancer types. (id: BackendServiceCdnPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="circuitBreakers" /></td>
    <td><code>object</code></td>
    <td>Settings controlling the volume of requests, connections and retries to this backend service. (id: CircuitBreakers)</td>
</tr>
<tr>
    <td><CopyableCode code="compressionMode" /></td>
    <td><code>string</code></td>
    <td>Compress text responses using Brotli or gzip compression, based on the client's Accept-Encoding header. (AUTOMATIC, DISABLED)</td>
</tr>
<tr>
    <td><CopyableCode code="connectionDraining" /></td>
    <td><code>object</code></td>
    <td>connectionDraining cannot be specified with haPolicy. (id: ConnectionDraining)</td>
</tr>
<tr>
    <td><CopyableCode code="connectionTrackingPolicy" /></td>
    <td><code>object</code></td>
    <td>Connection Tracking configuration for this BackendService. Connection tracking policy settings are only available for external passthrough Network Load Balancers and internal passthrough Network Load Balancers.  connectionTrackingPolicy cannot be specified with haPolicy. (id: BackendServiceConnectionTrackingPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="consistentHash" /></td>
    <td><code>object</code></td>
    <td>Consistent Hash-based load balancing can be used to provide soft session affinity based on HTTP headers, cookies or other properties. This load balancing policy is applicable only for HTTP connections. The affinity to a particular destination host will be lost when one or more hosts are added/removed from the destination service. This field specifies parameters that control consistent hashing. This field is only applicable whenlocalityLbPolicy is set to MAGLEV orRING_HASH.  This field is applicable to either:        - A regional backend service with the service protocol set to HTTP,    HTTPS, HTTP2 or H2C, and load_balancing_scheme set to    INTERNAL_MANAGED.     - A global backend service with the    load_balancing_scheme set to INTERNAL_SELF_MANAGED. (id: ConsistentHashLoadBalancerSettings)</td>
</tr>
<tr>
    <td><CopyableCode code="creationTimestamp" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Creation timestamp inRFC3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="customMetrics" /></td>
    <td><code>array</code></td>
    <td>List of custom metrics that are used for theWEIGHTED_ROUND_ROBIN locality_lb_policy.</td>
</tr>
<tr>
    <td><CopyableCode code="customRequestHeaders" /></td>
    <td><code>array</code></td>
    <td>Headers that the load balancer adds to proxied requests. See [Creating custom headers](https://cloud.google.com/load-balancing/docs/custom-headers).</td>
</tr>
<tr>
    <td><CopyableCode code="customResponseHeaders" /></td>
    <td><code>array</code></td>
    <td>Headers that the load balancer adds to proxied responses. See [Creating custom headers](https://cloud.google.com/load-balancing/docs/custom-headers).</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>An optional description of this resource. Provide this property when you create the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="edgeSecurityPolicy" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The resource URL for the edge security policy associated with this backend service.</td>
</tr>
<tr>
    <td><CopyableCode code="enableCDN" /></td>
    <td><code>boolean</code></td>
    <td>If true, enables Cloud CDN for the backend service of a global external Application Load Balancer.</td>
</tr>
<tr>
    <td><CopyableCode code="externalManagedMigrationState" /></td>
    <td><code>string</code></td>
    <td>Specifies the canary migration state. Possible values are PREPARE, TEST_BY_PERCENTAGE, and TEST_ALL_TRAFFIC.  To begin the migration from EXTERNAL to EXTERNAL_MANAGED, the state must be changed to PREPARE. The state must be changed to TEST_ALL_TRAFFIC before the loadBalancingScheme can be changed to EXTERNAL_MANAGED. Optionally, the TEST_BY_PERCENTAGE state can be used to migrate traffic by percentage using externalManagedMigrationTestingPercentage.  Rolling back a migration requires the states to be set in reverse order. So changing the scheme from EXTERNAL_MANAGED to EXTERNAL requires the state to be set to TEST_ALL_TRAFFIC at the same time. Optionally, the TEST_BY_PERCENTAGE state can be used to migrate some traffic back to EXTERNAL or PREPARE can be used to migrate all traffic back to EXTERNAL. (PREPARE, TEST_ALL_TRAFFIC, TEST_BY_PERCENTAGE)</td>
</tr>
<tr>
    <td><CopyableCode code="externalManagedMigrationTestingPercentage" /></td>
    <td><code>number (float)</code></td>
    <td>Determines the fraction of requests that should be processed by the Global external Application Load Balancer.  The value of this field must be in the range [0, 100].  Session affinity options will slightly affect this routing behavior, for more details, see:Session Affinity.  This value can only be set if the loadBalancingScheme in the BackendService is set to EXTERNAL (when using the classic Application Load Balancer) and the migration state is TEST_BY_PERCENTAGE.</td>
</tr>
<tr>
    <td><CopyableCode code="failoverPolicy" /></td>
    <td><code>object</code></td>
    <td>Requires at least one backend instance group to be defined as a backup (failover) backend. For load balancers that have configurable failover: [Internal passthrough Network Load Balancers](https://cloud.google.com/load-balancing/docs/internal/failover-overview) and [external passthrough Network Load Balancers](https://cloud.google.com/load-balancing/docs/network/networklb-failover-overview). failoverPolicy cannot be specified with haPolicy.failoverPolicy cannot be used by global external Passthrough Network Load Balancers. (id: BackendServiceFailoverPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="fingerprint" /></td>
    <td><code>string (byte)</code></td>
    <td>Fingerprint of this resource. A hash of the contents stored in this object. This field is used in optimistic locking. This field will be ignored when inserting a BackendService. An up-to-date fingerprint must be provided in order to update the BackendService, otherwise the request will fail with error 412 conditionNotMet.  To see the latest fingerprint, make a get() request to retrieve a BackendService.</td>
</tr>
<tr>
    <td><CopyableCode code="haPolicy" /></td>
    <td><code>object</code></td>
    <td>Configures self-managed High Availability (HA) for External and Internal Protocol Forwarding.  The backends of this regional backend service must only specify zonal network endpoint groups (NEGs) of type GCE_VM_IP.  When haPolicy is set for an Internal Passthrough Network Load Balancer, the regional backend service must set the network field. All zonal NEGs must belong to the same network. However, individual NEGs can belong to different subnetworks of that network.  When haPolicy is specified, the set of attached network endpoints across all backends comprise an High Availability domain from which one endpoint is selected as the active endpoint (the leader) that receives all traffic.  haPolicy can be added only at backend service creation time. Once set up, it cannot be deleted.  Note that haPolicy is not for load balancing, and therefore cannot be specified with sessionAffinity, connectionTrackingPolicy, and failoverPolicy.  haPolicy requires customers to be responsible for tracking backend endpoint health and electing a leader among the healthy endpoints. Therefore, haPolicy cannot be specified with healthChecks. haPolicy can only be specified for External Passthrough Network Load Balancers and Internal Passthrough Network Load Balancers.haPolicy cannot be used by global external Passthrough Network Load Balancers. (id: BackendServiceHAPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="healthChecks" /></td>
    <td><code>array</code></td>
    <td>The list of URLs to the healthChecks, httpHealthChecks (legacy), or httpsHealthChecks (legacy) resource for health checking this backend service. Not all backend services support legacy health checks. See Load balancer guide. Currently, at most one health check can be specified for each backend service. Backend services with instance group or zonal NEG backends must have a health check unless haPolicy is specified. Backend services with internet or serverless NEG backends must not have a health check.  healthChecks[] cannot be specified with haPolicy.</td>
</tr>
<tr>
    <td><CopyableCode code="iap" /></td>
    <td><code>object</code></td>
    <td>The configurations for Identity-Aware Proxy on this resource. Not available for internal passthrough Network Load Balancers and external passthrough Network Load Balancers. (id: BackendServiceIAP)</td>
</tr>
<tr>
    <td><CopyableCode code="ipAddressSelectionPolicy" /></td>
    <td><code>string</code></td>
    <td>Specifies a preference for traffic sent from the proxy to the backend (or from the client to the backend for proxyless gRPC). The possible values are:        - IPV4_ONLY: Only send IPv4 traffic to the backends of the    backend service (Instance Group, Managed Instance Group, Network Endpoint    Group), regardless of traffic from the client to the proxy. Only IPv4    health checks are used to check the health of the backends. This is the    default setting.    - PREFER_IPV6: Prioritize the connection to the endpoint's    IPv6 address over its IPv4 address (provided there is a healthy IPv6    address).    - IPV6_ONLY: Only send IPv6 traffic to the backends of the    backend service (Instance Group, Managed Instance Group, Network Endpoint    Group), regardless of traffic from the client to the proxy. Only IPv6    health checks are used to check the health of the backends.    This field is applicable to either:        -  Advanced global external Application Load Balancer (load balancing    scheme EXTERNAL_MANAGED),     -  Regional external Application Load    Balancer,     -  Internal proxy Network Load Balancer (load balancing    scheme INTERNAL_MANAGED),     -  Regional internal Application Load    Balancer (load balancing scheme INTERNAL_MANAGED),     -  Traffic    Director with Envoy proxies and proxyless gRPC (load balancing scheme    INTERNAL_SELF_MANAGED). (IPV4_ONLY, IPV6_ONLY, IP_ADDRESS_SELECTION_POLICY_UNSPECIFIED, PREFER_IPV6)</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of resource. Always compute#backendService for backend services. (default: compute#backendService)</td>
</tr>
<tr>
    <td><CopyableCode code="loadBalancingScheme" /></td>
    <td><code>string</code></td>
    <td>Specifies the load balancer type. A backend service created for one type of load balancer cannot be used with another. For more information, refer to Backend services product and scheme table. (EXTERNAL, EXTERNAL_MANAGED, INTERNAL, INTERNAL_MANAGED, INTERNAL_SELF_MANAGED, INVALID_LOAD_BALANCING_SCHEME)</td>
</tr>
<tr>
    <td><CopyableCode code="localityLbPolicies" /></td>
    <td><code>array</code></td>
    <td>A list of locality load-balancing policies to be used in order of preference. When you use localityLbPolicies, you must set at least one value for either the localityLbPolicies[].policy or the localityLbPolicies[].customPolicy field. localityLbPolicies overrides any value set in the localityLbPolicy field.  For an example of how to use this field, seeDefine a list of preferred policies.  Caution: This field and its children are intended for use in a service mesh that includes gRPC clients only. Envoy proxies can't use backend services that have this configuration.</td>
</tr>
<tr>
    <td><CopyableCode code="localityLbPolicy" /></td>
    <td><code>string</code></td>
    <td>The load balancing algorithm used within the scope of the locality. The possible values are:        - ROUND_ROBIN: This is a simple policy in which each healthy    backend is selected in round robin order. This is the default.    - LEAST_REQUEST: An O(1) algorithm which    selects two random healthy hosts and picks the host which has fewer active    requests.    - RING_HASH: The ring/modulo hash load balancer implements    consistent hashing to backends. The algorithm has the property that the    addition/removal of a host from a set of N hosts only affects 1/N of the    requests.    - RANDOM: The load balancer selects a random healthy    host.    - ORIGINAL_DESTINATION: Backend host is selected    based on the client connection metadata, i.e., connections are opened to    the same address as the destination address of the incoming connection    before the connection was redirected to the load balancer.    - MAGLEV: used as a drop in replacement for the ring hash    load balancer. Maglev is not as stable as ring hash but has faster table    lookup build times and host selection times. For more information about    Maglev, see Maglev:    A Fast and Reliable Software Network Load Balancer.    - WEIGHTED_ROUND_ROBIN: Per-endpoint Weighted Round Robin    Load Balancing using weights computed from Backend reported Custom Metrics.    If set, the Backend Service responses are expected to contain non-standard    HTTP response header field Endpoint-Load-Metrics. The reported    metrics to use for computing the weights are specified via thecustomMetrics field.    - WEIGHTED_MAGLEV: Per-endpoint weighted load balancing via    health check reported weights. If set, the backend service must configure    an HTTP-based Health Check, and health check replies are expected to    contain the non-standard HTTP response header fieldX-Load-Balancing-Endpoint-Weight to specify the per-endpoint    weights. If set, load balancing is weighted based on the per-endpoint    weights reported in the last processed health check replies, as long as    every instance either reported a valid weight or had UNAVAILABLE_WEIGHT.    Otherwise, load balancing remains equal-weight.    This field is applicable to either:        - A regional backend service with the service protocol set to HTTP,    HTTPS, HTTP2 or H2C, and load_balancing_scheme set to    INTERNAL_MANAGED.     - A global backend service with the    load_balancing_scheme set to INTERNAL_SELF_MANAGED, INTERNAL_MANAGED, or    EXTERNAL_MANAGED.    If sessionAffinity is not configured—that is, if session affinity remains at the default value of NONE—then the default value for localityLbPolicy is ROUND_ROBIN. If session affinity is set to a value other than NONE, then the default value for localityLbPolicy isMAGLEV.  Only ROUND_ROBIN and RING_HASH are supported when the backend service is referenced by a URL map that is bound to target gRPC proxy that has validateForProxyless field set to true.  localityLbPolicy cannot be specified with haPolicy. (INVALID_LB_POLICY, LEAST_REQUEST, MAGLEV, ORIGINAL_DESTINATION, RANDOM, RING_HASH, ROUND_ROBIN, WEIGHTED_GCP_RENDEZVOUS, WEIGHTED_MAGLEV, WEIGHTED_ROUND_ROBIN)</td>
</tr>
<tr>
    <td><CopyableCode code="logConfig" /></td>
    <td><code>object</code></td>
    <td>This field denotes the logging options for the load balancer traffic served by this backend service. If logging is enabled, logs will be exported to Stackdriver. (id: BackendServiceLogConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="maxStreamDuration" /></td>
    <td><code>object</code></td>
    <td>Specifies the default maximum duration (timeout) for streams to this service. Duration is computed from the beginning of the stream until the response has been completely processed, including all retries. A stream that does not complete in this duration is closed.  If not specified, there will be no timeout limit, i.e. the maximum duration is infinite.  This value can be overridden in the PathMatcher configuration of the UrlMap that references this backend service.  This field is only allowed when the loadBalancingScheme of the backend service is INTERNAL_SELF_MANAGED. (id: Duration)</td>
</tr>
<tr>
    <td><CopyableCode code="metadatas" /></td>
    <td><code>object</code></td>
    <td>Deployment metadata associated with the resource to be set by a GKE hub controller and read by the backend RCTH</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>The URL of the network to which this backend service belongs.  This field must be set for Internal Passthrough Network Load Balancers when the haPolicy is enabled, and for External Passthrough Network Load Balancers when the haPolicy fastIpMove is enabled.  This field can only be specified when the load balancing scheme is set toINTERNAL, or when the load balancing scheme is set toEXTERNAL and haPolicy fastIpMove is enabled.</td>
</tr>
<tr>
    <td><CopyableCode code="networkPassThroughLbTrafficPolicy" /></td>
    <td><code>object</code></td>
    <td>Configures traffic steering properties of internal passthrough Network Load Balancers.  networkPassThroughLbTrafficPolicy cannot be specified with haPolicy. (id: BackendServiceNetworkPassThroughLbTrafficPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="orchestrationInfo" /></td>
    <td><code>object</code></td>
    <td>Information about the resource or system that manages the backend service. (id: BackendServiceOrchestrationInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="outlierDetection" /></td>
    <td><code>object</code></td>
    <td>Settings controlling the ejection of unhealthy backend endpoints from the load balancing pool of each individual proxy instance that processes the traffic for the given backend service. If not set, this feature is considered disabled.  Results of the outlier detection algorithm (ejection of endpoints from the load balancing pool and returning them back to the pool) are executed independently by each proxy instance of the load balancer. In most cases, more than one proxy instance handles the traffic received by a backend service. Thus, it is possible that an unhealthy endpoint is detected and ejected by only some of the proxies, and while this happens, other proxies may continue to send requests to the same unhealthy endpoint until they detect and eject the unhealthy endpoint.  Applicable backend endpoints can be:        - VM instances in an Instance Group    - Endpoints in a Zonal NEG (GCE_VM_IP, GCE_VM_IP_PORT)    - Endpoints in a Hybrid Connectivity NEG (NON_GCP_PRIVATE_IP_PORT)    - Serverless NEGs, that resolve to Cloud Run, App Engine, or Cloud    Functions Services     - Private Service Connect NEGs, that resolve to    Google-managed regional API endpoints or managed services published using    Private Service Connect    Applicable backend service types can be:        - A global backend service with the loadBalancingScheme set to    INTERNAL_SELF_MANAGED or EXTERNAL_MANAGED.     - A regional backend    service with the service protocol set to HTTP, HTTPS, HTTP2 or H2C, and    loadBalancingScheme set to INTERNAL_MANAGED or EXTERNAL_MANAGED. Not    supported for Serverless NEGs.    Not supported when the backend service is referenced by a URL map that is bound to target gRPC proxy that has validateForProxyless field set to true. (id: OutlierDetection)</td>
</tr>
<tr>
    <td><CopyableCode code="params" /></td>
    <td><code>object</code></td>
    <td>Input only. [Input Only] Additional params passed with the request, but not persisted as part of resource payload. (id: BackendServiceParams)</td>
</tr>
<tr>
    <td><CopyableCode code="port" /></td>
    <td><code>integer (int32)</code></td>
    <td>Deprecated in favor of portName. The TCP port to connect on the backend. The default value is 80. For internal passthrough Network Load Balancers and external passthrough Network Load Balancers, omit port.</td>
</tr>
<tr>
    <td><CopyableCode code="portName" /></td>
    <td><code>string</code></td>
    <td>A named port on a backend instance group representing the port for communication to the backend VMs in that group. The named port must be [defined on each backend instance group](https://cloud.google.com/load-balancing/docs/backend-service#named_ports). This parameter has no meaning if the backends are NEGs. For internal passthrough Network Load Balancers and external passthrough Network Load Balancers, omit port_name.</td>
</tr>
<tr>
    <td><CopyableCode code="protocol" /></td>
    <td><code>string</code></td>
    <td>The protocol this BackendService uses to communicate with backends.  Possible values are HTTP, HTTPS, HTTP2, H2C, TCP, SSL, UDP, GRPC, or UNSPECIFIED, depending on the chosen load balancer or Traffic Director configuration. Refer to  Load balancing features for more information.  Must be set to GRPC when the backend service is referenced by a URL map that is bound to target gRPC proxy. (GRPC, H2C, HTTP, HTTP2, HTTPS, SSL, TCP, UDP, UNSPECIFIED)</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] URL of the region where the regional backend service resides. This field is not applicable to global backend services. You must specify this field as part of the HTTP request URL. It is not settable as a field in the request body.</td>
</tr>
<tr>
    <td><CopyableCode code="securityPolicy" /></td>
    <td><code>string</code></td>
    <td>[Output Only] The resource URL for the security policy associated with this backend service.</td>
</tr>
<tr>
    <td><CopyableCode code="securitySettings" /></td>
    <td><code>object</code></td>
    <td>This field specifies the security settings that apply to this backend service. This field is applicable to a global backend service with the load_balancing_scheme set to INTERNAL_SELF_MANAGED. (id: SecuritySettings)</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceBindings" /></td>
    <td><code>array</code></td>
    <td>URLs of networkservices.ServiceBinding resources.  Can only be set if load balancing scheme is INTERNAL_SELF_MANAGED. If set, lists of backends and health checks must be both empty.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceLbPolicy" /></td>
    <td><code>string</code></td>
    <td>URL to networkservices.ServiceLbPolicy resource.  Can only be set if load balancing scheme is EXTERNAL_MANAGED, INTERNAL_MANAGED or INTERNAL_SELF_MANAGED for a global backend service, and EXTERNAL_MANAGED or INTERNAL_MANAGED for a regional backend service. For a global backend service, the service lb policy must be global. For a regional backend service, the service lb policy must be regional and in the same region.</td>
</tr>
<tr>
    <td><CopyableCode code="sessionAffinity" /></td>
    <td><code>string</code></td>
    <td>Type of session affinity to use. The default is NONE.  Only NONE and HEADER_FIELD are supported when the backend service is referenced by a URL map that is bound to target gRPC proxy that has validateForProxyless field set to true.  For more details, see: [Session Affinity](https://cloud.google.com/load-balancing/docs/backend-service#session_affinity).  sessionAffinity cannot be specified with haPolicy. (CLIENT_IP, CLIENT_IP_NO_DESTINATION, CLIENT_IP_PORT_PROTO, CLIENT_IP_PROTO, GENERATED_COOKIE, HEADER_FIELD, HTTP_COOKIE, NONE, STRONG_COOKIE_AFFINITY)</td>
</tr>
<tr>
    <td><CopyableCode code="strongSessionAffinityCookie" /></td>
    <td><code>object</code></td>
    <td>Describes the HTTP cookie used for stateful session affinity. This field is applicable and required if the sessionAffinity is set toSTRONG_COOKIE_AFFINITY. (id: BackendServiceHttpCookie)</td>
</tr>
<tr>
    <td><CopyableCode code="subsetting" /></td>
    <td><code>object</code></td>
    <td>subsetting cannot be specified with haPolicy. (id: Subsetting)</td>
</tr>
<tr>
    <td><CopyableCode code="timeoutSec" /></td>
    <td><code>integer (int32)</code></td>
    <td>The backend service timeout has a different meaning depending on the type of load balancer. For more information see, Backend service settings. The default is 30 seconds. The full range of timeout values allowed goes from 1 through 2,147,483,647 seconds.  This value can be overridden in the PathMatcher configuration of the UrlMap that references this backend service.  Not supported when the backend service is referenced by a URL map that is bound to target gRPC proxy that has validateForProxyless field set to true. Instead, use maxStreamDuration.</td>
</tr>
<tr>
    <td><CopyableCode code="tlsSettings" /></td>
    <td><code>object</code></td>
    <td>Configuration for Backend Authenticated TLS and mTLS. May only be specified when the backend protocol is SSL, HTTPS or HTTP2. (id: BackendServiceTlsSettings)</td>
</tr>
<tr>
    <td><CopyableCode code="usedBy" /></td>
    <td><code>array</code></td>
    <td>Output only. [Output Only] List of resources referencing given backend service.</td>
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
    <td><a href="#region_backend_services_get"><CopyableCode code="region_backend_services_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-backend_service"><code>backend_service</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Returns the specified regional BackendService resource.</td>
</tr>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-backend_service"><code>backend_service</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Returns the specified BackendService resource.</td>
</tr>
<tr>
    <td><a href="#region_backend_services_list"><CopyableCode code="region_backend_services_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a></td>
    <td>Retrieves the list of regional BackendService resources available to the<br />specified project in the given region.</td>
</tr>
<tr>
    <td><a href="#aggregated_list"><CopyableCode code="aggregated_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-include_all_scopes"><code>include_all_scopes</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a>, <a href="#parameter-service_project_number"><code>service_project_number</code></a></td>
    <td>Retrieves the list of all BackendService resources, regional and global,<br />available to the specified project.<br /><br />To prevent failure, it is recommended that you set the<br />`returnPartialSuccess` parameter to `true`.</td>
</tr>
<tr>
    <td><a href="#region_backend_services_insert"><CopyableCode code="region_backend_services_insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a regional BackendService resource in the specified project using<br />the data included in the request. For more information, see<br />Backend services overview.</td>
</tr>
<tr>
    <td><a href="#insert"><CopyableCode code="insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a BackendService resource in the specified project using<br />the data included in the request. For more information, see<br />Backend services overview.</td>
</tr>
<tr>
    <td><a href="#region_backend_services_patch"><CopyableCode code="region_backend_services_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-backend_service"><code>backend_service</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Updates the specified regional BackendService resource with the data<br />included in the request. For more information, see <br />Understanding backend services This method<br />supports PATCH semantics and uses the JSON merge<br />patch format and processing rules.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-backend_service"><code>backend_service</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Patches the specified BackendService resource with the data included in the<br />request. For more information, see <br />Backend services overview. This method<br />supports PATCH semantics and uses the JSON merge<br />patch format and processing rules.</td>
</tr>
<tr>
    <td><a href="#region_backend_services_update"><CopyableCode code="region_backend_services_update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-backend_service"><code>backend_service</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Updates the specified regional BackendService resource with the data<br />included in the request. For more information,<br />see <br />Backend services overview.</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-backend_service"><code>backend_service</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Updates the specified BackendService resource with the data included in the<br />request. For more information, seeBackend<br />services overview.</td>
</tr>
<tr>
    <td><a href="#region_backend_services_delete"><CopyableCode code="region_backend_services_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-backend_service"><code>backend_service</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes the specified regional BackendService resource.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-backend_service"><code>backend_service</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes the specified BackendService resource.</td>
</tr>
<tr>
    <td><a href="#add_signed_url_key"><CopyableCode code="add_signed_url_key" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-backendService"><code>backendService</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-requestId"><code>requestId</code></a></td>
    <td>Adds a key for validating requests with signed URLs for this backend<br />service.</td>
</tr>
<tr>
    <td><a href="#delete_signed_url_key"><CopyableCode code="delete_signed_url_key" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-backendService"><code>backendService</code></a>, <a href="#parameter-keyName"><code>keyName</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-requestId"><code>requestId</code></a></td>
    <td>Deletes a key for validating requests with signed URLs for this backend<br />service.</td>
</tr>
<tr>
    <td><a href="#get_effective_security_policies"><CopyableCode code="get_effective_security_policies" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-backendService"><code>backendService</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Returns effective security policies applied to this backend service.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-maxResults"><code>maxResults</code></a>, <a href="#parameter-orderBy"><code>orderBy</code></a>, <a href="#parameter-pageToken"><code>pageToken</code></a>, <a href="#parameter-returnPartialSuccess"><code>returnPartialSuccess</code></a></td>
    <td>Retrieves the list of BackendService resources available to the specified<br />project.</td>
</tr>
<tr>
    <td><a href="#region_backend_services_set_security_policy"><CopyableCode code="region_backend_services_set_security_policy" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-backendService"><code>backendService</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-requestId"><code>requestId</code></a></td>
    <td>Sets the Google Cloud Armor security policy for the specified backend<br />service. For more information, seeGoogle<br />Cloud Armor Overview</td>
</tr>
<tr>
    <td><a href="#set_edge_security_policy"><CopyableCode code="set_edge_security_policy" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-backendService"><code>backendService</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-requestId"><code>requestId</code></a></td>
    <td>Sets the edge security policy for the specified backend service.</td>
</tr>
<tr>
    <td><a href="#set_security_policy"><CopyableCode code="set_security_policy" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-backendService"><code>backendService</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-requestId"><code>requestId</code></a></td>
    <td>Sets the Google Cloud Armor security policy for the specified backend<br />service. For more information, seeGoogle<br />Cloud Armor Overview</td>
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
<tr id="parameter-backendService">
    <td><CopyableCode code="backendService" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-backend_service">
    <td><CopyableCode code="backend_service" /></td>
    <td><code>string</code></td>
    <td> (wire: backendService)</td>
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
    defaultValue="region_backend_services_get"
    values={[
        { label: 'region_backend_services_get', value: 'region_backend_services_get' },
        { label: 'get', value: 'get' },
        { label: 'region_backend_services_list', value: 'region_backend_services_list' },
        { label: 'aggregated_list', value: 'aggregated_list' }
    ]}
>
<TabItem value="region_backend_services_get">

Returns the specified regional BackendService resource.

```sql
SELECT
id,
name,
affinityCookieTtlSec,
backends,
cdnPolicy,
circuitBreakers,
compressionMode,
connectionDraining,
connectionTrackingPolicy,
consistentHash,
creationTimestamp,
customMetrics,
customRequestHeaders,
customResponseHeaders,
description,
edgeSecurityPolicy,
enableCDN,
externalManagedMigrationState,
externalManagedMigrationTestingPercentage,
failoverPolicy,
fingerprint,
haPolicy,
healthChecks,
iap,
ipAddressSelectionPolicy,
kind,
loadBalancingScheme,
localityLbPolicies,
localityLbPolicy,
logConfig,
maxStreamDuration,
metadatas,
network,
networkPassThroughLbTrafficPolicy,
orchestrationInfo,
outlierDetection,
params,
port,
portName,
protocol,
region,
securityPolicy,
securitySettings,
selfLink,
serviceBindings,
serviceLbPolicy,
sessionAffinity,
strongSessionAffinityCookie,
subsetting,
timeoutSec,
tlsSettings,
usedBy
FROM google.compute.backend_services
WHERE region = '{{ region }}' -- required
AND backend_service = '{{ backend_service }}' -- required
AND project = '{{ project }}' -- required
;
```
</TabItem>
<TabItem value="get">

Returns the specified BackendService resource.

```sql
SELECT
id,
name,
affinityCookieTtlSec,
backends,
cdnPolicy,
circuitBreakers,
compressionMode,
connectionDraining,
connectionTrackingPolicy,
consistentHash,
creationTimestamp,
customMetrics,
customRequestHeaders,
customResponseHeaders,
description,
edgeSecurityPolicy,
enableCDN,
externalManagedMigrationState,
externalManagedMigrationTestingPercentage,
failoverPolicy,
fingerprint,
haPolicy,
healthChecks,
iap,
ipAddressSelectionPolicy,
kind,
loadBalancingScheme,
localityLbPolicies,
localityLbPolicy,
logConfig,
maxStreamDuration,
metadatas,
network,
networkPassThroughLbTrafficPolicy,
orchestrationInfo,
outlierDetection,
params,
port,
portName,
protocol,
region,
securityPolicy,
securitySettings,
selfLink,
serviceBindings,
serviceLbPolicy,
sessionAffinity,
strongSessionAffinityCookie,
subsetting,
timeoutSec,
tlsSettings,
usedBy
FROM google.compute.backend_services
WHERE backend_service = '{{ backend_service }}' -- required
AND project = '{{ project }}' -- required
;
```
</TabItem>
<TabItem value="region_backend_services_list">

Retrieves the list of regional BackendService resources available to the<br />specified project in the given region.

```sql
SELECT
id,
items,
kind,
nextPageToken,
selfLink,
warning
FROM google.compute.backend_services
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

Retrieves the list of all BackendService resources, regional and global,<br />available to the specified project.<br /><br />To prevent failure, it is recommended that you set the<br />`returnPartialSuccess` parameter to `true`.

```sql
SELECT
id,
name,
affinityCookieTtlSec,
backends,
cdnPolicy,
circuitBreakers,
compressionMode,
connectionDraining,
connectionTrackingPolicy,
consistentHash,
creationTimestamp,
customMetrics,
customRequestHeaders,
customResponseHeaders,
description,
edgeSecurityPolicy,
enableCDN,
externalManagedMigrationState,
externalManagedMigrationTestingPercentage,
failoverPolicy,
fingerprint,
haPolicy,
healthChecks,
iap,
ipAddressSelectionPolicy,
kind,
loadBalancingScheme,
localityLbPolicies,
localityLbPolicy,
logConfig,
maxStreamDuration,
metadatas,
network,
networkPassThroughLbTrafficPolicy,
orchestrationInfo,
outlierDetection,
params,
port,
portName,
protocol,
region,
securityPolicy,
securitySettings,
selfLink,
serviceBindings,
serviceLbPolicy,
sessionAffinity,
strongSessionAffinityCookie,
subsetting,
timeoutSec,
tlsSettings,
usedBy
FROM google.compute.backend_services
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
    defaultValue="region_backend_services_insert"
    values={[
        { label: 'region_backend_services_insert', value: 'region_backend_services_insert' },
        { label: 'insert', value: 'insert' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="region_backend_services_insert">

Creates a regional BackendService resource in the specified project using<br />the data included in the request. For more information, see<br />Backend services overview.

```sql
INSERT INTO google.compute.backend_services (
data__affinityCookieTtlSec,
data__backends,
data__cdnPolicy,
data__circuitBreakers,
data__compressionMode,
data__connectionDraining,
data__connectionTrackingPolicy,
data__consistentHash,
data__customMetrics,
data__customRequestHeaders,
data__customResponseHeaders,
data__description,
data__edgeSecurityPolicy,
data__enableCDN,
data__externalManagedMigrationState,
data__externalManagedMigrationTestingPercentage,
data__failoverPolicy,
data__fingerprint,
data__haPolicy,
data__healthChecks,
data__iap,
data__id,
data__ipAddressSelectionPolicy,
data__loadBalancingScheme,
data__localityLbPolicies,
data__localityLbPolicy,
data__logConfig,
data__maxStreamDuration,
data__metadatas,
data__name,
data__network,
data__networkPassThroughLbTrafficPolicy,
data__orchestrationInfo,
data__outlierDetection,
data__params,
data__port,
data__portName,
data__protocol,
data__securityPolicy,
data__securitySettings,
data__selfLink,
data__serviceBindings,
data__serviceLbPolicy,
data__sessionAffinity,
data__strongSessionAffinityCookie,
data__subsetting,
data__timeoutSec,
data__tlsSettings,
region,
project,
request_id
)
SELECT 
{{ affinityCookieTtlSec }},
'{{ backends }}',
'{{ cdnPolicy }}',
'{{ circuitBreakers }}',
'{{ compressionMode }}',
'{{ connectionDraining }}',
'{{ connectionTrackingPolicy }}',
'{{ consistentHash }}',
'{{ customMetrics }}',
'{{ customRequestHeaders }}',
'{{ customResponseHeaders }}',
'{{ description }}',
'{{ edgeSecurityPolicy }}',
{{ enableCDN }},
'{{ externalManagedMigrationState }}',
{{ externalManagedMigrationTestingPercentage }},
'{{ failoverPolicy }}',
'{{ fingerprint }}',
'{{ haPolicy }}',
'{{ healthChecks }}',
'{{ iap }}',
'{{ id }}',
'{{ ipAddressSelectionPolicy }}',
'{{ loadBalancingScheme }}',
'{{ localityLbPolicies }}',
'{{ localityLbPolicy }}',
'{{ logConfig }}',
'{{ maxStreamDuration }}',
'{{ metadatas }}',
'{{ name }}',
'{{ network }}',
'{{ networkPassThroughLbTrafficPolicy }}',
'{{ orchestrationInfo }}',
'{{ outlierDetection }}',
'{{ params }}',
{{ port }},
'{{ portName }}',
'{{ protocol }}',
'{{ securityPolicy }}',
'{{ securitySettings }}',
'{{ selfLink }}',
'{{ serviceBindings }}',
'{{ serviceLbPolicy }}',
'{{ sessionAffinity }}',
'{{ strongSessionAffinityCookie }}',
'{{ subsetting }}',
{{ timeoutSec }},
'{{ tlsSettings }}',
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

Creates a BackendService resource in the specified project using<br />the data included in the request. For more information, see<br />Backend services overview.

```sql
INSERT INTO google.compute.backend_services (
data__affinityCookieTtlSec,
data__backends,
data__cdnPolicy,
data__circuitBreakers,
data__compressionMode,
data__connectionDraining,
data__connectionTrackingPolicy,
data__consistentHash,
data__customMetrics,
data__customRequestHeaders,
data__customResponseHeaders,
data__description,
data__edgeSecurityPolicy,
data__enableCDN,
data__externalManagedMigrationState,
data__externalManagedMigrationTestingPercentage,
data__failoverPolicy,
data__fingerprint,
data__haPolicy,
data__healthChecks,
data__iap,
data__id,
data__ipAddressSelectionPolicy,
data__loadBalancingScheme,
data__localityLbPolicies,
data__localityLbPolicy,
data__logConfig,
data__maxStreamDuration,
data__metadatas,
data__name,
data__network,
data__networkPassThroughLbTrafficPolicy,
data__orchestrationInfo,
data__outlierDetection,
data__params,
data__port,
data__portName,
data__protocol,
data__securityPolicy,
data__securitySettings,
data__selfLink,
data__serviceBindings,
data__serviceLbPolicy,
data__sessionAffinity,
data__strongSessionAffinityCookie,
data__subsetting,
data__timeoutSec,
data__tlsSettings,
project,
request_id
)
SELECT 
{{ affinityCookieTtlSec }},
'{{ backends }}',
'{{ cdnPolicy }}',
'{{ circuitBreakers }}',
'{{ compressionMode }}',
'{{ connectionDraining }}',
'{{ connectionTrackingPolicy }}',
'{{ consistentHash }}',
'{{ customMetrics }}',
'{{ customRequestHeaders }}',
'{{ customResponseHeaders }}',
'{{ description }}',
'{{ edgeSecurityPolicy }}',
{{ enableCDN }},
'{{ externalManagedMigrationState }}',
{{ externalManagedMigrationTestingPercentage }},
'{{ failoverPolicy }}',
'{{ fingerprint }}',
'{{ haPolicy }}',
'{{ healthChecks }}',
'{{ iap }}',
'{{ id }}',
'{{ ipAddressSelectionPolicy }}',
'{{ loadBalancingScheme }}',
'{{ localityLbPolicies }}',
'{{ localityLbPolicy }}',
'{{ logConfig }}',
'{{ maxStreamDuration }}',
'{{ metadatas }}',
'{{ name }}',
'{{ network }}',
'{{ networkPassThroughLbTrafficPolicy }}',
'{{ orchestrationInfo }}',
'{{ outlierDetection }}',
'{{ params }}',
{{ port }},
'{{ portName }}',
'{{ protocol }}',
'{{ securityPolicy }}',
'{{ securitySettings }}',
'{{ selfLink }}',
'{{ serviceBindings }}',
'{{ serviceLbPolicy }}',
'{{ sessionAffinity }}',
'{{ strongSessionAffinityCookie }}',
'{{ subsetting }}',
{{ timeoutSec }},
'{{ tlsSettings }}',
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
- name: backend_services
  props:
    - name: region
      value: "{{ region }}"
      description: Required parameter for the backend_services resource.
    - name: project
      value: "{{ project }}"
      description: Required parameter for the backend_services resource.
    - name: affinityCookieTtlSec
      value: {{ affinityCookieTtlSec }}
      description: |
        Lifetime of cookies in seconds. This setting is applicable to Application
        Load Balancers and Traffic Director and requires
        GENERATED_COOKIE or HTTP_COOKIE session affinity.
        If set to 0, the cookie is non-persistent and lasts only until
        the end of the browser session (or equivalent). The maximum allowed value
        is two weeks (1,209,600).
        Not supported when the backend service is referenced by a URL map that is
        bound to target gRPC proxy that has validateForProxyless field set to true.
    - name: backends
      description: |
        The list of backends that serve this BackendService.
      value:
        - balancingMode: "{{ balancingMode }}"
          capacityScaler: {{ capacityScaler }}
          customMetrics: "{{ customMetrics }}"
          description: "{{ description }}"
          failover: {{ failover }}
          group: "{{ group }}"
          maxConnections: {{ maxConnections }}
          maxConnectionsPerEndpoint: {{ maxConnectionsPerEndpoint }}
          maxConnectionsPerInstance: {{ maxConnectionsPerInstance }}
          maxInFlightRequests: {{ maxInFlightRequests }}
          maxInFlightRequestsPerEndpoint: {{ maxInFlightRequestsPerEndpoint }}
          maxInFlightRequestsPerInstance: {{ maxInFlightRequestsPerInstance }}
          maxRate: {{ maxRate }}
          maxRatePerEndpoint: {{ maxRatePerEndpoint }}
          maxRatePerInstance: {{ maxRatePerInstance }}
          maxUtilization: {{ maxUtilization }}
          orchestrationInfo:
            resourceUri: "{{ resourceUri }}"
          preference: "{{ preference }}"
          trafficDuration: "{{ trafficDuration }}"
    - name: cdnPolicy
      description: |
        Cloud CDN configuration for this BackendService. Only available for
        specified load balancer types.
      value:
        bypassCacheOnRequestHeaders:
          - headerName: "{{ headerName }}"
        cacheKeyPolicy:
          includeHost: {{ includeHost }}
          includeHttpHeaders:
            - "{{ includeHttpHeaders }}"
          includeNamedCookies:
            - "{{ includeNamedCookies }}"
          includeProtocol: {{ includeProtocol }}
          includeQueryString: {{ includeQueryString }}
          queryStringBlacklist:
            - "{{ queryStringBlacklist }}"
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
    - name: circuitBreakers
      description: |
        Settings controlling the volume of requests, connections and retries to this
        backend service.
      value:
        maxConnections: {{ maxConnections }}
        maxPendingRequests: {{ maxPendingRequests }}
        maxRequests: {{ maxRequests }}
        maxRequestsPerConnection: {{ maxRequestsPerConnection }}
        maxRetries: {{ maxRetries }}
    - name: compressionMode
      value: "{{ compressionMode }}"
      description: |
        Compress text responses using Brotli or gzip compression, based on
        the client's Accept-Encoding header.
      valid_values: ['AUTOMATIC', 'DISABLED']
    - name: connectionDraining
      description: |
        connectionDraining cannot be specified with haPolicy.
      value:
        drainingTimeoutSec: {{ drainingTimeoutSec }}
    - name: connectionTrackingPolicy
      description: |
        Connection Tracking configuration for this BackendService. Connection
        tracking policy settings are only available for external passthrough
        Network Load Balancers and internal passthrough Network Load Balancers.
        connectionTrackingPolicy cannot be specified with haPolicy.
      value:
        connectionPersistenceOnUnhealthyBackends: "{{ connectionPersistenceOnUnhealthyBackends }}"
        enableStrongAffinity: {{ enableStrongAffinity }}
        idleTimeoutSec: {{ idleTimeoutSec }}
        trackingMode: "{{ trackingMode }}"
    - name: consistentHash
      description: |
        Consistent Hash-based load balancing can be used to provide soft session
        affinity based on HTTP headers, cookies or other properties. This load
        balancing policy is applicable only for HTTP connections. The affinity to a
        particular destination host will be lost when one or more hosts are
        added/removed from the destination service. This field specifies parameters
        that control consistent hashing. This field is only applicable whenlocalityLbPolicy is set to MAGLEV orRING_HASH.
        This field is applicable to either:
        - A regional backend service with the service protocol set to HTTP,
        HTTPS, HTTP2 or H2C, and load_balancing_scheme set to
        INTERNAL_MANAGED.
        - A global backend service with the
        load_balancing_scheme set to INTERNAL_SELF_MANAGED.
      value:
        httpCookie:
          name: "{{ name }}"
          path: "{{ path }}"
          ttl:
            nanos: {{ nanos }}
            seconds: "{{ seconds }}"
        httpHeaderName: "{{ httpHeaderName }}"
        minimumRingSize: "{{ minimumRingSize }}"
    - name: customMetrics
      description: |
        List of custom metrics that are used for theWEIGHTED_ROUND_ROBIN locality_lb_policy.
      value:
        - dryRun: {{ dryRun }}
          name: "{{ name }}"
    - name: customRequestHeaders
      value:
        - "{{ customRequestHeaders }}"
      description: |
        Headers that the load balancer adds to proxied requests. See [Creating
        custom
        headers](https://cloud.google.com/load-balancing/docs/custom-headers).
    - name: customResponseHeaders
      value:
        - "{{ customResponseHeaders }}"
      description: |
        Headers that the load balancer adds to proxied responses. See [Creating
        custom
        headers](https://cloud.google.com/load-balancing/docs/custom-headers).
    - name: description
      value: "{{ description }}"
      description: |
        An optional description of this resource. Provide this property when you
        create the resource.
    - name: edgeSecurityPolicy
      value: "{{ edgeSecurityPolicy }}"
      description: |
        [Output Only] The resource URL for the edge security policy associated with
        this backend service.
    - name: enableCDN
      value: {{ enableCDN }}
      description: |
        If true, enables Cloud CDN for the backend service of a
        global external Application Load Balancer.
    - name: externalManagedMigrationState
      value: "{{ externalManagedMigrationState }}"
      description: |
        Specifies the canary migration state. Possible values are PREPARE,
        TEST_BY_PERCENTAGE, and TEST_ALL_TRAFFIC.
        To begin the migration from EXTERNAL to EXTERNAL_MANAGED, the state must be
        changed to PREPARE. The state must be changed to TEST_ALL_TRAFFIC before
        the loadBalancingScheme can be changed to EXTERNAL_MANAGED. Optionally, the
        TEST_BY_PERCENTAGE state can be used to migrate traffic by percentage using
        externalManagedMigrationTestingPercentage.
        Rolling back a migration requires the states to be set in reverse order. So
        changing the scheme from EXTERNAL_MANAGED to EXTERNAL requires the state to
        be set to TEST_ALL_TRAFFIC at the same time. Optionally, the
        TEST_BY_PERCENTAGE state can be used to migrate some traffic back to
        EXTERNAL or PREPARE can be used to migrate all traffic back to EXTERNAL.
      valid_values: ['PREPARE', 'TEST_ALL_TRAFFIC', 'TEST_BY_PERCENTAGE']
    - name: externalManagedMigrationTestingPercentage
      value: {{ externalManagedMigrationTestingPercentage }}
      description: |
        Determines the fraction of requests that should be processed by the Global
        external Application Load Balancer.
        The value of this field must be in the range [0, 100].
        Session affinity options will slightly affect this routing behavior, for
        more details, see:Session
        Affinity.
        This value can only be set if the loadBalancingScheme in the BackendService
        is set to EXTERNAL (when using the classic Application Load Balancer) and
        the migration state is TEST_BY_PERCENTAGE.
    - name: failoverPolicy
      description: |
        Requires at least one backend instance group to be defined
        as a backup (failover) backend.
        For load balancers that have configurable failover:
        [Internal passthrough Network Load
        Balancers](https://cloud.google.com/load-balancing/docs/internal/failover-overview)
        and [external passthrough Network Load
        Balancers](https://cloud.google.com/load-balancing/docs/network/networklb-failover-overview).
        failoverPolicy cannot be specified with haPolicy.failoverPolicy cannot be used by global external Passthrough
        Network Load Balancers.
      value:
        disableConnectionDrainOnFailover: {{ disableConnectionDrainOnFailover }}
        dropTrafficIfUnhealthy: {{ dropTrafficIfUnhealthy }}
        failoverRatio: {{ failoverRatio }}
    - name: fingerprint
      value: "{{ fingerprint }}"
      description: |
        Fingerprint of this resource. A hash of the contents stored in this object.
        This field is used in optimistic locking. This field will be ignored when
        inserting a BackendService. An up-to-date fingerprint must be provided in
        order to update the BackendService, otherwise the request will
        fail with error 412 conditionNotMet.
        To see the latest fingerprint, make a get() request to
        retrieve a BackendService.
    - name: haPolicy
      description: |
        Configures self-managed High Availability (HA) for External and Internal
        Protocol Forwarding.
        The backends of this regional backend service must only specify zonal
        network endpoint groups (NEGs) of type GCE_VM_IP.
        When haPolicy is set for an Internal Passthrough Network Load Balancer, the
        regional backend service must set the network field. All zonal NEGs must
        belong to the same network. However, individual NEGs can
        belong to different subnetworks of that network.
        When haPolicy is specified, the set of attached network endpoints across
        all backends comprise an High Availability domain from which one endpoint
        is selected as the active endpoint (the leader) that receives all
        traffic.
        haPolicy can be added only at backend service creation time. Once set up,
        it cannot be deleted.
        Note that haPolicy is not for load balancing, and therefore cannot be
        specified with sessionAffinity, connectionTrackingPolicy, and
        failoverPolicy.
        haPolicy requires customers to be responsible for tracking backend
        endpoint health and electing a leader among the healthy endpoints.
        Therefore, haPolicy cannot be specified with healthChecks.
        haPolicy can only be specified for External Passthrough
        Network Load Balancers and Internal Passthrough Network Load Balancers.haPolicy cannot be used by global external Passthrough Network
        Load Balancers.
      value:
        fastIPMove: "{{ fastIPMove }}"
        leader:
          backendGroup: "{{ backendGroup }}"
          networkEndpoint:
            instance: "{{ instance }}"
    - name: healthChecks
      value:
        - "{{ healthChecks }}"
      description: |
        The list of URLs to the healthChecks, httpHealthChecks (legacy), or
        httpsHealthChecks (legacy) resource for health checking this backend
        service. Not all backend services support legacy health checks. See
        Load balancer guide. Currently, at most one health check can be
        specified for each backend service. Backend services with
        instance group or zonal NEG backends must have a health check unless
        haPolicy is specified. Backend services with internet or serverless NEG
        backends must not have a health check.
        healthChecks[] cannot be specified with haPolicy.
    - name: iap
      description: |
        The configurations for Identity-Aware Proxy on this resource.
        Not available for internal passthrough Network Load Balancers and external
        passthrough Network Load Balancers.
      value:
        enabled: {{ enabled }}
        oauth2ClientId: "{{ oauth2ClientId }}"
        oauth2ClientSecret: "{{ oauth2ClientSecret }}"
        oauth2ClientSecretSha256: "{{ oauth2ClientSecretSha256 }}"
    - name: id
      value: "{{ id }}"
      description: |
        [Output Only] The unique identifier for the resource. This identifier is
        defined by the server.
    - name: ipAddressSelectionPolicy
      value: "{{ ipAddressSelectionPolicy }}"
      description: |
        Specifies a preference for traffic sent from the proxy to the backend (or
        from the client to the backend for proxyless gRPC).
        The possible values are:
        - IPV4_ONLY: Only send IPv4 traffic to the backends of the
        backend service (Instance Group, Managed Instance Group, Network Endpoint
        Group), regardless of traffic from the client to the proxy. Only IPv4
        health checks are used to check the health of the backends. This is the
        default setting.
        - PREFER_IPV6: Prioritize the connection to the endpoint's
        IPv6 address over its IPv4 address (provided there is a healthy IPv6
        address).
        - IPV6_ONLY: Only send IPv6 traffic to the backends of the
        backend service (Instance Group, Managed Instance Group, Network Endpoint
        Group), regardless of traffic from the client to the proxy. Only IPv6
        health checks are used to check the health of the backends.
        This field is applicable to either:
        -  Advanced global external Application Load Balancer (load balancing
        scheme EXTERNAL_MANAGED),
        -  Regional external Application Load
        Balancer,
        -  Internal proxy Network Load Balancer (load balancing
        scheme INTERNAL_MANAGED),
        -  Regional internal Application Load
        Balancer (load balancing scheme INTERNAL_MANAGED),
        -  Traffic
        Director with Envoy proxies and proxyless gRPC (load balancing scheme
        INTERNAL_SELF_MANAGED).
      valid_values: ['IPV4_ONLY', 'IPV6_ONLY', 'IP_ADDRESS_SELECTION_POLICY_UNSPECIFIED', 'PREFER_IPV6']
    - name: loadBalancingScheme
      value: "{{ loadBalancingScheme }}"
      description: |
        Specifies the load balancer type. A backend service
        created for one type of load balancer cannot be used with another.
        For more information, refer to
        Backend services product and scheme table.
      valid_values: ['EXTERNAL', 'EXTERNAL_MANAGED', 'INTERNAL', 'INTERNAL_MANAGED', 'INTERNAL_SELF_MANAGED', 'INVALID_LOAD_BALANCING_SCHEME']
    - name: localityLbPolicies
      description: |
        A list of locality load-balancing policies to be used in order of
        preference. When you use localityLbPolicies, you must set at least one
        value for either the localityLbPolicies[].policy or the
        localityLbPolicies[].customPolicy field. localityLbPolicies overrides any
        value set in the localityLbPolicy field.
        For an example of how to use this field, seeDefine
        a list of preferred policies.
        Caution: This field and its children are intended for use in a service mesh
        that includes gRPC clients only. Envoy proxies can't use backend services
        that have this configuration.
      value:
        - customPolicy:
            data: "{{ data }}"
            name: "{{ name }}"
          policy:
            name: "{{ name }}"
    - name: localityLbPolicy
      value: "{{ localityLbPolicy }}"
      description: |
        The load balancing algorithm used within the scope of the locality. The
        possible values are:
        - ROUND_ROBIN: This is a simple policy in which each healthy
        backend is selected in round robin order. This is the default.
        - LEAST_REQUEST: An O(1) algorithm which
        selects two random healthy hosts and picks the host which has fewer active
        requests.
        - RING_HASH: The ring/modulo hash load balancer implements
        consistent hashing to backends. The algorithm has the property that the
        addition/removal of a host from a set of N hosts only affects 1/N of the
        requests.
        - RANDOM: The load balancer selects a random healthy
        host.
        - ORIGINAL_DESTINATION: Backend host is selected
        based on the client connection metadata, i.e., connections are opened to
        the same address as the destination address of the incoming connection
        before the connection was redirected to the load balancer.
        - MAGLEV: used as a drop in replacement for the ring hash
        load balancer. Maglev is not as stable as ring hash but has faster table
        lookup build times and host selection times. For more information about
        Maglev, see Maglev:
        A Fast and Reliable Software Network Load Balancer.
        - WEIGHTED_ROUND_ROBIN: Per-endpoint Weighted Round Robin
        Load Balancing using weights computed from Backend reported Custom Metrics.
        If set, the Backend Service responses are expected to contain non-standard
        HTTP response header field Endpoint-Load-Metrics. The reported
        metrics to use for computing the weights are specified via thecustomMetrics field.
        - WEIGHTED_MAGLEV: Per-endpoint weighted load balancing via
        health check reported weights. If set, the backend service must configure
        an HTTP-based Health Check, and health check replies are expected to
        contain the non-standard HTTP response header fieldX-Load-Balancing-Endpoint-Weight to specify the per-endpoint
        weights. If set, load balancing is weighted based on the per-endpoint
        weights reported in the last processed health check replies, as long as
        every instance either reported a valid weight or had UNAVAILABLE_WEIGHT.
        Otherwise, load balancing remains equal-weight.
        This field is applicable to either:
        - A regional backend service with the service protocol set to HTTP,
        HTTPS, HTTP2 or H2C, and load_balancing_scheme set to
        INTERNAL_MANAGED.
        - A global backend service with the
        load_balancing_scheme set to INTERNAL_SELF_MANAGED, INTERNAL_MANAGED, or
        EXTERNAL_MANAGED.
        If sessionAffinity is not configured—that is, if session
        affinity remains at the default value of NONE—then the
        default value for localityLbPolicy
        is ROUND_ROBIN. If session affinity is set to a value other
        than NONE,
        then the default value for localityLbPolicy isMAGLEV.
        Only ROUND_ROBIN and RING_HASH are supported
        when the backend service is referenced by a URL map that is bound to
        target gRPC proxy that has validateForProxyless field set to true.
        localityLbPolicy cannot be specified with haPolicy.
      valid_values: ['INVALID_LB_POLICY', 'LEAST_REQUEST', 'MAGLEV', 'ORIGINAL_DESTINATION', 'RANDOM', 'RING_HASH', 'ROUND_ROBIN', 'WEIGHTED_GCP_RENDEZVOUS', 'WEIGHTED_MAGLEV', 'WEIGHTED_ROUND_ROBIN']
    - name: logConfig
      description: |
        This field denotes the logging options for the load balancer traffic served
        by this backend service. If logging is enabled, logs will be exported to
        Stackdriver.
      value:
        enable: {{ enable }}
        loggingHttpRequestHeaders:
          - headerName: "{{ headerName }}"
        loggingHttpResponseHeaders:
          - headerName: "{{ headerName }}"
        optionalFields:
          - "{{ optionalFields }}"
        optionalMode: "{{ optionalMode }}"
        sampleRate: {{ sampleRate }}
    - name: maxStreamDuration
      description: |
        Specifies the default maximum duration (timeout) for streams to this
        service. Duration is computed from the beginning of the stream until the
        response has been completely processed, including all retries. A stream
        that does not complete in this duration is closed.
        If not specified, there will be no timeout limit, i.e. the maximum
        duration is infinite.
        This value can be overridden in the PathMatcher configuration of the
        UrlMap that references this backend service.
        This field is only allowed when the loadBalancingScheme of
        the backend service is INTERNAL_SELF_MANAGED.
      value:
        nanos: {{ nanos }}
        seconds: "{{ seconds }}"
    - name: metadatas
      value: "{{ metadatas }}"
      description: |
        Deployment metadata associated with the resource to be set by a GKE hub
        controller and read by the backend RCTH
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
    - name: network
      value: "{{ network }}"
      description: |
        The URL of the network to which this backend service belongs.
        This field must be set for Internal Passthrough Network Load Balancers when
        the haPolicy is enabled, and for External Passthrough Network Load
        Balancers when the haPolicy fastIpMove is enabled.
        This field can only be specified when the load balancing scheme is set toINTERNAL, or when the load balancing scheme is set toEXTERNAL and haPolicy fastIpMove is enabled.
    - name: networkPassThroughLbTrafficPolicy
      description: |
        Configures traffic steering properties of internal passthrough Network
        Load Balancers.
        networkPassThroughLbTrafficPolicy cannot be specified with haPolicy.
      value:
        zonalAffinity:
          spillover: "{{ spillover }}"
          spilloverRatio: {{ spilloverRatio }}
    - name: orchestrationInfo
      description: |
        Information about the resource or system that manages the backend service.
      value:
        resourceUri: "{{ resourceUri }}"
    - name: outlierDetection
      description: |
        Settings controlling the ejection of unhealthy backend endpoints from the
        load balancing pool of each individual proxy instance that processes the
        traffic for the given backend service. If not set, this feature is
        considered disabled.
        Results of the outlier detection algorithm (ejection of endpoints from the
        load balancing pool and returning them back to the pool) are executed
        independently by each proxy instance of the load balancer. In most cases,
        more than one proxy instance handles the traffic received by a backend
        service. Thus, it is possible that an unhealthy endpoint is detected and
        ejected by only some of the proxies, and while this happens, other proxies
        may continue to send requests to the same unhealthy endpoint until they
        detect and eject the unhealthy endpoint.
        Applicable backend endpoints can be:
        - VM instances in an Instance Group
        - Endpoints in a Zonal NEG (GCE_VM_IP, GCE_VM_IP_PORT)
        - Endpoints in a Hybrid Connectivity NEG (NON_GCP_PRIVATE_IP_PORT)
        - Serverless NEGs, that resolve to Cloud Run, App Engine, or Cloud
        Functions Services
        - Private Service Connect NEGs, that resolve to
        Google-managed regional API endpoints or managed services published using
        Private Service Connect
        Applicable backend service types can be:
        - A global backend service with the loadBalancingScheme set to
        INTERNAL_SELF_MANAGED or EXTERNAL_MANAGED.
        - A regional backend
        service with the service protocol set to HTTP, HTTPS, HTTP2 or H2C, and
        loadBalancingScheme set to INTERNAL_MANAGED or EXTERNAL_MANAGED. Not
        supported for Serverless NEGs.
        Not supported when the backend service is referenced by a URL map that is
        bound to target gRPC proxy that has validateForProxyless field set to true.
      value:
        baseEjectionTime:
          nanos: {{ nanos }}
          seconds: "{{ seconds }}"
        consecutiveErrors: {{ consecutiveErrors }}
        consecutiveGatewayFailure: {{ consecutiveGatewayFailure }}
        enforcingConsecutiveErrors: {{ enforcingConsecutiveErrors }}
        enforcingConsecutiveGatewayFailure: {{ enforcingConsecutiveGatewayFailure }}
        enforcingSuccessRate: {{ enforcingSuccessRate }}
        interval:
          nanos: {{ nanos }}
          seconds: "{{ seconds }}"
        maxEjectionPercent: {{ maxEjectionPercent }}
        successRateMinimumHosts: {{ successRateMinimumHosts }}
        successRateRequestVolume: {{ successRateRequestVolume }}
        successRateStdevFactor: {{ successRateStdevFactor }}
    - name: params
      description: |
        Input only. [Input Only] Additional params passed with the request, but not persisted
        as part of resource payload.
      value:
        resourceManagerTags: "{{ resourceManagerTags }}"
    - name: port
      value: {{ port }}
      description: |
        Deprecated in favor of portName. The TCP port to connect on
        the backend. The default value is 80.
        For internal passthrough Network Load Balancers and external passthrough
        Network Load Balancers, omit port.
    - name: portName
      value: "{{ portName }}"
      description: |
        A named port on a backend instance group representing the port for
        communication to the backend VMs in that group. The
        named port must be [defined on each backend instance
        group](https://cloud.google.com/load-balancing/docs/backend-service#named_ports).
        This parameter has no meaning if the backends are NEGs. For internal
        passthrough Network Load Balancers and external passthrough Network Load
        Balancers, omit port_name.
    - name: protocol
      value: "{{ protocol }}"
      description: |
        The protocol this BackendService uses to communicate with backends.
        Possible values are HTTP, HTTPS, HTTP2, H2C, TCP, SSL, UDP, GRPC, or
        UNSPECIFIED, depending on the chosen load balancer or Traffic Director
        configuration.
        Refer to
        Load balancing features for more information.
        Must be set to GRPC when the backend service is referenced by a URL map
        that is bound to target gRPC proxy.
      valid_values: ['GRPC', 'H2C', 'HTTP', 'HTTP2', 'HTTPS', 'SSL', 'TCP', 'UDP', 'UNSPECIFIED']
    - name: securityPolicy
      value: "{{ securityPolicy }}"
      description: |
        [Output Only] The resource URL for the security policy associated with this
        backend service.
    - name: securitySettings
      description: |
        This field specifies the security settings that apply to this backend
        service. This field is applicable to a global backend service with the
        load_balancing_scheme set to INTERNAL_SELF_MANAGED.
      value:
        awsV4Authentication:
          accessKey: "{{ accessKey }}"
          accessKeyId: "{{ accessKeyId }}"
          accessKeyVersion: "{{ accessKeyVersion }}"
          originRegion: "{{ originRegion }}"
        clientTlsPolicy: "{{ clientTlsPolicy }}"
        subjectAltNames:
          - "{{ subjectAltNames }}"
    - name: selfLink
      value: "{{ selfLink }}"
      description: |
        [Output Only] Server-defined URL for the resource.
    - name: serviceBindings
      value:
        - "{{ serviceBindings }}"
      description: |
        URLs of networkservices.ServiceBinding resources.
        Can only be set if load balancing scheme is INTERNAL_SELF_MANAGED.
        If set, lists of backends and health checks must be both empty.
    - name: serviceLbPolicy
      value: "{{ serviceLbPolicy }}"
      description: |
        URL to networkservices.ServiceLbPolicy resource.
        Can only be set if load balancing scheme is EXTERNAL_MANAGED,
        INTERNAL_MANAGED or INTERNAL_SELF_MANAGED for a global backend service, and
        EXTERNAL_MANAGED or INTERNAL_MANAGED for a regional backend service. For a
        global backend service, the service lb policy must be global. For a
        regional backend service, the service lb policy must be regional and in the
        same region.
    - name: sessionAffinity
      value: "{{ sessionAffinity }}"
      description: |
        Type of session affinity to use. The default is NONE.
        Only NONE and HEADER_FIELD are supported
        when the backend service is referenced by a URL map that is bound to
        target gRPC proxy that has validateForProxyless field set to true.
        For more details, see:
        [Session
        Affinity](https://cloud.google.com/load-balancing/docs/backend-service#session_affinity).
        sessionAffinity cannot be specified with haPolicy.
      valid_values: ['CLIENT_IP', 'CLIENT_IP_NO_DESTINATION', 'CLIENT_IP_PORT_PROTO', 'CLIENT_IP_PROTO', 'GENERATED_COOKIE', 'HEADER_FIELD', 'HTTP_COOKIE', 'NONE', 'STRONG_COOKIE_AFFINITY']
    - name: strongSessionAffinityCookie
      description: |
        Describes the HTTP cookie used for stateful session affinity. This field is
        applicable and required if the sessionAffinity is set toSTRONG_COOKIE_AFFINITY.
      value:
        name: "{{ name }}"
        path: "{{ path }}"
        ttl:
          nanos: {{ nanos }}
          seconds: "{{ seconds }}"
    - name: subsetting
      description: |
        subsetting cannot be specified with haPolicy.
      value:
        policy: "{{ policy }}"
    - name: timeoutSec
      value: {{ timeoutSec }}
      description: |
        The backend service timeout has a different meaning depending on the
        type of load balancer. For more information see,
        Backend service settings.
        The default is 30 seconds.
        The full range of timeout values allowed goes from 1
        through 2,147,483,647 seconds.
        This value can be overridden in the PathMatcher configuration of the
        UrlMap that references this backend service.
        Not supported when the backend service is referenced by a URL map that is
        bound to target gRPC proxy that has validateForProxyless field set to true.
        Instead, use maxStreamDuration.
    - name: tlsSettings
      description: |
        Configuration for Backend Authenticated TLS and mTLS. May only be specified
        when the backend protocol is SSL, HTTPS or HTTP2.
      value:
        authenticationConfig: "{{ authenticationConfig }}"
        identity: "{{ identity }}"
        sni: "{{ sni }}"
        subjectAltNames:
          - dnsName: "{{ dnsName }}"
            uniformResourceIdentifier: "{{ uniformResourceIdentifier }}"
    - name: request_id
      value: "{{ request_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="region_backend_services_patch"
    values={[
        { label: 'region_backend_services_patch', value: 'region_backend_services_patch' },
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="region_backend_services_patch">

Updates the specified regional BackendService resource with the data<br />included in the request. For more information, see <br />Understanding backend services This method<br />supports PATCH semantics and uses the JSON merge<br />patch format and processing rules.

```sql
UPDATE google.compute.backend_services
SET 
data__affinityCookieTtlSec = {{ affinityCookieTtlSec }},
data__backends = '{{ backends }}',
data__cdnPolicy = '{{ cdnPolicy }}',
data__circuitBreakers = '{{ circuitBreakers }}',
data__compressionMode = '{{ compressionMode }}',
data__connectionDraining = '{{ connectionDraining }}',
data__connectionTrackingPolicy = '{{ connectionTrackingPolicy }}',
data__consistentHash = '{{ consistentHash }}',
data__customMetrics = '{{ customMetrics }}',
data__customRequestHeaders = '{{ customRequestHeaders }}',
data__customResponseHeaders = '{{ customResponseHeaders }}',
data__description = '{{ description }}',
data__edgeSecurityPolicy = '{{ edgeSecurityPolicy }}',
data__enableCDN = {{ enableCDN }},
data__externalManagedMigrationState = '{{ externalManagedMigrationState }}',
data__externalManagedMigrationTestingPercentage = {{ externalManagedMigrationTestingPercentage }},
data__failoverPolicy = '{{ failoverPolicy }}',
data__fingerprint = '{{ fingerprint }}',
data__haPolicy = '{{ haPolicy }}',
data__healthChecks = '{{ healthChecks }}',
data__iap = '{{ iap }}',
data__id = '{{ id }}',
data__ipAddressSelectionPolicy = '{{ ipAddressSelectionPolicy }}',
data__loadBalancingScheme = '{{ loadBalancingScheme }}',
data__localityLbPolicies = '{{ localityLbPolicies }}',
data__localityLbPolicy = '{{ localityLbPolicy }}',
data__logConfig = '{{ logConfig }}',
data__maxStreamDuration = '{{ maxStreamDuration }}',
data__metadatas = '{{ metadatas }}',
data__name = '{{ name }}',
data__network = '{{ network }}',
data__networkPassThroughLbTrafficPolicy = '{{ networkPassThroughLbTrafficPolicy }}',
data__orchestrationInfo = '{{ orchestrationInfo }}',
data__outlierDetection = '{{ outlierDetection }}',
data__params = '{{ params }}',
data__port = {{ port }},
data__portName = '{{ portName }}',
data__protocol = '{{ protocol }}',
data__securityPolicy = '{{ securityPolicy }}',
data__securitySettings = '{{ securitySettings }}',
data__selfLink = '{{ selfLink }}',
data__serviceBindings = '{{ serviceBindings }}',
data__serviceLbPolicy = '{{ serviceLbPolicy }}',
data__sessionAffinity = '{{ sessionAffinity }}',
data__strongSessionAffinityCookie = '{{ strongSessionAffinityCookie }}',
data__subsetting = '{{ subsetting }}',
data__timeoutSec = {{ timeoutSec }},
data__tlsSettings = '{{ tlsSettings }}'
WHERE 
region = '{{ region }}' --required
AND backend_service = '{{ backend_service }}' --required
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

Patches the specified BackendService resource with the data included in the<br />request. For more information, see <br />Backend services overview. This method<br />supports PATCH semantics and uses the JSON merge<br />patch format and processing rules.

```sql
UPDATE google.compute.backend_services
SET 
data__affinityCookieTtlSec = {{ affinityCookieTtlSec }},
data__backends = '{{ backends }}',
data__cdnPolicy = '{{ cdnPolicy }}',
data__circuitBreakers = '{{ circuitBreakers }}',
data__compressionMode = '{{ compressionMode }}',
data__connectionDraining = '{{ connectionDraining }}',
data__connectionTrackingPolicy = '{{ connectionTrackingPolicy }}',
data__consistentHash = '{{ consistentHash }}',
data__customMetrics = '{{ customMetrics }}',
data__customRequestHeaders = '{{ customRequestHeaders }}',
data__customResponseHeaders = '{{ customResponseHeaders }}',
data__description = '{{ description }}',
data__edgeSecurityPolicy = '{{ edgeSecurityPolicy }}',
data__enableCDN = {{ enableCDN }},
data__externalManagedMigrationState = '{{ externalManagedMigrationState }}',
data__externalManagedMigrationTestingPercentage = {{ externalManagedMigrationTestingPercentage }},
data__failoverPolicy = '{{ failoverPolicy }}',
data__fingerprint = '{{ fingerprint }}',
data__haPolicy = '{{ haPolicy }}',
data__healthChecks = '{{ healthChecks }}',
data__iap = '{{ iap }}',
data__id = '{{ id }}',
data__ipAddressSelectionPolicy = '{{ ipAddressSelectionPolicy }}',
data__loadBalancingScheme = '{{ loadBalancingScheme }}',
data__localityLbPolicies = '{{ localityLbPolicies }}',
data__localityLbPolicy = '{{ localityLbPolicy }}',
data__logConfig = '{{ logConfig }}',
data__maxStreamDuration = '{{ maxStreamDuration }}',
data__metadatas = '{{ metadatas }}',
data__name = '{{ name }}',
data__network = '{{ network }}',
data__networkPassThroughLbTrafficPolicy = '{{ networkPassThroughLbTrafficPolicy }}',
data__orchestrationInfo = '{{ orchestrationInfo }}',
data__outlierDetection = '{{ outlierDetection }}',
data__params = '{{ params }}',
data__port = {{ port }},
data__portName = '{{ portName }}',
data__protocol = '{{ protocol }}',
data__securityPolicy = '{{ securityPolicy }}',
data__securitySettings = '{{ securitySettings }}',
data__selfLink = '{{ selfLink }}',
data__serviceBindings = '{{ serviceBindings }}',
data__serviceLbPolicy = '{{ serviceLbPolicy }}',
data__sessionAffinity = '{{ sessionAffinity }}',
data__strongSessionAffinityCookie = '{{ strongSessionAffinityCookie }}',
data__subsetting = '{{ subsetting }}',
data__timeoutSec = {{ timeoutSec }},
data__tlsSettings = '{{ tlsSettings }}'
WHERE 
backend_service = '{{ backend_service }}' --required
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
    defaultValue="region_backend_services_update"
    values={[
        { label: 'region_backend_services_update', value: 'region_backend_services_update' },
        { label: 'update', value: 'update' }
    ]}
>
<TabItem value="region_backend_services_update">

Updates the specified regional BackendService resource with the data<br />included in the request. For more information,<br />see <br />Backend services overview.

```sql
REPLACE google.compute.backend_services
SET 
data__affinityCookieTtlSec = {{ affinityCookieTtlSec }},
data__backends = '{{ backends }}',
data__cdnPolicy = '{{ cdnPolicy }}',
data__circuitBreakers = '{{ circuitBreakers }}',
data__compressionMode = '{{ compressionMode }}',
data__connectionDraining = '{{ connectionDraining }}',
data__connectionTrackingPolicy = '{{ connectionTrackingPolicy }}',
data__consistentHash = '{{ consistentHash }}',
data__customMetrics = '{{ customMetrics }}',
data__customRequestHeaders = '{{ customRequestHeaders }}',
data__customResponseHeaders = '{{ customResponseHeaders }}',
data__description = '{{ description }}',
data__edgeSecurityPolicy = '{{ edgeSecurityPolicy }}',
data__enableCDN = {{ enableCDN }},
data__externalManagedMigrationState = '{{ externalManagedMigrationState }}',
data__externalManagedMigrationTestingPercentage = {{ externalManagedMigrationTestingPercentage }},
data__failoverPolicy = '{{ failoverPolicy }}',
data__fingerprint = '{{ fingerprint }}',
data__haPolicy = '{{ haPolicy }}',
data__healthChecks = '{{ healthChecks }}',
data__iap = '{{ iap }}',
data__id = '{{ id }}',
data__ipAddressSelectionPolicy = '{{ ipAddressSelectionPolicy }}',
data__loadBalancingScheme = '{{ loadBalancingScheme }}',
data__localityLbPolicies = '{{ localityLbPolicies }}',
data__localityLbPolicy = '{{ localityLbPolicy }}',
data__logConfig = '{{ logConfig }}',
data__maxStreamDuration = '{{ maxStreamDuration }}',
data__metadatas = '{{ metadatas }}',
data__name = '{{ name }}',
data__network = '{{ network }}',
data__networkPassThroughLbTrafficPolicy = '{{ networkPassThroughLbTrafficPolicy }}',
data__orchestrationInfo = '{{ orchestrationInfo }}',
data__outlierDetection = '{{ outlierDetection }}',
data__params = '{{ params }}',
data__port = {{ port }},
data__portName = '{{ portName }}',
data__protocol = '{{ protocol }}',
data__securityPolicy = '{{ securityPolicy }}',
data__securitySettings = '{{ securitySettings }}',
data__selfLink = '{{ selfLink }}',
data__serviceBindings = '{{ serviceBindings }}',
data__serviceLbPolicy = '{{ serviceLbPolicy }}',
data__sessionAffinity = '{{ sessionAffinity }}',
data__strongSessionAffinityCookie = '{{ strongSessionAffinityCookie }}',
data__subsetting = '{{ subsetting }}',
data__timeoutSec = {{ timeoutSec }},
data__tlsSettings = '{{ tlsSettings }}'
WHERE 
region = '{{ region }}' --required
AND backend_service = '{{ backend_service }}' --required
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

Updates the specified BackendService resource with the data included in the<br />request. For more information, seeBackend<br />services overview.

```sql
REPLACE google.compute.backend_services
SET 
data__affinityCookieTtlSec = {{ affinityCookieTtlSec }},
data__backends = '{{ backends }}',
data__cdnPolicy = '{{ cdnPolicy }}',
data__circuitBreakers = '{{ circuitBreakers }}',
data__compressionMode = '{{ compressionMode }}',
data__connectionDraining = '{{ connectionDraining }}',
data__connectionTrackingPolicy = '{{ connectionTrackingPolicy }}',
data__consistentHash = '{{ consistentHash }}',
data__customMetrics = '{{ customMetrics }}',
data__customRequestHeaders = '{{ customRequestHeaders }}',
data__customResponseHeaders = '{{ customResponseHeaders }}',
data__description = '{{ description }}',
data__edgeSecurityPolicy = '{{ edgeSecurityPolicy }}',
data__enableCDN = {{ enableCDN }},
data__externalManagedMigrationState = '{{ externalManagedMigrationState }}',
data__externalManagedMigrationTestingPercentage = {{ externalManagedMigrationTestingPercentage }},
data__failoverPolicy = '{{ failoverPolicy }}',
data__fingerprint = '{{ fingerprint }}',
data__haPolicy = '{{ haPolicy }}',
data__healthChecks = '{{ healthChecks }}',
data__iap = '{{ iap }}',
data__id = '{{ id }}',
data__ipAddressSelectionPolicy = '{{ ipAddressSelectionPolicy }}',
data__loadBalancingScheme = '{{ loadBalancingScheme }}',
data__localityLbPolicies = '{{ localityLbPolicies }}',
data__localityLbPolicy = '{{ localityLbPolicy }}',
data__logConfig = '{{ logConfig }}',
data__maxStreamDuration = '{{ maxStreamDuration }}',
data__metadatas = '{{ metadatas }}',
data__name = '{{ name }}',
data__network = '{{ network }}',
data__networkPassThroughLbTrafficPolicy = '{{ networkPassThroughLbTrafficPolicy }}',
data__orchestrationInfo = '{{ orchestrationInfo }}',
data__outlierDetection = '{{ outlierDetection }}',
data__params = '{{ params }}',
data__port = {{ port }},
data__portName = '{{ portName }}',
data__protocol = '{{ protocol }}',
data__securityPolicy = '{{ securityPolicy }}',
data__securitySettings = '{{ securitySettings }}',
data__selfLink = '{{ selfLink }}',
data__serviceBindings = '{{ serviceBindings }}',
data__serviceLbPolicy = '{{ serviceLbPolicy }}',
data__sessionAffinity = '{{ sessionAffinity }}',
data__strongSessionAffinityCookie = '{{ strongSessionAffinityCookie }}',
data__subsetting = '{{ subsetting }}',
data__timeoutSec = {{ timeoutSec }},
data__tlsSettings = '{{ tlsSettings }}'
WHERE 
backend_service = '{{ backend_service }}' --required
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
    defaultValue="region_backend_services_delete"
    values={[
        { label: 'region_backend_services_delete', value: 'region_backend_services_delete' },
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="region_backend_services_delete">

Deletes the specified regional BackendService resource.

```sql
DELETE FROM google.compute.backend_services
WHERE region = '{{ region }}' --required
AND backend_service = '{{ backend_service }}' --required
AND project = '{{ project }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
<TabItem value="delete">

Deletes the specified BackendService resource.

```sql
DELETE FROM google.compute.backend_services
WHERE backend_service = '{{ backend_service }}' --required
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
        { label: 'get_effective_security_policies', value: 'get_effective_security_policies' },
        { label: 'list', value: 'list' },
        { label: 'region_backend_services_set_security_policy', value: 'region_backend_services_set_security_policy' },
        { label: 'set_edge_security_policy', value: 'set_edge_security_policy' },
        { label: 'set_security_policy', value: 'set_security_policy' }
    ]}
>
<TabItem value="add_signed_url_key">

Adds a key for validating requests with signed URLs for this backend<br />service.

```sql
EXEC google.compute.backend_services.add_signed_url_key 
@backendService='{{ backendService }}' --required, 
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

Deletes a key for validating requests with signed URLs for this backend<br />service.

```sql
EXEC google.compute.backend_services.delete_signed_url_key 
@backendService='{{ backendService }}' --required, 
@keyName='{{ keyName }}' --required, 
@project='{{ project }}' --required, 
@requestId='{{ requestId }}'
;
```
</TabItem>
<TabItem value="get_effective_security_policies">

Returns effective security policies applied to this backend service.

```sql
EXEC google.compute.backend_services.get_effective_security_policies 
@backendService='{{ backendService }}' --required, 
@project='{{ project }}' --required
;
```
</TabItem>
<TabItem value="list">

Retrieves the list of BackendService resources available to the specified<br />project.

```sql
EXEC google.compute.backend_services.list 
@project='{{ project }}' --required, 
@filter='{{ filter }}', 
@maxResults='{{ maxResults }}', 
@orderBy='{{ orderBy }}', 
@pageToken='{{ pageToken }}', 
@returnPartialSuccess={{ returnPartialSuccess }}
;
```
</TabItem>
<TabItem value="region_backend_services_set_security_policy">

Sets the Google Cloud Armor security policy for the specified backend<br />service. For more information, seeGoogle<br />Cloud Armor Overview

```sql
EXEC google.compute.backend_services.region_backend_services_set_security_policy 
@region='{{ region }}' --required, 
@backendService='{{ backendService }}' --required, 
@project='{{ project }}' --required, 
@requestId='{{ requestId }}' 
@@json=
'{
"securityPolicy": "{{ securityPolicy }}"
}'
;
```
</TabItem>
<TabItem value="set_edge_security_policy">

Sets the edge security policy for the specified backend service.

```sql
EXEC google.compute.backend_services.set_edge_security_policy 
@backendService='{{ backendService }}' --required, 
@project='{{ project }}' --required, 
@requestId='{{ requestId }}' 
@@json=
'{
"securityPolicy": "{{ securityPolicy }}"
}'
;
```
</TabItem>
<TabItem value="set_security_policy">

Sets the Google Cloud Armor security policy for the specified backend<br />service. For more information, seeGoogle<br />Cloud Armor Overview

```sql
EXEC google.compute.backend_services.set_security_policy 
@backendService='{{ backendService }}' --required, 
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
