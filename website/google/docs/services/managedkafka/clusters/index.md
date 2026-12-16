--- 
title: clusters
hide_title: false
hide_table_of_contents: false
keywords:
  - clusters
  - managedkafka
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the clusters resource in the google managedkafka service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>clusters</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="clusters" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.managedkafka.clusters" /></td></tr>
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
    <td>Identifier. The name of the cluster. Structured like: projects/&#123;project_number&#125;/locations/&#123;location&#125;/clusters/&#123;cluster_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="bootstrapAddress" /></td>
    <td><code>string</code></td>
    <td>Output only. The bootstrap address of the Kafka cluster. The returned address format is: `bootstrap-...managedkafka.s.cloud.goog` or `bootstrap...managedkafka..cloud.goog` (legacy format). ## Examples: `bootstrap-nol2mecj8p94jhx2ge2rg54579a.c0aad26f.europe-west1.managedkafka.s.cloud.goog` - `bootstrap.my-cluster.us-central1.managedkafka.my-project.cloud.goog` The port number is omitted so clients can connect to their target listener (for example, `:9092` for TLS or `:9094` for mTLS).</td>
</tr>
<tr>
    <td><CopyableCode code="brokerCapacityConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Capacity configuration at a per-broker level within the Kafka cluster. The config will be appled to each broker in the cluster. (id: BrokerCapacityConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="brokerDetails" /></td>
    <td><code>array</code></td>
    <td>Output only. Only populated when FULL view is requested. Details of each broker in the cluster.</td>
