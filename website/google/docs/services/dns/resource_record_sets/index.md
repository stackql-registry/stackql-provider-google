--- 
title: resource_record_sets
hide_title: false
hide_table_of_contents: false
keywords:
  - resource_record_sets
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

Creates, updates, deletes, gets or lists a <code>resource_record_sets</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="resource_record_sets" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dns.resource_record_sets" /></td></tr>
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
    <td>For example, www.example.com.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td> (default: dns#resourceRecordSet)</td>
</tr>
<tr>
    <td><CopyableCode code="routingPolicy" /></td>
    <td><code>object</code></td>
    <td>Configures dynamic query responses based on either the geo location of the querying user or a weighted round robin based routing policy. A valid `ResourceRecordSet` contains only `rrdata` (for static resolution) or a `routing_policy` (for dynamic resolution). (id: RRSetRoutingPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="rrdatas" /></td>
    <td><code>array</code></td>
    <td>As defined in RFC 1035 (section 5) and RFC 1034 (section 3.6.1) -- see examples.</td>
</tr>
<tr>
    <td><CopyableCode code="signatureRrdatas" /></td>
    <td><code>array</code></td>
    <td>As defined in RFC 4034 (section 3.2).</td>
</tr>
<tr>
    <td><CopyableCode code="ttl" /></td>
    <td><code>integer (int32)</code></td>
    <td>Number of seconds that this `ResourceRecordSet` can be cached by resolvers.</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>The identifier of a supported record type. See the list of Supported DNS record types.</td>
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
    <td>For example, www.example.com.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td> (default: dns#resourceRecordSet)</td>
</tr>
<tr>
    <td><CopyableCode code="routingPolicy" /></td>
    <td><code>object</code></td>
    <td>Configures dynamic query responses based on either the geo location of the querying user or a weighted round robin based routing policy. A valid `ResourceRecordSet` contains only `rrdata` (for static resolution) or a `routing_policy` (for dynamic resolution). (id: RRSetRoutingPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="rrdatas" /></td>
    <td><code>array</code></td>
    <td>As defined in RFC 1035 (section 5) and RFC 1034 (section 3.6.1) -- see examples.</td>
</tr>
<tr>
    <td><CopyableCode code="signatureRrdatas" /></td>
    <td><code>array</code></td>
    <td>As defined in RFC 4034 (section 3.2).</td>
</tr>
<tr>
    <td><CopyableCode code="ttl" /></td>
    <td><code>integer (int32)</code></td>
    <td>Number of seconds that this `ResourceRecordSet` can be cached by resolvers.</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>The identifier of a supported record type. See the list of Supported DNS record types.</td>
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
    <td><a href="#parameter-project"><code>project</code></a>, <a href="#parameter-managed_zone"><code>managed_zone</code></a>, <a href="#parameter-name"><code>name</code></a>, <a href="#parameter-type"><code>type</code></a></td>
    <td><a href="#parameter-client_operation_id"><code>client_operation_id</code></a></td>
    <td>Fetches the representation of an existing ResourceRecordSet.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-project"><code>project</code></a>, <a href="#parameter-managed_zone"><code>managed_zone</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-name"><code>name</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-type"><code>type</code></a></td>
    <td>Enumerates ResourceRecordSets that you have created but not yet deleted.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-project"><code>project</code></a>, <a href="#parameter-managed_zone"><code>managed_zone</code></a></td>
    <td><a href="#parameter-client_operation_id"><code>client_operation_id</code></a></td>
    <td>Creates a new ResourceRecordSet.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-project"><code>project</code></a>, <a href="#parameter-managed_zone"><code>managed_zone</code></a>, <a href="#parameter-name"><code>name</code></a>, <a href="#parameter-type"><code>type</code></a></td>
    <td><a href="#parameter-client_operation_id"><code>client_operation_id</code></a></td>
    <td>Applies a partial update to an existing ResourceRecordSet.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-project"><code>project</code></a>, <a href="#parameter-managed_zone"><code>managed_zone</code></a>, <a href="#parameter-name"><code>name</code></a>, <a href="#parameter-type"><code>type</code></a></td>
    <td><a href="#parameter-client_operation_id"><code>client_operation_id</code></a></td>
    <td>Deletes a previously created ResourceRecordSet.</td>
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
<tr id="parameter-managed_zone">
    <td><CopyableCode code="managed_zone" /></td>
    <td><code>string</code></td>
    <td> (wire: managedZone)</td>
</tr>
<tr id="parameter-name">
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-project">
    <td><CopyableCode code="project" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-type">
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-client_operation_id">
    <td><CopyableCode code="client_operation_id" /></td>
    <td><code>string</code></td>
    <td> (wire: clientOperationId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-max_results">
    <td><CopyableCode code="max_results" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: maxResults)</td>
</tr>
<tr id="parameter-name">
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-type">
    <td><CopyableCode code="type" /></td>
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

Fetches the representation of an existing ResourceRecordSet.

```sql
SELECT
name,
kind,
routingPolicy,
rrdatas,
signatureRrdatas,
ttl,
type
FROM google.dns.resource_record_sets
WHERE project = '{{ project }}' -- required
AND managed_zone = '{{ managed_zone }}' -- required
AND name = '{{ name }}' -- required
AND type = '{{ type }}' -- required
AND client_operation_id = '{{ client_operation_id }}'
;
```
</TabItem>
<TabItem value="list">

Enumerates ResourceRecordSets that you have created but not yet deleted.

```sql
SELECT
name,
kind,
routingPolicy,
rrdatas,
signatureRrdatas,
ttl,
type
FROM google.dns.resource_record_sets
WHERE project = '{{ project }}' -- required
AND managed_zone = '{{ managed_zone }}' -- required
AND filter = '{{ filter }}'
AND max_results = '{{ max_results }}'
AND name = '{{ name }}'
AND page_token = '{{ page_token }}'
AND type = '{{ type }}'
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

Creates a new ResourceRecordSet.

```sql
INSERT INTO google.dns.resource_record_sets (
data__kind,
data__name,
data__routingPolicy,
data__rrdatas,
data__signatureRrdatas,
data__ttl,
data__type,
project,
managed_zone,
client_operation_id
)
SELECT 
'{{ kind }}',
'{{ name }}',
'{{ routingPolicy }}',
'{{ rrdatas }}',
'{{ signatureRrdatas }}',
{{ ttl }},
'{{ type }}',
'{{ project }}',
'{{ managed_zone }}',
'{{ client_operation_id }}'
RETURNING
name,
kind,
routingPolicy,
rrdatas,
signatureRrdatas,
ttl,
type
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: resource_record_sets
  props:
    - name: project
      value: "{{ project }}"
      description: Required parameter for the resource_record_sets resource.
    - name: managed_zone
      value: "{{ managed_zone }}"
      description: Required parameter for the resource_record_sets resource.
    - name: kind
      value: "{{ kind }}"
      default: dns#resourceRecordSet
    - name: name
      value: "{{ name }}"
      description: |
        For example, www.example.com.
    - name: routingPolicy
      description: |
        Configures dynamic query responses based on either the geo location of the querying user or a weighted round robin based routing policy. A valid \`ResourceRecordSet\` contains only \`rrdata\` (for static resolution) or a \`routing_policy\` (for dynamic resolution).
      value:
        geo:
          enableFencing: {{ enableFencing }}
          items:
            - healthCheckedTargets:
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
              kind: "{{ kind }}"
              rrdatas: "{{ rrdatas }}"
              signatureRrdatas: "{{ signatureRrdatas }}"
              weight: {{ weight }}
          kind: "{{ kind }}"
    - name: rrdatas
      value:
        - "{{ rrdatas }}"
      description: |
        As defined in RFC 1035 (section 5) and RFC 1034 (section 3.6.1) -- see examples.
    - name: signatureRrdatas
      value:
        - "{{ signatureRrdatas }}"
      description: |
        As defined in RFC 4034 (section 3.2).
    - name: ttl
      value: {{ ttl }}
      description: |
        Number of seconds that this \`ResourceRecordSet\` can be cached by resolvers.
    - name: type
      value: "{{ type }}"
      description: |
        The identifier of a supported record type. See the list of Supported DNS record types.
    - name: client_operation_id
      value: "{{ client_operation_id }}"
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

Applies a partial update to an existing ResourceRecordSet.

```sql
UPDATE google.dns.resource_record_sets
SET 
data__kind = '{{ kind }}',
data__name = '{{ name }}',
data__routingPolicy = '{{ routingPolicy }}',
data__rrdatas = '{{ rrdatas }}',
data__signatureRrdatas = '{{ signatureRrdatas }}',
data__ttl = {{ ttl }},
data__type = '{{ type }}'
WHERE 
project = '{{ project }}' --required
AND managed_zone = '{{ managed_zone }}' --required
AND name = '{{ name }}' --required
AND type = '{{ type }}' --required
AND client_operation_id = '{{ client_operation_id}}'
RETURNING
name,
kind,
routingPolicy,
rrdatas,
signatureRrdatas,
ttl,
type;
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

Deletes a previously created ResourceRecordSet.

```sql
DELETE FROM google.dns.resource_record_sets
WHERE project = '{{ project }}' --required
AND managed_zone = '{{ managed_zone }}' --required
AND name = '{{ name }}' --required
AND type = '{{ type }}' --required
AND client_operation_id = '{{ client_operation_id }}'
;
```
</TabItem>
</Tabs>
