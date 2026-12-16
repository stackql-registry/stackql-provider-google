--- 
title: target_ssl_proxies
hide_title: false
hide_table_of_contents: false
keywords:
  - target_ssl_proxies
  - compute
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the target_ssl_proxies resource in the google compute service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>target_ssl_proxies</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="target_ssl_proxies" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.compute.target_ssl_proxies" /></td></tr>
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
    <td>[Output Only] The unique identifier for the resource. This identifier is defined by the server.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Name of the resource. Provided by the client when the resource is created. The name must be 1-63 characters long, and comply withRFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash. (pattern: <code>&#91;a-z&#93;(?:&#91;-a-z0-9&#93;&#123;0,61&#125;&#91;a-z0-9&#93;)?</code>)</td>
</tr>
<tr>
    <td><CopyableCode code="certificateMap" /></td>
    <td><code>string</code></td>
    <td>URL of a certificate map that identifies a certificate map associated with the given target proxy. This field can only be set for global target proxies. If set, sslCertificates will be ignored.   Accepted format is//certificatemanager.googleapis.com/projects/&#123;project&#125;/locations/&#123;location&#125;/certificateMaps/&#123;resourceName&#125;.</td>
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
    <td>Output only. [Output Only] Type of the resource. Alwayscompute#targetSslProxy for target SSL proxies. (default: compute#targetSslProxy)</td>
</tr>
<tr>
    <td><CopyableCode code="proxyHeader" /></td>
    <td><code>string</code></td>
    <td>Specifies the type of proxy header to append before sending data to the backend, either NONE or PROXY_V1. The default is NONE. (NONE, PROXY_V1)</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="service" /></td>
    <td><code>string</code></td>
    <td>URL to the BackendService resource.</td>
</tr>
<tr>
    <td><CopyableCode code="sslCertificates" /></td>
    <td><code>array</code></td>
    <td>URLs to SslCertificate resources that are used to authenticate connections to Backends. At least one SSL certificate must be specified. Currently, you may specify up to 15 SSL certificates. sslCertificates do not apply when the load balancing scheme is set to INTERNAL_SELF_MANAGED.</td>
</tr>
<tr>
    <td><CopyableCode code="sslPolicy" /></td>
    <td><code>string</code></td>
    <td>URL of SslPolicy resource that will be associated with the TargetSslProxy resource. If not set, the TargetSslProxy resource will not have any SSL policy configured.</td>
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
    <td>A list of TargetSslProxy resources.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. Type of resource. (default: compute#targetSslProxyList)</td>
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
    <td><a href="#parameter-target_ssl_proxy"><code>target_ssl_proxy</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Returns the specified TargetSslProxy resource.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a></td>
    <td>Retrieves the list of TargetSslProxy resources<br />available to the specified project.</td>
</tr>
<tr>
    <td><a href="#insert"><CopyableCode code="insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a TargetSslProxy resource in the specified project using<br />the data included in the request.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-target_ssl_proxy"><code>target_ssl_proxy</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes the specified TargetSslProxy resource.</td>
</tr>
<tr>
    <td><a href="#set_backend_service"><CopyableCode code="set_backend_service" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-targetSslProxy"><code>targetSslProxy</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-requestId"><code>requestId</code></a></td>
    <td>Changes the BackendService for TargetSslProxy.</td>
</tr>
<tr>
    <td><a href="#set_certificate_map"><CopyableCode code="set_certificate_map" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-targetSslProxy"><code>targetSslProxy</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-requestId"><code>requestId</code></a></td>
    <td>Changes the Certificate Map for TargetSslProxy.</td>
</tr>
<tr>
    <td><a href="#set_proxy_header"><CopyableCode code="set_proxy_header" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-targetSslProxy"><code>targetSslProxy</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-requestId"><code>requestId</code></a></td>
    <td>Changes the ProxyHeaderType for TargetSslProxy.</td>
</tr>
<tr>
    <td><a href="#set_ssl_certificates"><CopyableCode code="set_ssl_certificates" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-targetSslProxy"><code>targetSslProxy</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-requestId"><code>requestId</code></a></td>
    <td>Changes SslCertificates for TargetSslProxy.</td>
</tr>
<tr>
    <td><a href="#set_ssl_policy"><CopyableCode code="set_ssl_policy" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-targetSslProxy"><code>targetSslProxy</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-requestId"><code>requestId</code></a></td>
    <td>Sets the SSL policy for TargetSslProxy. The SSL policy specifies the<br />server-side support for SSL features. This affects connections between<br />clients and the load balancer. They do not affect the<br />connection between the load balancer and the backends.</td>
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
<tr id="parameter-targetSslProxy">
    <td><CopyableCode code="targetSslProxy" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-target_ssl_proxy">
    <td><CopyableCode code="target_ssl_proxy" /></td>
    <td><code>string</code></td>
    <td> (wire: targetSslProxy)</td>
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

Returns the specified TargetSslProxy resource.

```sql
SELECT
id,
name,
certificateMap,
creationTimestamp,
description,
kind,
proxyHeader,
selfLink,
service,
sslCertificates,
sslPolicy
FROM google.compute.target_ssl_proxies
WHERE target_ssl_proxy = '{{ target_ssl_proxy }}' -- required
AND project = '{{ project }}' -- required
;
```
</TabItem>
<TabItem value="list">

Retrieves the list of TargetSslProxy resources<br />available to the specified project.

```sql
SELECT
id,
items,
kind,
nextPageToken,
selfLink,
warning
FROM google.compute.target_ssl_proxies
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

Creates a TargetSslProxy resource in the specified project using<br />the data included in the request.

```sql
INSERT INTO google.compute.target_ssl_proxies (
data__certificateMap,
data__description,
data__id,
data__name,
data__proxyHeader,
data__selfLink,
data__service,
data__sslCertificates,
data__sslPolicy,
project,
request_id
)
SELECT 
'{{ certificateMap }}',
'{{ description }}',
'{{ id }}',
'{{ name }}',
'{{ proxyHeader }}',
'{{ selfLink }}',
'{{ service }}',
'{{ sslCertificates }}',
'{{ sslPolicy }}',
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
- name: target_ssl_proxies
  props:
    - name: project
      value: "{{ project }}"
      description: Required parameter for the target_ssl_proxies resource.
    - name: certificateMap
      value: "{{ certificateMap }}"
      description: |
        URL of a certificate map that identifies a certificate map associated with
        the given target proxy.
        This field can only be set for global target proxies.
        If set, sslCertificates will be ignored.
        Accepted format is//certificatemanager.googleapis.com/projects/{project}/locations/{location}/certificateMaps/{resourceName}.
    - name: description
      value: "{{ description }}"
      description: |
        An optional description of this resource. Provide this property when you
        create the resource.
    - name: id
      value: "{{ id }}"
      description: |
        [Output Only] The unique identifier for the resource. This identifier is
        defined by the server.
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
    - name: proxyHeader
      value: "{{ proxyHeader }}"
      description: |
        Specifies the type of proxy header to append before sending data to the
        backend, either NONE or PROXY_V1. The default
        is NONE.
      valid_values: ['NONE', 'PROXY_V1']
    - name: selfLink
      value: "{{ selfLink }}"
      description: |
        [Output Only] Server-defined URL for the resource.
    - name: service
      value: "{{ service }}"
      description: |
        URL to the BackendService resource.
    - name: sslCertificates
      value:
        - "{{ sslCertificates }}"
      description: |
        URLs to SslCertificate resources that are used to
        authenticate connections to Backends. At least one SSL certificate
        must be specified. Currently, you may specify up to 15 SSL certificates.
        sslCertificates do not apply when the load balancing scheme is set to
        INTERNAL_SELF_MANAGED.
    - name: sslPolicy
      value: "{{ sslPolicy }}"
      description: |
        URL of SslPolicy resource that will be associated with the TargetSslProxy
        resource. If not set, the TargetSslProxy resource will not have any
        SSL policy configured.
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

Deletes the specified TargetSslProxy resource.

```sql
DELETE FROM google.compute.target_ssl_proxies
WHERE target_ssl_proxy = '{{ target_ssl_proxy }}' --required
AND project = '{{ project }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="set_backend_service"
    values={[
        { label: 'set_backend_service', value: 'set_backend_service' },
        { label: 'set_certificate_map', value: 'set_certificate_map' },
        { label: 'set_proxy_header', value: 'set_proxy_header' },
        { label: 'set_ssl_certificates', value: 'set_ssl_certificates' },
        { label: 'set_ssl_policy', value: 'set_ssl_policy' }
    ]}
>
<TabItem value="set_backend_service">

Changes the BackendService for TargetSslProxy.

```sql
EXEC google.compute.target_ssl_proxies.set_backend_service 
@targetSslProxy='{{ targetSslProxy }}' --required, 
@project='{{ project }}' --required, 
@requestId='{{ requestId }}' 
@@json=
'{
"service": "{{ service }}"
}'
;
```
</TabItem>
<TabItem value="set_certificate_map">

Changes the Certificate Map for TargetSslProxy.

```sql
EXEC google.compute.target_ssl_proxies.set_certificate_map 
@targetSslProxy='{{ targetSslProxy }}' --required, 
@project='{{ project }}' --required, 
@requestId='{{ requestId }}' 
@@json=
'{
"certificateMap": "{{ certificateMap }}"
}'
;
```
</TabItem>
<TabItem value="set_proxy_header">

Changes the ProxyHeaderType for TargetSslProxy.

```sql
EXEC google.compute.target_ssl_proxies.set_proxy_header 
@targetSslProxy='{{ targetSslProxy }}' --required, 
@project='{{ project }}' --required, 
@requestId='{{ requestId }}' 
@@json=
'{
"proxyHeader": "{{ proxyHeader }}"
}'
;
```
</TabItem>
<TabItem value="set_ssl_certificates">

Changes SslCertificates for TargetSslProxy.

```sql
EXEC google.compute.target_ssl_proxies.set_ssl_certificates 
@targetSslProxy='{{ targetSslProxy }}' --required, 
@project='{{ project }}' --required, 
@requestId='{{ requestId }}' 
@@json=
'{
"sslCertificates": "{{ sslCertificates }}"
}'
;
```
</TabItem>
<TabItem value="set_ssl_policy">

Sets the SSL policy for TargetSslProxy. The SSL policy specifies the<br />server-side support for SSL features. This affects connections between<br />clients and the load balancer. They do not affect the<br />connection between the load balancer and the backends.

```sql
EXEC google.compute.target_ssl_proxies.set_ssl_policy 
@targetSslProxy='{{ targetSslProxy }}' --required, 
@project='{{ project }}' --required, 
@requestId='{{ requestId }}' 
@@json=
'{
"sslPolicy": "{{ sslPolicy }}"
}'
;
```
</TabItem>
</Tabs>
