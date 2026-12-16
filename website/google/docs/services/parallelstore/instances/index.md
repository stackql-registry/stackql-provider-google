--- 
title: instances
hide_title: false
hide_table_of_contents: false
keywords:
  - instances
  - parallelstore
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the instances resource in the google parallelstore service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>instances</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="instances" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.parallelstore.instances" /></td></tr>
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
    <td>Identifier. The resource name of the instance, in the format `projects/&#123;project&#125;/locations/&#123;location&#125;/instances/&#123;instance_id&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="accessPoints" /></td>
    <td><code>array</code></td>
    <td>Output only. A list of IPv4 addresses used for client side configuration.</td>
</tr>
<tr>
    <td><CopyableCode code="capacityGib" /></td>
    <td><code>string (int64)</code></td>
    <td>Required. Immutable. The instance's storage capacity in Gibibytes (GiB). Allowed values are between 12000 and 100000, in multiples of 4000; e.g., 12000, 16000, 20000, ...</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the instance was created.</td>
</tr>
<tr>
    <td><CopyableCode code="daosVersion" /></td>
    <td><code>string</code></td>
    <td>Output only. Deprecated: The version of DAOS software running in the instance.</td>
</tr>
<tr>
    <td><CopyableCode code="deploymentType" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The deployment type of the instance. Allowed values are: * `SCRATCH`: the instance is a scratch instance. * `PERSISTENT`: the instance is a persistent instance. (DEPLOYMENT_TYPE_UNSPECIFIED, SCRATCH, PERSISTENT)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. The description of the instance. 2048 characters or less.</td>
</tr>
<tr>
    <td><CopyableCode code="directoryStripeLevel" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. Stripe level for directories. Allowed values are: * `DIRECTORY_STRIPE_LEVEL_MIN`: recommended when directories contain a small number of files. * `DIRECTORY_STRIPE_LEVEL_BALANCED`: balances performance for workloads involving a mix of small and large directories. * `DIRECTORY_STRIPE_LEVEL_MAX`: recommended for directories with a large number of files. (DIRECTORY_STRIPE_LEVEL_UNSPECIFIED, DIRECTORY_STRIPE_LEVEL_MIN, DIRECTORY_STRIPE_LEVEL_BALANCED, DIRECTORY_STRIPE_LEVEL_MAX)</td>
</tr>
<tr>
    <td><CopyableCode code="effectiveReservedIpRange" /></td>
    <td><code>string</code></td>
    <td>Output only. Immutable. The ID of the IP address range being used by the instance's VPC network. This field is populated by the service and contains the value currently used by the service.</td>
</tr>
<tr>
    <td><CopyableCode code="fileStripeLevel" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. Stripe level for files. Allowed values are: * `FILE_STRIPE_LEVEL_MIN`: offers the best performance for small size files. * `FILE_STRIPE_LEVEL_BALANCED`: balances performance for workloads involving a mix of small and large files. * `FILE_STRIPE_LEVEL_MAX`: higher throughput performance for larger files. (FILE_STRIPE_LEVEL_UNSPECIFIED, FILE_STRIPE_LEVEL_MIN, FILE_STRIPE_LEVEL_BALANCED, FILE_STRIPE_LEVEL_MAX)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Cloud Labels are a flexible and lightweight mechanism for organizing cloud resources into groups that reflect a customer's organizational needs and deployment strategies. See https://cloud.google.com/resource-manager/docs/labels-overview for details.</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The name of the Compute Engine [VPC network](https://cloud.google.com/vpc/docs/vpc) to which the instance is connected.</td>
</tr>
<tr>
    <td><CopyableCode code="reservedIpRange" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The ID of the IP address range being used by the instance's VPC network. See [Configure a VPC network](https://cloud.google.com/parallelstore/docs/vpc#create_and_configure_the_vpc). If no ID is provided, all ranges are considered.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The instance state. (STATE_UNSPECIFIED, CREATING, ACTIVE, DELETING, FAILED, UPGRADING, REPAIRING)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the instance was updated.</td>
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
    <td>Identifier. The resource name of the instance, in the format `projects/&#123;project&#125;/locations/&#123;location&#125;/instances/&#123;instance_id&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="accessPoints" /></td>
    <td><code>array</code></td>
    <td>Output only. A list of IPv4 addresses used for client side configuration.</td>
</tr>
<tr>
    <td><CopyableCode code="capacityGib" /></td>
    <td><code>string (int64)</code></td>
    <td>Required. Immutable. The instance's storage capacity in Gibibytes (GiB). Allowed values are between 12000 and 100000, in multiples of 4000; e.g., 12000, 16000, 20000, ...</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the instance was created.</td>
</tr>
<tr>
    <td><CopyableCode code="daosVersion" /></td>
    <td><code>string</code></td>
    <td>Output only. Deprecated: The version of DAOS software running in the instance.</td>
</tr>
<tr>
    <td><CopyableCode code="deploymentType" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The deployment type of the instance. Allowed values are: * `SCRATCH`: the instance is a scratch instance. * `PERSISTENT`: the instance is a persistent instance. (DEPLOYMENT_TYPE_UNSPECIFIED, SCRATCH, PERSISTENT)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. The description of the instance. 2048 characters or less.</td>
