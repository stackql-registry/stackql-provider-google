--- 
title: service_connection_policies
hide_title: false
hide_table_of_contents: false
keywords:
  - service_connection_policies
  - networkconnectivity
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the service_connection_policies resource in the google networkconnectivity service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>service_connection_policies</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="service_connection_policies" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.networkconnectivity.service_connection_policies" /></td></tr>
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
    <td>Immutable. The name of a ServiceConnectionPolicy. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/serviceConnectionPolicies/&#123;service_connection_policy&#125; See: https://google.aip.dev/122#fields-representing-resource-names</td>
</tr>
<tr>
    <td><CopyableCode code="autoCreatedSubnetInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Information for the automatically created subnetwork and its associated IR. (id: AutoCreatedSubnetworkInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the ServiceConnectionPolicy was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>A description of this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. The etag is computed by the server, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="infrastructure" /></td>
    <td><code>string</code></td>
    <td>Output only. The type of underlying resources used to create the connection. (INFRASTRUCTURE_UNSPECIFIED, PSC)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>User-defined labels.</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>The resource path of the consumer network. Example: - projects/&#123;projectNumOrId&#125;/global/networks/&#123;resourceId&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="pscConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration used for Private Service Connect connections. Used when Infrastructure is PSC. (id: PscConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="pscConnections" /></td>
    <td><code>array</code></td>
    <td>Output only. [Output only] Information about each Private Service Connect connection.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceClass" /></td>
    <td><code>string</code></td>
    <td>The service class identifier for which this ServiceConnectionPolicy is for. The service class identifier is a unique, symbolic representation of a ServiceClass. It is provided by the Service Producer. Google services have a prefix of gcp or google-cloud. For example, gcp-memorystore-redis or google-cloud-sql. 3rd party services do not. For example, test-service-a3dfcx.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the ServiceConnectionPolicy was updated.</td>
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
    <td>Immutable. The name of a ServiceConnectionPolicy. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/serviceConnectionPolicies/&#123;service_connection_policy&#125; See: https://google.aip.dev/122#fields-representing-resource-names</td>
</tr>
<tr>
    <td><CopyableCode code="autoCreatedSubnetInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Information for the automatically created subnetwork and its associated IR. (id: AutoCreatedSubnetworkInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the ServiceConnectionPolicy was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>A description of this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. The etag is computed by the server, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="infrastructure" /></td>
    <td><code>string</code></td>
    <td>Output only. The type of underlying resources used to create the connection. (INFRASTRUCTURE_UNSPECIFIED, PSC)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>User-defined labels.</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>The resource path of the consumer network. Example: - projects/&#123;projectNumOrId&#125;/global/networks/&#123;resourceId&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="pscConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration used for Private Service Connect connections. Used when Infrastructure is PSC. (id: PscConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="pscConnections" /></td>
    <td><code>array</code></td>
    <td>Output only. [Output only] Information about each Private Service Connect connection.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceClass" /></td>
    <td><code>string</code></td>
    <td>The service class identifier for which this ServiceConnectionPolicy is for. The service class identifier is a unique, symbolic representation of a ServiceClass. It is provided by the Service Producer. Google services have a prefix of gcp or google-cloud. For example, gcp-memorystore-redis or google-cloud-sql. 3rd party services do not. For example, test-service-a3dfcx.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the ServiceConnectionPolicy was updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-service_connection_policies_id"><code>service_connection_policies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single ServiceConnectionPolicy.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists ServiceConnectionPolicies in a given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-auto_subnetwork_config.alloc_range_space"><code>auto_subnetwork_config.alloc_range_space</code></a>, <a href="#parameter-auto_subnetwork_config.ip_stack"><code>auto_subnetwork_config.ip_stack</code></a>, <a href="#parameter-auto_subnetwork_config.prefix_length"><code>auto_subnetwork_config.prefix_length</code></a>, <a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-service_connection_policy_id"><code>service_connection_policy_id</code></a>, <a href="#parameter-subnetwork_mode"><code>subnetwork_mode</code></a></td>
    <td>Creates a new ServiceConnectionPolicy in a given project and location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-service_connection_policies_id"><code>service_connection_policies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the parameters of a single ServiceConnectionPolicy.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-service_connection_policies_id"><code>service_connection_policies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-etag"><code>etag</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a single ServiceConnectionPolicy.</td>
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
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-service_connection_policies_id">
    <td><CopyableCode code="service_connection_policies_id" /></td>
    <td><code>string</code></td>
    <td> (wire: serviceConnectionPoliciesId)</td>
</tr>
<tr id="parameter-auto_subnetwork_config.alloc_range_space">
    <td><CopyableCode code="auto_subnetwork_config.alloc_range_space" /></td>
    <td><code>string</code></td>
    <td> (wire: autoSubnetworkConfig.allocRangeSpace)</td>
</tr>
<tr id="parameter-auto_subnetwork_config.ip_stack">
    <td><CopyableCode code="auto_subnetwork_config.ip_stack" /></td>
    <td><code>string</code></td>
    <td> (wire: autoSubnetworkConfig.ipStack)</td>
</tr>
<tr id="parameter-auto_subnetwork_config.prefix_length">
    <td><CopyableCode code="auto_subnetwork_config.prefix_length" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: autoSubnetworkConfig.prefixLength)</td>
