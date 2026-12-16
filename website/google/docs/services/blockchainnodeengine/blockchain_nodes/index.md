--- 
title: blockchain_nodes
hide_title: false
hide_table_of_contents: false
keywords:
  - blockchain_nodes
  - blockchainnodeengine
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the blockchain_nodes resource in the google blockchainnodeengine service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>blockchain_nodes</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="blockchain_nodes" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.blockchainnodeengine.blockchain_nodes" /></td></tr>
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
    <td>Output only. The fully qualified name of the blockchain node. e.g. `projects/my-project/locations/us-central1/blockchainNodes/my-node`.</td>
</tr>
<tr>
    <td><CopyableCode code="blockchainType" /></td>
    <td><code>string</code></td>
    <td>Immutable. The blockchain type of the node. (BLOCKCHAIN_TYPE_UNSPECIFIED, ETHEREUM)</td>
</tr>
<tr>
    <td><CopyableCode code="connectionInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. The connection information used to interact with a blockchain node. (id: ConnectionInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp at which the blockchain node was first created.</td>
</tr>
<tr>
    <td><CopyableCode code="ethereumDetails" /></td>
    <td><code>object</code></td>
    <td>Ethereum-specific blockchain node details. (id: EthereumDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>User-provided key-value pairs.</td>
</tr>
<tr>
    <td><CopyableCode code="privateServiceConnectEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. When true, the node is only accessible via Private Service Connect; no public endpoints are exposed. Otherwise, the node is only accessible via public endpoints. Warning: These nodes are deprecated, please use public endpoints instead.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. A status representing the state of the node. (STATE_UNSPECIFIED, CREATING, DELETING, RUNNING, ERROR, UPDATING, REPAIRING, RECONCILING, SYNCING)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp at which the blockchain node was last updated.</td>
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
    <td>Output only. The fully qualified name of the blockchain node. e.g. `projects/my-project/locations/us-central1/blockchainNodes/my-node`.</td>
</tr>
<tr>
    <td><CopyableCode code="blockchainType" /></td>
    <td><code>string</code></td>
    <td>Immutable. The blockchain type of the node. (BLOCKCHAIN_TYPE_UNSPECIFIED, ETHEREUM)</td>
</tr>
<tr>
    <td><CopyableCode code="connectionInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. The connection information used to interact with a blockchain node. (id: ConnectionInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp at which the blockchain node was first created.</td>
</tr>
<tr>
    <td><CopyableCode code="ethereumDetails" /></td>
    <td><code>object</code></td>
    <td>Ethereum-specific blockchain node details. (id: EthereumDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>User-provided key-value pairs.</td>
</tr>
<tr>
    <td><CopyableCode code="privateServiceConnectEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. When true, the node is only accessible via Private Service Connect; no public endpoints are exposed. Otherwise, the node is only accessible via public endpoints. Warning: These nodes are deprecated, please use public endpoints instead.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. A status representing the state of the node. (STATE_UNSPECIFIED, CREATING, DELETING, RUNNING, ERROR, UPDATING, REPAIRING, RECONCILING, SYNCING)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp at which the blockchain node was last updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-blockchain_nodes_id"><code>blockchain_nodes_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single blockchain node.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists blockchain nodes in a given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-blockchain_node_id"><code>blockchain_node_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a new blockchain node in a given project and location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-blockchain_nodes_id"><code>blockchain_nodes_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the parameters of a single blockchain node.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-blockchain_nodes_id"><code>blockchain_nodes_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a single blockchain node.</td>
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
<tr id="parameter-blockchain_nodes_id">
    <td><CopyableCode code="blockchain_nodes_id" /></td>
    <td><code>string</code></td>
    <td> (wire: blockchainNodesId)</td>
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
<tr id="parameter-blockchain_node_id">
    <td><CopyableCode code="blockchain_node_id" /></td>
    <td><code>string</code></td>
    <td> (wire: blockchainNodeId)</td>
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

Gets details of a single blockchain node.

```sql
SELECT
name,
blockchainType,
connectionInfo,
createTime,
ethereumDetails,
labels,
privateServiceConnectEnabled,
state,
updateTime
FROM google.blockchainnodeengine.blockchain_nodes
WHERE locations_id = '{{ locations_id }}' -- required
AND blockchain_nodes_id = '{{ blockchain_nodes_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists blockchain nodes in a given project and location.

```sql
SELECT
name,
blockchainType,
connectionInfo,
createTime,
ethereumDetails,
labels,
privateServiceConnectEnabled,
state,
updateTime
FROM google.blockchainnodeengine.blockchain_nodes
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

Creates a new blockchain node in a given project and location.

```sql
INSERT INTO google.blockchainnodeengine.blockchain_nodes (
data__blockchainType,
data__ethereumDetails,
data__labels,
data__privateServiceConnectEnabled,
locations_id,
projectsId,
blockchain_node_id,
request_id
)
SELECT 
'{{ blockchainType }}',
'{{ ethereumDetails }}',
'{{ labels }}',
{{ privateServiceConnectEnabled }},
'{{ locations_id }}',
'{{ projectsId }}',
'{{ blockchain_node_id }}',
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
- name: blockchain_nodes
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the blockchain_nodes resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the blockchain_nodes resource.
    - name: blockchainType
      value: "{{ blockchainType }}"
      description: |
        Immutable. The blockchain type of the node.
      valid_values: ['BLOCKCHAIN_TYPE_UNSPECIFIED', 'ETHEREUM']
    - name: ethereumDetails
      description: |
        Ethereum-specific blockchain node details.
      value:
        additionalEndpoints:
          beaconApiEndpoint: "{{ beaconApiEndpoint }}"
          beaconPrometheusMetricsApiEndpoint: "{{ beaconPrometheusMetricsApiEndpoint }}"
          executionClientPrometheusMetricsApiEndpoint: "{{ executionClientPrometheusMetricsApiEndpoint }}"
        apiEnableAdmin: {{ apiEnableAdmin }}
        apiEnableDebug: {{ apiEnableDebug }}
        consensusClient: "{{ consensusClient }}"
        executionClient: "{{ executionClient }}"
        gethDetails:
          garbageCollectionMode: "{{ garbageCollectionMode }}"
        network: "{{ network }}"
        nodeType: "{{ nodeType }}"
        validatorConfig:
          beaconFeeRecipient: "{{ beaconFeeRecipient }}"
          managedValidatorClient: {{ managedValidatorClient }}
          mevRelayUrls:
            - "{{ mevRelayUrls }}"
    - name: labels
      value: "{{ labels }}"
      description: |
        User-provided key-value pairs.
    - name: privateServiceConnectEnabled
      value: {{ privateServiceConnectEnabled }}
      description: |
        Optional. When true, the node is only accessible via Private Service Connect; no public endpoints are exposed. Otherwise, the node is only accessible via public endpoints. Warning: These nodes are deprecated, please use public endpoints instead.
    - name: blockchain_node_id
      value: "{{ blockchain_node_id }}"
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

Updates the parameters of a single blockchain node.

```sql
UPDATE google.blockchainnodeengine.blockchain_nodes
SET 
data__blockchainType = '{{ blockchainType }}',
data__ethereumDetails = '{{ ethereumDetails }}',
data__labels = '{{ labels }}',
data__privateServiceConnectEnabled = {{ privateServiceConnectEnabled }}
WHERE 
locations_id = '{{ locations_id }}' --required
AND blockchain_nodes_id = '{{ blockchain_nodes_id }}' --required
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

Deletes a single blockchain node.

```sql
DELETE FROM google.blockchainnodeengine.blockchain_nodes
WHERE locations_id = '{{ locations_id }}' --required
AND blockchain_nodes_id = '{{ blockchain_nodes_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>
