--- 
title: queued_resources
hide_title: false
hide_table_of_contents: false
keywords:
  - queued_resources
  - tpu
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the queued_resources resource in the google tpu service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>queued_resources</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="queued_resources" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.tpu.queued_resources" /></td></tr>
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
    <td>Output only. Immutable. The name of the QueuedResource.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the QueuedResource was created.</td>
</tr>
<tr>
    <td><CopyableCode code="guaranteed" /></td>
    <td><code>object</code></td>
    <td>Optional. The Guaranteed tier (id: Guaranteed)</td>
</tr>
<tr>
    <td><CopyableCode code="queueingPolicy" /></td>
    <td><code>object</code></td>
    <td>Optional. The queueing policy of the QueuedRequest. (id: QueueingPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="reservationName" /></td>
    <td><code>string</code></td>
    <td>Optional. Name of the reservation in which the resource should be provisioned. Format: projects/&#123;project&#125;/locations/&#123;zone&#125;/reservations/&#123;reservation&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="spot" /></td>
    <td><code>object</code></td>
    <td>Optional. The Spot tier. (id: Spot)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>object</code></td>
    <td>Output only. State of the QueuedResource request. (id: QueuedResourceState)</td>
</tr>
<tr>
    <td><CopyableCode code="tpu" /></td>
    <td><code>object</code></td>
    <td>Optional. Defines a TPU resource. (id: Tpu)</td>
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
    <td>Output only. Immutable. The name of the QueuedResource.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the QueuedResource was created.</td>
</tr>
<tr>
    <td><CopyableCode code="guaranteed" /></td>
    <td><code>object</code></td>
    <td>Optional. The Guaranteed tier (id: Guaranteed)</td>
</tr>
<tr>
    <td><CopyableCode code="queueingPolicy" /></td>
    <td><code>object</code></td>
    <td>Optional. The queueing policy of the QueuedRequest. (id: QueueingPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="reservationName" /></td>
    <td><code>string</code></td>
    <td>Optional. Name of the reservation in which the resource should be provisioned. Format: projects/&#123;project&#125;/locations/&#123;zone&#125;/reservations/&#123;reservation&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="spot" /></td>
    <td><code>object</code></td>
    <td>Optional. The Spot tier. (id: Spot)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>object</code></td>
    <td>Output only. State of the QueuedResource request. (id: QueuedResourceState)</td>
</tr>
<tr>
    <td><CopyableCode code="tpu" /></td>
    <td><code>object</code></td>
    <td>Optional. Defines a TPU resource. (id: Tpu)</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-queued_resources_id"><code>queued_resources_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a queued resource.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists queued resources.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-queued_resource_id"><code>queued_resource_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a QueuedResource TPU instance.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-queued_resources_id"><code>queued_resources_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-force"><code>force</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a QueuedResource TPU instance.</td>
</tr>
<tr>
    <td><a href="#reset"><CopyableCode code="reset" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-queuedResourcesId"><code>queuedResourcesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Resets a QueuedResource TPU instance</td>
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
<tr id="parameter-queuedResourcesId">
    <td><CopyableCode code="queuedResourcesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-queued_resources_id">
    <td><CopyableCode code="queued_resources_id" /></td>
    <td><code>string</code></td>
    <td> (wire: queuedResourcesId)</td>
</tr>
<tr id="parameter-force">
    <td><CopyableCode code="force" /></td>
    <td><code>boolean</code></td>
    <td></td>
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
<tr id="parameter-queued_resource_id">
    <td><CopyableCode code="queued_resource_id" /></td>
    <td><code>string</code></td>
    <td> (wire: queuedResourceId)</td>
</tr>
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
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

Gets details of a queued resource.

```sql
SELECT
name,
createTime,
guaranteed,
queueingPolicy,
reservationName,
spot,
state,
tpu
FROM google.tpu.queued_resources
WHERE locations_id = '{{ locations_id }}' -- required
AND queued_resources_id = '{{ queued_resources_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists queued resources.

```sql
SELECT
name,
createTime,
guaranteed,
queueingPolicy,
reservationName,
spot,
state,
tpu
FROM google.tpu.queued_resources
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

Creates a QueuedResource TPU instance.

```sql
INSERT INTO google.tpu.queued_resources (
data__guaranteed,
data__queueingPolicy,
data__reservationName,
data__spot,
data__tpu,
locations_id,
projectsId,
queued_resource_id,
request_id
)
SELECT 
'{{ guaranteed }}',
'{{ queueingPolicy }}',
'{{ reservationName }}',
'{{ spot }}',
'{{ tpu }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ queued_resource_id }}',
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
- name: queued_resources
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the queued_resources resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the queued_resources resource.
    - name: guaranteed
      description: |
        Optional. The Guaranteed tier
      value:
        minDuration: "{{ minDuration }}"
    - name: queueingPolicy
      description: |
        Optional. The queueing policy of the QueuedRequest.
      value:
        validAfterDuration: "{{ validAfterDuration }}"
        validAfterTime: "{{ validAfterTime }}"
        validInterval:
          endTime: "{{ endTime }}"
          startTime: "{{ startTime }}"
        validUntilDuration: "{{ validUntilDuration }}"
        validUntilTime: "{{ validUntilTime }}"
    - name: reservationName
      value: "{{ reservationName }}"
      description: |
        Optional. Name of the reservation in which the resource should be provisioned. Format: projects/{project}/locations/{zone}/reservations/{reservation}
    - name: spot
      value: "{{ spot }}"
      description: |
        Optional. The Spot tier.
    - name: tpu
      description: |
        Optional. Defines a TPU resource.
      value:
        nodeSpec:
          - multisliceParams:
              nodeCount: {{ nodeCount }}
              nodeIdPrefix: "{{ nodeIdPrefix }}"
            node:
              acceleratorConfig:
                topology: "{{ topology }}"
                type: "{{ type }}"
              acceleratorType: "{{ acceleratorType }}"
              apiVersion: "{{ apiVersion }}"
              bootDiskConfig:
                customerEncryptionKey:
                  kmsKeyName: "{{ kmsKeyName }}"
              cidrBlock: "{{ cidrBlock }}"
              createTime: "{{ createTime }}"
              dataDisks:
                - mode: "{{ mode }}"
                  sourceDisk: "{{ sourceDisk }}"
              description: "{{ description }}"
              health: "{{ health }}"
              healthDescription: "{{ healthDescription }}"
              id: "{{ id }}"
              labels: "{{ labels }}"
              metadata: "{{ metadata }}"
              multisliceNode: {{ multisliceNode }}
              name: "{{ name }}"
              networkConfig:
                canIpForward: {{ canIpForward }}
                enableExternalIps: {{ enableExternalIps }}
                network: "{{ network }}"
                queueCount: {{ queueCount }}
                subnetwork: "{{ subnetwork }}"
              networkConfigs:
                - canIpForward: {{ canIpForward }}
                  enableExternalIps: {{ enableExternalIps }}
                  network: "{{ network }}"
                  queueCount: {{ queueCount }}
                  subnetwork: "{{ subnetwork }}"
              networkEndpoints:
                - accessConfig:
                    externalIp: "{{ externalIp }}"
                  ipAddress: "{{ ipAddress }}"
                  port: {{ port }}
              protectionTier: "{{ protectionTier }}"
              queuedResource: "{{ queuedResource }}"
              runtimeVersion: "{{ runtimeVersion }}"
              schedulingConfig:
                preemptible: {{ preemptible }}
                reserved: {{ reserved }}
                spot: {{ spot }}
              serviceAccount:
                email: "{{ email }}"
                scope:
                  - "{{ scope }}"
              shieldedInstanceConfig:
                enableSecureBoot: {{ enableSecureBoot }}
              state: "{{ state }}"
              symptoms:
                - createTime: "{{ createTime }}"
                  details: "{{ details }}"
                  symptomType: "{{ symptomType }}"
                  workerId: "{{ workerId }}"
              tags:
                - "{{ tags }}"
              upcomingMaintenance:
                canReschedule: {{ canReschedule }}
                latestWindowStartTime: "{{ latestWindowStartTime }}"
                maintenanceStatus: "{{ maintenanceStatus }}"
                type: "{{ type }}"
                windowEndTime: "{{ windowEndTime }}"
                windowStartTime: "{{ windowStartTime }}"
            nodeId: "{{ nodeId }}"
            parent: "{{ parent }}"
    - name: queued_resource_id
      value: "{{ queued_resource_id }}"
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

Deletes a QueuedResource TPU instance.

```sql
DELETE FROM google.tpu.queued_resources
WHERE locations_id = '{{ locations_id }}' --required
AND queued_resources_id = '{{ queued_resources_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND force = '{{ force }}'
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="reset"
    values={[
        { label: 'reset', value: 'reset' }
    ]}
>
<TabItem value="reset">

Resets a QueuedResource TPU instance

```sql
EXEC google.tpu.queued_resources.reset 
@locationsId='{{ locationsId }}' --required, 
@queuedResourcesId='{{ queuedResourcesId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
