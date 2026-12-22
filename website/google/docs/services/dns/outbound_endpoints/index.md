--- 
title: outbound_endpoints
hide_title: false
hide_table_of_contents: false
keywords:
  - outbound_endpoints
  - dns
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the outbound_endpoints resource in the google dns service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>outbound_endpoints</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="outbound_endpoints" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dns.outbound_endpoints" /></td></tr>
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
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Identifier. The resource name of the OutboundEndpoint. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/outboundEndpoints/&#123;outboundEndpoint&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Optional. Annotations as key value pairs</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. [Output only] Create time stamp</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. User provided description.</td>
</tr>
<tr>
    <td><CopyableCode code="endpointIp" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. User provided IP address to use for outbound DNS forwarding. This address must be a free address on the subnetwork. If omitted, a free IP address from the subnetwork is automatically allocated.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels as key value pairs</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The VPC network containing the outbound endpoint, specified as full path.</td>
</tr>
<tr>
    <td><CopyableCode code="subnetwork" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The subnetwork holding the endpoint_ip, specified as full path.</td>
</tr>
<tr>
    <td><CopyableCode code="tags" /></td>
    <td><code>object</code></td>
    <td>Optional. Tag bindings as key value pairs</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. [Output only] Update time stamp</td>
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
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Identifier. The resource name of the OutboundEndpoint. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/outboundEndpoints/&#123;outboundEndpoint&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Optional. Annotations as key value pairs</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. [Output only] Create time stamp</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. User provided description.</td>
</tr>
<tr>
    <td><CopyableCode code="endpointIp" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. User provided IP address to use for outbound DNS forwarding. This address must be a free address on the subnetwork. If omitted, a free IP address from the subnetwork is automatically allocated.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels as key value pairs</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The VPC network containing the outbound endpoint, specified as full path.</td>
</tr>
<tr>
    <td><CopyableCode code="subnetwork" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The subnetwork holding the endpoint_ip, specified as full path.</td>
</tr>
<tr>
    <td><CopyableCode code="tags" /></td>
    <td><code>object</code></td>
    <td>Optional. Tag bindings as key value pairs</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. [Output only] Update time stamp</td>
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
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-outbound_endpoints_id"><code>outbound_endpoints_id</code></a></td>
    <td><a href="#parameter-client_operation_id"><code>client_operation_id</code></a></td>
    <td>Fetches the representation of an existing Outbound Endpoint.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-client_operation_id"><code>client_operation_id</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Enumerates all Outbound Endpoints associated with a project.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-client_operation_id"><code>client_operation_id</code></a>, <a href="#parameter-outbound_endpoint_id"><code>outbound_endpoint_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a new Outbound Endpoint.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-outbound_endpoints_id"><code>outbound_endpoints_id</code></a></td>
    <td><a href="#parameter-client_operation_id"><code>client_operation_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates an existing Outbound Endpoint.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-outbound_endpoints_id"><code>outbound_endpoints_id</code></a></td>
    <td><a href="#parameter-client_operation_id"><code>client_operation_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a previously created Outbound Endpoint.</td>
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
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-outbound_endpoints_id">
    <td><CopyableCode code="outbound_endpoints_id" /></td>
    <td><code>string</code></td>
    <td> (wire: outboundEndpointsId)</td>
</tr>
<tr id="parameter-projects_id">
    <td><CopyableCode code="projects_id" /></td>
    <td><code>string</code></td>
    <td> (wire: projectsId)</td>
</tr>
<tr id="parameter-client_operation_id">
    <td><CopyableCode code="client_operation_id" /></td>
    <td><code>string</code></td>
    <td> (wire: clientOperationId)</td>
</tr>
<tr id="parameter-outbound_endpoint_id">
    <td><CopyableCode code="outbound_endpoint_id" /></td>
    <td><code>string</code></td>
    <td> (wire: outboundEndpointId)</td>
</tr>
<tr id="parameter-page_size">
    <td><CopyableCode code="page_size" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: pageSize)</td>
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
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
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

