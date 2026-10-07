--- 
title: changes
hide_title: false
hide_table_of_contents: false
keywords:
  - changes
  - dns
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: Query, deploy and manage google resources using SQL
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>changes</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="changes" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dns.changes" /></td></tr>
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
    <td><code>string</code></td>
    <td>Unique identifier for the resource; defined by the server (output only).</td>
</tr>
<tr>
    <td><CopyableCode code="additions" /></td>
    <td><code>array</code></td>
    <td>Which ResourceRecordSets to add?</td>
</tr>
<tr>
    <td><CopyableCode code="deletions" /></td>
    <td><code>array</code></td>
    <td>Which ResourceRecordSets to remove? Must match existing data exactly.</td>
</tr>
<tr>
    <td><CopyableCode code="isServing" /></td>
    <td><code>boolean</code></td>
    <td>If the DNS queries for the zone will be served.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td> (default: dns#change)</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string</code></td>
    <td>The time that this operation was started by the server (output only). This is in RFC3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>Status of the operation (output only). A status of "done" means that the request to update the authoritative servers has been sent, but the servers might not be updated yet. (pending, done)</td>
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
    <td>Unique identifier for the resource; defined by the server (output only).</td>
</tr>
<tr>
    <td><CopyableCode code="additions" /></td>
    <td><code>array</code></td>
    <td>Which ResourceRecordSets to add?</td>
</tr>
<tr>
    <td><CopyableCode code="deletions" /></td>
    <td><code>array</code></td>
    <td>Which ResourceRecordSets to remove? Must match existing data exactly.</td>
</tr>
<tr>
    <td><CopyableCode code="isServing" /></td>
    <td><code>boolean</code></td>
    <td>If the DNS queries for the zone will be served.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td> (default: dns#change)</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string</code></td>
    <td>The time that this operation was started by the server (output only). This is in RFC3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>Status of the operation (output only). A status of "done" means that the request to update the authoritative servers has been sent, but the servers might not be updated yet. (pending, done)</td>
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
    <td><a href="#parameter-project"><code>project</code></a>, <a href="#parameter-managed_zone"><code>managed_zone</code></a>, <a href="#parameter-change_id"><code>change_id</code></a></td>
    <td><a href="#parameter-client_operation_id"><code>client_operation_id</code></a></td>
    <td>Fetches the representation of an existing Change.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-project"><code>project</code></a>, <a href="#parameter-managed_zone"><code>managed_zone</code></a></td>
    <td><a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-sort_by"><code>sort_by</code></a>, <a href="#parameter-sort_order"><code>sort_order</code></a></td>
    <td>Enumerates Changes to a ResourceRecordSet collection.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-project"><code>project</code></a>, <a href="#parameter-managed_zone"><code>managed_zone</code></a></td>
    <td><a href="#parameter-client_operation_id"><code>client_operation_id</code></a></td>
    <td>Atomically updates the ResourceRecordSet collection. Note: While `dns.changes.create` is the baseline permission required to invoke this method, additional permissions are checked depending on the specific additions or deletions contained in the payload.</td>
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
<tr id="parameter-change_id">
    <td><CopyableCode code="change_id" /></td>
    <td><code>string</code></td>
    <td> (wire: changeId)</td>
</tr>
<tr id="parameter-managed_zone">
    <td><CopyableCode code="managed_zone" /></td>
    <td><code>string</code></td>
    <td> (wire: managedZone)</td>
</tr>
<tr id="parameter-project">
    <td><CopyableCode code="project" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-client_operation_id">
    <td><CopyableCode code="client_operation_id" /></td>
    <td><code>string</code></td>
    <td> (wire: clientOperationId)</td>
</tr>
<tr id="parameter-max_results">
    <td><CopyableCode code="max_results" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: maxResults)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-sort_by">
    <td><CopyableCode code="sort_by" /></td>
    <td><code>string</code></td>
    <td> (wire: sortBy)</td>
</tr>
<tr id="parameter-sort_order">
    <td><CopyableCode code="sort_order" /></td>
    <td><code>string</code></td>
    <td> (wire: sortOrder)</td>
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

Fetches the representation of an existing Change.

```sql
SELECT
id,
additions,
deletions,
isServing,
kind,
startTime,
status
FROM google.dns.changes
WHERE project = '{{ project }}' -- required
AND managed_zone = '{{ managed_zone }}' -- required
AND change_id = '{{ change_id }}' -- required
AND client_operation_id = '{{ client_operation_id }}'
;
```
</TabItem>
<TabItem value="list">

Enumerates Changes to a ResourceRecordSet collection.

```sql
SELECT
id,
additions,
deletions,
isServing,
kind,
startTime,
status
FROM google.dns.changes
WHERE project = '{{ project }}' -- required
AND managed_zone = '{{ managed_zone }}' -- required
AND max_results = '{{ max_results }}'
AND page_token = '{{ page_token }}'
AND sort_by = '{{ sort_by }}'
AND sort_order = '{{ sort_order }}'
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

Atomically updates the ResourceRecordSet collection. Note: While `dns.changes.create` is the baseline permission required to invoke this method, additional permissions are checked depending on the specific additions or deletions contained in the payload.

```sql
INSERT INTO google.dns.changes (
data__additions,
data__deletions,
data__id,
data__isServing,
data__kind,
data__startTime,
data__status,
project,
managed_zone,
client_operation_id
)
SELECT 
'{{ additions }}',
'{{ deletions }}',
'{{ id }}',
{{ isServing }},
'{{ kind }}',
'{{ startTime }}',
'{{ status }}',
'{{ project }}',
'{{ managed_zone }}',
'{{ client_operation_id }}'
RETURNING
id,
additions,
deletions,
isServing,
kind,
startTime,
status
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: changes
  props:
    - name: project
      value: "{{ project }}"
      description: Required parameter for the changes resource.
    - name: managed_zone
      value: "{{ managed_zone }}"
      description: Required parameter for the changes resource.
    - name: additions
      description: |
        Which ResourceRecordSets to add?
      value:
        - kind: "{{ kind }}"
          name: "{{ name }}"
          routingPolicy:
            geo:
              enableFencing: {{ enableFencing }}
              items:
                - healthCheckedTargets:
                    externalEndpoints: "{{ externalEndpoints }}"
                    internalLoadBalancers: "{{ internalLoadBalancers }}"
                  kind: "{{ kind }}"
                  location: "{{ location }}"
                  rrdatas: "{{ rrdatas }}"
                  signatureRrdatas: "{{ signatureRrdatas }}"
              kind: "{{ kind }}"
            healthCheck: "{{ healthCheck }}"
            kind: "{{ kind }}"
            primaryBackup:
              backupGeoTargets:
                enableFencing: {{ enableFencing }}
                items:
                  - healthCheckedTargets:
                      externalEndpoints: "{{ externalEndpoints }}"
                      internalLoadBalancers: "{{ internalLoadBalancers }}"
                    kind: "{{ kind }}"
                    location: "{{ location }}"
                    rrdatas: "{{ rrdatas }}"
                    signatureRrdatas: "{{ signatureRrdatas }}"
                kind: "{{ kind }}"
              kind: "{{ kind }}"
              primaryTargets:
                externalEndpoints:
                  - "{{ externalEndpoints }}"
                internalLoadBalancers:
                  - ipAddress: "{{ ipAddress }}"
                    ipProtocol: "{{ ipProtocol }}"
                    kind: "{{ kind }}"
                    loadBalancerType: "{{ loadBalancerType }}"
                    networkUrl: "{{ networkUrl }}"
                    port: "{{ port }}"
                    project: "{{ project }}"
                    region: "{{ region }}"
              trickleTraffic: {{ trickleTraffic }}
            wrr:
              items:
                - healthCheckedTargets:
                    externalEndpoints: "{{ externalEndpoints }}"
                    internalLoadBalancers: "{{ internalLoadBalancers }}"
                  kind: "{{ kind }}"
                  rrdatas: "{{ rrdatas }}"
                  signatureRrdatas: "{{ signatureRrdatas }}"
                  weight: {{ weight }}
              kind: "{{ kind }}"
          rrdatas: "{{ rrdatas }}"
          signatureRrdatas: "{{ signatureRrdatas }}"
          ttl: {{ ttl }}
          type: "{{ type }}"
    - name: deletions
      description: |
        Which ResourceRecordSets to remove? Must match existing data exactly.
      value:
        - kind: "{{ kind }}"
          name: "{{ name }}"
          routingPolicy:
            geo:
              enableFencing: {{ enableFencing }}
              items:
                - healthCheckedTargets:
                    externalEndpoints: "{{ externalEndpoints }}"
                    internalLoadBalancers: "{{ internalLoadBalancers }}"
                  kind: "{{ kind }}"
                  location: "{{ location }}"
                  rrdatas: "{{ rrdatas }}"
                  signatureRrdatas: "{{ signatureRrdatas }}"
              kind: "{{ kind }}"
            healthCheck: "{{ healthCheck }}"
            kind: "{{ kind }}"
            primaryBackup:
              backupGeoTargets:
                enableFencing: {{ enableFencing }}
                items:
                  - healthCheckedTargets:
                      externalEndpoints: "{{ externalEndpoints }}"
                      internalLoadBalancers: "{{ internalLoadBalancers }}"
                    kind: "{{ kind }}"
                    location: "{{ location }}"
                    rrdatas: "{{ rrdatas }}"
                    signatureRrdatas: "{{ signatureRrdatas }}"
                kind: "{{ kind }}"
              kind: "{{ kind }}"
              primaryTargets:
                externalEndpoints:
                  - "{{ externalEndpoints }}"
                internalLoadBalancers:
                  - ipAddress: "{{ ipAddress }}"
                    ipProtocol: "{{ ipProtocol }}"
                    kind: "{{ kind }}"
                    loadBalancerType: "{{ loadBalancerType }}"
                    networkUrl: "{{ networkUrl }}"
                    port: "{{ port }}"
                    project: "{{ project }}"
                    region: "{{ region }}"
              trickleTraffic: {{ trickleTraffic }}
            wrr:
              items:
                - healthCheckedTargets:
                    externalEndpoints: "{{ externalEndpoints }}"
                    internalLoadBalancers: "{{ internalLoadBalancers }}"
                  kind: "{{ kind }}"
                  rrdatas: "{{ rrdatas }}"
                  signatureRrdatas: "{{ signatureRrdatas }}"
                  weight: {{ weight }}
              kind: "{{ kind }}"
          rrdatas: "{{ rrdatas }}"
          signatureRrdatas: "{{ signatureRrdatas }}"
          ttl: {{ ttl }}
          type: "{{ type }}"
    - name: id
      value: "{{ id }}"
      description: |
        Unique identifier for the resource; defined by the server (output only).
    - name: isServing
      value: {{ isServing }}
      description: |
        If the DNS queries for the zone will be served.
    - name: kind
      value: "{{ kind }}"
      default: dns#change
    - name: startTime
      value: "{{ startTime }}"
      description: |
        The time that this operation was started by the server (output only). This is in RFC3339 text format.
    - name: status
      value: "{{ status }}"
      description: |
        Status of the operation (output only). A status of "done" means that the request to update the authoritative servers has been sent, but the servers might not be updated yet.
      valid_values: ['pending', 'done']
    - name: client_operation_id
      value: "{{ client_operation_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>