</tr>
<tr>
    <td><CopyableCode code="capacityConfig" /></td>
    <td><code>object</code></td>
    <td>Required. Capacity configuration for the Kafka cluster. (id: CapacityConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the cluster was created.</td>
</tr>
<tr>
    <td><CopyableCode code="effectiveCapacityConfig" /></td>
    <td><code>object</code></td>
    <td>Output only. Only populated when FULL view is requested. The effective capacity configuration of the cluster. (id: EffectiveCapacityConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="gcpConfig" /></td>
    <td><code>object</code></td>
    <td>Required. Configuration properties for a Kafka cluster deployed to Google Cloud Platform. (id: GcpConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="kafkaVersion" /></td>
    <td><code>string</code></td>
    <td>Optional. The Apache Kafka version of the cluster. Specifically, this value is the finalized metadata version. If not specified during cluster creation, defaults to `3.7.x`. Supported values: `3.7.x`.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels as key value pairs.</td>
</tr>
<tr>
    <td><CopyableCode code="publicClusterDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. Details of the public cluster feature for the Kafka cluster. (id: PublicClusterDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="rebalanceConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Rebalance configuration for the Kafka cluster. (id: RebalanceConfig)</td>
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
    <td>Output only. The current state of the cluster. (STATE_UNSPECIFIED, CREATING, ACTIVE, DELETING, UPDATING)</td>
</tr>
<tr>
    <td><CopyableCode code="tlsConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. TLS configuration for the Kafka cluster. (id: TlsConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="updateOptions" /></td>
    <td><code>object</code></td>
    <td>Optional. UpdateOptions represents options that control how updates to the cluster are applied. (id: UpdateOptions)</td>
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
    <td>Identifier. The name of the cluster. Structured like: projects/&#123;project_number&#125;/locations/&#123;location&#125;/clusters/&#123;cluster_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="bootstrapAddress" /></td>
    <td><code>string</code></td>
    <td>Output only. The bootstrap address of the Kafka cluster. The returned address format is: `bootstrap-...managedkafka.s.cloud.goog` or `bootstrap...managedkafka..cloud.goog` (legacy format). ## Examples: `bootstrap-nol2mecj8p94jhx2ge2rg54579a.c0aad26f.europe-west1.managedkafka.s.cloud.goog` - `bootstrap.my-cluster.us-central1.managedkafka.my-project.cloud.goog` The port number is omitted so clients can connect to their target listener (for example, `:9092` for TLS or `:9094` for mTLS).</td>
</tr>
<tr>
    <td><CopyableCode code="brokerCapacityConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Capacity configuration at a per-broker level within the Kafka cluster. The config will be appled to each broker in the cluster. (id: BrokerCapacityConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="brokerDetails" /></td>
    <td><code>array</code></td>
    <td>Output only. Only populated when FULL view is requested. Details of each broker in the cluster.</td>
</tr>
<tr>
    <td><CopyableCode code="capacityConfig" /></td>
    <td><code>object</code></td>
    <td>Required. Capacity configuration for the Kafka cluster. (id: CapacityConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the cluster was created.</td>
</tr>
<tr>
    <td><CopyableCode code="effectiveCapacityConfig" /></td>
    <td><code>object</code></td>
    <td>Output only. Only populated when FULL view is requested. The effective capacity configuration of the cluster. (id: EffectiveCapacityConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="gcpConfig" /></td>
    <td><code>object</code></td>
    <td>Required. Configuration properties for a Kafka cluster deployed to Google Cloud Platform. (id: GcpConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="kafkaVersion" /></td>
    <td><code>string</code></td>
    <td>Optional. The Apache Kafka version of the cluster. Specifically, this value is the finalized metadata version. If not specified during cluster creation, defaults to `3.7.x`. Supported values: `3.7.x`.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels as key value pairs.</td>
</tr>
<tr>
    <td><CopyableCode code="publicClusterDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. Details of the public cluster feature for the Kafka cluster. (id: PublicClusterDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="rebalanceConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Rebalance configuration for the Kafka cluster. (id: RebalanceConfig)</td>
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
    <td>Output only. The current state of the cluster. (STATE_UNSPECIFIED, CREATING, ACTIVE, DELETING, UPDATING)</td>
</tr>
<tr>
    <td><CopyableCode code="tlsConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. TLS configuration for the Kafka cluster. (id: TlsConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="updateOptions" /></td>
    <td><code>object</code></td>
    <td>Optional. UpdateOptions represents options that control how updates to the cluster are applied. (id: UpdateOptions)</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-clusters_id"><code>clusters_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-view"><code>view</code></a></td>
    <td>Returns the properties of a single cluster.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the clusters in a given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-cluster_id"><code>cluster_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a new cluster in a given project and location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-clusters_id"><code>clusters_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the properties of a single cluster.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-clusters_id"><code>clusters_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a single cluster.</td>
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
<tr id="parameter-clusters_id">
    <td><CopyableCode code="clusters_id" /></td>
    <td><code>string</code></td>
    <td> (wire: clustersId)</td>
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
<tr id="parameter-cluster_id">
    <td><CopyableCode code="cluster_id" /></td>
    <td><code>string</code></td>
    <td> (wire: clusterId)</td>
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
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Returns the properties of a single cluster.

```sql
SELECT
name,
bootstrapAddress,
brokerCapacityConfig,
brokerDetails,
capacityConfig,
createTime,
effectiveCapacityConfig,
gcpConfig,
kafkaVersion,
labels,
publicClusterDetails,
rebalanceConfig,
satisfiesPzi,
satisfiesPzs,
state,
tlsConfig,
updateOptions,
updateTime
FROM google.managedkafka.clusters
WHERE locations_id = '{{ locations_id }}' -- required
AND clusters_id = '{{ clusters_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND view = '{{ view }}'
;
```
</TabItem>
<TabItem value="list">

Lists the clusters in a given project and location.

```sql
SELECT
name,
bootstrapAddress,
brokerCapacityConfig,
brokerDetails,
capacityConfig,
createTime,
effectiveCapacityConfig,
gcpConfig,
kafkaVersion,
labels,
publicClusterDetails,
rebalanceConfig,
satisfiesPzi,
satisfiesPzs,
state,
tlsConfig,
updateOptions,
updateTime
FROM google.managedkafka.clusters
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

Creates a new cluster in a given project and location.

```sql
INSERT INTO google.managedkafka.clusters (
data__brokerCapacityConfig,
data__capacityConfig,
data__gcpConfig,
data__kafkaVersion,
data__labels,
data__name,
data__rebalanceConfig,
data__tlsConfig,
data__updateOptions,
locations_id,
projectsId,
cluster_id,
request_id
)
SELECT 
'{{ brokerCapacityConfig }}',
'{{ capacityConfig }}',
'{{ gcpConfig }}',
'{{ kafkaVersion }}',
'{{ labels }}',
'{{ name }}',
'{{ rebalanceConfig }}',
'{{ tlsConfig }}',
'{{ updateOptions }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ cluster_id }}',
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
- name: clusters
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the clusters resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the clusters resource.
    - name: brokerCapacityConfig
      description: |
        Optional. Capacity configuration at a per-broker level within the Kafka cluster. The config will be appled to each broker in the cluster.
      value:
        diskSizeGib: "{{ diskSizeGib }}"
    - name: capacityConfig
      description: |
        Required. Capacity configuration for the Kafka cluster.
      value:
        memoryBytes: "{{ memoryBytes }}"
        vcpuCount: "{{ vcpuCount }}"
    - name: gcpConfig
      description: |
        Required. Configuration properties for a Kafka cluster deployed to Google Cloud Platform.
      value:
        accessConfig:
          networkConfigs:
            - subnet: "{{ subnet }}"
          publicClusterConfig:
            allowedSourceIpRanges:
              - "{{ allowedSourceIpRanges }}"
        kmsKey: "{{ kmsKey }}"
    - name: kafkaVersion
      value: "{{ kafkaVersion }}"
      description: |
        Optional. The Apache Kafka version of the cluster. Specifically, this value is the finalized metadata version. If not specified during cluster creation, defaults to \`3.7.x\`. Supported values: \`3.7.x\`.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Labels as key value pairs.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The name of the cluster. Structured like: projects/{project_number}/locations/{location}/clusters/{cluster_id}
    - name: rebalanceConfig
      description: |
        Optional. Rebalance configuration for the Kafka cluster.
      value:
        mode: "{{ mode }}"
    - name: tlsConfig
      description: |
        Optional. TLS configuration for the Kafka cluster.
      value:
        sslPrincipalMappingRules: "{{ sslPrincipalMappingRules }}"
        trustConfig:
          casConfigs:
            - caPool: "{{ caPool }}"
    - name: updateOptions
      description: |
        Optional. UpdateOptions represents options that control how updates to the cluster are applied.
      value:
        allowBrokerDownscaleOnClusterUpscale: {{ allowBrokerDownscaleOnClusterUpscale }}
    - name: cluster_id
      value: "{{ cluster_id }}"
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

Updates the properties of a single cluster.

```sql
UPDATE google.managedkafka.clusters
SET 
data__brokerCapacityConfig = '{{ brokerCapacityConfig }}',
data__capacityConfig = '{{ capacityConfig }}',
data__gcpConfig = '{{ gcpConfig }}',
data__kafkaVersion = '{{ kafkaVersion }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__rebalanceConfig = '{{ rebalanceConfig }}',
data__tlsConfig = '{{ tlsConfig }}',
data__updateOptions = '{{ updateOptions }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND clusters_id = '{{ clusters_id }}' --required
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

Deletes a single cluster.

```sql
DELETE FROM google.managedkafka.clusters
WHERE locations_id = '{{ locations_id }}' --required
AND clusters_id = '{{ clusters_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>