Fetches the representation of an existing Outbound Endpoint.

```sql
SELECT
name,
annotations,
createTime,
description,
endpointIp,
labels,
network,
subnetwork,
tags,
updateTime
FROM google.dns.outbound_endpoints
WHERE projects_id = '{{ projects_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND outbound_endpoints_id = '{{ outbound_endpoints_id }}' -- required
AND client_operation_id = '{{ client_operation_id }}'
;
```
</TabItem>
<TabItem value="list">

Enumerates all Outbound Endpoints associated with a project.

```sql
SELECT
name,
annotations,
createTime,
description,
endpointIp,
labels,
network,
subnetwork,
tags,
updateTime
FROM google.dns.outbound_endpoints
WHERE projects_id = '{{ projects_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND client_operation_id = '{{ client_operation_id }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a new Outbound Endpoint.

```sql
INSERT INTO google.dns.outbound_endpoints (
data__annotations,
data__description,
data__endpointIp,
data__labels,
data__name,
data__network,
data__subnetwork,
data__tags,
projects_id,
locations_id,
client_operation_id,
outbound_endpoint_id,
request_id
)
SELECT 
'{{ annotations }}',
'{{ description }}',
'{{ endpointIp }}',
'{{ labels }}',
'{{ name }}',
'{{ network }}',
'{{ subnetwork }}',
'{{ tags }}',
'{{ projects_id }}',
'{{ locations_id }}',
'{{ client_operation_id }}',
'{{ outbound_endpoint_id }}',
'{{ request_id }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: outbound_endpoints
  props:
    - name: projects_id
      value: "{{ projects_id }}"
      description: Required parameter for the outbound_endpoints resource.
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the outbound_endpoints resource.
    - name: annotations
      value: "{{ annotations }}"
      description: |
        Optional. Annotations as key value pairs
    - name: description
      value: "{{ description }}"
      description: |
        Optional. User provided description.
    - name: endpointIp
      value: "{{ endpointIp }}"
      description: |
        Optional. Immutable. User provided IP address to use for outbound DNS forwarding. This address must be a free address on the subnetwork. If omitted, a free IP address from the subnetwork is automatically allocated.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Labels as key value pairs
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name of the OutboundEndpoint. Format: \`projects/{project}/locations/{location}/outboundEndpoints/{outboundEndpoint}\`
    - name: network
      value: "{{ network }}"
      description: |
        Required. Immutable. The VPC network containing the outbound endpoint, specified as full path.
    - name: subnetwork
      value: "{{ subnetwork }}"
      description: |
        Required. Immutable. The subnetwork holding the endpoint_ip, specified as full path.
    - name: tags
      value: "{{ tags }}"
      description: |
        Optional. Tag bindings as key value pairs
    - name: client_operation_id
      value: "{{ client_operation_id }}"
    - name: outbound_endpoint_id
      value: "{{ outbound_endpoint_id }}"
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

Updates an existing Outbound Endpoint.

```sql
UPDATE google.dns.outbound_endpoints
SET 
data__annotations = '{{ annotations }}',
data__description = '{{ description }}',
data__endpointIp = '{{ endpointIp }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__network = '{{ network }}',
data__subnetwork = '{{ subnetwork }}',
data__tags = '{{ tags }}'
WHERE 
projects_id = '{{ projects_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND outbound_endpoints_id = '{{ outbound_endpoints_id }}' --required
AND client_operation_id = '{{ client_operation_id}}'
AND request_id = '{{ request_id}}'
AND update_mask = '{{ update_mask}}'
RETURNING
name,
done,
error,
metadata,
response;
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

Deletes a previously created Outbound Endpoint.

```sql
DELETE FROM google.dns.outbound_endpoints
WHERE projects_id = '{{ projects_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND outbound_endpoints_id = '{{ outbound_endpoints_id }}' --required
AND client_operation_id = '{{ client_operation_id }}'
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>
