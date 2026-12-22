--- 
title: dns_zones
hide_title: false
hide_table_of_contents: false
keywords:
  - dns_zones
  - servicenetworking
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the dns_zones resource in the google servicenetworking service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>dns_zones</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="dns_zones" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.servicenetworking.dns_zones" /></td></tr>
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
    <td><CopyableCode code="consumerPeeringZone" /></td>
    <td><code>object</code></td>
    <td>The DNS peering zone created in the consumer project. (id: DnsZone)</td>
</tr>
<tr>
    <td><CopyableCode code="producerPrivateZone" /></td>
    <td><code>object</code></td>
    <td>The private DNS zone created in the shared producer host project. (id: DnsZone)</td>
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
    <td><CopyableCode code="dnsZonePairs" /></td>
    <td><code>array</code></td>
    <td>All pairs of private DNS zones in the shared producer host project and the matching peering zones in the consumer project..</td>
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
    <td><a href="#parameter-services_id"><code>services_id</code></a>, <a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-networks_id"><code>networks_id</code></a>, <a href="#parameter-dns_zones_id"><code>dns_zones_id</code></a></td>
    <td></td>
    <td>Service producers can use this method to retrieve a DNS zone in the shared producer host project and the matching peering zones in consumer project</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-services_id"><code>services_id</code></a>, <a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-networks_id"><code>networks_id</code></a></td>
    <td></td>
    <td>* Service producers can use this method to retrieve a list of available DNS zones in the shared producer host project and the matching peering zones in the consumer project. *</td>
</tr>
<tr>
    <td><a href="#add"><CopyableCode code="add" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-services_id"><code>services_id</code></a></td>
    <td></td>
    <td>Service producers can use this method to add private DNS zones in the shared producer host project and matching peering zones in the consumer project.</td>
</tr>
<tr>
    <td><a href="#remove"><CopyableCode code="remove" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-services_id"><code>services_id</code></a></td>
    <td></td>
    <td>Service producers can use this method to remove private DNS zones in the shared producer host project and matching peering zones in the consumer project.</td>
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
<tr id="parameter-dns_zones_id">
    <td><CopyableCode code="dns_zones_id" /></td>
    <td><code>string</code></td>
    <td> (wire: dnsZonesId)</td>
</tr>
<tr id="parameter-networks_id">
    <td><CopyableCode code="networks_id" /></td>
    <td><code>string</code></td>
    <td> (wire: networksId)</td>
</tr>
<tr id="parameter-projects_id">
    <td><CopyableCode code="projects_id" /></td>
    <td><code>string</code></td>
    <td> (wire: projectsId)</td>
</tr>
<tr id="parameter-services_id">
    <td><CopyableCode code="services_id" /></td>
    <td><code>string</code></td>
    <td> (wire: servicesId)</td>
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

Service producers can use this method to retrieve a DNS zone in the shared producer host project and the matching peering zones in consumer project

```sql
SELECT
consumerPeeringZone,
producerPrivateZone
FROM google.servicenetworking.dns_zones
WHERE services_id = '{{ services_id }}' -- required
AND projects_id = '{{ projects_id }}' -- required
AND networks_id = '{{ networks_id }}' -- required
AND dns_zones_id = '{{ dns_zones_id }}' -- required
;
```
</TabItem>
<TabItem value="list">

* Service producers can use this method to retrieve a list of available DNS zones in the shared producer host project and the matching peering zones in the consumer project. *

```sql
SELECT
dnsZonePairs
FROM google.servicenetworking.dns_zones
WHERE services_id = '{{ services_id }}' -- required
AND projects_id = '{{ projects_id }}' -- required
AND networks_id = '{{ networks_id }}' -- required
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="add"
    values={[
        { label: 'add', value: 'add' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="add">

Service producers can use this method to add private DNS zones in the shared producer host project and matching peering zones in the consumer project.

```sql
INSERT INTO google.servicenetworking.dns_zones (
data__consumerNetwork,
data__dnsSuffix,
data__name,
services_id
)
SELECT 
'{{ consumerNetwork }}',
'{{ dnsSuffix }}',
'{{ name }}',
'{{ services_id }}'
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
- name: dns_zones
  props:
    - name: services_id
      value: "{{ services_id }}"
      description: Required parameter for the dns_zones resource.
    - name: consumerNetwork
      value: "{{ consumerNetwork }}"
      description: |
        Required. The network that the consumer is using to connect with services. Must be in the form of projects/{project}/global/networks/{network} {project} is the project number, as in '12345' {network} is the network name.
    - name: dnsSuffix
      value: "{{ dnsSuffix }}"
      description: |
        Required. The DNS name suffix for the zones e.g. \`example.com.\`. Cloud DNS requires that a DNS suffix ends with a trailing dot.
    - name: name
      value: "{{ name }}"
      description: |
        Required. The name for both the private zone in the shared producer host project and the peering zone in the consumer project. Must be unique within both projects. The name must be 1-63 characters long, must begin with a letter, end with a letter or digit, and only contain lowercase letters, digits or dashes.
`}</CodeBlock>

</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="remove"
    values={[
        { label: 'remove', value: 'remove' }
    ]}
>
<TabItem value="remove">

Service producers can use this method to remove private DNS zones in the shared producer host project and matching peering zones in the consumer project.

```sql
DELETE FROM google.servicenetworking.dns_zones
WHERE services_id = '{{ services_id }}' --required
;
```
</TabItem>
</Tabs>