</tr>
<tr>
    <td><CopyableCode code="directoryStripeLevel" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. Stripe level for directories. Allowed values are: * `DIRECTORY_STRIPE_LEVEL_MIN`: recommended when directories contain a small number of files. * `DIRECTORY_STRIPE_LEVEL_BALANCED`: balances performance for workloads involving a mix of small and large directories. * `DIRECTORY_STRIPE_LEVEL_MAX`: recommended for directories with a large number of files. (DIRECTORY_STRIPE_LEVEL_UNSPECIFIED, DIRECTORY_STRIPE_LEVEL_MIN, DIRECTORY_STRIPE_LEVEL_BALANCED, DIRECTORY_STRIPE_LEVEL_MAX)</td>
</tr>
<tr>
    <td><CopyableCode code="effectiveReservedIpRange" /></td>
    <td><code>string</code></td>
    <td>Output only. Immutable. The ID of the IP address range being used by the instance's VPC network. This field is populated by the service and contains the value currently used by the service.</td>
</tr>
<tr>
    <td><CopyableCode code="fileStripeLevel" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. Stripe level for files. Allowed values are: * `FILE_STRIPE_LEVEL_MIN`: offers the best performance for small size files. * `FILE_STRIPE_LEVEL_BALANCED`: balances performance for workloads involving a mix of small and large files. * `FILE_STRIPE_LEVEL_MAX`: higher throughput performance for larger files. (FILE_STRIPE_LEVEL_UNSPECIFIED, FILE_STRIPE_LEVEL_MIN, FILE_STRIPE_LEVEL_BALANCED, FILE_STRIPE_LEVEL_MAX)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Cloud Labels are a flexible and lightweight mechanism for organizing cloud resources into groups that reflect a customer's organizational needs and deployment strategies. See https://cloud.google.com/resource-manager/docs/labels-overview for details.</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The name of the Compute Engine [VPC network](https://cloud.google.com/vpc/docs/vpc) to which the instance is connected.</td>
</tr>
<tr>
    <td><CopyableCode code="reservedIpRange" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The ID of the IP address range being used by the instance's VPC network. See [Configure a VPC network](https://cloud.google.com/parallelstore/docs/vpc#create_and_configure_the_vpc). If no ID is provided, all ranges are considered.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The instance state. (STATE_UNSPECIFIED, CREATING, ACTIVE, DELETING, FAILED, UPGRADING, REPAIRING)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the instance was updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single instance.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all instances in a given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-instance_id"><code>instance_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a Parallelstore instance in a given project and location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the parameters of a single instance.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a single instance.</td>
</tr>
<tr>
    <td><a href="#export_data"><CopyableCode code="export_data" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-instancesId"><code>instancesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Copies data from Parallelstore to Cloud Storage.</td>
</tr>
<tr>
    <td><a href="#import_data"><CopyableCode code="import_data" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-instancesId"><code>instancesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Copies data from Cloud Storage to Parallelstore.</td>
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
<tr id="parameter-instancesId">
    <td><CopyableCode code="instancesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-instances_id">
    <td><CopyableCode code="instances_id" /></td>
    <td><code>string</code></td>
    <td> (wire: instancesId)</td>
</tr>
<tr id="parameter-locationsId">
    <td><CopyableCode code="locationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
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
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-instance_id">
    <td><CopyableCode code="instance_id" /></td>
    <td><code>string</code></td>
    <td> (wire: instanceId)</td>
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

Gets details of a single instance.

```sql
SELECT
name,
accessPoints,
capacityGib,
createTime,
daosVersion,
deploymentType,
description,
directoryStripeLevel,
effectiveReservedIpRange,
fileStripeLevel,
labels,
network,
reservedIpRange,
state,
updateTime
FROM google.parallelstore.instances
WHERE locations_id = '{{ locations_id }}' -- required
AND instances_id = '{{ instances_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists all instances in a given project and location.

```sql
SELECT
name,
accessPoints,
capacityGib,
createTime,
daosVersion,
deploymentType,
description,
directoryStripeLevel,
effectiveReservedIpRange,
fileStripeLevel,
labels,
network,
reservedIpRange,
state,
updateTime
FROM google.parallelstore.instances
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

Creates a Parallelstore instance in a given project and location.

