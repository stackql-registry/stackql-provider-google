--- 
title: service_lb_policies
hide_title: false
hide_table_of_contents: false
keywords:
  - service_lb_policies
  - networkservices
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the service_lb_policies resource in the google networkservices service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>service_lb_policies</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="service_lb_policies" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.networkservices.service_lb_policies" /></td></tr>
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
    <td>Identifier. Name of the ServiceLbPolicy resource. It matches pattern `projects/&#123;project&#125;/locations/&#123;location&#125;/serviceLbPolicies/&#123;service_lb_policy_name&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="autoCapacityDrain" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration to automatically move traffic away for unhealthy IG/NEG for the associated Backend Service. (id: ServiceLbPolicyAutoCapacityDrain)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when this resource was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A free-text description of the resource. Max length 1024 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="failoverConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration related to health based failover. (id: ServiceLbPolicyFailoverConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="isolationConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration to provide isolation support for the associated Backend Service. (id: ServiceLbPolicyIsolationConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Set of label tags associated with the ServiceLbPolicy resource.</td>
</tr>
<tr>
    <td><CopyableCode code="loadBalancingAlgorithm" /></td>
    <td><code>string</code></td>
    <td>Optional. The type of load balancing algorithm to be used. The default behavior is WATERFALL_BY_REGION. (LOAD_BALANCING_ALGORITHM_UNSPECIFIED, SPRAY_TO_WORLD, SPRAY_TO_REGION, WATERFALL_BY_REGION, WATERFALL_BY_ZONE)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when this resource was last updated.</td>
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
    <td>Identifier. Name of the ServiceLbPolicy resource. It matches pattern `projects/&#123;project&#125;/locations/&#123;location&#125;/serviceLbPolicies/&#123;service_lb_policy_name&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="autoCapacityDrain" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration to automatically move traffic away for unhealthy IG/NEG for the associated Backend Service. (id: ServiceLbPolicyAutoCapacityDrain)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when this resource was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A free-text description of the resource. Max length 1024 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="failoverConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration related to health based failover. (id: ServiceLbPolicyFailoverConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="isolationConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration to provide isolation support for the associated Backend Service. (id: ServiceLbPolicyIsolationConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Set of label tags associated with the ServiceLbPolicy resource.</td>
</tr>
<tr>
    <td><CopyableCode code="loadBalancingAlgorithm" /></td>
    <td><code>string</code></td>
    <td>Optional. The type of load balancing algorithm to be used. The default behavior is WATERFALL_BY_REGION. (LOAD_BALANCING_ALGORITHM_UNSPECIFIED, SPRAY_TO_WORLD, SPRAY_TO_REGION, WATERFALL_BY_REGION, WATERFALL_BY_ZONE)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when this resource was last updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-service_lb_policies_id"><code>service_lb_policies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single ServiceLbPolicy.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists ServiceLbPolicies in a given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-service_lb_policy_id"><code>service_lb_policy_id</code></a></td>
    <td>Creates a new ServiceLbPolicy in a given project and location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-service_lb_policies_id"><code>service_lb_policies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the parameters of a single ServiceLbPolicy.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-service_lb_policies_id"><code>service_lb_policies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a single ServiceLbPolicy.</td>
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
<tr id="parameter-service_lb_policies_id">
    <td><CopyableCode code="service_lb_policies_id" /></td>
    <td><code>string</code></td>
    <td> (wire: serviceLbPoliciesId)</td>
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
<tr id="parameter-service_lb_policy_id">
    <td><CopyableCode code="service_lb_policy_id" /></td>
    <td><code>string</code></td>
    <td> (wire: serviceLbPolicyId)</td>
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

Gets details of a single ServiceLbPolicy.

```sql
SELECT
name,
autoCapacityDrain,
createTime,
description,
failoverConfig,
isolationConfig,
labels,
loadBalancingAlgorithm,
updateTime
FROM google.networkservices.service_lb_policies
WHERE locations_id = '{{ locations_id }}' -- required
AND service_lb_policies_id = '{{ service_lb_policies_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists ServiceLbPolicies in a given project and location.

```sql
SELECT
name,
autoCapacityDrain,
createTime,
description,
failoverConfig,
isolationConfig,
labels,
loadBalancingAlgorithm,
updateTime
FROM google.networkservices.service_lb_policies
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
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

Creates a new ServiceLbPolicy in a given project and location.

```sql
INSERT INTO google.networkservices.service_lb_policies (
data__autoCapacityDrain,
data__description,
data__failoverConfig,
data__isolationConfig,
data__labels,
data__loadBalancingAlgorithm,
data__name,
locations_id,
projectsId,
service_lb_policy_id
)
SELECT 
'{{ autoCapacityDrain }}',
'{{ description }}',
'{{ failoverConfig }}',
'{{ isolationConfig }}',
'{{ labels }}',
'{{ loadBalancingAlgorithm }}',
'{{ name }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ service_lb_policy_id }}'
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
- name: service_lb_policies
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the service_lb_policies resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the service_lb_policies resource.
    - name: autoCapacityDrain
      description: |
        Optional. Configuration to automatically move traffic away for unhealthy IG/NEG for the associated Backend Service.
      value:
        enable: {{ enable }}
    - name: description
      value: "{{ description }}"
      description: |
        Optional. A free-text description of the resource. Max length 1024 characters.
    - name: failoverConfig
      description: |
        Optional. Configuration related to health based failover.
      value:
        failoverHealthThreshold: {{ failoverHealthThreshold }}
    - name: isolationConfig
      description: |
        Optional. Configuration to provide isolation support for the associated Backend Service.
      value:
        isolationGranularity: "{{ isolationGranularity }}"
        isolationMode: "{{ isolationMode }}"
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Set of label tags associated with the ServiceLbPolicy resource.
    - name: loadBalancingAlgorithm
      value: "{{ loadBalancingAlgorithm }}"
      description: |
        Optional. The type of load balancing algorithm to be used. The default behavior is WATERFALL_BY_REGION.
      valid_values: ['LOAD_BALANCING_ALGORITHM_UNSPECIFIED', 'SPRAY_TO_WORLD', 'SPRAY_TO_REGION', 'WATERFALL_BY_REGION', 'WATERFALL_BY_ZONE']
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. Name of the ServiceLbPolicy resource. It matches pattern \`projects/{project}/locations/{location}/serviceLbPolicies/{service_lb_policy_name}\`.
    - name: service_lb_policy_id
      value: "{{ service_lb_policy_id }}"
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

Updates the parameters of a single ServiceLbPolicy.

```sql
UPDATE google.networkservices.service_lb_policies
SET 
data__autoCapacityDrain = '{{ autoCapacityDrain }}',
data__description = '{{ description }}',
data__failoverConfig = '{{ failoverConfig }}',
data__isolationConfig = '{{ isolationConfig }}',
data__labels = '{{ labels }}',
data__loadBalancingAlgorithm = '{{ loadBalancingAlgorithm }}',
data__name = '{{ name }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND service_lb_policies_id = '{{ service_lb_policies_id }}' --required
AND projectsId = '{{ projectsId }}' --required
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

Deletes a single ServiceLbPolicy.

```sql
DELETE FROM google.networkservices.service_lb_policies
WHERE locations_id = '{{ locations_id }}' --required
AND service_lb_policies_id = '{{ service_lb_policies_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