</tr>
<tr id="parameter-etag">
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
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
<tr id="parameter-service_connection_policy_id">
    <td><CopyableCode code="service_connection_policy_id" /></td>
    <td><code>string</code></td>
    <td> (wire: serviceConnectionPolicyId)</td>
</tr>
<tr id="parameter-subnetwork_mode">
    <td><CopyableCode code="subnetwork_mode" /></td>
    <td><code>string</code></td>
    <td> (wire: subnetworkMode)</td>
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

Gets details of a single ServiceConnectionPolicy.

```sql
SELECT
name,
autoCreatedSubnetInfo,
createTime,
description,
etag,
infrastructure,
labels,
network,
pscConfig,
pscConnections,
serviceClass,
updateTime
FROM google.networkconnectivity.service_connection_policies
WHERE locations_id = '{{ locations_id }}' -- required
AND service_connection_policies_id = '{{ service_connection_policies_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists ServiceConnectionPolicies in a given project and location.

```sql
SELECT
name,
autoCreatedSubnetInfo,
createTime,
description,
etag,
infrastructure,
labels,
network,
pscConfig,
pscConnections,
serviceClass,
updateTime
FROM google.networkconnectivity.service_connection_policies
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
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

Creates a new ServiceConnectionPolicy in a given project and location.

```sql
INSERT INTO google.networkconnectivity.service_connection_policies (
data__description,
data__etag,
data__labels,
data__name,
data__network,
data__pscConfig,
data__serviceClass,
locations_id,
projectsId,
auto_subnetwork_config.alloc_range_space,
auto_subnetwork_config.ip_stack,
auto_subnetwork_config.prefix_length,
request_id,
service_connection_policy_id,
subnetwork_mode
)
SELECT 
'{{ description }}',
'{{ etag }}',
'{{ labels }}',
'{{ name }}',
'{{ network }}',
'{{ pscConfig }}',
'{{ serviceClass }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ auto_subnetwork_config.alloc_range_space }}',
'{{ auto_subnetwork_config.ip_stack }}',
'{{ auto_subnetwork_config.prefix_length }}',
'{{ request_id }}',
'{{ service_connection_policy_id }}',
'{{ subnetwork_mode }}'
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
- name: service_connection_policies
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the service_connection_policies resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the service_connection_policies resource.
    - name: description
      value: "{{ description }}"
      description: |
        A description of this resource.
    - name: etag
      value: "{{ etag }}"
      description: |
        Optional. The etag is computed by the server, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.
    - name: labels
      value: "{{ labels }}"
      description: |
        User-defined labels.
    - name: name
      value: "{{ name }}"
      description: |
        Immutable. The name of a ServiceConnectionPolicy. Format: projects/{project}/locations/{location}/serviceConnectionPolicies/{service_connection_policy} See: https://google.aip.dev/122#fields-representing-resource-names
    - name: network
      value: "{{ network }}"
      description: |
        The resource path of the consumer network. Example: - projects/{projectNumOrId}/global/networks/{resourceId}.
    - name: pscConfig
      description: |
        Configuration used for Private Service Connect connections. Used when Infrastructure is PSC.
      value:
        allowedGoogleProducersResourceHierarchyLevel:
          - "{{ allowedGoogleProducersResourceHierarchyLevel }}"
        limit: "{{ limit }}"
        producerInstanceLocation: "{{ producerInstanceLocation }}"
        subnetworks:
          - "{{ subnetworks }}"
    - name: serviceClass
      value: "{{ serviceClass }}"
      description: |
        The service class identifier for which this ServiceConnectionPolicy is for. The service class identifier is a unique, symbolic representation of a ServiceClass. It is provided by the Service Producer. Google services have a prefix of gcp or google-cloud. For example, gcp-memorystore-redis or google-cloud-sql. 3rd party services do not. For example, test-service-a3dfcx.
    - name: auto_subnetwork_config.alloc_range_space
      value: "{{ auto_subnetwork_config.alloc_range_space }}"
    - name: auto_subnetwork_config.ip_stack
      value: "{{ auto_subnetwork_config.ip_stack }}"
    - name: auto_subnetwork_config.prefix_length
      value: "{{ auto_subnetwork_config.prefix_length }}"
    - name: request_id
      value: "{{ request_id }}"
    - name: service_connection_policy_id
      value: "{{ service_connection_policy_id }}"
    - name: subnetwork_mode
      value: "{{ subnetwork_mode }}"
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

Updates the parameters of a single ServiceConnectionPolicy.

```sql
UPDATE google.networkconnectivity.service_connection_policies
SET 
data__description = '{{ description }}',
data__etag = '{{ etag }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__network = '{{ network }}',
data__pscConfig = '{{ pscConfig }}',
data__serviceClass = '{{ serviceClass }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND service_connection_policies_id = '{{ service_connection_policies_id }}' --required
AND projectsId = '{{ projectsId }}' --required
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

Deletes a single ServiceConnectionPolicy.

```sql
DELETE FROM google.networkconnectivity.service_connection_policies
WHERE locations_id = '{{ locations_id }}' --required
AND service_connection_policies_id = '{{ service_connection_policies_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND etag = '{{ etag }}'
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>