```sql
INSERT INTO google.parallelstore.instances (
data__capacityGib,
data__deploymentType,
data__description,
data__directoryStripeLevel,
data__fileStripeLevel,
data__labels,
data__name,
data__network,
data__reservedIpRange,
locations_id,
projectsId,
instance_id,
request_id
)
SELECT 
'{{ capacityGib }}',
'{{ deploymentType }}',
'{{ description }}',
'{{ directoryStripeLevel }}',
'{{ fileStripeLevel }}',
'{{ labels }}',
'{{ name }}',
'{{ network }}',
'{{ reservedIpRange }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ instance_id }}',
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
- name: instances
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the instances resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the instances resource.
    - name: capacityGib
      value: "{{ capacityGib }}"
      description: |
        Required. Immutable. The instance's storage capacity in Gibibytes (GiB). Allowed values are between 12000 and 100000, in multiples of 4000; e.g., 12000, 16000, 20000, ...
    - name: deploymentType
      value: "{{ deploymentType }}"
      description: |
        Optional. Immutable. The deployment type of the instance. Allowed values are: * \`SCRATCH\`: the instance is a scratch instance. * \`PERSISTENT\`: the instance is a persistent instance.
      valid_values: ['DEPLOYMENT_TYPE_UNSPECIFIED', 'SCRATCH', 'PERSISTENT']
    - name: description
      value: "{{ description }}"
      description: |
        Optional. The description of the instance. 2048 characters or less.
    - name: directoryStripeLevel
      value: "{{ directoryStripeLevel }}"
      description: |
        Optional. Immutable. Stripe level for directories. Allowed values are: * \`DIRECTORY_STRIPE_LEVEL_MIN\`: recommended when directories contain a small number of files. * \`DIRECTORY_STRIPE_LEVEL_BALANCED\`: balances performance for workloads involving a mix of small and large directories. * \`DIRECTORY_STRIPE_LEVEL_MAX\`: recommended for directories with a large number of files.
      valid_values: ['DIRECTORY_STRIPE_LEVEL_UNSPECIFIED', 'DIRECTORY_STRIPE_LEVEL_MIN', 'DIRECTORY_STRIPE_LEVEL_BALANCED', 'DIRECTORY_STRIPE_LEVEL_MAX']
    - name: fileStripeLevel
      value: "{{ fileStripeLevel }}"
      description: |
        Optional. Immutable. Stripe level for files. Allowed values are: * \`FILE_STRIPE_LEVEL_MIN\`: offers the best performance for small size files. * \`FILE_STRIPE_LEVEL_BALANCED\`: balances performance for workloads involving a mix of small and large files. * \`FILE_STRIPE_LEVEL_MAX\`: higher throughput performance for larger files.
      valid_values: ['FILE_STRIPE_LEVEL_UNSPECIFIED', 'FILE_STRIPE_LEVEL_MIN', 'FILE_STRIPE_LEVEL_BALANCED', 'FILE_STRIPE_LEVEL_MAX']
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Cloud Labels are a flexible and lightweight mechanism for organizing cloud resources into groups that reflect a customer's organizational needs and deployment strategies. See https://cloud.google.com/resource-manager/docs/labels-overview for details.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name of the instance, in the format \`projects/{project}/locations/{location}/instances/{instance_id}\`.
    - name: network
      value: "{{ network }}"
      description: |
        Optional. Immutable. The name of the Compute Engine [VPC network](https://cloud.google.com/vpc/docs/vpc) to which the instance is connected.
    - name: reservedIpRange
      value: "{{ reservedIpRange }}"
      description: |
        Optional. Immutable. The ID of the IP address range being used by the instance's VPC network. See [Configure a VPC network](https://cloud.google.com/parallelstore/docs/vpc#create_and_configure_the_vpc). If no ID is provided, all ranges are considered.
    - name: instance_id
      value: "{{ instance_id }}"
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

Updates the parameters of a single instance.

```sql
UPDATE google.parallelstore.instances
SET 
data__capacityGib = '{{ capacityGib }}',
data__deploymentType = '{{ deploymentType }}',
data__description = '{{ description }}',
data__directoryStripeLevel = '{{ directoryStripeLevel }}',
data__fileStripeLevel = '{{ fileStripeLevel }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__network = '{{ network }}',
data__reservedIpRange = '{{ reservedIpRange }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND instances_id = '{{ instances_id }}' --required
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

Deletes a single instance.

```sql
DELETE FROM google.parallelstore.instances
WHERE locations_id = '{{ locations_id }}' --required
AND instances_id = '{{ instances_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="export_data"
    values={[
        { label: 'export_data', value: 'export_data' },
        { label: 'import_data', value: 'import_data' }
    ]}
>
<TabItem value="export_data">

Copies data from Parallelstore to Cloud Storage.

```sql
EXEC google.parallelstore.instances.export_data 
@locationsId='{{ locationsId }}' --required, 
@instancesId='{{ instancesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"destinationGcsBucket": "{{ destinationGcsBucket }}", 
"metadataOptions": "{{ metadataOptions }}", 
"requestId": "{{ requestId }}", 
"serviceAccount": "{{ serviceAccount }}", 
"sourceParallelstore": "{{ sourceParallelstore }}"
}'
;
```
</TabItem>
<TabItem value="import_data">

Copies data from Cloud Storage to Parallelstore.

```sql
EXEC google.parallelstore.instances.import_data 
@locationsId='{{ locationsId }}' --required, 
@instancesId='{{ instancesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"destinationParallelstore": "{{ destinationParallelstore }}", 
"metadataOptions": "{{ metadataOptions }}", 
"requestId": "{{ requestId }}", 
"serviceAccount": "{{ serviceAccount }}", 
"sourceGcsBucket": "{{ sourceGcsBucket }}"
}'
;
```
</TabItem>
</Tabs>
