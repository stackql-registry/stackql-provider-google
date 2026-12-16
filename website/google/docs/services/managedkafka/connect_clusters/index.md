--- 
title: connect_clusters
hide_title: false
hide_table_of_contents: false
keywords:
  - connect_clusters
  - managedkafka
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the connect_clusters resource in the google managedkafka service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>connect_clusters</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="connect_clusters" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.managedkafka.connect_clusters" /></td></tr>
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
    <td>Identifier. The name of the Kafka Connect cluster. Structured like: projects/&#123;project_number&#125;/locations/&#123;location&#125;/connectClusters/&#123;connect_cluster_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="capacityConfig" /></td>
    <td><code>object</code></td>
    <td>Required. Capacity configuration for the Kafka Connect cluster. (id: CapacityConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="config" /></td>
    <td><code>object</code></td>
    <td>Optional. Reserved for future use. This field is meant for worker config overrides, but is unsupported for now.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the cluster was created.</td>
</tr>
<tr>
    <td><CopyableCode code="gcpConfig" /></td>
    <td><code>object</code></td>
    <td>Required. Configuration properties for a Kafka Connect cluster deployed to Google Cloud Platform. (id: ConnectGcpConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="kafkaCluster" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The name of the Kafka cluster this Kafka Connect cluster is attached to. Structured like: projects/&#123;project&#125;/locations/&#123;location&#125;/clusters/&#123;cluster&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels as key value pairs.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The current state of the Kafka Connect cluster. (STATE_UNSPECIFIED, CREATING, ACTIVE, DELETING, DETACHED)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the cluster was last updated.</td>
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
    <td>Identifier. The name of the Kafka Connect cluster. Structured like: projects/&#123;project_number&#125;/locations/&#123;location&#125;/connectClusters/&#123;connect_cluster_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="capacityConfig" /></td>
    <td><code>object</code></td>
    <td>Required. Capacity configuration for the Kafka Connect cluster. (id: CapacityConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="config" /></td>
    <td><code>object</code></td>
    <td>Optional. Reserved for future use. This field is meant for worker config overrides, but is unsupported for now.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the cluster was created.</td>
</tr>
<tr>
    <td><CopyableCode code="gcpConfig" /></td>
    <td><code>object</code></td>
    <td>Required. Configuration properties for a Kafka Connect cluster deployed to Google Cloud Platform. (id: ConnectGcpConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="kafkaCluster" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The name of the Kafka cluster this Kafka Connect cluster is attached to. Structured like: projects/&#123;project&#125;/locations/&#123;location&#125;/clusters/&#123;cluster&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels as key value pairs.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The current state of the Kafka Connect cluster. (STATE_UNSPECIFIED, CREATING, ACTIVE, DELETING, DETACHED)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the cluster was last updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connect_clusters_id"><code>connect_clusters_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Returns the properties of a single Kafka Connect cluster.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the Kafka Connect clusters in a given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-connect_cluster_id"><code>connect_cluster_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a new Kafka Connect cluster in a given project and location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connect_clusters_id"><code>connect_clusters_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the properties of a single Kafka Connect cluster.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connect_clusters_id"><code>connect_clusters_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a single Connect cluster.</td>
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
<tr id="parameter-connect_clusters_id">
    <td><CopyableCode code="connect_clusters_id" /></td>
    <td><code>string</code></td>
    <td> (wire: connectClustersId)</td>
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
<tr id="parameter-connect_cluster_id">
    <td><CopyableCode code="connect_cluster_id" /></td>
    <td><code>string</code></td>
    <td> (wire: connectClusterId)</td>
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

Returns the properties of a single Kafka Connect cluster.

```sql
SELECT
name,
capacityConfig,
config,
createTime,
gcpConfig,
kafkaCluster,
labels,
satisfiesPzi,
satisfiesPzs,
state,
updateTime
FROM google.managedkafka.connect_clusters
WHERE locations_id = '{{ locations_id }}' -- required
AND connect_clusters_id = '{{ connect_clusters_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists the Kafka Connect clusters in a given project and location.

```sql
SELECT
name,
capacityConfig,
config,
createTime,
gcpConfig,
kafkaCluster,
labels,
satisfiesPzi,
satisfiesPzs,
state,
updateTime
FROM google.managedkafka.connect_clusters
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

Creates a new Kafka Connect cluster in a given project and location.

```sql
INSERT INTO google.managedkafka.connect_clusters (
data__capacityConfig,
data__config,
data__gcpConfig,
data__kafkaCluster,
data__labels,
data__name,
locations_id,
projectsId,
connect_cluster_id,
request_id
)
SELECT 
'{{ capacityConfig }}',
'{{ config }}',
'{{ gcpConfig }}',
'{{ kafkaCluster }}',
'{{ labels }}',
'{{ name }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ connect_cluster_id }}',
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
- name: connect_clusters
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the connect_clusters resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the connect_clusters resource.
    - name: capacityConfig
      description: |
        Required. Capacity configuration for the Kafka Connect cluster.
      value:
        memoryBytes: "{{ memoryBytes }}"
        vcpuCount: "{{ vcpuCount }}"
    - name: config
      value: "{{ config }}"
      description: |
        Optional. Reserved for future use. This field is meant for worker config overrides, but is unsupported for now.
    - name: gcpConfig
      description: |
        Required. Configuration properties for a Kafka Connect cluster deployed to Google Cloud Platform.
      value:
        accessConfig:
          networkConfigs:
            - additionalSubnets: "{{ additionalSubnets }}"
              dnsDomainNames: "{{ dnsDomainNames }}"
              primarySubnet: "{{ primarySubnet }}"
        secretPaths:
          - "{{ secretPaths }}"
    - name: kafkaCluster
      value: "{{ kafkaCluster }}"
      description: |
        Required. Immutable. The name of the Kafka cluster this Kafka Connect cluster is attached to. Structured like: projects/{project}/locations/{location}/clusters/{cluster}
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Labels as key value pairs.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The name of the Kafka Connect cluster. Structured like: projects/{project_number}/locations/{location}/connectClusters/{connect_cluster_id}
    - name: connect_cluster_id
      value: "{{ connect_cluster_id }}"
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

Updates the properties of a single Kafka Connect cluster.

```sql
UPDATE google.managedkafka.connect_clusters
SET 
data__capacityConfig = '{{ capacityConfig }}',
data__config = '{{ config }}',
data__gcpConfig = '{{ gcpConfig }}',
data__kafkaCluster = '{{ kafkaCluster }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND connect_clusters_id = '{{ connect_clusters_id }}' --required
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

Deletes a single Connect cluster.

```sql
DELETE FROM google.managedkafka.connect_clusters
WHERE locations_id = '{{ locations_id }}' --required
AND connect_clusters_id = '{{ connect_clusters_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>
